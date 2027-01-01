# Audio ledger

Generated 2026-12-31 by tools/audio-ledger.mjs. Every clip the app can play in a recorded voice is a row of docs/AUDIO-LEDGER.csv: its key (the file name, audio/<key>.mp3, that the app already looks for), its group (the story or lesson it belongs to) and the words with their Eleven v4 audio tags. 45057 clips, 5,076,687 characters in all; the longest clip is 608 characters and the longest whole story 3,743, far under Eleven v4's 10,000 a request (the longest lesson's lines come to 13,925 in all, each line a request of its own). 705 stories carry hand-written tags so far (the writing review adds them course by course); the rest open with their age band's voice direction only.

## How to make the audio

The quickest way is one command. tools/audio-generate.mjs reads the CSV and, for each clip not yet in audio/, asks Eleven v4 (model eleven_v4) to speak the tagged words, passing the words before and after (previous_text and next_text) so a story sounds like one steady telling, and saves audio/<key>.mp3. It skips clips that already exist, so it can be stopped and started again. The app plays recorded clips in place of the device voice as soon as every clip of a story or lesson line is present; until then it keeps the device voice.

    ELEVENLABS_API_KEY=your-key node tools/audio-generate.mjs --voice <voice id> --voice-young <voice id for pre-K to grade 2>
    (add --build 1 for the early build alone, pre-K 3 to grade 1, --only S95 for one story, --limit 50 to try a few, --dry-run to see
    what would be sent, --model to name another speech model, which takes no neighbors' words if it is eleven_v3, and --sfx-model to
    name another sound effects model)

Pasting into the ElevenLabs app works too, clip by clip, with Eleven v4 chosen as the model and the text column as written (older models, such as Multilingual v2 and Flash and Turbo v2.5, do not read the bracketed tags), and each file saved as <key>.mp3.

The app's own sounds are rows too (since pass MW, below): `--only sounds` makes them alone, a few takes of each in audio/takes (<key>-1.mp3 and on), and the take that sounds right is copied to audio/<key>.mp3, the name the app will look for. A speech sound is spoken by the young voice from its phonetic symbols; a sound effect is made by ElevenLabs' sound effects (model eleven_text_to_sound_v3, or another with --sfx-model) from its text, a prompt describing the sound, for its seconds and influence, never sent to the voice; its description says what to listen for and is never sent.

## The two builds (pass NJ)

Mikey, opening pass NJ: "When we get all the way through 1st grade, I want to start work on the illustrations from Leonardo (stories, coloring pages, lessons etc) and Sound from Eleven Labs for everything spanning prek3 to 1st." So the ledger comes in two builds, as the art ledger does (docs/LEONARDO-PROMPTS-EARLY.csv): build 1, every clip a child in pre-K 3 to grade 1 can hear, recorded first; build 2, grade 2 and up, after those grades' review. The CSV runs build 1 first, its last column names each row's build, and `--build 1` makes build 1 alone. A story, a lesson or a game's welcome stays whole in one build, so its clips keep their neighbors' words.

| Build | What it holds | Clips | Characters |
|---|---|---|---|
| 1 | Pre-K 3 to grade 1: their lessons, stories and long stories, the welcomes of every game they can play, and the app's own sounds | 40498 | 4,060,634 |
| 2 | Grade 2 and up | 4559 | 1,016,053 |

## Emphasis, sounds and descriptions (pass MW)

Mikey, opening pass MW: "I'm not reviewing any more audio for now since it's kind of pointless.  Makes more sense to review it after Eleven Labs.  Just be sure to add emphasis tags and descriptions within the audio ledger for Eleven.  It will be easier to test later within the artifact instead of opening several browsers and hunting down sounds." So the ledger now carries everything the recordings need, and the listening happens later, in the app itself, once the clips are made.

- **Descriptions.** Every row's description column says in plain words what the clip should sound like: the voice for its age, the way a say-it-together saying is said, the voice a lesson shows, the sounds in it, the words to stress. It is for whoever makes the clip and for the listening in the app; Eleven is sent the text column of every row, and a sound effect's text is the prompt that describes the sound, while its description says what to listen for and is never sent.
- **Emphasis.** Eleven v4 reads capitals as emphasis (ElevenLabs' best practices: "Capitalization increases emphasis"). A lesson line asks for it where the app's own voice draws a word out inside a longer sentence (each word of a list that starts or ends alike: "DOG, LOG and FOG all end with "/ɑɡ/"."), on the say-it-together game's word in the sentence that names it ("Our word is RED."), and on a word a lesson says strong ("I want the RED circle, not the blue one."); a letter named as a letter is its capital, which Eleven is expected to say by its name (undocumented, so each such clip is heard before use), and the letter A, which a voice can read as the word a, is its name in the phonetic alphabet, "/eɪ/", wherever it is not the article; a story names its letters in its description. 195 lesson clips ask for a stressed word, a line's stress list among them (since round one, the words that change in the pass's four lessons: two DOGS, KICKED). The screen never shows the capitals of a list word, the say-along's word, a stressed word or a letter; a word said strong is in capitals on the screen too, as the lesson writes it.
- **Speech sounds.** Eleven v4 reads the phonetic alphabet "Enclosed in forward slashes" and "Wrapped in double quotes when passed as a string parameter" (its best practices, IPA with Eleven v4), so every speech sound a lesson line writes as letters (sss, tuh, buh, the ending ig) is sent as its symbols in quotes ("/sː/", "/tʰ/", "/bə̆/", "/ɪɡ/"), and a vowel letter set off beside sounds in a run that blends into a word is sent as its short sound ("Cuh, a, nnn." is "/kʰ/", "/æ/", "/nː/"), never as the letter's name; 595 lesson clips hold one. The guide documents IPA "for names, technical terms, and other words" and says "results can still vary by voice and phrase"; a sound said alone is not documented, so each clip's description names its sounds, every take is heard before it is used, and where a sentence's sound comes out wrong, the sentence is cut at the sound and the sound's own take (sound-<name>) is played between its parts, as the app does today, or the sound is recorded and turned into the lesson voice with the Voice Changer (EARMARKS A41). The stories' sounds stay as their words write them, named in each paragraph's description.
- **A goal before every sound (pass MX).** Mikey: "Since Eleven doesn't document a sound said alone like "/sː/", those rows in the ledger can include a short descriptor which can also be pasted into Eleven which describes what we are trying to achieve.  Since it is an AI, it allows for some explanatory text and might be able to provide a better output knowing the goal." So each speech sound's symbols follow a short direction in square brackets that says what the sound should be ("[saying just the first sound of moon, a steady hum with the lips closed] "/mː/""), in the sound's own row and in every lesson line that says it, 595 lesson clips in all; pasting the text column, or the generator sending it, gives Eleven the goal with the symbols. ElevenLabs' guide for Eleven v4 says "Because Eleven v4 is trained to generate both vocal delivery styles and sound effects, a tag can occasionally be interpreted as a request for a sound effect rather than a delivery instruction (or vice versa)." and "Writing tags that clearly describe the voice quality you want (e.g. [low, gravelly voice] rather than something that could be read as a sound cue) helps the model deliver what you intended.", so every goal opens with saying, what the voice does, and names its sound by the word it starts or ends ("the first sound of moon"), never by a letter, and none is written as a sound effect of its own ([a snake hissing]), though some name the noise the voice makes (a hum, a hiss, a buzz); ElevenLabs' launch page for Eleven v4 gives the idea in its own words, saying users "can also add specific instructions on how to say certain phrases". A tag carries forward across the line (its tags list: "When you add a tag, its emotion carries forward across the line, meaning you only need to introduce another tag when you want the delivery to shift."), so where two or more words follow a sound, the line's own direction comes again before them. The guide documents no tag for a sound alone, so every take is heard before use; a take that reads a bracket aloud or sounds like a sound effect is deleted and made again as it is (the generator makes only what is missing), and if the new take fails too, it is deleted as well and made with tools/audio-generate.mjs, the voices used before and --only <its key> --no-goals, which sends the same text without the goals (the generator skips every clip already on disk, so the failed take goes first, and --only keeps every other row's goals). The letter A named as a letter ("/eɪ/") takes none, since it is a name, a word the guide documents.
- **The app's own sounds.** Each sound the app makes itself today has a row of its own, below: what Eleven is asked for, and what to listen for when picking a take.

## The app's own sounds

| Key | Kind | Eleven is asked for | What to listen for | Seconds | Takes |
|---|---|---|---|---|---|
| sound-m | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of moon, a steady hum with the lips closed] "/mː/" | The m sound alone, as in moon: a steady hum with the lips closed, held about a second. Never the letter's name (em), and no vowel after it. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-m --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-n | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of net, a steady hum through the nose] "/nː/" | The n sound alone, as in net: a steady hum through the nose, the tongue up behind the top teeth, held about a second. Never the letter's name (en), and no vowel after it. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-n --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-s | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, as two short breaths with a little gap between] [saying just the first sound of sun twice, a soft, steady hiss each time] "/sː/", "/sː/" | The s sound alone, as in sun: a gentle hiss like a snake, said as two short breaths with a little gap between (sss, sss), as the app says it now. Never the letter's name (ess), and no vowel after it. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-s --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-f | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, as two short breaths with a little gap between] [saying just the first sound of fan twice, a soft breath through the teeth each time] "/fː/", "/fː/" | The f sound alone, as in fan: a soft, breathy hiss with the top teeth resting on the lip, said as two short breaths with a little gap between (fff, fff). Never the letter's name (ef), and no vowel after it. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-f --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-z | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, as two short breaths with a little gap between] [saying just the first sound of zoo twice, a voiced buzz each time] "/zː/", "/zː/" | The z sound alone, as in zoo: a buzzing hiss with the voice on, like a bee, said as two short breaths with a little gap between (zzz, zzz). Never the letter's name (zee), and no vowel after it. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-z --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-v | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, as two short breaths with a little gap between] [saying just the first sound of van twice, a voiced buzz through the teeth each time] "/vː/", "/vː/" | The v sound alone, as in van: the top teeth resting on the bottom lip with the voice on, a soft buzz, said as two short breaths with a little gap between (vvv, vvv). Never the letter's name (vee), and no vowel after it. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-v --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-r | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of red, held steady and smooth] "/ɹː/" | The r sound alone, as in red: a steady rrr, held about a second. Never the letter's name (ar), and no vowel after it. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-r --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-l | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of lion, held steady with the tongue up] "/lː/" | The l sound alone, as in lion: a steady lll, the tongue up behind the top teeth, held about a second. Never the letter's name (el), and no vowel after it. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-l --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-t | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, crisp and quick] [saying just the first sound of tap, one crisp puff of air] "/tʰ/" | The t sound alone, as in tap: one crisp tap of the tongue and a short puff of air, with no vowel after it, or only the faintest uh. Never the letter's name (tee), and never the word two. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-t --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-p | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, crisp and quick] [saying just the first sound of pan, one crisp puff of air from the lips] "/pʰ/" | The p sound alone, as in pan: the lips pop open once with a short puff of air, with no vowel after it, or only the faintest uh. Never the letter's name (pee). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-p --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-k | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, crisp and quick] [saying just the first sound of cat, a crisp puff from the back of the mouth] "/kʰ/" | The c or k sound alone, as in cat and kite: one quick catch at the back of the mouth and a short puff of air, with no vowel after it, or only the faintest uh. Never a letter's name (see or kay). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-k --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-b | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, short and soft] [saying just the first sound of ball, short and soft, with the tiniest uh] "/bə̆/" | The b sound alone, as in ball: a short, gentle buh, the lips opening softly, with only the faintest uh after it, as short and soft as it can be. Never the letter's name (bee), and never boo. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-b --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-d | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, short and soft] [saying just the first sound of dog, short and soft, with the tiniest uh] "/də̆/" | The d sound alone, as in dog: a short, gentle duh, let go softly with no click, with only the faintest uh after it. Never the letter's name (dee). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-d --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-g | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, short and soft] [saying just the first sound of go, short and soft, with the tiniest uh] "/ɡə̆/" | The g sound alone, as in go: a short, gentle guh, let go softly with no click, with only the faintest uh after it. Never the letter's name (jee). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-g --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-j | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, short and soft] [saying just the first sound of jam, short and soft, with the tiniest uh] "/dʒə̆/" | The j sound alone, as in jam: a short, gentle juh, with only the faintest uh after it. Never the letter's name (jay). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-j --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-ig | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, as one ending, slowly and clearly] [saying just the ending of pig and wig as one sound] "/ɪɡ/" | The ending ig, as in pig and wig, said as one sound: the short i of igloo and a soft g. Never spelled out (i, g), and no uh after the g. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-ig --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-og | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, as one ending, slowly and clearly] [saying just the ending of dog and log as one sound] "/ɑɡ/" | The ending og, as in dog, log and fog, said as one sound: the short o of octopus and a soft g. Never spelled out (o, g), and no uh after the g. Its vowel must match how this voice says dog, log and fog: if the voice says them with the vowel of saw, ask for /ɔɡ/ instead. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-og --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-at | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, as one ending, slowly and clearly] [saying just the ending of cat and hat as one sound, with a crisp finish] "/æt/" | The ending at, as in cat and hat, said as one sound in full: the short a of apple and a soft t, the way it ends cat, never the quick, soft at of look at the cat. Never spelled out (a, t). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-at --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-fr | speech sound | [warm and gentle, a preschool teacher saying the first part of a word alone, as one quick part, the two sounds said together with no vowel between them] [saying just the first part of frog, two sounds together, quick and smooth] "/fɹ/" | The first part of frog alone, fr: the f and the r said together, quick and smooth, as one part, with no vowel between them and none after. Never the letters' names (ef, ar). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-fr --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-fl | speech sound | [warm and gentle, a preschool teacher saying the first part of a word alone, as one quick part, the two sounds said together with no vowel between them] [saying just the first part of flower, two sounds together, quick and smooth] "/fl/" | The first part of flower alone, fl: the f and the l said together, quick and smooth, as one part, with no vowel between them and none after. Never the letters' names (ef, el). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-fl --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-st | speech sound | [warm and gentle, a preschool teacher saying the first part of a word alone, as one quick part, the two sounds said together with no vowel between them] [saying just the first part of star, a short hiss and a crisp tap together] "/st/" | The first part of star alone, st: a short hiss and then a crisp t, said together as one part, with no vowel between them, and only the faintest uh after the t. Never the letters' names (ess, tee). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-st --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-sp | speech sound | [warm and gentle, a preschool teacher saying the first part of a word alone, as one quick part, the two sounds said together with no vowel between them] [saying just the first part of spoon, a short hiss and a crisp pop together] "/sp/" | The first part of spoon alone, sp: a short hiss and then a crisp p, said together as one part, with no vowel between them, and only the faintest uh after the p. Never the letters' names (ess, pee). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-sp --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-tr | speech sound | [warm and gentle, a preschool teacher saying the first part of a word alone, as one quick part, the two sounds said together with no vowel between them] [saying just the first part of tree, two sounds together, quick and smooth] "/tɹ/" | The first part of tree alone, tr: a crisp t that runs straight into r, said together as one part, with no vowel between them and none after. Never the letters' names (tee, ar), and never the word true. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-tr --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-x | speech sound | [warm and gentle, a preschool teacher saying the last part of a word alone, as one quick part, the two sounds said together with no vowel between them] [saying just the last part of box, a crisp catch and one short hiss together] "/ks/" | The x sound alone, as at the end of box and fox, ks: a crisp k that runs straight into one short hiss, said together as one part, with no vowel between them and none after. Never the letter's name (ex), and never the word kiss. The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-x --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-a | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of apple, clear and steady] "/æ/" | The short a sound alone, as at the start of apple, held about a second. Never the letter's name. On trial: no lesson plays it, but a run of sounds that names the letter asks the recording for this sound (EARMARKS A42). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-a --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-e | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of egg, clear and steady] "/ɛ/" | The short e sound alone, as at the start of egg, held about a second. Never the letter's name. On trial: no lesson plays it, but a run of sounds that names the letter asks the recording for this sound (EARMARKS A42). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-e --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-i | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of igloo, clear and steady] "/ɪ/" | The short i sound alone, as at the start of igloo, held about a second. Never the letter's name. On trial: no lesson plays it, but a run of sounds that names the letter asks the recording for this sound (EARMARKS A42). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-i --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-o | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of octopus, clear and steady] "/ɑ/" | The short o sound alone, as at the start of octopus, held about a second. Never the letter's name. On trial: no lesson plays it, but a run of sounds that names the letter asks the recording for this sound (EARMARKS A42). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-o --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-u | speech sound | [warm and gentle, a preschool teacher saying one speech sound alone, holding it about a second] [saying just the first sound of up, clear and steady] "/ʌ/" | The short u sound alone, as at the start of up, held about a second. Never the letter's name. On trial: no lesson plays it, but a run of sounds that names the letter asks the recording for this sound (EARMARKS A42). The bracket just before each sound's symbols tells Eleven what the sound should be (Mikey, pass MX). If a take reads a bracket aloud or sounds like a sound effect, delete that take and run the generator again, which makes only what is missing; if the new take fails too, delete it as well and run ELEVENLABS_API_KEY=... node tools/audio-generate.mjs with the voices you used before and --only sound-u --no-goals (pasting into ElevenLabs, leave out each bracket before a sound). If no take says it right, record it yourself and turn it into the lesson voice with ElevenLabs' Voice Changer (EARMARKS A41). | as said | 3 |
| sound-whistle | sound effect | One excited fan's loud two-finger whistle at a ball game, close by, on a single breath: it swoops up to a bright, high note, holds, then slides down and fades as the breath runs out. About one second, one whistle, no crowd noise, no voices, no music. | One fan's two-finger whistle on a single breath, about a second, swelling and then fading as a real breath runs out (Mikey, of the app's own: "It should be drawn out a bit more and slightly change the amplitude of the whistle sound to sound natural as if a real breath was required."). It plays between the cheer's sayings, so pick the take with one clear whistle and nothing behind it. | 1 | 4 |
| sound-applause | sound effect | About forty people clapping and cheering for a child in a school gym, warm and happy: claps, cheers and a whistle or two burst out together right away, then fade away at the end. About two and a half seconds, no music, no spoken words. | About forty people clapping and cheering in a school gym for two and a half seconds, fading out at the end, after the cheer's last saying. Pick the take whose claps sound like real hands (Mikey, of the app's own: "the clapping sounds like static"), starting at once, with no music and no words. | 2.5 | 4 |

## Characters by age band

ElevenLabs counts characters, tags included, so this is the size of each part of the job.

| Band | Clips | Characters |
|---|---|---|
| Pre-K to grade 2 | 40751 | 4,092,334 |
| Grades 3 to 5 | 1375 | 292,747 |
| Grades 6 to 8 | 1197 | 279,721 |
| Grades 9 to college | 1734 | 411,885 |

## Voices

| Who | Direction at the start of each clip |
|---|---|
| Pre-K to grade 2, and every pre-reader lesson line | [warm and gentle, drawing out key words] |
| A story for pre-K to grade 2 (since pass MP) | [calm and unhurried, a voice for each character] |
| A lesson line that says a word of a near pair, in Cat or hat? and Same word or different? (since pass MZ) | [warm and gentle, each word said clearly, its first sound crisp] |
| Grades 3 to 5 | [warm and friendly] |
| Grades 6 to 8 | [warm and natural] |
| Grades 9 to college | [warm, conversational] |
| Story titles | [warm] |
| Questions (when the app plays them; next in the audio work) | [warm, pleasant, mildly upbeat] |
| Game welcomes for pre-K to grade 2 (since pass MP, in the young voice) | [warm, playful and upbeat] |
| Game welcomes from grade 3 up (since pass MP) | [warm, upbeat and engaging] |

Questions stay warm, pleasant and mildly upbeat, never over-excited. Young learners hear words drawn out and stressed the way a favorite preschool teacher says them; older learners hear a warm, engaging voice that never talks down to them (Mikey, pass JH).

## Clips by kind

| Kind | Clips |
|---|---|
| story title | 1116 |
| story | 7861 |
| lesson line | 33894 |
| long story title | 128 |
| long story | 1146 |
| next long story title | 34 |
| next long story | 433 |
| game welcome | 406 |
| game welcome (keyboard) | 8 |
| speech sound | 29 |
| sound effect | 2 |

## Stories with hand-written tags

### Three stones (S1, count-to-3)

- S1-1: [cheerful] Mike's class went to the park, and his teacher gave everyone a job. [clearly] Bring back three stones, she said, just three, for the counting jar.
- S1-2: [excited] Mike found smooth stones, round stones and stones that sparkled. [eagerly] He scooped up a whole handful and set the pile on a flat rock by his teacher.
- S1-3: [curious] Is that three? asked his teacher. [slowly, counting] Mike started to count the pile. One, two, three, four, [puzzled] but he was not sure which ones he had counted already.
- S1-4: [gently] Touch each stone as you count it, said his teacher, and count each one once.
- S1-5: [slowly, counting] So Mike touched one stone and slid it into a row. One. He touched the next and slid it over. Two. Then one more. [proud] Three!
- S1-6: [pleased] He stopped right there. [warmly] The last number you say tells how many, said his teacher. [delighted] You said three, so there are three stones in your row!
- S1-7: [gently] Mike put all the rest back on the path, right where he had found them. [happily] Back in class, he dropped his three in the counting jar. [stones dropping into a glass jar] Plink, plink, plink.
- S1-8: [slowly, warmly] Touch each one and count it once. The last number you say tells how many.

### Five ducklings (S2, count-to-5)

- S2-1: [gentle pond sounds] Every morning a mother duck swam across the pond. [ducklings peeping] Behind her came her ducklings, in a wobbly yellow line.
- S2-2: One morning the line felt short, but she could not tell why. [worried] Something was wrong.
- S2-3: She looked back, but looking was no help. [playful] Ducklings wiggle, and swap places, and splash.
- S2-4: So she counted them, one bump of her beak for each duckling. [slowly, counting] One bump, two bumps, three bumps, four.
- S2-5: The last number was four, but there should have been five. Four is not five. [alarmed] One duckling was missing!
- S2-6: She turned back, and there in the reeds was the fifth, chasing a bug. [a duckling peeping] Peep! She bumped that one too, [relieved] and that made five.
- S2-7: [slowly, warmly] Count one at a time. The last number you say is how many.

### The rooster and the sun (S23, day-and-night)

- S23-1: [a rooster crowing at dawn] Every morning the rooster crowed, and every morning the sun came up. [proud, a little pompous] The rooster was sure he was the one doing it. One crow from him, and up came the sun.
- S23-2: [softly] Then one morning he slept in. He was so tired from a long day. [sleepy] He tucked his beak under his wing and did not wake up.
- S23-3: When he finally opened his eyes, the sun was already high in the sky. [surprised] It had come up without him! The rooster could hardly believe it.
- S23-4: The sun did not need the rooster at all. [calm, explaining] Our Earth is a giant ball, and it turns all the way around once every day. That turning is what makes day and night.
- S23-5: [slowly] When your side of the Earth turns to face the sun, it is day. When it turns away, it is night, [softly, in wonder] and that is when you can see the stars.
- S23-6: [a rooster crowing] The rooster crowed anyway the next morning, [amused] just in case. But now he knew the truth. Day and night come from the Earth turning, not from a rooster.
- S23-7: [slowly, warmly] The sun lights the day. At night the sky is dark. Day and night are the Earth turning.

### The puddle by the gate (S83, kinds-of-weather)

- S83-1: [rain pattering on a roof] Rain came in the night, pit, pat, pit, pat on the roof. In the morning there was a puddle by the gate. [a splash] Rosa splashed right in it.
- S83-2: [warm, birds singing] Then the sun came out, warm and bright. By lunch the puddle was small, and by dinner it was gone. Only a dark spot was left behind.
- S83-3: [wind gusting] The next day the wind blew so hard that leaves ran across the yard. [surprised] Rosa's hat blew off. There was still no puddle.
- S83-4: [hushed] Then one cold morning, white flakes came drifting down. [a delighted whisper] Snow! It landed on the gate, and it did not splash the way rain does. It just sat there.
- S83-5: [slowly, listing] Rain, sun, wind, snow. Every day the sky did something different. Rosa looked out each morning to see what it had chosen.
- S83-6: [thoughtful] The rain made the puddle, and the sun took it away. Then one warm afternoon the snow melted, and there was the puddle, back by the gate. [a splash] Rosa splashed right in it!
- S83-7: [slowly, warmly] Weather is what the sky and the air are doing today. Look out the window and see.

### The rock and the snail (S86, living-or-not)

- S86-1: [curious] On the path there was a rock, and right next to it was a snail. They were the same size and the same gray. Leo looked hard at both of them.
- S86-2: The rock did nothing at all. It just sat. [slowly, fascinated] The snail poked out two eyes, stretched, and slowly began to eat a leaf.
- S86-3: Leo put a leaf on the rock to see what would happen. [amused] The rock did not eat it. The leaf just sat there on top.
- S86-4: When he came back after lunch, the rock was exactly where he had left it. [surprised] But the snail was gone. All that was left was a silver trail.
- S86-5: [thoughtful] The snail needed water and food, and it was growing, a little more each day. The rock needed nothing, and it never would.
- S86-6: [warmly] A rock is not alive, but a snail is. They can look alike at first, so ask what each one needs, and you will know.
- S86-7: [slowly, warmly] Living things need food and water, they grow, and they make more of their kind. A rock does not.

### The bean on the windowsill (S89, what-plants-need)

- S89-1: [gentle] A bean seed went into a pot of soil, and Mia pushed it down with her thumb. Every morning after that, it got a drink of water.
- S89-2: [delighted] One day a green sprout came up, and then a leaf, and then two. Mia checked on it every single morning.
- S89-3: [slowly] The little plant began to lean. It leaned toward the window, toward the sun, a bit more every day.
- S89-4: [a cupboard door closing] Mia moved the pot into a dark cupboard, just to see what would happen. [worried] A week later its leaves had gone pale, and its stem had grown long and thin.
- S89-5: Back it went to the windowsill, with water and sun. [relieved] In a few days its leaves turned green again.
- S89-6: [thoughtful] The plant drank water and soaked up sunlight. Take the sunlight away and it turned pale, but give it both and it grew.
- S89-7: [slowly, warmly] A plant needs water, sunlight, air, nutrients from the soil, and room to grow.

### Two cups (S92, hot-and-cold)

- S92-1: The cocoa was hot, so hot that steam came curling up from the cup. [gently] Dad set it on the table, and Sam stayed back and waited for it to cool.
- S92-2: [shivering] The snow cone was cold. It made his teeth hurt and his hands wet, so he ate it fast.
- S92-3: He left half the cocoa on the table, with half the snow cone right next to it. [footsteps running off] Then he ran off to play.
- S92-4: [curious] When he came back, the cocoa was not hot anymore. It was only warm, and by supper it was not even that.
- S92-5: The snow cone was not cold anymore either. It had melted into a puddle of juice. [surprised] When Sam touched both cups, they felt the same.
- S92-6: [thoughtful] The room was not hot, and it was not cold, and now the cups were just like the room. Sam drank the juice anyway.
- S92-7: [slowly, warmly] Hot things cool down, and cold things warm up and melt, until they are as warm as the room.

### The toy box (S3644, sort-by-looks)

- S3644-1: [playful] Theo's toy box was a jumble. Blocks, a red ball, a teddy bear and three socks were all mixed up. [warmly] Dad said, Let's sort it out.
- S3644-2: Theo made a red pile and a blue pile. The red ball and the red sock went together, and the blue block with the blue sock. [pleased] Sorting by color was easy.
- S3644-3: Then Dad held up a brown block and the brown teddy bear. [curious] Where do these two go? he asked. [puzzled] Theo frowned. The same color, but they did not feel the same at all.
- S3644-4: [a wooden knock] He squeezed the block. It was hard, and it was made of wood. He squeezed the bear. [softly] It was soft, and it was made of cloth.
- S3644-5: [bright] So Theo sorted a new way. Hard things went in the box, and soft things went on the shelf. Now the bear and the block were apart, and both fit.
- S3644-6: [laughing] Dad laughed. The same toys, two ways to sort them, he said. Theo liked that. Tomorrow he might sort by shape, with the round ball all by itself.
- S3644-7: [slowly, warmly] Look at a thing and touch it. Its shape, color, feel and material tell you where it goes.

### The jar of paper clips (S3649, magnets-k)

- S3649-1: [a jar clattering to the floor] Nora bumped the table, and the jar fell off. Paper clips went all over the rug, under the chair and under the couch. [sighs] Picking them up one by one would take all day.
- S3649-2: Grandpa came in with a red horseshoe magnet. [kindly] Try this, he said, but a magnet never goes in your mouth.
- S3649-3: Nora held the magnet near the rug. [small metal clicks] Click, click, click. [amazed] The paper clips jumped up and stuck to it before it even touched them.
- S3649-4: Three buttons were on the rug too, but they did not jump. [puzzled] Why not? asked Nora. A magnet pulls iron and steel, said Grandpa. A paper clip is made of steel, and these buttons are not.
- S3649-5: Then Grandpa gave her a second magnet. Nora put the two ends together, and snap, they pulled tight. [surprised] She turned one around, and now they pushed apart. She could feel the push in her hands.
- S3649-6: The jar went back on the shelf, full again. The magnet went on the fridge, holding up Nora's drawing. [warmly] The fridge door is steel too, said Grandpa, and a magnet pulls right through the paper.
- S3649-7: [slowly, warmly] A magnet pulls things made of iron or steel. Magnets can pull, and they can push.

### The shape on the wall (S3654, light-and-shadows)

- S3654-1: [softly] Omar woke up in the night. It was so dark that he could not see his own hand. Then a little light came in from the hall.
- S3654-2: Now he could see shapes, but no colors. His red rug looked gray. [a little scared] And on the wall was a big dark shape with two long arms.
- S3654-3: Omar pulled the blanket up. [calling out] Mom! he called. [a light switch clicking on] Mom came in and turned on the lamp. [relieved] The room was bright, and the rug was red again.
- S3654-4: The dark shape was still there, but now Omar could see what made it. It was his coat on its hook. The hall light had hit the coat, and the coat had blocked it. The dark shape was its shadow.
- S3654-5: Mom held her hand up in front of the lamp. A hand shadow sat on the wall. [playful] She bent two fingers, and the hand turned into a bunny with tall ears. [laughing] Omar laughed and made a dog.
- S3654-6: [quietly] Then Mom turned off both lights, and the shadows went too. No light, no shadows, and no colors either. [sleepy] Omar closed his eyes and slept.
- S3654-7: [slowly, warmly] You see things only when there is light. Where something blocks the light, there is a shadow.

### Priya's rocks (S3659, kinds-of-rocks)

- S3659-1: [a river murmuring] Priya and Grandma walked by the river with a bag, and Priya kept bending down. She found a gray pebble, a flat white rock and a speckled one with pink spots. [a little out of breath] The bag got heavy fast.
- S3659-2: [rocks tumbling onto a table] At home she tipped the rocks onto the table. They were all so different. [wondering] How could she put them in rows?
- S3659-3: First she sorted by color, gray, white and brown. The speckled rock had three colors and fit nowhere, so it got a pile of its own.
- S3659-4: Next she sorted by size, from tiny pebbles up to the one that filled her hand. After that came shape, round ones here and flat ones there. [pleased] Three ways to sort!
- S3659-5: She rubbed a river pebble, smooth as an egg. [curious] Why is it so smooth? she asked. The river did it, said Grandma. Water rolled it against other rocks for years and years, until every bump wore away.
- S3659-6: Priya lined her rocks up on the shelf, smooth ones in front and rough ones behind. [proud] The speckled rock sat in the middle.
- S3659-7: [slowly, warmly] Look at the size of a rock, its shape, its color and how it feels, and you can sort it.

### The garden wall (S3664, rocks-soil-and-water)

- S3664-1: [hopeful] Ben wanted a garden. He pushed a bean seed into the gravel path. [disappointed] Nothing came up. Little rocks are good for a path, said Aunt May, but a seed needs soil.
- S3664-2: So they built a garden bed. [rocks clunking together] They carried flat rocks and stacked them into a low wall. Rocks are good for building, she said, so this wall will last.
- S3664-3: Inside the wall they poured dark soil. It smelled like rain. Ben pushed the bean seeds in, this time where they could grow.
- S3664-4: [water pouring] The soil was dry, so Ben filled the watering can and gave the bed a drink. Seeds need water, said Aunt May. So do we, and so does every plant and animal on the farm.
- S3664-5: Days went by. [delighted] Then one morning a green sprout came up, and then another. The wall held the soil, the soil held the roots, and the water kept them alive.
- S3664-6: Ben sat on the wall and ate a cracker. Even the cracker came from a plant grown in soil, said Aunt May. Rocks, soil and water. [proud] Ben had used all three.
- S3664-7: [slowly, warmly] Rocks to build with, soil to grow in, water to drink. The Earth gives us all three.

### Four coins in the couch (S3669, coins-k)

- S3669-1: Nico pushed his hand down the side of the couch and felt something cold. [excited] A coin! He dug deeper and found three more, so four coins sat in his palm.
- S3669-2: One was brown, one was big and silver, and one was tiny and thin. The last one was in between, with a smooth edge. [coins clinking] Nico lined them up by size, biggest to smallest.
- S3669-3: [confident] The big silver one is the best, he said, because it is the biggest. This tiny one is the worst. [warmly] Grandma looked over and smiled.
- S3669-4: That tiny one is a dime, she said. It is worth ten cents. This smooth one is a nickel, only five cents, even though it is bigger. [surprised] Nico's mouth fell open.
- S3669-5: Grandma named them all. The brown one with the smooth edge was a penny. The big one with ridges around its edge was a quarter, worth the most.
- S3669-6: Nico ran his fingernail around the dime and felt the tiny ridges. Then he felt the smooth nickel. [proud] He could tell them apart with his eyes shut.
- S3669-7: [slowly, warmly] A penny, a nickel, a dime and a quarter. Look at the color, the size and the edge, and you will know each one by name.

### Apples or bananas (S3674, picture-graphs-k)

- S3674-1: [cheerful] At the picnic, Zara set out a bowl of apples and a bowl of bananas. Everyone took one. [curious] Which fruit do we like more? she asked. Nobody knew.
- S3674-2: So Zara made a graph on the checked blanket, one fruit in each square. She laid the apples in one row and the bananas in another, both rows starting at one edge.
- S3674-3: The apple row reached farther, four apples and two bananas. [pleased] We like apples more, said Zara. [a crunchy bite] Then her brother ate an apple, and the row got shorter.
- S3674-4: [thoughtful] If the fruit went away, the graph went away. Zara got her crayons. She drew one apple picture for each apple, even the eaten one, and one banana picture for each banana.
- S3674-5: Now the graph was on paper, and nobody could eat it. Four apple pictures, two banana pictures. The apple row was longer by two, so there were two more apples than bananas.
- S3674-6: Dad counted the whole graph. Four and two make six, he said, six pieces of fruit for six people. [proud] Zara pinned the graph to the cooler.
- S3674-7: [slowly, warmly] Put one thing in each square, or draw one picture for each. Then the longer row has more, and the graph shows it.

### The names on the signs (S3679, people-who-shaped-us)

- S3679-1: [a car humming along] Tomas and his grandmother drove to the city. Navarro Street, said the sign on the corner, and [curious] Tomas asked who Navarro was. A real person, said Grandma, from long ago.
- S3679-2: José Antonio Navarro was born here in Texas. He signed the paper that made Texas its own country. [warmly] Then he spoke up for Tejanos, so they could vote and own land, as the new settlers could.
- S3679-3: [pleased] Later they passed a sign that said Houston, and Tomas read it out loud. Sam Houston was a general, said Grandma. His army won, and Texas was free from Mexico.
- S3679-4: Our capital city is Austin, said Grandma, named for Stephen F. Austin. He brought about three hundred families to build farms and towns, back when Texas was part of Mexico.
- S3679-5: [curious] And was Texas always a state? asked Tomas. No, said Grandma. First it was part of Mexico, next it was its own country, and then it joined the United States. [gently] That took a long time, she said.
- S3679-6: All the way home, Tomas read the signs, [thoughtful] and the names were stories.
- S3679-7: [slowly, warmly] Austin, Navarro and Houston helped shape Texas. That is why we remember their names.

### Hand over heart (S3684, our-pledges)

- S3684-1: On his first day at the new school, the class stood and faced the flag. One girl sat quietly, as her family chose. Eli stood too. [a classroom chanting softly] Then they all said words he did not know, fast, like one long sound.
- S3684-2: [shy] He moved his lips and hoped nobody noticed. One word stuck in his head. [puzzled] It sounded like library. Why would a flag have a library?
- S3684-3: At home he asked Dad, who laughed. [kindly] The word is liberty, he said, and it means being free. The pledge is a promise to stand by our country, with freedom and fairness for all.
- S3684-4: Dad said the pledge slowly and told Eli each word. Allegiance means being loyal, and the Republic is our country. Indivisible means it cannot be split apart, and justice means being fair to everyone.
- S3684-5: Then Dad taught him the Texas pledge, the one that begins Honor the Texas flag. Thee is an old word for you.
- S3684-6: [proud] The next morning Eli stood with his hand over his heart. He said the words slowly, and this time he knew what they meant. Nobody noticed, but Eli did.
- S3684-7: [slowly, warmly] A pledge is a promise said out loud. Know the words, and the promise is yours.

### Where is the red shoe? (S3689, near-far-left-right)

- S3689-1: [hurried] Nia had one red shoe on and one bare foot. The other shoe was somewhere in the house, and the bus was coming. [calling out] Where is it? she called.
- S3689-2: Near the door, said her brother Theo from the couch. [quick footsteps] Nia ran to the door. [disappointed] Near the door was a mat, a plant and a basket, but no shoe.
- S3689-3: Near is not enough, she said. Theo looked up. Under the bench, he said, on the left. Nia looked under the bench, left side. [relieved] There it was, tucked behind a boot.
- S3689-4: Over, under, near, far, left and right, said Theo. The right words can find a shoe. Near and far depend on the place you start from, and I was way over here on the couch.
- S3689-5: [a bus engine rumbling] On the bus, Nia practiced. The driver was in front of her. The window was on her left. Her lunch box was under her seat, and school was still far away.
- S3689-6: The next morning, one red shoe was missing again, and the bus was coming. [pleased] This time she knew exactly where to look.
- S3689-7: [slowly, warmly] Over and under, near and far, left and right. Those words tell where a thing is.

### The map of the backyard (S3694, maps-and-globes)

- S3694-1: [digging in dirt] Jonah buried a toy car in the backyard. Then he could not find it. [sighs] He dug by the fence, the tree and the swing, and it took all day to find.
- S3694-2: [thoughtful] So the next time he buried it, he made a map. He drew the yard from above, like a bird would see it. A circle for the tree, a long box for the fence, a square where the car was buried. In the corner he drew a key for them.
- S3694-3: His sister Mae read the key, looked at the map, walked to the spot and dug. [delighted] Up came the car on the first try. A map works, she said.
- S3694-4: That night Grandpa showed them a globe, a round ball of the whole Earth. Blue for the water, green for the land. [curious] Where is our yard? asked Jonah.
- S3694-5: Too small to see, said Grandpa. He spun the globe and put his finger on Texas. [warmly] Your yard is in there, he said, and your toy car too.
- S3694-6: Jonah hung his map on the wall, and the globe sat on the shelf.
- S3694-7: [slowly, warmly] A map is a drawing of a place from above. A globe is a round model of the whole Earth.

### Two postcards (S3699, land-water-and-weather)

- S3699-1: Ava lived in the hills, where a river ran past limestone cliffs. Her cousin Ravi lived far away by the sea. [excited] One summer each of them visited the other for a week.
- S3699-2: [waves and gulls] At Ravi's house the air smelled like salt. The house stood on tall stilts, so high water could go under it. For dinner they ate fish that Ravi's dad had caught that morning.
- S3699-3: [playful] Ava swam in the waves beside Ravi's dad and got sand in her shoes. Everyone wore sandals and hats. The sun was hot, and the wind never stopped.
- S3699-4: [puzzled] At Ava's house, Ravi stared at the hills and asked where the sea was. We have a river, said Ava, and a swimming hole with cold spring water.
- S3699-5: Ravi climbed a hill and saw the whole town below, with houses built of pale limestone rock. [softly] That night the air was dry and cool, and the stars were bright.
- S3699-6: Different land, different water, different weather, said Ava's mom, so you live in different ways. After that they mailed each other postcards of the hills and the sea.
- S3699-7: [slowly, warmly] Every place has its own land, water and weather, and where you live shapes how you live.

### Two kinds of lights (S3704, families-and-traditions)

- S3704-1: Every winter, Mila's family hung lights on the house and ate tamales on the big night. Mila thought every family did the same.
- S3704-2: Then her friend Shira came over in December. We do not hang lights, said Shira. We light candles for eight nights, one more each night, and we eat potato pancakes.
- S3704-3: [puzzled] Mila frowned. No lights on the house? she asked. Shira shook her head. [quietly] Mila felt a little sorry for her, and then she felt bad about that.
- S3704-4: [a family singing softly] That weekend Mila went to Shira's house, where the whole family stood around the candles and sang. Shira's grandmother told a story from long ago. [warmly] Everyone was together, and everyone was happy.
- S3704-5: [thoughtful] It is like our big night, Mila said on the way home. Different food and different lights, but the same gathering. Her mom nodded. Every family has its own traditions, she said.
- S3704-6: The next week Shira came to Mila's house and helped hang the lights. [laughing] Then she ate four tamales. Next year, said Mila, you bring the candles.
- S3704-7: [slowly, warmly] Families are alike and different. A tradition is something a family does again and again, and it helps us feel we belong.

### The slow night (S3709, tools-that-help)

- S3709-1: [thunder rumbling] The storm came at dinner, and then the lights went out. Owen's tablet went dark. The fridge stopped humming. [hushed] The whole house was quiet in a way he had never heard.
- S3709-2: Dad lit candles and set them on the table. Mom filled a cooler with ice and moved the milk and eggs into it to keep them cold.
- S3709-3: [hopeful] Can I call Grandma? asked Owen. Mom's phone was dead, and there was no way to charge it. Dad shook his head. Tonight is like long ago, he said.
- S3709-4: They played cards by candlelight. [water sloshing in a tub] Owen washed the dinner dishes in a tub of cold water. [sighs] It took a long time.
- S3709-5: [a refrigerator humming to life] In the morning the lights came back on. The fridge hummed, the tablet lit up, and the phone charged. Owen looked at each one in a new way. Every one did a job.
- S3709-6: People lived without these things for a long, long time, said Dad. The job stays the same, and the tool changes. Owen nodded, then he went outside to play. [playful] The tablet could wait.
- S3709-7: [slowly, warmly] A tool is anything people make to do a job better. Without our tools, many things would take much longer.

### The itchy head (S3714, health-helpers)

- S3714-1: Zoe's head itched all through dinner. [scratching] She scratched behind her ear, then the top, then the other ear. Mom put down her fork and looked closely.
- S3714-2: Lice, said Mom, tiny bugs living in your hair. [worried] Zoe's eyes filled up, and she asked if she was dirty. [gently] No, said Mom. Lice crawl onto clean heads too.
- S3714-3: Mom called the nurse at the clinic, who told her just what to do. A special shampoo, then a fine comb through every bit of hair, slow and careful. [humming a tune] It took a while, so they sang.
- S3714-4: [calmly] Then Mom washed the pillowcase and the brush. [gently] Lice crawl from one head to another when heads touch, she said. So for now, keep your head a little apart when you play.
- S3714-5: A week later the nurse checked again. [cheerful] All clear, she said, and Zoe grinned. The nurse knew all about lice because that was her job.
- S3714-6: At school Zoe told her friend Ben, who had lice once too. Nobody was dirty, and nobody was in trouble. [matter of fact] Just bugs, and bugs can be combed out.
- S3714-7: [slowly, warmly] Ask a parent, a teacher, a doctor or a nurse about your body. Having lice does not mean you are dirty.

### The cookie that stayed in the bag (S3719, portions-and-allergies)

- S3719-1: Jamal had two cookies in his lunch, and Lila had none, so he held one out. [quietly] Lila shook her head and said she could not, because it might have peanuts.
- S3719-2: Peanuts can make me very sick, said Lila. My lips puff up and it gets hard to breathe. Jamal put the cookie back in the bag. [thoughtful] He had not known.
- S3719-3: Ms. Reyes said the rule to the class. Nobody shares food, and nobody trades snacks, so every friend stays safe. Then we wash our hands, so crumbs do not travel.
- S3719-4: [water running] After lunch Jamal washed with soap and sat on his own side. Keeping Lila safe was his job too, and an easy one.
- S3719-5: One day a crumb got on the table anyway, and itchy bumps came up on Lila's hand. [quick footsteps] Jamal ran to tell Ms. Reyes. [relieved] The nurse came, and Lila was fine.
- S3719-6: Lila does not want to be sick, said Ms. Reyes, so her allergy is not silly, and it is not a choice. Jamal nodded. He did not think it was silly at all.
- S3719-7: [slowly, warmly] We never share food at school, and we never trade snacks. If a friend swells or breathes hard, tell a grown-up right away.

### We have no pond (S5955, bugs-that-bite)

- S5955-1: [grumpy] Every evening that week, mosquitoes found Dulce on the back steps. She had three itchy bumps on one ankle.
- S5955-2: [in a slow, gravelly voice] A mosquito lays its eggs near still water, said her uncle Gustav. [puzzled] I do not see how they got here, because we have no pond.
- S5955-3: [determined] Dulce went to look anyway. She walked all along the fence, hunting for a pond that somebody had missed. [pause] [surprised] On her way back, her foot bumped her own red wagon. It had sat out in the rain all week. Water sloshed inside it.
- S5955-4: [in a sharp little voice, excited] Uncle Gustav, a pond does not have to be big! said Dulce. I left one right here. [calmly] Then she found three more. Rain stood in her sand bucket, in the dog's old bowl and in the dish under the fern.
- S5955-5: [cheerful] They poured out all four together, and the water ran away into the grass. Dulce turned her bucket upside down, so it would stay dry.
- S5955-6: [in a slow, gravelly voice] Same time next week? asked Uncle Gustav. [in a sharp little voice] Every week, said Dulce. I am closing all my ponds.
- S5955-7: [slowly, warmly] Once a week, pour the water out with a grown-up. Then the baby mosquitoes have no place to grow.

### A carrot for a knee (S5960, what-food-gives-you)

- S5960-1: [softly] Hanako's big brother Daichi had scraped his knee on the gravel. Mom washed it and put on a bandage. [determined] Hanako wanted to help too.
- S5960-2: [in a quick, proud voice] Vitamin C helps a cut heal, she said, and an orange has it! [calmly] She ran to the fruit bowl. [disappointed] It held two bananas and no orange at all.
- S5960-3: [calmly] So she looked for the next best thing, a food that was orange. She brought Daichi a carrot. [in a slow, teasing voice] A carrot has vitamin A, said Daichi, and that helps my eyes see. My eyes are fine, Hanako, and it is my knee that hurts.
- S5960-4: [pause] [thoughtful] Hanako frowned at the carrot. A carrot was orange, and an orange was orange, and still they did not bring the same helper. [in a quick, proud voice, slowly] The color was never the helper, she said. So a food of any color could have vitamin C!
- S5960-5: [excited] Hanako knew two more, strawberries and broccoli. Mom helped her wash them, and Hanako carried both to the couch on one plate.
- S5960-6: [in a slow, teasing voice] Broccoli and strawberries on one plate, together? asked Daichi. [in a quick, proud voice] Eat up, said Hanako, because your knee is waiting.
- S5960-7: [slowly, warmly] No one food has every helper. Another food can often bring the same helper.

### Are we eating, or playing? (S5965, how-much-how-sweet)

- S5965-1: [cheerful] Ilse was serving supper while Dad stirred the beans. [in a big, cheerful voice] One portion of rice on each plate, please, said Dad.
- S5965-2: [calmly] Ilse could not remember how much rice one portion was, so she guessed. A big scoop seemed right. [dismayed] After two plates the pot was empty, and two plates were still bare.
- S5965-3: [calmly] So she pushed the rice back and tried tiny scoops. [amused] Now each plate had one small white bump, no bigger than a thumb.
- S5965-4: [pause] [thoughtful] Ilse looked around the kitchen for help. Her tennis ball sat by the back door, next to her racket. [in a high, quick voice, excited] I know this one! said Ilse. A portion of rice is about as big as a tennis ball.
- S5965-5: [calmly] Ilse held the ball beside each plate and shaped four round hills to match. She made her own hill a bit smaller. [in a high, quick voice] These sizes are for a grown-up, she said, and I may need less.
- S5965-6: [surprised] Dad turned around and saw a tennis ball in her hand. [in a big, cheerful voice] Are we eating, or playing? he asked. [in a high, quick voice] Measuring, said Ilse. Your chicken is next, so I need the deck of cards.
- S5965-7: [slowly, warmly] How much is one portion? You can check with a thing you know.

### The cap that rolled away (S5970, warm-up-cool-down)

- S5970-1: [excited] Maceo beat his cousins in the first race to the big oak. [calmly] He stopped all at once and dropped flat on the grass.
- S5970-2: [uneasy] His heart banged like a drum, and the sky seemed to tip. [in a thin, puffing voice] Grandma, I feel dizzy, he called. [gently] Grandma sat beside him with his water until the feeling passed. [in a calm, sandy voice] A fast heart is fine when you play hard, she said, but dizzy means stop.
- S5970-3: [cheerful] When he felt well again, Grandma said he could run, and he won the second race too. This time the wind rolled his cap far down the field. [grumpy] He had to walk and walk after it.
- S5970-4: [pause] [surprised] When he picked the cap up, the sky was not tipping. He put a hand on his chest, and his heart was going soft and slow.
- S5970-5: [in a thin, puffing voice, slowly] The walk did that, said Maceo. My heart came down a little at a time, like walking down the stairs.
- S5970-6: [playful] After the third race, he threw his cap down the field on purpose and strolled after it. [amused] His cousins looked at one another, and then four more caps went flying.
- S5970-7: [slowly, warmly] After the hard part, walk. Your heart is slowing down, a little at a time. That is why we cool down.

### Ruby and the phone (S3724, emergencies-and-helmets)

- S3724-1: Ruby and Grandpa were building a tower when Grandpa stood up too fast. [a thud] He slipped, fell hard and could not get up. [pained] My leg, he said, and his face went white.
- S3724-2: [tense] Ruby's heart banged. No other grown-up was home. Then the words from school came back to her. Tell a grown-up, and if no grown-up can help, call 911.
- S3724-3: She took Grandpa's phone and pressed 9, 1, 1. [calm, steady] A calm voice asked what was wrong. My name is Ruby, she said, and my grandpa fell and hurt his leg. Then she said the street and the house number.
- S3724-4: Stay on the phone, said the voice, and Ruby did. She held Grandpa's hand. [a siren far off, coming closer] Soon a siren came up the street, and two helpers knocked.
- S3724-5: They wrapped Grandpa's leg and lifted him onto a bed with wheels. One of them sat with Ruby until Mom came home. [warmly] You did everything right, she said.
- S3724-6: [warmly] Grandpa came home with a cast and a story. Ruby wore her helmet every ride after that, strap snug.
- S3724-7: [slowly, warmly] When someone is badly hurt, tell a grown-up or call 911. Say your name, what happened and where you are, and stay on the phone.

### No thank you (S3729, my-space-and-my-no)

- S3729-1: Nadia's dad had a friend over, a big man. [booming, friendly] Come give me a hug, he said, arms wide. [small, unsure] Nadia did not want to. She hid behind the couch.
- S3729-2: Dad saw her face. [gently] She gets to choose, said Dad, and his friend put his arms down and waved instead. Nadia waved back. That felt right.
- S3729-3: That night Dad explained. Your body is yours, and the space around you is yours too, like a bubble. People ask before a hug, and you can say no, even to someone you know.
- S3729-4: At school a boy named Theo kept poking Nadia's arm. [firm] Stop, she said, in her strong voice. He poked again, so Nadia walked away and told her teacher.
- S3729-5: Telling was not tattling, said her teacher. Telling is how you get help. [proud] Nadia felt tall. Her no was strong, and her telling had worked.
- S3729-6: On the way home she told Dad. If anyone ever makes you feel wrong or scared, you tell me, he said. If I am not there, tell another grown-up, and keep telling until someone helps.
- S3729-7: [slowly, warmly] Your body is yours, and your space is yours. Say a strong no, walk away, and tell a trusted adult.

### The bystander (S3734, about-bullying)

- S3734-1: Every morning at the bus stop, a big kid named Cole threw Isaac's hat in the bushes. [children laughing] The other kids laughed. [quietly] On Monday, Felix laughed too.
- S3734-2: [a bus rumbling] On the bus Felix felt bad in his stomach. Isaac sat alone, with leaves in his hair. Felix had not thrown the hat, but he had laughed, and laughing made it worse.
- S3734-3: That night he told his mom. You were a bystander, she said. A bystander sees it happen, and a bystander gets to choose. You can laugh, or you can help.
- S3734-4: On Tuesday, Cole reached for the hat. Felix stepped next to Isaac. [firm] Stop, he said, in a strong voice. Then he told the bus driver, who had a word with Cole.
- S3734-5: The hat stayed on Isaac's head after that, and Isaac saved Felix a seat. [thoughtful] Telling the driver was not tattling. Someone was being hurt, and Felix had gotten help.
- S3734-6: Felix still felt bad about Monday. [warmly] But Tuesday was better, and Wednesday better still. Now Isaac and Felix walked to the bus stop together, and nobody grabbed anything.
- S3734-7: [slowly, warmly] Bullying is being mean on purpose, over and over. A bystander can say stop, stand with the person, and get a grown-up.

### The name tag (S3739, safe-play-and-my-address)

- S3739-1: [a busy crowd murmuring] The market was loud and full of legs. Gabi looked up from the apples, and Mom was gone. [worried] No Mom anywhere.
- S3739-2: Her heart went fast. She wanted to run and look, but Mom had said to stay still and find a helper. So she stood by the apples and looked for a name tag.
- S3739-3: A worker in a green apron came by, and her name tag said Rosa. Gabi tugged her apron and said she had lost her mom. [kindly] Rosa knelt down and asked if Gabi knew her address.
- S3739-4: Gabi did. [steady, clear] She said the number, then the street, then the town, the way she had practiced. Then she said Mom's phone number too, all the numbers in a row.
- S3739-5: Rosa called from the front desk. [quick footsteps] Two minutes later Mom came running, and the hug went on and on. Rosa gave Gabi a sticker for being brave.
- S3739-6: On the way home Mom made her say the address again, just to hear it. Gabi said it perfectly, and then asked for another sticker. [laughing] No, said Mom, laughing, but you can have ice cream.
- S3739-7: [slowly, warmly] Your address is private. Tell it to a helper or a grown-up your family trusts, never to someone online.

### The purple candy (S3744, medicines-and-harmful-things)

- S3744-1: Noah went to get Grandma's glasses from her purse. In it was a bag of shiny purple things, and they looked like candy. His hand went out, [a pause] and then he stopped.
- S3744-2: Never eat something you find, his teacher had said. Ask a grown-up first. Noah did not touch them, and he went to get Grandma.
- S3744-3: [surprised] Grandma's eyes went wide. Those are not candy, she said, those are my heart pills. One of those could make a little boy very sick.
- S3744-4: She hugged him hard and locked the bag in a box on a high shelf. Medicine only comes from a grown-up, she said, the right amount at the right time.
- S3744-5: Later, Noah's cousin Max held out a can at the park. Just a sip, Max said. It smelled sour and strong. [firm] No, said Noah, in his strong voice, and he went and told his dad.
- S3744-6: [proud] Dad was proud. Beer is for grown-ups, he said, and even for grown-ups too much is bad. You did the right thing twice today. Noah thought about the pills and the can, and he agreed.
- S3744-7: [slowly, warmly] Medicine comes only from a grown-up. Alcohol, tobacco and drugs are not for kids. Say no, walk away, and tell.

### The dragon with two names (S3749, someone-made-it)

- S3749-1: Cora drew a dragon on the class tablet, green with purple wings, the best thing she ever made. Then she went to wash her hands.
- S3749-2: When she came back, Dev was showing the teacher the tablet. [proud] Look what I drew, he said. [surprised] It was her dragon, every scale, with his name under it.
- S3749-3: [upset] Cora's face went hot, and she said the dragon was hers, because she had made it. [quietly] Dev looked at his shoes and said he had copied it.
- S3749-4: Miss Lin sat them down. Every picture on a screen was made by someone, she said, and it belongs to that person. Cora is the owner, so you ask her, and you say she made it.
- S3749-5: Dev took a breath. [steady] Cora drew it, he told the class, and I copied it without asking. Cora's face cooled. You can use it, she said, if my name goes on.
- S3749-6: So the dragon got two lines under it. Drawn by Cora. Copied by Dev, with her okay. [warmly] The next day they drew a new one together, both names on it.
- S3749-7: [slowly, warmly] Every picture, song and game on a screen was made by someone and belongs to them. Ask, and say who made it.

### How tall is a giraffe? (S3754, what-is-data)

- S3754-1: What is your favorite pet? Miss Lin asked the class. [children calling out] Each kid said one, and she made a mark beside a dog, a cat or a fish.
- S3754-2: The dog row had nine marks, the cat row six, the fish row two. That is data, said Miss Lin, facts we collected by asking. Now we can see it.
- S3754-3: [curious] Ezra had a different question, how tall a giraffe is. Nobody knew, so Miss Lin held up the class tablet. A device can search for facts and bring them back, she said.
- S3754-4: The first answer said thirty feet, taller than the school. [puzzled] Miss Lin frowned and found a second page. It said about sixteen to eighteen feet, as tall as a two-story house.
- S3754-5: Two answers, said Miss Lin. A device brings back what it finds, right or wrong, so we check. [satisfied] A third page, from a zoo, agreed with the second.
- S3754-6: Ezra drew a giraffe next to a house. [playful] Then he asked how tall an elephant is, and Miss Lin handed him the tablet to search together.
- S3754-7: [slowly, warmly] Data is what you collect by counting, measuring or asking. A device can search for it, and a grown-up helps you check.

### The extra O (S3759, keys-and-saving)

- S3759-1: Juno sat at the class computer for the first time, nose close to the screen. [kindly] Feet flat, said Miss Oak, and sit up tall, an arm away.
- S3759-2: [keys clicking] Juno found the J, the U, the N and the O. Then her finger slipped, and the O came twice. JUNOO, said the screen.
- S3759-3: Backspace, said Miss Oak, pointing to the key with the arrow. Juno pressed it once, and the extra O vanished.
- S3759-4: Next she typed a whole sentence, and the screen said IAMJUNO, all squashed. The space bar, said Miss Oak, the long one. Juno tried again, with a press after each word.
- S3759-5: Now save it, said Miss Oak, so it is still here tomorrow. Juno tapped the save picture. [a printer humming] Then she tapped print, and the printer hummed and pushed out a page with her name on it.
- S3759-6: [proud] Juno held the paper up. I AM JUNO, with two spaces and no extra O. Her feet were still flat and her back still tall. Twenty minutes, said Miss Oak, so look out the window.
- S3759-7: [slowly, warmly] Backspace erases a letter, and the space bar makes a space between words. Save your work, so it is there when you come back. Sit up tall.

### The tipping bowl (S3764, ask-plan-build)

- S3764-1: [water sloshing] Pepper the hamster tipped his water bowl again, and the shavings went soggy. [sighing] Milo mopped it up and asked why it tipped every day.
- S3764-2: [curious] They watched. Pepper climbed the edge of the bowl to drink, and over it went. So the question was what could hold it still.
- S3764-3: Ideas, said Miss Oak, and no idea is silly yet. A heavier bowl, a box around it, tape, a tiny ladder. [children laughing] The class laughed, then thought.
- S3764-4: [calmly] Milo drew the plan in four boxes. Cut a ring, smooth the edge, glue it down, set the bowl in. [in a small, sure voice] A plastic ring, said Milo, because cardboard gets wet and soft.
- S3764-5: [calmly] Miss Oak cut the plastic, and they built it and tested it. [a small crash] Pepper climbed the ring, and over went both. [disappointed] Milo's face fell. [firm, kind] Not a failure, said Miss Oak, so what does the test show you?
- S3764-6: [pause] [in a small, sure voice] The ring is too tall, said Milo. [hopeful] So Miss Oak cut it lower, and Pepper could drink from the ground. Test two, and the bowl stayed. [warmly] Pepper drank and slept in dry shavings.
- S3764-7: [slowly, warmly] Ask, brainstorm, draw the plan, build it with a grown-up and test it. A failed test is information, because the test shows you what to change.

### Napkin, melon, cup (S5980, steps-that-come-back)

- S5980-1: [cheerful] Five cousins sat on the porch steps, and Margot was in charge of the snack. Each cousin got a napkin, a slice of melon and a cup of water.
- S5980-2: [calmly] Her little brother Lucian wanted to help, so Margot told him every step. [in a brisk, bright voice] Napkin, melon, cup, napkin, melon, cup, napkin, melon, she began.
- S5980-3: [worried] By the fourth cousin, she had lost her place. [amused] One cousin held two cups, and little Erika at the end had only a napkin.
- S5980-4: [pause] [thoughtful] Margot stopped and listened to her own words. [in a brisk, bright voice, slowly] It is the same three steps, she said, and they come back again and again. I only have to say them once!
- S5980-5: [calmly] She put the snack back on the tray to start over. Then she drew a napkin, a slice and a cup on a paper bag, inside one ring. Under the ring went five dots, one for each cousin. [cheerful] Lucian did the three steps and crossed off a dot, five times over.
- S5980-6: [surprised] Then Grandpa came up the walk and sat down on the bottom step. [in a small, growly voice] Uh-oh, said Lucian. [in a brisk, bright voice] Easy, said Margot, and she added one more dot.
- S5980-7: [slowly, warmly] Put the steps that come back in a loop, and use dots to tell how many times.

### The lantern under the bed (S5985, a-town-before-and-after)

- S5985-1: [calmly] Long ago, on a farm in the Texas Hill Country, new wires had reached the house. Tonight the electric light would come on.
- S5985-2: [worried] Elias did not want it. He loved his evenings as they were, with the cows, then supper, then Papa's stories by lantern. [uneasy] A new light would surely change all of it, so he hid the lantern under his bed.
- S5985-3: [calmly] At dusk, Mama turned on the light. [surprised] Click! The kitchen was as bright as noon, and Elias had to blink.
- S5985-4: [pause] [calmly] Then he waited for everything to change. The cows still had to be milked, and he carried the pail beside Papa. They all sat down to supper together, in their same three chairs. [amused] Papa told the story about the mule again.
- S5985-5: [in a thin, clear voice, slowly] It only changed how well I can see you, said Elias. The cows, the supper and the mule are all still here!
- S5985-6: [warmly] Elias fetched the lantern from under his bed and set it back on its shelf. [in a deep, slow voice] Good, said Papa. I was looking for that.
- S5985-7: [slowly, warmly] By lantern or by electric light, they take care of cows, and they eat supper together. A new tool never changes everything.

### No, the bird! (S5990, ask-count-and-search)

- S5990-1: [cheerful] Javier was making a page about his favorite bird, the crane. He sat down at the tablet with his grandma to find a picture.
- S5990-2: [calmly] Javier typed the word crane, and pages came back. [surprised] The ones on top all showed a tall yellow machine that lifted steel for a building.
- S5990-3: [in a loud, sure voice] No, the bird! Javier told the tablet. [calmly] He typed crane again, slowly this time, and he pressed the keys harder. [disappointed] Back came the very same machines.
- S5990-4: [in a loud, sure voice, grumpy] It knows what I want, he said, and it is being silly. [in a soft, dry voice] Does it know? asked Grandma. What did you give it?
- S5990-5: [pause] [thoughtful] Javier looked at the little box on the screen. One word sat in it, and that was all. [in a loud, sure voice, slowly] It cannot see inside my head, he said. It only gets the words I type, and crane means two things!
- S5990-6: [determined] So he typed crane bird, and this time every page that came back showed his bird. [playful] Now Grandma wanted the tall yellow machine back. [in a soft, dry voice] Find my crane, she said. [calmly] Javier grinned and typed crane machine.
- S5990-7: [slowly, warmly] When a word means two things, one more word tells the search which one you want.

### Not now (S5995, kind-when-you-type)

- S5995-1: [cheerful] Mariana was eating noodles when Mom's tablet chimed. It was her cousin Flavia. Come and see my new kitten! wrote Flavia.
- S5995-2: [calmly] Mariana's fingers were sticky, and supper was not done. She typed two quick words with one clean finger. Not now. [warmly] Then she smiled and went back to her noodles.
- S5995-3: [calmly] After supper she waited for Flavia to write again. [uneasy] The tablet stayed quiet. [in a soft, quick voice, worried] Flavia is mad at me, said Mariana, and I was nice! [in a calm, even voice] Read me what you sent, said Mom.
- S5995-4: [pause] [calmly] Mariana read the two words out loud, flat, the way the screen showed them. [surprised] They sounded like a door shutting.
- S5995-5: [in a soft, quick voice, slowly] I was smiling when I typed it, said Mariana, but my smile did not go through. She only got the words! [determined] So this time she typed all of what she meant. I was eating supper. I want to see your kitten so much! Can I come tomorrow?
- S5995-6: [delighted] The tablet chimed before she could set it down. Yes, yes, yes, wrote Flavia. The kitten is asleep in my shoe.
- S5995-7: [slowly, warmly] The screen shows no smile, and it makes no happy voice. So say all of what you mean.

### A dog with five legs (S6000, make-it-and-save-it)

- S6000-1: [excited] Grandma's birthday breakfast was in ten minutes. [calmly] Last week, Gerard had drawn her a cake on the tablet and saved it.
- S6000-2: [calmly] Now he opened his folder with Dad. [worried] Five little pages looked back at him. Their names were untitled, untitled 2, my thing, new page and new new page.
- S6000-3: [determined] Gerard opened untitled, and it was a blue scribble. Next he opened my thing, and it was a dog with five legs. [rushed] Grandma's slippers were already on the stairs.
- S6000-4: [pause] [in a tight, hurried voice] These names could be anything at all! said Gerard. I named them, and even I do not know what is inside.
- S6000-5: [relieved] The cake was hiding in new new page, the very last one. Dad showed him where to press, and Gerard gave it a better name, cake for Grandma. [playful] Then he named the others blue scribble, rain, nothing yet and dog with five legs.
- S6000-6: [warmly] Grandma loved her cake. [in a creaky, merry voice] But what is this one? she asked, with her finger on the list. I must see a dog with five legs.
- S6000-7: [slowly, warmly] Untitled and new new page? Names like those could be anything at all. A good name tells what is inside.

### Bumps on the B (S3769, tracing-bump-capitals)

- S3769-1: Bastian drew a B for his name tag, and it came out backward. [puzzled] The bumps stuck out to the left, and the line was on the right. It looked like a B in a mirror.
- S3769-2: Grandpa sat down beside him. [kindly] Draw the line first, he said, straight down, then go back to the top. Bastian drew the line and went back to the top dot.
- S3769-3: Now a bump, said Grandpa, out to the right and back in to the line. Bastian swung out and came back, a small bump on top, then a bigger one below.
- S3769-4: [pleased] There was his B, bumps on the right. D is one big bump, said Grandpa, P is one bump, and R is P with a leg. Bastian drew all four in a row.
- S3769-5: Which side do the bumps go on? asked Grandpa. The right, said Bastian, the same side as my right hand.
- S3769-6: The name tag got a new B, bumps out front. [proud] Bastian wore it to school, and nobody saw a mirror.
- S3769-7: [slowly, warmly] A line down first, then the bumps on the right. D has one big bump, P has one, B has two, and R is P with a leg.

### The snake letter (S3774, tracing-curve-capitals)

- S3774-1: Suki could trace every letter with straight lines. Then came S, and her finger kept making corners. [frustrated] Her S looked like a lightning bolt.
- S3774-2: An S has no corners, said her dad. It winds the way a snake does. [sand scraping] They went outside to the sandbox, and he drew a snake trail with a stick.
- S3774-3: Suki took the stick and followed the trail, slow where it bent. [slowly] Around to the left, then around to the right. No corners at all.
- S3774-4: Back inside, she traced S on the tablet the same way, slow where it bent. The corners were gone. She did it five times, just to feel it.
- S3774-5: Then came the others. G went around and made a little line in. U curved around the bottom. J curled at the end, and Q was an O with a tail.
- S3774-6: That night Suki drew a whole snake out of S shapes, winding across the page. Every bend was smooth. [warmly] Her dad hung it on the fridge.
- S3774-7: [slowly, warmly] A curve has no corners. Keep your finger moving, and slow down where the line bends.

### Small o and its cousins (S3779, tracing-small-circles)

- S3779-1: Dario liked small o. It was just a circle, around to the left and back to the dot. The other small letters looked harder.
- S3779-2: [marker squeaking] Watch this, said Miss Fox, and she drew a small o with a short line on its right. Now it is small a, she said, and Dario blinked, because it was o with one line.
- S3779-3: She drew another o and gave it a tall line, up high. That is d, she said. Then an o with a line that went down past the bottom and curled left. That is g.
- S3779-4: And q, said Miss Fox, is an o with a line past the bottom and a little flick. Every one starts with a little circle, like small o. [gently] Start it on the right side, where the line will go.
- S3779-5: [playful] Dario drew a row of circles. Then he added a short line, a tall line, a curl and a flick. The circles turned into a, d, g and q.
- S3779-6: [proud] They are cousins, said Dario, and he wrote the whole family across his page.
- S3779-7: [slowly, warmly] Small a, d, g and q all start with a little circle. Then comes the line, short, tall, curling or with a flick.

### The bump on the right (S3784, tracing-small-bumps)

- S3784-1: Imani wrote her p with the bump on the left. Now it looked like q, and the word pig looked like qig. [giggling] Her friend giggled.
- S3784-2: Miss Fox leaned over. The bump goes on the right, she said, for b and for p. Then look at the line. In b the line reaches up high.
- S3784-3: In p the line reaches down low, under the floor. Imani drew a tall line and a bump, and there was b. She drew a low line and a bump, and there was p.
- S3784-4: Small e is different, said Miss Fox. Start with a short line across the middle. Then go up and around to the left, and stop near the bottom.
- S3784-5: And f curls over at the top, comes down, and gets a short line across. Imani drew an e and an f, and then she drew them again, because they felt good.
- S3784-6: [proud] She fixed her pig, with the bump on the right. Then she wrote bed. For b the tall line came first, and for d the little circle came first.
- S3784-7: [slowly, warmly] The bump goes on the right. Look at the line, up high for b and down low for p.

### The last three (S3789, tracing-small-curls)

- S3789-1: The letter wall had a card for every letter, big and small. Wren had traced most of them. Nine small cards were still empty. This week had three of them, s, j and y.
- S3789-2: Small s was easy once she thought of big S. [slowly] Around to the left, around to the right, winding the way a snake does, only smaller.
- S3789-3: Small j was small i with a tail. A line down past the bottom, curling to the left, then a dot on top. Wren drew the dot last and smiled.
- S3789-4: Small y took two tries. A short slant down, then a long slant that came down to meet it and kept going below the line. [pleased] On the second try, the slants met in the right spot.
- S3789-5: Miss Fox handed her three cards. Wren drew s, j and y, one on each, and pinned each one in its own place on the wall.
- S3789-6: [proud] Now every big letter had its card, and twenty small letters did too. Six small cards were still to come. Wren walked along the wall and read every one.
- S3789-7: [slowly, warmly] Now you can trace every big letter and twenty small ones. Start at the dot and follow the arrow.

### Red balls, blue balls (S95, red-and-blue)

- S95-1: [cheerful] Mia had a bucket of red balls, red like a strawberry. [playful] Sam had a bucket of blue balls, blue like the sky.
- S95-2: [excited] They tipped both buckets out on the grass, and the balls rolled together into one jumble.
- S95-3: [warmly] Time to tidy up, said Mia's mom. [puzzled] Mia looked at the jumble and scratched her head. Which balls are mine? she asked.
- S95-4: [thoughtful] She picked up one ball and felt it, and then another. [slowly] They were the same size and the same shape, and they felt the same.
- S95-5: [gently] Colors help us tell things apart, said Mia's mom. [curious] Mia looked again, [delighted] and she grinned. Mine are the red ones! she said.
- S95-6: [proud] Mia put the red ones together in her bucket, and Sam put the blue ones together in his.
- S95-7: [slowly, warmly] Red and blue are colors. Colors help us tell things apart and sort them into groups.

### One small bed (S98, big-and-small)

- S98-1: [playful] Max was a big dog, long and tall. [slowly] When he lay down, he filled the big rug from end to end.
- S98-2: [cheerful] Bean was a small dog, short and little. [curious] When the two dogs stood side by side, Max's head reached much higher than Bean's.
- S98-3: [curious] There was one bed, and it was a small bed. [playful] Both dogs wanted it.
- S98-4: [playful] Max tried it first. [straining] His nose was at one end, but his tail reached far past the other end. [laughs] His legs hung off too, and he did not fit.
- S98-5: [softly] Bean tried it. She curled up until her nose touched her tail, and she fit with room left over. [pleased] Just right.
- S98-6: [sighs] Max sighed and lay down on the big rug, and both dogs fell asleep.
- S98-7: [slowly, warmly] Bigger things take up more room. Taller things reach higher, and longer things reach farther.

### Splash (S101, one-and-two)

- S101-1: [softly] Nell sat on a bench by the pond with Grandpa. [gently] One duck swam on the still water, all by itself.
- S101-2: [warmly] Grandpa picked up a stick and drew a 1 in the dirt. One duck, he said. [slowly] This is how we write one.
- S101-3: [water splashing] Splash! [surprised] Another duck came down from the sky and landed beside the first one. [delighted] Now there was one duck, and one more.
- S101-4: [playful] The ducks swam round and round each other, and Nell tried to count them. [rushed] One, two, one, two, one, two, she counted, [amused] and she could not stop!
- S101-5: [gently] Grandpa smiled. Point to each duck as you count it, he said.
- S101-6: [carefully] Nell pointed at one duck and then the other, [slowly, counting] one, two. [warmly] The last number you say tells how many, said Grandpa. [delighted] Two ducks! said Nell.
- S101-7: [proud] Grandpa made a 2 beside the 1. This is how we write two, he said.
- S101-8: [slowly, warmly] One, then two. The last number you count tells how many.

### May I, Please? (S104, please-and-thank-you)

- S104-1: [politely] May I have some paper, please? Gus asked his teacher, Miss Hazel. [warmly] She gave him a big sheet, and he said thank you.
- S104-2: [cheerful] Gus drew a big fire truck. [thoughtful] He needed the red crayon, but it was in Mira's hand.
- S104-3: [rushed] Gus reached over and grabbed it. [loudly] Mine! he said.
- S104-4: [sadly] Mira's face crumpled, and her lip shook. [softly] She was not done with it yet.
- S104-5: [thoughtful] Gus looked at her sad face, and his tummy felt funny. [softly] He gave the crayon back.
- S104-6: [gently] Then he tried again. [kindly] Mira, when you are done, may I have the red crayon, please?
- S104-7: [warm] Mira smiled and drew one more line. Here you go, she said. [happy] Thank you! said Gus.
- S104-8: [slowly, warmly] Say please when you ask, and say thank you when you get something. Kind words make friends glad.

### The big boom (S3882, four-feelings)

- S3882-1: [softly] Nia was snug in bed with her teddy when the window lit up with a flash.
- S3882-2: [distant thunder rumbling] Boom! [nervously] The thunder rumbled far away, and Nia's heart beat fast. [quickly] She pulled the blanket over her head.
- S3882-3: [hushed] Under the blanket it was dark, and the scared feeling grew bigger and bigger. [whispers] Nia did not say a word.
- S3882-4: [thoughtful] Then Nia remembered what Dad always said. [gently] Feelings have names, like happy, sad, mad or scared. Say your feeling's name, and when it is big, call me.
- S3882-5: [brave] Nia peeked out and called, Dad, I feel scared! [warmly] Dad came right away and sat on her bed to give her a big, warm hug. It is okay to feel scared, he said.
- S3882-6: [calm] Let's take a slow breath together, said Dad. [slowly] Pretend to smell a flower. [inhales] Nia breathed in slowly. Now pretend to blow out a birthday candle, said Dad. [exhales] Nia breathed out slowly.
- S3882-7: [relieved] They did it again, and again. [softly] The storm still rumbled far away, but Nia's heart slowed down, and the scared feeling got smaller.
- S3882-8: [slowly, warmly] Happy, sad, mad or scared, every feeling is okay. Say its name, and when it is big, take a slow breath with your grown-up.

### One ball, two friends (S3886, help-a-friend)

- S3886-1: [cheerful] Owen and Tess both wanted the red ball at playtime. [rushed] Owen grabbed one side, and Tess grabbed the other.
- S3886-2: [loudly] Mine! said Owen. Mine! said Tess. [straining] They pulled and pulled, and the ball slipped away.
- S3886-3: [thud] Bump! Tess fell on the grass. [sadly] Her mouth turned down, and a tear rolled down her cheek.
- S3886-4: [hesitant] Owen wanted to grab the ball and run off to play. [softly] But then he looked at Tess's face. [concerned] She looked sad, and a little scared.
- S3886-5: [gently] So Owen knelt down beside her on the grass. Are you okay? he asked. [sniffles] Tess shook her head. My hand hurts, she said, and held it up to show him.
- S3886-6: [urgently] Owen ran to get Miss Rae, their teacher. [breathless] We both pulled, and Tess fell, he said. Her hand hurts.
- S3886-7: [kindly] Miss Rae saw it was a little sore. [gently] Can I hug you? she asked. Tess nodded. [warmly] When a friend is hurt, or you start to fight, get a grown-up, Miss Rae told them.
- S3886-8: [cheerful] Then she helped them take turns with the ball, Tess first and Owen next. [happy] Soon both friends were smiling.
- S3886-9: [slowly, warmly] When a friend looks sad, ask, are you okay? When a friend is hurt, or you start to fight, get a grown-up.

### Arlo's turn (S3899, join-in-play)

- S3899-1: [cheerful] At playtime, Esme and Jude were building a tower of blocks on the rug. [eager] Arlo wanted to play too.
- S3899-2: [rushed] So he ran over and grabbed a big blue block from their pile. [indignant] Hey, that's ours! said Esme, and she took it back.
- S3899-3: [frustrated] Arlo's face felt hot. He wanted to knock their tower down. [calmly] But his teacher, Mr. Beto, sat down beside him on the rug.
- S3899-4: [softly] Watch first, Mr. Beto said softly. See what they are playing, and then ask. [quietly] So Arlo sat still and watched.
- S3899-5: [thoughtful] Esme set a block on top, and then Jude set one on top. [noticing] Arlo saw that they were taking turns, and they wanted to make the tower tall.
- S3899-6: [hopeful] Arlo found a block in the box by his feet. [shyly] Can I play too? he asked. I have a block for your tower.
- S3899-7: [warmly] Esme looked over at Jude, and Jude gave a big nod. [happy] Yes, you can go right after me, he said.
- S3899-8: [playful] Esme, then Jude, then Arlo. [blocks clicking] Click, click went the blocks, [excited] and the tower grew taller and taller until all three of them cheered.
- S3899-9: [slowly, warmly] When you want to play, watch first, then ask, can I play too?

### Coat, then door (S3919, two-steps)

- S3919-1: [cheerful] It was a cold morning, and Grandma was coming soon. [in a calm, friendly dad voice, clearly] Get your coat, and then go to the door, said Dad.
- S3919-2: [eagerly] Arun ran and got his coat. [curious] But on the way to the door, he saw his toy train and sat down to play.
- S3919-3: [playful] Choo, choo, went the train, around and around the rug, and Arun forgot all about the door.
- S3919-4: [in a calm, friendly dad voice, calling] Arun, called Dad, what was the second step? [puzzled] Arun looked at the coat in his hands. He did not know.
- S3919-5: [pause] [in a calm, friendly dad voice, gently] Listen to both steps before you start, said Dad, and say them to yourself. [in a calm, friendly dad voice, slowly] Coat, door.
- S3919-6: [proudly] So Arun said them out loud, [in a small, bright voice, proudly] coat, door! [quickly] He put on his coat, and then he ran to the door.
- S3919-7: [a doorbell ringing] Ding-dong! [relieved] Grandma was at the door, just in time. [happily] Arun waved goodbye to Dad and took Grandma's hand.
- S3919-8: [softly] That night, Dad said, [in a calm, friendly dad voice, softly] put away your train, and then get into bed. [in a small, bright voice, proudly] Train, bed! said Arun, and he did both.
- S3919-9: [slowly, warmly] Listen to both steps, and then do them in order, first one and then the other.

### The big plate, then the little cup (S3955, two-steps-more)

- S3955-1: [cheerful] Bodhi was helping Grandpa set the table for dinner. [in a warm, deep grandpa voice] Get the big plate, and then get the little cup, said Grandpa.
- S3955-2: [eagerly] Bodhi ran to the shelf. [quickly] He grabbed the first plate he saw, a little plate with blue stars on it.
- S3955-3: [gently] Grandpa smiled and shook his head. [in a warm, deep grandpa voice] That plate is little, he said, and I asked for the big plate first.
- S3955-4: [thoughtful] Bodhi put the little plate back on the shelf. A big plate and a little plate sat side by side.
- S3955-5: [pause] [in a warm, deep grandpa voice, slowly] Listen to both steps, said Grandpa, and he said them again, slowly. The big plate, and then the little cup.
- S3955-6: [slowly] This time Bodhi listened to both. [pleased] He got the big plate and set it on the table with a happy clink. Then he got the little cup and put it right next to the plate.
- S3955-7: [in a warm, deep grandpa voice, delighted] Just right, said Grandpa, and he pulled out a chair. Now we can eat!
- S3955-8: [slowly, warmly] When a grown-up gives you two steps, listen to both, and do them in order.

### Blue, and a yellow star (S3923, two-ideas)

- S3923-1: [worried] After outside time, Suri could not find her hat. [in a small, sweet voice, worried] My hat is blue, and it has a yellow star, she told her teacher.
- S3923-2: [eagerly] Her friend Keoni dug through the lost and found box. [excited] He held up a hat and said, [in a small, eager voice, excited] this one is blue!
- S3923-3: [disappointed] But it had no star. [in a small, sweet voice, gently] That hat is blue, said Suri, but it is not mine.
- S3923-4: [hopeful] Keoni held up another one. [puzzled] It had a big yellow star, but the hat was red.
- S3923-5: [in a small, sweet voice, sighing] Not that one either, said Suri. [pause] [in a warm, clear teacher's voice, calmly] Listen for both ideas, said their teacher. [in a warm, clear teacher's voice, slowly] Blue, and a yellow star.
- S3923-6: [in a small, eager voice, whispering] So Keoni said them to himself, blue and a star, blue and a star, and looked again, slowly.
- S3923-7: [curious] Under a pile of mittens, Keoni found a blue hat with a yellow star. [in a small, sweet voice, delighted] That's mine! cried Suri, and she put it on.
- S3923-8: [slowly, warmly] Listen to both ideas, and then find the one that fits them both.

### Carrot for the goat (S3959, two-ideas-more)

- S3959-1: [cheerful] At the petting farm, the farmer gave Tavi a carrot and a lettuce leaf. [in a slow, friendly farmer voice] The goat eats the carrot, and the bunny eats the lettuce, he said.
- S3959-2: [eagerly] Tavi ran to the bunny first and held out the carrot. [disappointed] The bunny sniffed it and hopped away.
- S3959-3: [playful] The goat leaned over the fence and called, maa! [puzzled] Now Tavi did not know which animal to feed, the goat or the bunny.
- S3959-4: [pause] [in a slow, friendly farmer voice, kindly] Listen for both ideas, the farmer said kindly. The goat eats the carrot, and the bunny eats the lettuce.
- S3959-5: [in a small, careful voice, slowly] Tavi said it softly to herself, goat and carrot, bunny and lettuce.
- S3959-6: [delighted] She held out the carrot, and the goat crunched it, crunch, crunch, crunch. [softly] Then she held out the lettuce, and the bunny hopped back and nibbled it, wiggling its nose.
- S3959-7: [slowly, warmly] When you hear two ideas, listen for both, and remember which goes with which.

### One more cracker (S3890, one-more-one-fewer)

- S3890-1: [cheerful] Zuri sat at the table at snack time. [warmly] Dad put two crackers on her plate, crunchy and square. [slowly] One, two, she counted.
- S3890-2: [playful] Then Dad put one more cracker on the plate. [curious] Zuri looked at it. Were there more crackers now, or fewer?
- S3890-3: [excited] More! said Zuri. [slowly] She touched each cracker as she counted. One, two, three. [proud] Three crackers, she said, and Dad smiled.
- S3890-4: [cheerful] Zuri ate one cracker. [a cracker crunching] Crunch! [sadly] Then she looked at her plate, and her mouth turned down. All my crackers are gone, she said.
- S3890-5: [gently] Are they? said Dad. Let's count them. [slowly] Zuri touched each cracker as she counted again. One, two. [surprised] Two crackers were still there.
- S3890-6: [warmly] One cracker went away, so there are fewer, said Dad, but fewer is not all gone. [giggles] Zuri giggled and took one away. [a cracker crunching] Crunch!
- S3890-7: [playful] Now how many? asked Dad. [slowly] Zuri touched the last cracker as she counted, one. [softly] Just one cracker was left, and she saved it for later.
- S3890-8: [slowly, warmly] One more makes more, and one taken away makes fewer. Count to find how many now.

### The rhyme walk (S3894, rhymes-with-pictures)

- S3894-1: [cheerful] After lunch, Otto and Grandma walked along a path by a low stone wall. [playful] Let's play the rhyme game, said Grandma. I say a word, and you say one that rhymes.
- S3894-2: [excited] Ball! said Grandma. [thoughtfully] Otto thought hard. [delighted] Cat! he said, because he loved cats. [laughing gently] Grandma laughed. Ball and cat do not sound the same at the end, she said.
- S3894-3: [slowly] Listen to the end of the word, said Grandma. Ball. [curious] Otto listened, and then he grinned. [excited] Wall! he said, and patted the stone wall.
- S3894-4: [warmly] Grandma smiled. Ball, wall, she said. They sound the same at the end, so they rhyme. [playful] Let's find more!
- S3894-5: [cheerful] Dog! said Grandma, as a dog on a leash trotted by. [slowly] Otto listened to the end. Dog. [excited] Log! he said, and pointed at a log beside the path.
- S3894-6: [surprised] Then a frog hopped off the log. [delighted] Frog! said Otto, pointing. Dog, log, frog! [proud] Three words that rhyme! said Grandma, [clapping] and clapped her hands.
- S3894-7: [cheerful] All the way home they said more. Cat and hat. Bee and tree. [warmly] Otto found every one by listening to the end.
- S3894-8: [slowly, warmly] Rhyming words sound the same at the end. Listen to the end of a word, and you can find a rhyme.

### The red circle (S107, colours)

- S107-1: [cheerful] It was cleanup time. Foam shapes were all over the floor, [brightly] so Dad set out four bins, red, blue, yellow and green.
- S107-2: [playful] Lena put the red squares in the red bin, red like a strawberry. The blue ones went in the blue bin, blue like the sky.
- S107-3: [sing-song] Yellow ones went in, yellow like a banana, and green ones, green like the grass. [curious] Then Lena picked up a red circle.
- S107-4: [slowly] She stopped and looked. [puzzled] The red bin was full of squares, and this shape was a circle. [wondering] Did it go somewhere else?
- S107-5: [gently] Look at the color, said Dad. [slowly] A red circle and a red square are the same color, even though their shapes are different.
- S107-6: [delighted] So it goes with the red ones! said Lena. [proud] Soon every shape was in a bin, and each bin held just one color.
- S107-7: [curious] Then Lena looked down at her shirt, yellow like a banana. [giggles] Do I go in the yellow bin? she asked, [laughs] and Dad laughed.
- S107-8: [slowly, warmly] Colors help us sort. Look at the color, and things of one color go together.

### Red, blue, red, blue (S110, patterns)

- S110-1: [cheerful] Eli was making a necklace for Mom. [softly] He had a bowl of big red beads, a bowl of big blue beads and a long string.
- S110-2: [sing-song] Red, blue, red, blue. [carefully] He threaded them on one at a time and said each color out loud.
- S110-3: [playful] Then his friend Lucy wanted to help. [rushed] She grabbed beads from both bowls and pushed them on fast. Red, red, blue, red, blue, blue.
- S110-4: [slowly] Eli said all the colors out loud, one by one, and they sounded wrong. [puzzled] The order keeps changing, he said, so it is not a pattern.
- S110-5: [patiently] They slid Lucy's beads off and started again. [gently] This time Eli said the colors, and Lucy listened. [sing-song] Red, blue, red, blue.
- S110-6: [curious] What comes next? asked Eli. [sing-song] Lucy said the pattern with him, red, blue, red, blue. [excited] Red! she shouted, and she was right.
- S110-7: [happy] Together they went on, red, blue, red, blue, all the way to the end. [warmly] Mom put the necklace on and smiled.
- S110-8: [playful] Then Lucy made a pattern of her own. [clapping and stomping] Clap, stomp, clap, stomp, she went, [laughs] and everyone joined in.
- S110-9: [slowly, warmly] A pattern repeats. Say it out loud to hear what comes next.

### Count to ten (S113, taking-turns)

- S113-1: [playful] At playtime there was one swing, and Sam and Ana both wanted it. [rushed] They both grabbed the ropes at once. [shouting] Mine! Mine!
- S113-2: [straining] Sam pulled one way, and Ana pulled the other. [frustrated] The swing just twisted, and nobody could swing at all.
- S113-3: [calmly] Let's take turns, said Ana. You go first, and I will wait. [gently] She let go, and Sam sat down.
- S113-4: [excited] Sam swung up high, and Ana waited on the bench by their teacher. [sighs] Waiting felt hard. [restless] Her hands wanted the ropes, and her feet wanted to kick.
- S113-5: [slowly] So Ana took a slow breath in and let it out. [cheering] Then she cheered for her friend, go, Sam, go, [counting] and counted to ten.
- S113-6: [excited] Ten! [carefully] Sam let the swing slow to a stop and climbed off. [warmly] Your turn, he said, and held it still for her.
- S113-7: [delighted] Now Ana swung, and Sam counted for her. [playful] Later they found a big red ball and played with it together, both at once. [warmly] That is sharing, said their teacher.
- S113-8: [slowly, warmly] Wait, and then it is your turn. When friends share, they both play at the same time.

### The purple dragon (S3903, feelings-show)

- S3903-1: [cheerful] Yara drew a big purple dragon for Grandpa, with green spikes all the way down its back.
- S3903-2: [rushed] Then her brother Remy ran past the table, and his cup of juice tipped over. [a cup splashing] Splash! [dismayed] Juice ran all over the dragon.
- S3903-3: [angry] Yara's face felt hot. [frustrated] She stomped her feet, made tight fists and wanted to shout at Remy.
- S3903-4: [gently] Grandpa saw her stomping. You are stomping your feet and making fists, he said gently. How do you feel, Yara? [loudly] I feel mad, she said.
- S3903-5: [calmly] Every feeling is okay, said Grandpa, but we can choose what we do with it. [softly] Let's take a slow breath together.
- S3903-6: [slowly] They breathed in slowly, like smelling a flower, [exhales] and out slowly, like blowing out a candle. [relieved] The hot feeling got smaller.
- S3903-7: [steady] Yara turned to Remy and used her words. [firmly] I feel mad, she said, because your juice spilled on my dragon.
- S3903-8: [sniffles] Remy's lip shook. [quietly] I'm sorry, he said, and he helped her wipe up the juice.
- S3903-9: [happy] After that they drew a new dragon side by side. [warmly] Remy held up a hand, and Yara gave him a soft high five.
- S3903-10: [slowly, warmly] Feelings show in what we do, and we can choose kind ways to show them.

### The big slide (S3907, how-friends-feel)

- S3907-1: [cheerful] At the park, Rafi's mom sat down on a bench nearby. [excited] Rafi raced to the big slide with his friend Talia. [proudly] It was the tallest slide in the whole park, and his favorite.
- S3907-2: [eagerly] Come on, Talia, it's so fun! he called, and he pulled her by the hand toward the ladder.
- S3907-3: [nervously] But Talia's feet stopped. Her eyebrows went up in the middle, and her mouth went wiggly.
- S3907-4: [insistent] Rafi pulled harder. It's fun, I promise! he said. [quietly] But Talia shook her head and would not climb.
- S3907-5: [calmly] Rafi's mom was watching from her bench, and she called to him, ask Talia how she feels. [thoughtful] So Rafi let go of Talia's hand and turned toward her.
- S3907-6: [kindly] How do you feel? he asked. [worried] I feel worried, said Talia, because it's so tall and I might fall.
- S3907-7: [surprised] Rafi felt happy at the big slide, and Talia felt worried. [warmly] That's okay, said Rafi. We can feel different.
- S3907-8: [cheerful] So they found a little slide and went down it, one after the other, laughing. [excited] Then Talia cheered while Rafi zoomed down the big one.
- S3907-9: [slowly, warmly] Ask your friend how they feel. Their feelings can be the same as yours, or different.

### Spilled milk (S3911, good-friend)

- S3911-1: [cheerful] At lunch, Gabe sat beside his friend Maren. [surprised] She reached for her cup of milk, and bump, it tipped over.
- S3911-2: [dismayed] Milk ran across the table. [uneasy] Everyone looked, and a few kids giggled.
- S3911-3: [softly] Maren's cheeks turned pink. She looked down at her lap, and she wanted to hide her face.
- S3911-4: [amused] Gabe wanted to giggle too, because the milk made a funny puddle. [thoughtful] But then he looked at Maren's face.
- S3911-5: [gently] Her cheeks were pink. Her eyes looked down. [kindly] Gabe could tell she felt embarrassed, so he did not laugh.
- S3911-6: [warmly] He grabbed a stack of napkins and said, it's okay, I spill too, all the time. [cheerful] Let's wipe it up together.
- S3911-7: [relieved] They wiped the table, and Maren peeked up and smiled a little. [calmly] Soon the other kids went back to their lunches.
- S3911-8: [happy] At playtime, Maren ran straight to Gabe. [grateful] Thanks for helping me, she said, and she asked him to play tag. [uncertain] But Gabe wanted to play ball.
- S3911-9: [thoughtful] We want different games, said Gabe, so let's take turns choosing. [cheerful] They played tag on the grass first, and then ball.
- S3911-10: [slowly, warmly] Notice how your friend feels, and help. Say what the problem is, and find a fair way to fix it.

### The block house (S3915, play-together)

- S3915-1: [softly] It was Kian's first day at a new school, and he knew nobody yet.
- S3915-2: [in a warm, clear teacher's voice] Good morning, Kian, said his teacher with a smile. [shyly] Kian smiled back and said, [in a small, quiet voice] good morning.
- S3915-3: [cheerful] On the rug, a girl named Lola was building with blocks. [rushed] Kian wanted to play, so he just grabbed one.
- S3915-4: [in a small, bright voice, upset] Hey, that's mine! said Lola, and she pulled her blocks close. [embarrassed] Kian's cheeks felt hot.
- S3915-5: [gently] His teacher knelt beside him. [pause] [in a warm, clear teacher's voice, whispering] Try a smile and a hi, she whispered, and ask about her game.
- S3915-6: [carefully] So Kian put the block back, smiled and waved. [in a small, quiet voice, friendly] Hi, I'm Kian, he said. [in a small, quiet voice, curious] What are you making?
- S3915-7: [in a small, bright voice, cheerful] A house, said Lola, and she smiled. Do you want to help me build it?
- S3915-8: [in a small, quiet voice, happily] Yes, please! said Kian, and Lola made room on the rug. [warmly] They built together, block by block, and Kian said, [in a small, quiet voice, warmly] I like your house.
- S3915-9: [delighted] When the little house was done, Lola held up a hand, and Kian gave her a soft high five.
- S3915-10: [slowly, warmly] Smile and say hi to start playing, and ask about your friend's game.

### The pizza shop (S3971, play-with-a-plan)

- S3971-1: [cheerful] Rowan and Freya opened a pretend pizza shop in the play corner.
- S3971-2: [frustrated] Both of them wanted to make the pizza. They pulled the toy pizza back and forth, and the pepperoni slid off, plop!
- S3971-3: [sighs] Nobody was having fun anymore. Freya crossed her arms, and Rowan frowned at the floor.
- S3971-4: [thoughtful] Then Rowan had an idea. [pause] [in a small, eager voice] Let's make a plan, he said. You make the pizza, and I bring the plates.
- S3971-5: [pleased] Freya nodded and pressed the toy pepperoni back on, one, two, three. Rowan set out the plates in a neat row.
- S3971-6: [in a small, eager voice, curious] Can I bring cups too? asked Rowan. Is that okay? [in a bright, happy voice] Okay! said Freya, and she grinned.
- S3971-7: [delighted] When their teacher came by, they served her a hot slice, with a cup beside the plate. [excited] We did it! they cheered. [warmly] Freya held up a hand, and Rowan gave her a soft high five.
- S3971-8: [slowly, warmly] Playing together can be more fun with a plan. Make a plan together, and each friend does a part.

### Cup, napkin, table (S3927, three-steps)

- S3927-1: [cheerful] At snack time, Anika's teacher held up three fingers. [in a warm, low teacher's voice, clearly] Get a cup, get a napkin, and then sit at the table, he said.
- S3927-2: [rushed] Anika grabbed a cup and hurried to the table. [worried] She poured her juice, but her napkin was still in the basket.
- S3927-3: [juice dripping] Drip, drip. [dismayed] Juice ran down the side of her cup, and Anika had nothing to wipe it with.
- S3927-4: [in a small, bright voice, embarrassed] Oh no, I forgot a step, she said. [in a small, bright voice, politely] Can you say it again, please?
- S3927-5: [pause] [warmly] Her teacher smiled and said it again, slowly. [in a warm, low teacher's voice, slowly] Cup, napkin, table. [determined] This time, Anika said the steps to herself.
- S3927-6: [carefully] She got a napkin from the basket, sat back down and wiped up the drips. [proudly] Now she had done all three steps.
- S3927-7: [cheerful] After snack, her teacher held up three fingers again. [in a warm, low teacher's voice, clearly] Throw away your napkin, put your cup in the tub, and then line up at the door, he said.
- S3927-8: [in a small, bright voice, whispering] Napkin, cup, door, Anika whispered. [carefully] First the napkin, next the cup, and last the door. [delighted] She was first in line!
- S3927-9: [slowly, warmly] Listen to all three steps, say them to yourself, and then do them in order, first, next and last.

### Hat, ball, slide (S3975, three-steps-more)

- S3975-1: [cheerful] At the park, Pip's mom unpacked the bag. [in a warm, clear mom voice] Get your hat, get your ball, and then go down the slide, she said.
- S3975-2: [excited] Pip heard the word slide and ran straight for it. Whoosh, down he went!
- S3975-3: [disappointed] At the bottom, the sun was hot on his head, and he had nothing to play with.
- S3975-4: [pause] [thoughtful] Pip walked back to Mom. [in a warm, clear mom voice, patiently] Listen to all three steps, she said, and she said them again, slowly. [in a warm, clear mom voice, slowly] Hat, ball, slide.
- S3975-5: [slowly] This time Pip listened to all three. [pleased] He put on his hat first, and next he picked up his ball.
- S3975-6: [delighted] Last came the slide. Whoosh! Down he went again, with his hat on tight and his ball in his lap.
- S3975-7: [slowly, warmly] At school, at the park and at home, listen to all three steps, and do them in order.

### The mitten that matched (S3963, learning-words)

- S3963-1: [curious] Ivo had one red mitten with a white stripe. Where was the other one? [in a warm, soft grandma voice] Find the one that matches, said Grandma, [eagerly] and Ivo dug through her basket of mittens.
- S3963-2: [excited] He pulled out a red mitten and held it up. [in a small, bright voice] This one matches! he said.
- S3963-3: [gently] Grandma looked closely. [in a warm, soft grandma voice] That one is red, she said, but it has no white stripe. It is different, not the same, so it does not match.
- S3963-4: [disappointed] Ivo put it back. [pause] [in a warm, soft grandma voice, kindly] Match means find one that is the same, said Grandma. Just alike.
- S3963-5: [thoughtful] Ivo looked at his mitten, red with a white stripe, and dug again, slowly this time.
- S3963-6: [delighted] At the very bottom, he found it, a red mitten with a white stripe. [in a small, bright voice] Red, and a stripe, just alike! said Ivo.
- S3963-7: [happily] Ivo pulled on both mittens and clapped his hands, pat, pat, pat. [in a small, bright voice, proudly] Now they match, he said.
- S3963-8: [slowly, warmly] Listen for the learning words your teacher uses. Match means find one that is the same, and different means not the same.

### Sort the blocks (S3931, count-and-sort-words)

- S3931-1: [cheerful] On the rug at school, Malik's teacher tipped out a basket of red and blue blocks. [in a warm, clear teacher's voice] Please sort the blocks by color, she said.
- S3931-2: [puzzled] Malik did not know the word sort. [proudly] So he stacked the blocks up high, red, blue, red, blue, into one tall tower.
- S3931-3: [in a warm, clear teacher's voice, delighted] What a tall tower! said his teacher with a smile. [pause] [in a warm, clear teacher's voice, gently] But sort means something else. Sort means put things that go together in a group.
- S3931-4: [in a warm, clear teacher's voice] The red ones go together, she said, and the blue ones go together. That makes two groups.
- S3931-5: [carefully] Malik took his tower apart, one block at a time. [thoughtful] He put the red blocks in one pile and the blue blocks in another.
- S3931-6: [in a warm, clear teacher's voice, encouraging] Now count the red ones, said his teacher. Count means say one number for each thing.
- S3931-7: [carefully] Malik touched each red block as he counted. [in a small, bright voice, slowly] One, two, three! [in a small, bright voice, proudly] Three red blocks, he said, and then he counted the blue ones all by himself.
- S3931-8: [slowly, warmly] Listen for the learning words your teacher uses. Words like count, sort and group tell you what to do.

### Who am I? (S3935, people-and-events)

- S3935-1: [gloomy] It was a rainy day, so Noor could not go to the park. [sighs] She pressed her nose to the window and sighed.
- S3935-2: [in a slow, warm grandpa voice, playfully] Let's play a game, said Grandpa. I tell you what someone does, and you tell me who it is.
- S3935-3: [mysteriously] Grandpa began with a clue. [in a slow, warm grandpa voice] I help children, he said, but Noor jumped up too soon. [in a small, bright voice, excited] A doctor! she said.
- S3935-4: [in a slow, warm grandpa voice, gently] Listen to all my words, said Grandpa, and he said the whole clue, slowly. [in a slow, warm grandpa voice, slowly] I help children learn, at school. [pause] [in a small, bright voice, delighted] A teacher! said Noor, and Grandpa nodded.
- S3935-5: [playfully] Then Grandpa gave her another clue. [in a slow, warm grandpa voice, softly] I am very little, and I can drink milk from a bottle.
- S3935-6: [curious] Noor looked at her little brother, Nico, in his high chair. [in a small, bright voice, giggling] Nico is a baby! she said, and he waved his bottle and giggled.
- S3935-7: [in a slow, warm grandpa voice, mysteriously] One more, said Grandpa. I help you get well when you are sick. [thoughtful] Noor listened to every single word this time, from the first word to the last. [in a small, bright voice, excited] A doctor! she said, and Grandpa clapped.
- S3935-8: [softly] They played the game until bedtime. Then Noor put on her pajamas, and Grandpa tucked her into bed.
- S3935-9: [slowly, warmly] Some words name people, like baby, teacher, doctor, grandma and grandpa. Each one is a person.

### Is it bedtime yet? (S3967, things-that-happen)

- S3967-1: [cheerful] Lior had a brand-new word, bedtime, and he said it all day long.
- S3967-2: [curious] When rain tapped on the window, Lior asked, [in a small, eager voice] is it bedtime? [in a bright, big-sister voice, amused] No, said his big sister, Yael. It is a rainy day.
- S3967-3: [playful] When Yael opened a book to read to him, Lior asked, [in a small, eager voice] is it bedtime? [in a bright, big-sister voice, patiently] No, she said, it is story time.
- S3967-4: [surprised] Then Grandma came in, carrying a cake with candles on it. Lior asked again, [in a small, eager voice] is it bedtime?
- S3967-5: [laughing] Yael laughed. [pause] [in a bright, big-sister voice, warmly] Bedtime is just one thing that happens, she said. A cake with candles means a birthday party, and today is Grandma's birthday!
- S3967-6: [cheerful] Everyone sang, and Lior helped Grandma blow out the candles. [delighted] Whoosh! Everyone clapped.
- S3967-7: [softly] Later, when the moon came out, Yael helped him into his pajamas. [in a bright, big-sister voice, whispering] Now it is bedtime, she whispered, [gently] and Lior snuggled into bed.
- S3967-8: [slowly, warmly] Some words name things that happen, like birthday party, rainy day and bedtime.

### Your turn, my turn (S3939, talk-with-a-friend)

- S3939-1: [cheerful] On the rug at school, Pia had big news. [in a small, bright voice, excited] I have a new puppy! she said. [eagerly] But Kofi was talking too. [in a small, eager voice] I made a tower! he said.
- S3939-2: [frustrated] They both talked at the same time, louder and louder. [sighs] Pia could not hear Kofi, and Kofi could not hear Pia.
- S3939-3: [calmly] Their teacher sat down beside them on the rug with a ball. [pause] [in a warm, clear teacher's voice, gently] Talking is like rolling a ball, she said. The one with the ball talks, and the other one listens.
- S3939-4: [softly] She rolled the ball to Pia, and Pia held it. [in a small, bright voice, excited] I have a new puppy! she said. [warmly] Kofi turned toward her and listened.
- S3939-5: [curious] Pia rolled the ball to Kofi. [in a small, eager voice, curious] What is its name? he asked, and he rolled it back.
- S3939-6: [in a small, bright voice, laughing] Biscuit! said Pia, and they laughed. [warmly] She rolled the ball to Kofi, and it was his turn again.
- S3939-7: [in a small, eager voice, proudly] I made a tower, said Kofi, and he rolled it to Pia. [in a small, bright voice, warmly] I like your tower! said Pia.
- S3939-8: [cheerful] Back and forth went the ball, and back and forth went the talking, until their grown-ups came. [in a small, bright voice, warmly] Bye, Kofi! said Pia. [in a small, eager voice, warmly] Bye, Pia! said Kofi.
- S3939-9: [slowly, warmly] When you talk with a friend, take turns. Listen while your friend talks, and then it is your turn.

### Tell me about your kite (S3951, talk-about-it)

- S3951-1: [cheerful] On the playground, Ayo ran up to Oona with a bright red kite. [in a small, excited voice] I have a new kite! he said.
- S3951-2: [dreamy] Oona was thinking about her lunch, a warm bowl of noodles. [in a small, soft voice, dreamily] I like noodles, she said.
- S3951-3: [disappointed] Ayo stopped smiling. [softly] He looked down at his kite, and its long tail rustled in the wind.
- S3951-4: [pause] [thoughtful] Oona saw his face. Ayo was talking about his kite, she thought, not about noodles.
- S3951-5: [in a small, soft voice, curious] Does your kite fly up high? she asked.
- S3951-6: [delighted] Ayo grinned from ear to ear. [in a small, excited voice] My kite flies so high, he said, and he held out the string. Want to see? [cheerful] And off they ran across the grass together.
- S3951-7: [excited] Up went the red kite, with its long tail snapping in the wind.
- S3951-8: [slowly, warmly] When it is your turn, say something about what your friend said. Then your friend knows you listened, and feels happy.

### The big blue cup (S3979, more-learning-words)

- S3979-1: [cheerful] At the picnic, Dad asked Alma to bring him the big blue cup from the basket.
- S3979-2: [eagerly] Alma grabbed a blue cup and held it up for Dad. [surprised] But it was a tiny one, no bigger than her hand.
- S3979-3: [in a warm, easy dad voice, gently] That cup is blue, said Dad, but it is small. Listen for all three words.
- S3979-4: [quickly] Alma put the tiny cup back and found a big cup. [puzzled] This time it was red!
- S3979-5: [pause] [thoughtful] She put the red cup back and thought about every word of the direction. [in a small, careful voice, whispering] Big, blue, cup, she whispered.
- S3979-6: [delighted] At the bottom of the basket she found it, a big blue cup. [happily] Dad filled it with lemonade, glug, glug, glug.
- S3979-7: [slowly, warmly] Learning words tell you what to do. Listen for every describing word, and then do just what the direction says.

### Two baskets (S3943, sort-and-shape-words)

- S3943-1: [cheerful] Mateo's teacher gave him a pile of picture cards and two baskets. [in a warm, clear teacher's voice, clearly] Sort them into two groups, she said. One group rhymes with cat, and one does not.
- S3943-2: [confident] Mateo knew the word sort. [proudly] So he sorted the cards by color, blue cards in one basket and yellow cards in the other.
- S3943-3: [thoughtful] His teacher looked in the baskets. [pause] [in a warm, clear teacher's voice, gently] That is a good way to sort, she said, but listen to every word of the direction. [in a warm, clear teacher's voice, slowly] One group rhymes with cat.
- S3943-4: [curious] Mateo emptied both baskets and picked up a card with a hat on it. [in a small, bright voice, slowly] Hat, cat, he said, [in a small, bright voice, delighted] they rhyme! [cheerful] He put the hat in the rhyme basket.
- S3943-5: [thoughtful] Next he picked up a card with a ball on it. [in a small, bright voice, slowly] Ball, cat, he said, those don't rhyme. [carefully] So he put the ball in the other basket.
- S3943-6: [happily] A dog and a moon went in the other basket too. [proudly] Soon every card was in its basket, the hat in one and the rest in the other.
- S3943-7: [in a warm, clear teacher's voice, warmly] Hat and cat rhyme, said his teacher, and you did just what I said. [happily] Mateo smiled at his two baskets.
- S3943-8: [slowly, warmly] Listen to every word of a direction, and then do just what it says.

### Clothes in the basket (S3947, words-go-together)

- S3947-1: [cheerful] It was cleanup time in Hana's room. [in a warm, easy dad voice] Put the clothes in the basket, said Dad, and the toys in the toy box.
- S3947-2: [softly] Hana picked up her brown teddy bear and dropped it in the basket, next to her brown coat. [in a small, bright voice, proudly] They are both brown! she said.
- S3947-3: [laughing] Dad laughed. [pause] [in a warm, easy dad voice, playfully] Can you wear a teddy bear? he asked. [in a warm, easy dad voice, gently] Clothes are things you wear, like a hat, a sock and a coat.
- S3947-4: [giggling] Hana giggled. [in a small, bright voice] A teddy bear is a toy! she said, and she moved it to the toy box, next to her ball.
- S3947-5: [happily] Then her hat and her socks went in the basket, and her blocks went in the toy box.
- S3947-6: [playfully] When the room was clean, Dad said, [in a warm, easy dad voice] let's play a game. Cat, duck and hat. Which one does not go with the others?
- S3947-7: [in a small, bright voice, excited] The hat! said Hana. [in a warm, easy dad voice, warmly] That's right, said Dad. A cat and a duck are animals, and a hat is clothes. [happily] Hana grinned and gave him a big hug.
- S3947-8: [slowly, warmly] Words go together. Some name a group, like animals or clothes.

### The large box (S3983, opposites-and-same)

- S3983-1: [cheerful] Zane and his mom were mailing Grandma a present, a big, fluffy blanket as soft as a cloud.
- S3983-2: [in a warm, clear mom voice] Bring me the large box, please, said Mom.
- S3983-3: [puzzled] Zane did not know the word large, so he brought a small box.
- S3983-4: [straining] Mom tried to squeeze the blanket in, push, push, push, but it puffed right back out.
- S3983-5: [pause] [in a warm, clear mom voice, gently] Large means big, said Mom, smiling. The opposite of small.
- S3983-6: [eagerly] Zane ran to the closet and dragged out the biggest box of all. [delighted] The blanket slid right in.
- S3983-7: [in a small, proud voice] Large means big, said Zane proudly, and big is the opposite of small!
- S3983-8: [slowly, warmly] Words go together. Some mean the same, like large and big, and some are opposites, like big and small.

### A cup is not a hat (S3987, things-we-do)

- S3987-1: [cheerful] Omar's baby cousin Lulu was almost two, and she did not know many words yet.
- S3987-2: [amused] At lunchtime, while her mom set the table, Lulu put her cup on her head, like a hat.
- S3987-3: [laughs] Omar laughed. [in a bright, small boy voice] A cup is not a hat, he said. You drink from a cup! [warmly] He took a big sip from his own cup to show her.
- S3987-4: [calmly] After lunch, Lulu's mom rested on the couch. [surprised] Lulu tried to kick her picture book across the floor. [playfully] Thump!
- S3987-5: [gently] Omar sat down beside her. [in a bright, small boy voice] You read a book, he said, [softly] and he pointed to the pictures, one by one.
- S3987-6: [puzzled] Lulu stared at the book. Then she toddled away, and Omar wondered if she had been listening at all.
- S3987-7: [pause] [delighted] She came back with her red ball, dropped it at his feet and said her very first action word. [in a tiny, proud toddler voice] Kick! [joyfully] So Omar gave it a gentle kick, and Lulu clapped.
- S3987-8: [slowly, warmly] Action words tell what we do, and each one goes with a thing.

### Tilly is cold (S3991, say-what-you-need)

- S3991-1: [gently] On a chilly morning at the playground, the wind blew, and Tilly shivered.
- S3991-2: [worried] She ran to her teacher and tugged her hand. [in a small, bright girl voice, shivering] Help! [softly] said Tilly, in a tiny, shivery voice.
- S3991-3: [in a warm, kind teacher voice] Are you hurt? [softly] asked her teacher, kneeling down beside her. Tilly shook her head.
- S3991-4: [in a warm, kind teacher voice] Do you need a drink of water? [softly] Tilly shook her head again. [in a warm, kind teacher voice] Do you want a turn on the slide, or a hug, or your teddy bear? [softly] Tilly shook her head one more time.
- S3991-5: [puzzled] Her teacher looked puzzled. She wanted to help, but she did not know what was wrong.
- S3991-6: [pause] [brave] Tilly took a big breath and said just what she needed. [in a small, bright girl voice, bravely] I am cold. May I have my coat, please?
- S3991-7: [in a warm, kind teacher voice, relieved] Oh! [warmly] said her teacher, and she got Tilly's red coat from the bench and zipped her into it. Tilly felt as warm as toast.
- S3991-8: [slowly, warmly] When you say just what you need, a grown-up knows just how to help.

### A whisper and a call (S3995, say-it-to-fit)

- S3995-1: [cheerful] Hugo loved dinosaurs, and at the library he found the biggest dinosaur book of all.
- S3995-2: [in a small, excited boy voice, very loudly] I found it! [amused] Hugo shouted, so loud that everyone looked up from their books.
- S3995-3: [gently] The librarian smiled and put a finger to her lips. [in a soft, kind librarian voice, whispering] In the library, we use a whisper, she whispered, so everyone can read.
- S3995-4: [softly] So Hugo whispered, [in a small, excited boy voice, whispering] I found the dinosaur book. [warmly] His voice was soft and small, like a mouse.
- S3995-5: [cheerful] Hugo's mom borrowed the dinosaur book, and he carried it under his arm out to the playground. [softly] She sat on a bench, and Hugo saw his friend Kira far away by the slide.
- S3995-6: [in a small, excited boy voice, whispering] Kira, come see my book! [softly] Hugo whispered. [disappointed] But Kira did not hear him at all.
- S3995-7: [pause] [giggling] Hugo giggled. The playground was not the library! He cupped his hands and called in a big outside voice. [in a small, excited boy voice, calling loudly] Kira, over here! [delighted] And Kira came running.
- S3995-8: [slowly, warmly] A voice can be big or small. Make your voice fit the place.

### A whisper for Otis (S3999, voice-to-fit)

- S3999-1: [cheerful] Mabel ran in from the kitchen with a painting of a big yellow sun.
- S3999-2: [softly] Mama was on the couch, rocking baby Otis, and his eyes were just closing.
- S3999-3: [in a small, bright girl voice, shouting happily] Mama, look what I made! [softly] Mabel shouted.
- S3999-4: [surprised] Otis's eyes popped open, and he began to cry. [a baby crying] Waaah!
- S3999-5: [gently] Mama rocked him and hummed a soft song. [sadly] Mabel felt bad. She had not meant to wake him up.
- S3999-6: [pause] [thoughtful] At last, Otis's eyes closed again. Mabel remembered just what to do, and she tiptoed over.
- S3999-7: [softly] Mabel whispered very softly. [in a small, bright girl voice, whispering] Mama, I made a sun for you.
- S3999-8: [warmly] Mama smiled and whispered back, [in a soft, warm mom voice, whispering] it is beautiful. [softly] And baby Otis kept on sleeping.
- S3999-9: [slowly, warmly] A whisper fits when a baby sleeps. Make your voice fit the place.

### Ice cream? (S4003, voice-up-and-down)

- S4003-1: [cheerful] On a warm day at the park, Ayla and her grandpa heard a happy song. [an ice cream truck jingling] An ice cream truck!
- S4003-2: [softly] Ayla pointed at the truck. [in a small, bright girl voice, falling at the end] Ice cream, [softly] she said, and her voice went down at the end.
- S4003-3: [calmly] Grandpa nodded. [in a warm, deep grandpa voice] Yes, that is an ice cream truck, [softly] he said, and he leaned back on the bench.
- S4003-4: [frustrated] Ayla frowned. She had not meant to tell him about the truck. [eagerly] She wanted to ask for an ice cream!
- S4003-5: [pause] [thoughtful] Then she remembered what her teacher said. [gently] When you ask, your voice can go up at the end.
- S4003-6: [determined] Ayla tried again, and her voice went up, up, up. [in a small, bright girl voice, rising at the end] Ice cream?
- S4003-7: [laughs] Grandpa laughed. [in a warm, deep grandpa voice, delighted] Oh, you are asking me for an ice cream, not telling me about the truck! Yes, let's get one.
- S4003-8: [happily] Soon Ayla had a cone of cold vanilla ice cream, and Grandpa had one too.
- S4003-9: [slowly, warmly] Your voice can go up at the end to ask, and down at the end to tell.

### Willa says okay (S4007, voice-tells-more)

- S4007-1: [cheerful] Willa and her friend Tobi had come to the park with her dad. The two friends were swinging side by side when he called, [in a warm dad voice, calling] time to go home.
- S4007-2: [in a small, light girl voice, slow, soft and low] Okay, [gently] said Willa. She said it slowly, and her voice was soft and low.
- S4007-3: [brightly] Tobi let his swing slow to a stop and climbed off. [in a bright, small boy voice, thinking aloud] Willa said okay, so she must feel fine, [softly] he thought.
- S4007-4: [pause] [thoughtful] But then he remembered. Her okay had been slow, soft and low, like a sad voice.
- S4007-5: [in a bright, small boy voice, gently] Are you sad? [softly] Tobi asked, and Willa gave a little nod. [in a small, light girl voice, sadly] I wanted to swing some more, [softly] she said.
- S4007-6: [hopeful] Tobi had an idea. [in a bright, small boy voice, kindly] We can swing side by side next time too, [softly] he said.
- S4007-7: [delighted] Willa smiled, and this time her okay was happy and went up high. [in a small, light girl voice, happily, bright and up high] Okay!
- S4007-8: [slowly, warmly] Listen to how words are said, and you can tell how someone feels.

### Dog! Ball! (S4011, say-a-sentence)

- S4011-1: [cheerful] Vera was tossing her red ball up and catching it in the yard while Grandpa raked the leaves.
- S4011-2: [playful] Then their big dog, Rufus, ran by. [surprised] He grabbed the red ball from the grass and trotted off behind a bush.
- S4011-3: [hurried] Vera ran to Grandpa. [in a small, bright girl voice, breathless] Dog! Ball! [softly] she said, pointing every which way.
- S4011-4: [puzzled] Grandpa looked around. [in a warm, slow grandpa voice] A dog ball? [softly] he asked. [in a warm, slow grandpa voice] Do you want a ball for Rufus?
- S4011-5: [pause] [gently] Vera shook her head. [thoughtful] Grandpa did not understand, so she took a big breath and put her words together in order.
- S4011-6: [in a small, bright girl voice, slowly and clearly] The dog took my ball, [softly] she said slowly. [proud] Then she told him more. [in a small, bright girl voice] The big dog took my red ball!
- S4011-7: [delighted] Now Grandpa understood. They found Rufus behind the bush, [a dog's tail thumping on the grass] his tail going thump, thump, thump, [happily] and he dropped the ball at Vera's feet.
- S4011-8: [slowly, warmly] Put your words in order, and tell a little more, so others can understand you.

### All done! (S4015, one-cat-two-cats)

- S4015-1: [cheerful] When Dad came to pick him up from school, Femi ran over with a big smile.
- S4015-2: [in a bright, small boy voice, excited] I paint a picture! [softly] Femi said. [helpful] So Dad looked around for the paint and the brushes.
- S4015-3: [in a deep, easy dad voice] Okay, [softly] said Dad, setting down his bag. [in a deep, easy dad voice] Where do you want to paint?
- S4015-4: [pause] [amused] Femi laughed. He did not want to paint now. [delighted] He was already done!
- S4015-5: [thoughtful] So he changed the word to tell Dad it had already happened. [in a bright, small boy voice, slowly and clearly] I painted a picture, [softly] he said. [in a bright, small boy voice] It is all done.
- S4015-6: [in a deep, easy dad voice, delighted] Oh, you painted it already! [softly] said Dad. [warmly] Then Femi ran to get his picture and held it up, a big blue fish with a curly orange tail.
- S4015-7: [slowly, warmly] Words can tell when something happened. Painted means it is already done.

### Ducklings in a line (S4019, longer-sentences)

- S4019-1: [cheerful] On Monday, Maisie's class sat on the rug to tell about their weekends, and Maisie could hardly wait.
- S4019-2: [excited, rushed] When it was her turn, the words tumbled out all at once. [in a small, bubbly girl voice, rushed] Park! Duck! Babies! Peep!
- S4019-3: [puzzled] Her friend Yusuf tipped his head. [in a soft, curious boy voice] A baby duck park? [softly] he asked.
- S4019-4: [pause] [calmly] Maisie stopped and took a slow breath. [proud] Then she told it in whole sentences, the way her teacher had shown her.
- S4019-5: [in a small, bubbly girl voice, slowly and clearly] I went to the park with my grandma, [softly] she said. [in a small, bubbly girl voice] We saw a mother duck, and three little ducklings swam behind her in a line, [ducklings peeping] peeping all the way.
- S4019-6: [thoughtful] Maisie wanted to tell about her sparkly socks too, but that was a new topic, not the park. [proud] So she saved it for later.
- S4019-7: [delighted] Now Yusuf could see it in his head. [in a soft, curious boy voice, excited] Can we go see the ducklings too? [softly] he asked.
- S4019-8: [slowly, warmly] Say whole sentences, tell more, and stay on that topic, so your friend can follow you.

### Three puppies (S4023, words-that-change)

- S4023-1: [cheerful] Mrs. Petrov from next door brought her new puppies over to Rory's house to play.
- S4023-2: [excited] Rory ran to the kitchen. [in an eager, bright boy voice] Can I have a bowl of water for the puppy? [softly] he asked.
- S4023-3: [warmly] Mom filled one little bowl and handed it to him. [gently] Rory set it down on the porch, where Mrs. Petrov sat with the puppies.
- S4023-4: [surprised] But three puppies came running! [playful] They pushed and bumped, and there was not enough room at the one little bowl.
- S4023-5: [pause] Rory ran back inside as fast as he could go. [in an eager, bright boy voice, slowly and clearly] Not puppy, [softly] he said, [in an eager, bright boy voice] puppies! There are three puppies, and they all need water!
- S4023-6: [delighted] Mom smiled and filled two more bowls. [happily] Soon every puppy had its own, [puppies lapping up water] lapping up the water, slurp, slurp, slurp.
- S4023-7: [slowly, warmly] Words can change to tell us more. Puppy means one, and puppies means more than one.

### They had fun! (S4027, she-he-and-they)

- S4027-1: [cheerful] Dex's dad took Jasper, Ines and Dex to the park. Back home, Jasper climbed up next to Grandma on the couch to tell her all about it.
- S4027-2: [in a bright, eager boy voice] Ines and Dex went on the slide, [softly] he said. [in a bright, eager boy voice] Ines and Dex went on the swings. Ines and Dex dug in the sand.
- S4027-3: [amused] Grandma smiled. [in a warm, kind grandma voice, chuckling] That is a lot of Ines and Dex! [softly] she said. [in a warm, kind grandma voice] You can say they in place of both names.
- S4027-4: [pause] Jasper tried it. [in a bright, eager boy voice, slowly and clearly] They went on the slide, [softly] he said. [in a bright, eager boy voice] They went on the swings, and they dug in the sand.
- S4027-5: [happily] Then he told her about each friend. [in a bright, eager boy voice] Ines found a shiny shell, [softly] he said, [in a bright, eager boy voice] and she gave it to me. Dex made a sand castle, and he let me help.
- S4027-6: [delighted] Grandma clapped. [in a warm, kind grandma voice] That is just how to tell it, [softly] she said. [in a warm, kind grandma voice, warmly] It sounds like they had fun!
- S4027-7: [slowly, warmly] We can say she, he or they in place of a name. Then we do not say the names again and again.

### One clap for each word (S4031, words-in-a-sentence)

- S4031-1: [cheerful] Pablo sat on the porch step with Grandma, while their dog, Waffles, curled up beside them.
- S4031-2: [warmly] Grandma sang a little song about Waffles. [in a warm, sing-song grandma voice] My dog can run! [softly] she sang, [playful] with a clap for every word.
- S4031-3: [eager] Pablo wanted to clap too, but he clapped just once, one big clap at the very end.
- S4031-4: [pause] Grandma laughed. [in a warm, sing-song grandma voice] Each word gets its own clap, [softly] she said. [in a warm, sing-song grandma voice, slowly] Listen. My, dog, can, run.
- S4031-5: [thoughtful] So Pablo said it slowly, and he clapped with every word. [in a small, bright boy voice, slowly] My, dog, can, run! [in a small, bright boy voice, delighted] Four claps! [softly] said Pablo.
- S4031-6: [playful] Waffles jumped up and wagged his tail, as if he wanted to run right then.
- S4031-7: [slowly, warmly] A sentence is made of words. We can clap once for each word, and count the claps.

### A sign for Gran (S4035, count-the-words)

- S4035-1: [cheerful] Noemi's gran was coming home from a long trip, so Noemi and Dad made her a sign.
- S4035-2: [in a bright, happy girl voice] We love you, Gran! [softly] said Noemi. Dad got out a stack of cards and said, [in a calm, friendly dad voice] One card for each word. How many do we need?
- S4035-3: [playful] Noemi said it again, fast, all in one breath. [in a bright, happy girl voice, all in one quick breath] We love you, Gran! [softly, unsure] It sounded like one long word, so she held up one finger.
- S4035-4: [pause] [in a calm, friendly dad voice] Say it slowly and clap once for each word, [softly] said Dad. She tried again, slowly this time. [in a bright, happy girl voice, slowly] We, love, you, Gran!
- S4035-5: [in a bright, happy girl voice, excited] Four claps, so four words! [softly] said Noemi. [warmly] Dad wrote one word on each card and hung all four over the door.
- S4035-6: [delighted] When Gran came in with her suitcase, she read the sign and hugged them both.
- S4035-7: [slowly, warmly] Say a sentence slowly, clap once for each word, and count the claps.

### A house for Pickle (S4039, two-words-make-one)

- S4039-1: [cheerful] Bruno's dog, Pickle, loved to nap on the warm grass in the backyard.
- S4039-2: [rain pattering] [worried] One day, rain began to fall, and Pickle got wet from his nose to his tail. He ran inside, and Mom dried him off. [in a warm, calm mom voice] We need a doghouse, [softly] she said.
- S4039-3: [puzzled] Bruno did not know that word, so Mom said it slowly. [in a warm, calm mom voice, slowly] Dog. House. Put the two words together, and what do you get?
- S4039-4: [pause] [thoughtful] Bruno thought about it for a moment, and then he smiled. [in a small, bright boy voice, excited] Doghouse, a house for a dog! [softly] he said.
- S4039-5: [warmly] So Bruno and Mom built a little doghouse together, and Pickle curled up inside, warm and dry.
- S4039-6: [playful] Then a bird landed on the doghouse roof, and Bruno laughed. [in a small, bright boy voice, delighted] Now we need a birdhouse, too! [softly] he said.
- S4039-7: [slowly, warmly] Two words can make one new word. Dog and house make doghouse.

### A birthday drum (S4043, clap-the-beats)

- S4043-1: [cheerful] Callum got a little drum for his birthday, and he wanted to drum every word he heard.
- S4043-2: [in a warm, cheerful grandma voice] Drum my favorite word, [softly] said Grandma. [in a warm, cheerful grandma voice, excited] Dinosaur! [eager] So Callum hit his drum just once, boom, as hard as he could.
- S4043-3: [in a bright, curious boy voice, puzzled] That does not sound like dinosaur, [softly] said Callum. [pause] So Grandma said it again, slowly this time, with a little stop between the beats. [in a warm, cheerful grandma voice, slowly] Dye, nuh, sore.
- S4043-4: [thoughtful] Callum listened, and he hit his drum once for each beat, boom, boom, boom. [in a bright, curious boy voice, delighted] Three booms, so dinosaur has three beats! [softly] said Callum.
- S4043-5: [playful] Then he said his own name slowly, with a stop between the beats. [in a bright, curious boy voice, slowly] Callum. Cal, lum. [thoughtful] He hit his drum once for each beat, boom, boom, and said, [in a bright, curious boy voice, delighted] Callum has two beats!
- S4043-6: [a dog barking] His dog barked, [playful] so Callum drummed the word dog, boom. [in a bright, curious boy voice] Dog has just one beat, [softly] he said, and Grandma laughed.
- S4043-7: [slowly, warmly] A word can have more than one beat. Say it slowly, and drum or clap once for each beat.

### Grandpa's hat (S4047, cat-or-hat)

- S4047-1: [cheerful] Lupe and Grandpa were going to the park, and the sun was bright and hot.
- S4047-2: [in a warm, gravelly grandpa voice] Lupe, can you get my hat? [softly] asked Grandpa. [eager] Lupe ran to his room, and she came back with Ziggy, their cat!
- S4047-3: [laughing] Grandpa laughed. [in a warm, gravelly grandpa voice, amused] A cat is not what I asked for! [softly] he said. [playful] Ziggy said meow, and Lupe giggled.
- S4047-4: [in a small, bright girl voice, curious] Can you say that again, please? [softly] asked Lupe. Grandpa said it slowly, and then he told her why. [in a warm, gravelly grandpa voice, slowly] Hat. [in a warm, gravelly grandpa voice] Hat and cat sound almost the same, so listen to the whole word.
- S4047-5: [pause] [thoughtful] This time Lupe listened carefully. [determined] She set Ziggy down, ran back to the room and brought Grandpa his hat.
- S4047-6: At the park, Grandpa pointed and said, [in a warm, gravelly grandpa voice] Let's sit on that big rock! [thoughtful] Lupe listened to the whole word. [in a small, bright girl voice, proud] Rock, not sock! [softly] she said, and they sat down on it together.
- S4047-7: [slowly, warmly] Some words sound almost the same. Listen to the whole word, and you can tell which one you heard.

### Soup with a moon (S4051, same-word-or-different)

- S4051-1: [cheerful] At dinner, Soren had a big bowl of soup, but he had nothing to eat it with.
- S4051-2: [playful] Dad smiled and said, [in a deep, playful dad voice, teasing] Here you go, eat your soup with this moon! [softly] And he held out a spoon.
- S4051-3: [laughing] Soren laughed so hard that his shoulders shook. [in a bright, giggly boy voice] A moon? That is silly, [softly] he said, [in a bright, giggly boy voice] because it is a spoon!
- S4051-4: [pause] [in a deep, playful dad voice, warmly] Moon and spoon sound almost the same, [softly] said Dad. [in a deep, playful dad voice] Only the very start is different, and that makes a whole new word.
- S4051-5: [thoughtful] Soren thought of a silly sentence of his own. [in a bright, giggly boy voice, playful] I wear a rock on my foot! [softly] he said, [playful] wiggling his sock.
- S4051-6: Dad laughed and said, [in a deep, playful dad voice] A rock? You mean a sock! [softly] Soren giggled and said, [in a bright, giggly boy voice, proud] Sock, sock, the very same word! [softly] Then they took turns making silly sentences until the soup was all gone.
- S4051-7: [slowly, warmly] Listen to every sound, from the start to the end. Rock and sock have just one different sound, and they are different words.

### A game on the porch (S4055, sun-and-sock)

- S4055-1: [cheerful] Ingrid and her mom sat on the porch step, and the sun was warm on their faces.
- S4055-2: [in a warm, gentle mom voice, playful] Let's play a game, [softly] said Mom. [in a warm, gentle mom voice] Sun starts with sss. Can you find something that starts with sss too?
- S4055-3: [curious] Ingrid looked up and saw something white in the daytime sky. [in a small, bright girl voice, excited] Moon! [softly] she said. [in a small, bright girl voice] The moon goes with the sun.
- S4055-4: [pause] [warmly] Mom smiled and said, [in a warm, gentle mom voice] They are both in the sky, [in a warm, gentle mom voice, slowly] but listen to the very start of each word. Mmm, moon. Sss, sun.
- S4055-5: [thoughtful] Ingrid said them slowly, and she wiggled her toes. [in a small, bright girl voice, delighted] Sss, sock! [softly] she said. [in a small, bright girl voice, delighted] Sock starts with sss, just like sun!
- S4055-6: [playful] Then Ingrid thought of more words that start with sss. [in a small, bright girl voice, excited] Sss, sand! Sss, seven! [laughing] she said, and she and Mom hissed like snakes until they laughed.
- S4055-7: [slowly, warmly] Listen to the very start of each word. Sock starts like sun, with sss, but moon does not.

### The beat robot (S4059, put-beats-together)

- S4059-1: [cheerful] Marisol was drawing with her pencil, and her little toy robot sat beside her. When she patted its head, it said a word in beats, one piece at a time.
- S4059-2: [playful] The robot went beep, and then it said its word. [in a beepy little robot voice] Peet, suh. [softly] Marisol held up her pencil and asked, [in a bright, curious girl voice] Is it pencil?
- S4059-3: [warmly] Dad smiled. [in a deep, kind dad voice] Pencil starts the same way, [softly] he said, [in a deep, kind dad voice] but listen to every beat and put them all together.
- S4059-4: [pause] So Marisol put down her pencil and said the beats again, closer and closer. [in a bright, curious girl voice, slowly] Peet, suh. Peet suh. [in a bright, curious girl voice, delighted] Pizza! [cheerful] The robot had said pizza all along!
- S4059-5: [laughing] Dad laughed and said, [in a deep, kind dad voice, playful] I made the robot say that. Guess what's for dinner? [cheerful] Then he set a big pizza on the table.
- S4059-6: After dinner, the robot said a new word. [in a beepy little robot voice, slowly] Rab, bit. [thoughtful] Marisol listened to every beat and shouted, [in a bright, curious girl voice, proud] Rabbit! [playful] Then she hopped like a bunny.
- S4059-7: [slowly, warmly] Some words start the same way. Listen to every beat, and put them all together to hear the word.

### Words that start like bus (S4063, think-of-a-word)

- S4063-1: [cheerful] Dario and his grandma sat at the bus stop, and the bus was late.
- S4063-2: [playful] Grandma had an idea. [in a soft, sunny grandma voice] Bus starts with buh, [softly] she said. [in a soft, sunny grandma voice] Let's find words that start like bus.
- S4063-3: [determined] Dario wanted to find a lot, so he thought and thought. [worried] But no words came at all!
- S4063-4: [pause] Grandma smiled. [in a soft, sunny grandma voice] Say the first sound, [softly] she said, [in a soft, sunny grandma voice] and then look and listen.
- S4063-5: [in a bright little boy voice, slowly] Buh, buh, [softly] said Dario, and he looked and listened. Then something chirped as it hopped by, and he shouted, [in a bright little boy voice, excited] Bird!
- S4063-6: [excited] After that, the words came fast. [in a bright little boy voice, excited] Bench! Bike! Big bag! [softly] said Dario. When the bus came, he laughed and said, [in a bright little boy voice, delighted] Bus! That one starts with buh too!
- S4063-7: [slowly, warmly] When you need a word that starts the same, say its first sound. Then look and listen for things that start with it.

### Two parts at the pond (S4067, dog-and-frog)

- S4067-1: [cheerful] Leilani and her grandpa sat by the pond, and their puppy splashed at the edge of the water.
- S4067-2: [in a warm, deep grandpa voice, playful] Want to play a game? [softly] asked Grandpa. [in a warm, deep grandpa voice] I will say a word in two parts, and you put the parts together. [in a warm, deep grandpa voice, slowly] Duh, og.
- S4067-3: [delighted] Leilani laughed. [in a small, bright girl voice, excited] Duh, og, dog! [softly] she said, [playful] and she pointed at the puppy, who barked.
- S4067-4: [pause] Then Grandpa said, [in a warm, deep grandpa voice, slowly] Fff-rrr, og. [thoughtful] Leilani heard fff at the start and og at the end, so she guessed, [in a small, bright girl voice, eager] Fog!
- S4067-5: [warmly] Grandpa smiled. [in a warm, deep grandpa voice, gently] Listen to the whole first part, [softly] he said. [in a warm, deep grandpa voice, slowly] It has two sounds said together, so listen for both. Fff-rrr.
- S4067-6: [thoughtful] Leilani listened for both sounds and said, [in a small, bright girl voice, slowly] Fff-rrr, og. [in a small, bright girl voice, excited] Frog! [cheerful] Just then a green frog hopped onto a log, and the puppy barked again.
- S4067-7: [slowly, warmly] Lots of words have a first part. Listen to the whole first part, and put it together with the end.

### The night picnic (S4071, star-and-spoon)

- S4071-1: [calm, warm] Rahul and his mom had a picnic in the backyard as the sky grew dark.
- S4071-2: [in a warm, gentle mom voice, playful] Let's play a listening game, [softly] said Mom. [in a warm, gentle mom voice] I will say two parts, and you put them together. [in a warm, gentle mom voice, slowly] Puh, ig.
- S4071-3: [thoughtful] Rahul thought, and then he said, [in a small, bright boy voice, eager] Pig! [softly] Next Mom said, [in a warm, gentle mom voice] I see something on our blanket, and its first part is sss-puh. Can you hand it to me?
- S4071-4: [eager] Rahul looked all around the blanket and pointed. [in a small, bright boy voice, proud] Salt starts with sss! [softly] he said.
- S4071-5: [warmly] Mom nodded. [in a warm, gentle mom voice] Salt does start with sss, [softly] she said, [in a warm, gentle mom voice, slowly] but listen to the whole first part. Sss-puh has two sounds said together.
- S4071-6: [pause] Rahul said it slowly. [in a small, bright boy voice, slowly] Sss-puh. [curious] Then he saw it on the blanket, shiny and silver. He handed it to Mom and said, [in a small, bright boy voice, excited] Spoon! Sss-puh, spoon!
- S4071-7: [hushed, full of wonder] Just then a bright light came out in the dark sky. Mom whispered, [in a warm, gentle mom voice, whispering] Sss-tuh. [eager] Rahul looked up and shouted, [in a small, bright boy voice, excited] Star!
- S4071-8: [slowly, warmly] Some words start with the same sound and have different first parts. Listen to the whole first part.

### Rhymes in the car (S4075, make-a-rhyme)

- S4075-1: [gently] On a long car ride with her dad, Zainab was bored, and so was her toy pig.
- S4075-2: [in a warm, easygoing dad voice, playful] Let's make rhymes, [softly] said Dad. [in a warm, easygoing dad voice] I say cat. Can you make a word that rhymes with cat?
- S4075-3: [curious] Zainab looked out the window at a red car going by. [in a small, bright girl voice, eager] Car! [softly] she said. Dad smiled and said, [in a warm, easygoing dad voice, gently] Car starts like cat, but a rhyme ends like it.
- S4075-4: [pause] [in a warm, easygoing dad voice, playful] Here is a trick, [softly] he said. [in a warm, easygoing dad voice, slowly] Cat ends with at. Keep that end, and change the first part. Buh, at, bat, and bat rhymes with cat!
- S4075-5: [excited] Zainab tried it. [in a small, bright girl voice, excited] Mmm, at, mat, and huh, at, hat! Sss, at, sat! [cheerful] she said, as fast as she could.
- S4075-6: [playful] Then Zainab held up her toy pig and made a silly one. [in a small, bright girl voice, giggling] Pig, big! Listen, Dad, a big pig! [laughing] Dad laughed so hard that Zainab laughed too.
- S4075-7: [slowly, warmly] To make a rhyme, keep the end of a word and change its first part.

### Grandma's sound game (S4079, sounds-in-a-word)

- S4079-1: [cheerful] Chidi sat at the kitchen table, and something warm was baking in Grandma's oven.
- S4079-2: [in a warm, soft grandma voice, playful] Let's play a sound game while it bakes, [softly] said Grandma. [in a warm, soft grandma voice] I will say the sounds of a word, one after another. [in a warm, soft grandma voice, slowly] Puh, eye.
- S4079-3: [eager] Chidi heard puh at the very start, so he guessed, [in a small, bright boy voice, excited] Pig! [warmly] Grandma smiled. [in a warm, soft grandma voice, gently] Pig does start with puh, she said, but listen to every sound.
- S4079-4: [pause] She said them again, slowly. [in a warm, soft grandma voice, slowly] Puh, eye. [thoughtful] Chidi listened for both sounds, puh and then eye, and he said them fast. [in a small, bright boy voice, delighted] Puh, eye, pie!
- S4079-5: [in a warm, soft grandma voice, delighted] That's it! [softly] said Grandma, and she took the warm pie out of the oven. [happy] Chidi clapped, and Grandma said the sounds of one more word. [in a warm, soft grandma voice, slowly] Shh, ooh.
- S4079-6: [curious] Chidi listened to every sound, one after another, and then he looked down at his own two feet. [in a small, bright boy voice, excited] Shoe! [laughing] he said, and he wiggled his foot.
- S4079-7: [playful] Chidi had a game too. [in a small, bright boy voice] Moon, [softly] he said, and he took it apart, one sound at a time. [in a small, bright boy voice, slowly] Mmm, ooh, nnn.
- S4079-8: [slowly, warmly] Lots of words are made of sounds, said one after another, like puh and eye in pie. Listen to every sound, and put them together.

### Too much to tell (S4083, draw-and-tell)

- S4083-1: [cheerful] Astrid had a great day at the park with Dad. She could not wait to tell Mom all about it.
- S4083-2: [sighs] But Mom was still at work. [in a small, bright girl voice, sad] I want to write her a note, [softly] said Astrid, [in a small, bright girl voice] but I cannot write words yet.
- S4083-3: [warmly] Dad gave her paper and crayons. [in a warm, easygoing dad voice, gently] You can draw it, [softly] he said. [in a warm, easygoing dad voice] A drawing can tell an idea too.
- S4083-4: [happy] So Astrid drew a big yellow sun and a red ball on green grass. [playful] Then she drew herself in the middle, kicking the ball.
- S4083-5: [excited] When Mom came home, Astrid held up her picture. [pause] Mom looked at the sun and the ball for a long moment, [warmly] and then she smiled.
- S4083-6: [in a warm, gentle mom voice, delighted] You played outside today! [softly] said Mom. [laughing] Astrid laughed and hugged her. [warmly] Her drawing had told Mom all about her day.
- S4083-7: [slowly, warmly] People draw and write to tell their ideas. A drawing can tell an idea too.

### The clean-up game (S4087, very-first-sound)

- S4087-1: [cheerful] At clean-up time, Mom put out two baskets. [in a warm, clear mom voice] This one is for things whose very first sound is sss, [softly] she said, [in a warm, clear mom voice] and that one is for fff.
- S4087-2: [playful] Emeka picked up his toy fish and said, [in a small, bright boy voice, slowly] Fish, fff! [cheerful] In it went, into the fff basket, and his little toy seal went into the sss basket.
- S4087-3: [curious] Then Emeka picked up his soft toy star and said, [in a small, bright boy voice, slowly] Star, sss-tuh. [puzzled] He looked at the two baskets. [in a small, bright boy voice, worried] There is no sss-tuh basket! he said.
- S4087-4: [pause] Mom smiled. [in a warm, clear mom voice, gently] Star starts with two sounds said together, [softly] she told him. [in a warm, clear mom voice, slowly] Say it slowly, and listen for the very first sound, just one.
- S4087-5: [thoughtful] Emeka said it slowly. [in a small, bright boy voice, slowly] Sss-tar. [in a small, bright boy voice, excited] Sss comes first! [happy] he said, and the star went into the sss basket.
- S4087-6: Last came his green toy frog. [in a small, bright boy voice, slowly] Fff-rrr, [softly] said Emeka, and then he listened for just one sound and said, [in a small, bright boy voice, proud] Fff! [cheerful] It went into the fff basket, and the floor was clean.
- S4087-7: [slowly, warmly] The very first sound of a word is just one sound, the sound you say first.

### Robot talk (S4091, sound-by-sound)

- S4091-1: [cheerful] Fatima and her dad were in the backyard, and Dad started to talk like a robot.
- S4091-2: [in a beepy, playful robot voice] I am a robot, [softly] he said in a beepy voice. [in a beepy, playful robot voice] I only hear words said sound by sound, with every sound on its own. What do you want to play with?
- S4091-3: [pause] Fatima wanted her kite, so she shouted, [in a small, bright girl voice, loudly] Kite! [amused] The robot just blinked. [in a beepy, playful robot voice] I only hear sounds, one at a time, he beeped.
- S4091-4: So Fatima took the word apart and said each sound slowly. [in a small, bright girl voice, slowly] Cuh, eye, tuh. [amused] The robot said them back and beeped, [in a beepy, playful robot voice, excited] That makes kite! [warmly] He handed the kite to her.
- S4091-5: Next the robot beeped a word, one sound at a time. [in a beepy, playful robot voice, slowly] Buh, oh, tuh. [eager] Fatima put the sounds together, fast, and shouted, [in a small, bright girl voice, excited] Boat! [happy] Then she found her little toy boat by the sandbox, right where she had left it.
- S4091-6: [in a small, bright girl voice, giggling] My turn to be the robot! [softly] said Fatima, and she took a word apart for Dad. [in a small, bright girl voice, slowly, like a robot] Mmm, ooh, nnn.
- S4091-7: Dad looked up and pointed, and there it was, pale in the blue sky. [in a warm, easygoing dad voice, delighted] Moon! he said.
- S4091-8: [slowly, warmly] Lots of words are made of sounds. Take a word apart to hear each sound, and put the sounds together to say the word.

### Far away (S4095, write-to-tell)

- S4095-1: [gently] Tamsin's grandpa lived far away, and she wanted to tell him all about her new kitten.
- S4095-2: [in a small, bright girl voice, worried] But I cannot write many words yet, [softly] she said to Mom. [in a small, bright girl voice, worried] How will Grandpa know?
- S4095-3: [warmly] Mom got out paper and crayons. [in a warm, gentle mom voice] People draw and write for lots of reasons, [softly] she said. [in a warm, gentle mom voice, gently] A letter in the mail tells someone far away about our day, and a heart means love.
- S4095-4: [happy] So Tamsin drew her kitten, small and gray. [tenderly] Beside it she drew a big red heart, for love. [proud] Then she wrote some letters she knew, and some marks that looked a little like letters.
- S4095-5: [cheerful] Mom helped her fold the letter into an envelope, and together they mailed it.
- S4095-6: [pause] A week later, Grandpa called. [in a warm, deep grandpa voice, delighted] I got your letter! he said. [in a warm, deep grandpa voice, warmly] You have a little gray kitten, and you love it very much! [joyful] Tamsin grinned, because her letter had told him everything.
- S4095-7: [slowly, warmly] People draw and write to tell their ideas, even to someone far away.

### The bedtime hunt (S4099, letters-and-sounds)

- S4099-1: [gently] At bedtime, Imogen sang her letter song while Dad tucked in her blanket. She knew the name of every letter.
- S4099-2: Dad smiled. [in a warm, low dad voice, playful] You know the names, [softly] he said, [in a warm, low dad voice, playful] so let's play a hunt. I will say a letter, and you find something here that starts with its sound. [in a warm, low dad voice, slowly] M.
- S4099-3: [curious] Imogen looked all around her room for an M. She looked on the shelf, under the bed and by the window. [in a small, bright girl voice, puzzled] There is no M in here at all, she said.
- S4099-4: [pause] Dad shook his head gently. [in a warm, low dad voice, gently] That is the name of the letter, [softly] he said. [in a warm, low dad voice, slowly] Letters have names, and they have sounds too. M says mmm, so find a thing that starts with mmm.
- S4099-5: [thoughtful] Imogen said it slowly. [in a small, bright girl voice, slowly] Mmm. [curious] Then she looked at the little light glowing on her bedside table. It was shaped like the one in the night sky, and she clapped. [in a small, bright girl voice, delighted] Moon! she said. Moon starts with mmm!
- S4099-6: [playful] Dad had two more sounds for her. [in a warm, low dad voice, slowly] S says sss, and B says buh, he said. [curious] Imogen looked down at the rug and up at her shelf. [in a small, bright girl voice, delighted] Sock, sss! Ball, buh! she said.
- S4099-7: [slowly, warmly] Letters have sounds. M says mmm, S says sss, and B says buh.

### A note for the fridge (S4103, space-between-words)

- S4103-1: [cheerful] Alfie wanted a note on the fridge, so Mom wrote one on a card for him to copy. Then she read it to him. [in a warm, bright mom voice, slowly] We like to play.
- S4103-2: [determined] Alfie copied every letter with his crayon, one after another. [proud] When he was done, he held his paper up next to Mom's card.
- S4103-3: [curious] On Mom's card, each word stood on its own. [puzzled] His letters bumped together in one long row. He could not tell where one word stopped and the next one started.
- S4103-4: [pause] Mom pointed at the space after her first word. [in a warm, bright mom voice] When we write, we leave a little space between words, [softly] she said. [in a warm, bright mom voice, slowly] A space shows where one word stops and the next word starts.
- S4103-5: [determined] Alfie tried again. [carefully] He wrote a word, put his finger down to leave a space, and then wrote the next word. [in a small, bright boy voice, slowly] We, like, to, play, [softly] he said, and each space was as wide as his finger.
- S4103-6: [in a warm, bright mom voice, warmly] Now each word stands on its own, and we can read them, [softly] said Mom. [in a warm, bright mom voice, delighted] We like to play! [cheerful] She taped his note to the fridge, and off they went to play.
- S4103-7: [slowly, warmly] When we write, we leave a space between words, so we can see where each word starts.

### A card for Dad (S4131, look-and-write)

- S4131-1: [cheerful] Matilda made Dad a card with a red flower on its front.
- S4131-2: [in a warm, gentle grandpa voice] Now it needs your name inside, [softly] said Grandpa. [thoughtful] Matilda knew her name started with M.
- S4131-3: [determined] She picked up her crayon, opened the card and made big marks, up, down and around. [curious] Then she stopped and looked. [in a small, bright girl voice, sadly] That does not look like an M, [softly] she said sadly.
- S4131-4: [pause] Grandpa took a pencil and wrote her name on a slip of paper. [in a warm, gentle grandpa voice, kindly] Those marks are a great start, [softly] he said. [in a warm, gentle grandpa voice, slowly] Now let's make a real letter. See the big letter that comes first? That is your M. Look at it, start at the top, and make the same shape.
- S4131-5: [carefully] Matilda looked hard at his letter M. She put her crayon at the top and drew down, then looked again and made the next line. Line by line, the same shape came. [in a small, bright girl voice, delighted] I made an M! [softly] she said. [in a small, bright girl voice, delighted] It looks like yours!
- S4131-6: [in a warm, gentle grandpa voice, proud] M for Matilda, [softly] said Grandpa, [in a warm, gentle grandpa voice, proud] and now Dad will know who made it. [cheerful] Matilda put down her crayon, closed the card and stood it on the table for Dad.
- S4131-7: [slowly, warmly] To make a real letter, look at one first, and make the same shape.

### A game at the zoo (S4107, hear-it-in-the-name)

- S4107-1: [cheerful] At the zoo, Dad had a game for Harriet.
- S4107-2: [in a warm, easygoing dad voice, playful] I will say a letter, [softly] he said. [in a warm, easygoing dad voice] You find the animal whose name starts with the letter's sound. Here is the first one. [in a warm, easygoing dad voice, slowly] Z.
- S4107-3: [thoughtful] Harriet knew the name of Z, but not its sound. [worried] She tried hard to remember, and nothing came. [in a small, bright girl voice, worried] I do not know what Z says, she said.
- S4107-4: [pause] Dad crouched down beside her. [in a warm, easygoing dad voice, gently] For some letters, the sound is right at the start of the name, [softly] he said. [in a warm, easygoing dad voice, slowly] Say the name of Z slowly, and listen for the sound that comes first.
- S4107-5: [thoughtful] Harriet said it slowly. [in a small, bright girl voice, slowly] Z. [curious] At the very start of the name she heard it. Right then she spotted black and white stripes behind a fence. [in a small, bright girl voice, delighted] Z says zzz! she said. Zebra starts with zzz!
- S4107-6: [playful] Dad gave her T, then K, then B, and she said each name slowly. [in a small, bright girl voice, delighted] Tuh, tiger! Cuh, kangaroo! Buh, bear! [softly] she called, [cheerful] and she found all three, even a big brown bear sitting by its pool.
- S4107-7: [slowly, warmly] For some letters, the sound is at the start of the name. B says buh, T says tuh, and K says cuh.

### The indoor hunt (S4111, end-of-the-name)

- S4111-1: [calm, cozy] Rain tapped the window, so Rupert and Grandma played a letter hunt on the sofa.
- S4111-2: [in a warm, clear grandma voice, playful] I will say a letter, [softly] said Grandma. [in a warm, clear grandma voice] Find a thing in this room that starts with the letter's sound. [in a warm, clear grandma voice, slowly] The letter is F.
- S4111-3: [thoughtful] Rupert knew B says buh, because its name starts with buh. So he said the name of F and listened for the first sound. [puzzled] But he found nothing that started that way.
- S4111-4: [pause] Grandma patted his knee. [in a warm, clear grandma voice, gently] For some letters, the sound is at the end of the name, [softly] she said. [in a warm, clear grandma voice, slowly] Say the name of F slowly, and listen for the sound that comes last.
- S4111-5: [thoughtful] Rupert said it slowly. [in a small, bright boy voice, slowly] F. [curious] At the very end he heard fff, so he looked around and then up. [in a small, bright boy voice, excited] The fan! he said. Fan starts with fff!
- S4111-6: [playful] Grandma gave him S next, and he listened again. At the end of its name he heard sss, so he wiggled his foot. [in a small, bright boy voice, delighted] Sock! said Rupert. [cheerful] Then came M, and he heard mmm at its end, so he pointed at the table. [in a small, bright boy voice, proud] Mug! he said. Mug starts with mmm!
- S4111-7: [slowly, warmly] For some letters, the sound is at the end of the name. M says mmm, S says sss, and F says fff.

### Under the bus picture (S4115, spaces-between-words)

- S4115-1: [cheerful] A big bus rolled past Josie's window every morning. One day she drew it and wanted words under her picture.
- S4115-2: From the sink, Mom said, [in a warm, gentle mom voice] Tell me the words, and I will tell you the letters. [curious] Josie said, [in a small, bright girl voice] I see the big bus. [cheerful] Mom called out each letter while Josie wrote.
- S4115-3: [curious] Mom came to look and tipped her head. [puzzled] The letters ran together in one long row, so she could not see where each word started and stopped.
- S4115-4: [pause] Mom sat down. [in a warm, gentle mom voice] New writers can make a space with a finger, [softly] she said. [in a warm, gentle mom voice, slowly] Write a word, put your finger down after it, and write the next word on the other side.
- S4115-5: [determined] Josie took a new strip of paper. [carefully] She wrote a word, put her finger down after it, and wrote the next word past her finger. [in a small, bright girl voice, slowly] See, the, big, bus, that makes four, she said.
- S4115-6: [in a warm, gentle mom voice, playful] A word can be one letter, like I, Mom said. [cheerful] So Josie counted again. [in a small, bright girl voice, slowly, then delighted] I, see, the, big, bus, that makes five! she said. [cheerful] Then she taped the strip under her picture.
- S4115-7: [slowly, warmly] When we write, we leave a space between words, so a reader can see where each word starts and stops.

### In it goes (S4119, start-or-end)

- S4119-1: [cheerful] Ollie's toys covered the rug, so Grandpa made cleaning up a game.
- S4119-2: [in a warm, clear grandpa voice, playful] Listen for my letter, [softly] he said. [in a warm, clear grandpa voice] Find a toy that starts with its sound, and in it goes. [in a warm, clear grandpa voice, slowly] P.
- S4119-3: [thoughtful] Ollie said the name of P slowly and heard puh first. [in a small, bright boy voice, delighted] Puppet! [softly] he said, and in it went. Then Grandpa said X, and Ollie listened to its start. [puzzled] Nothing started that way.
- S4119-4: [pause] [in a warm, clear grandpa voice, gently] For N and X, the sound is at the end of the name, [softly] said Grandpa. [in a warm, clear grandpa voice, slowly] Say its name slowly, and listen to its end. X often comes at the end of a word.
- S4119-5: Ollie said it slowly. [in a small, bright boy voice, slowly] X. [puzzled] At the end he heard cuh-sss, but nothing started that way. [delighted] He looked at what he was filling and laughed. [in a small, bright boy voice, laughing] Box! he said. Box ends with cuh-sss!
- S4119-6: When Grandpa said D, Ollie heard duh first. [in a small, bright boy voice, delighted] Duck! [softly] he said, and in it went. At the end of N's name, he heard nnn. [in a small, bright boy voice, proud] Net! said Ollie. Net starts with nnn! [cheerful] In went the net and the last of the toys, and on went the lid.
- S4119-7: [slowly, warmly] Some letters have their sound in their name. P and D have it at the start, and N and X have it at the end.

### A word for the fox (S4123, write-by-sounds)

- S4123-1: [cheerful] For Aunt Maeve, Greta drew an orange fox with a big fluffy tail.
- S4123-2: [in a warm, lively aunt voice] Write its name under it, [softly] said Aunt Maeve, [in a warm, lively aunt voice] so everyone knows what it is. [hesitant] Greta picked up her crayon and put it down again.
- S4123-3: [in a small, bright girl voice, worried] I can't write fox, [softly] she said, [in a small, bright girl voice, worried] because I don't know which letters it needs. [sadly] She pushed the paper away.
- S4123-4: [pause] Aunt Maeve slid it back. [in a warm, lively aunt voice, gently] You know what letters say, [softly] she said, [in a warm, lively aunt voice, slowly] so say the word slowly. Write the letter for its first sound, and then the letter for its last sound. I will help with the middle.
- S4123-5: [thoughtful] Greta said it slowly. [in a small, bright girl voice, slowly, then delighted] Fox. Fff comes first, and F says fff! [softly] she said, and wrote the letter F. [carefully] At the end she heard cuh-sss, so she wrote the letter X, with room in the middle.
- S4123-6: [cheerful] Aunt Maeve wrote the letter O between them, and there was the whole word. Then Greta drew a sun and said it slowly too. [in a small, bright girl voice, slowly, then proud] Sun. Sss first and nnn last! [softly] she said, and wrote the letter S and the letter N. [cheerful] Aunt Maeve filled the middle.
- S4123-7: [slowly, warmly] To write a word, say it slowly. Write the letter for its first sound, and then the letter for its last sound.

### Bear hides (S4127, hear-it-in-a-word)

- S4127-1: [playful] Ansel covered his eyes while Uncle Percy hid Bear, his teddy bear.
- S4127-2: [in a warm, cheerful uncle voice, playful] Bear is near something that starts with a letter's sound, [softly] said Uncle Percy. [in a warm, cheerful uncle voice, slowly] The letter is W.
- S4127-3: [cheerful] Ansel had a trick for letters. He said the name of W slowly and heard duh first. [in a small, bright boy voice, sure of himself] Duh, door! [softly] he said, and he looked behind the door. [puzzled] No bear was there.
- S4127-4: [pause] Uncle Percy knelt beside him. [in a warm, cheerful uncle voice, gently] W's name starts with duh, but W does not say duh, [softly] he said. [in a warm, cheerful uncle voice, slowly] For some letters, we hear the sound in a word. Listen to the start of this word. Watermelon.
- S4127-5: Ansel said it slowly. [in a small, bright boy voice, slowly, then delighted] Watermelon. Wuh! W says wuh! [softly] he said. He looked around, and there sat something red on wheels. [in a small, bright boy voice, delighted] Wagon starts with wuh! [cheerful] he shouted, and under its blanket was Bear.
- S4127-6: [playful] Uncle Percy hid Bear three more times, and the letters were H, C and G. Each time, Ansel asked for a word for the letter and listened to its start. [in a small, bright boy voice, delighted] House, huh, hat! Cup, cuh, coat! Goat, guh, guitar! [cheerful] he called, and he found Bear every time.
- S4127-7: [slowly, warmly] For these four letters, we hear the sound in a word. C says cuh, G says guh, H says huh, and W says wuh.

### I spy on the rug (S4135, q-v-and-y)

- S4135-1: [playful] Bridget and her friend Edith played I spy on Grandma's rug.
- S4135-2: [in a small, bright girl voice, playful] I spy something that starts with Y, [softly] said Bridget. [cheerful] Her letter book showed it beside a Y.
- S4135-3: [in a small, bouncy, giggly girl voice] Y's name starts with wuh, [softly] said Edith, [in a small, bouncy, giggly girl voice, curious] so is it the window? Is it the wall? [puzzled] Bridget shook her head, and Edith flopped on the rug.
- S4135-4: [pause] [softly] Bridget whispered her word to herself to hear its start, then said, [in a small, bright girl voice, delighted] Yuh! My word does not start with wuh. It starts with yuh, so Y says yuh!
- S4135-5: [curious] Edith looked again, into Grandma's basket. [in a small, bouncy, giggly girl voice, sing-song] Yuh, yuh, yarn! [cheerful] she sang, pointing at a soft blue ball.
- S4135-6: [in a warm, low grandma voice, slowly] For Q and Y, listen to the start of a word, not to the name, [softly] said Grandma. [in a warm, low grandma voice, slowly] But V's name starts with vvv, so V says vvv.
- S4135-7: [playful] Then Grandma spied something that starts with V. [in a small, bouncy, giggly girl voice, delighted] Vvv, van! [softly] said Edith, pointing at a toy van on the rug.
- S4135-8: [curious] Last came Q. Bridget remembered the word queen from her letter book and listened to its start. [in a small, bright girl voice, proud] Kwuh, quilt! [warmly] she said, and Grandma wrapped them both in her quilt.
- S4135-9: [slowly, warmly] Q says kwuh, V says vvv, and Y says yuh. For Q and Y, listen to the start of a word, not to the name.

### Whose lunch? (S4139, write-your-name)

- S4139-1: [cheerful] Dad packed two lunches for the park. Both bags looked the same.
- S4139-2: [in a warm, deep dad voice, playful] Mine has hot peppers, [softly] said Dad, and gave Hector the other one. [determined] Hector wanted no peppers, so he took a marker.
- S4139-3: [proud] He knew all the letters of his name and wrote them on his bag. [in a small, bright boy voice, proud] That says Hector! [softly] he said.
- S4139-4: [pause] [in a warm, deep dad voice, gently] These are your letters, but mixed up, [softly] said Dad. [in a warm, deep dad voice, slowly] If the letters get mixed up, it is not the name anymore.
- S4139-5: [warmly] Dad put Hector's lunch in a new bag and wrote Hector at the top. [in a warm, deep dad voice] A name's letters always go in the same order, [softly] he said, [in a warm, deep dad voice, slowly] so write it under my writing, one letter at a time. Start with the big first letter.
- S4139-6: [carefully] Hector wrote the big H first and looked at Dad's writing for each letter after it. He put down the marker and pointed from left to right. [in a small, bright boy voice, slowly] H, e, c, t, o, r, [softly] said Hector. [in a small, bright boy voice, delighted] Every letter is in the same place as yours!
- S4139-7: [cheerful] At the park, Hector found his name and opened his own bag. [in a small, bright boy voice, delighted] No peppers! [softly] he said.
- S4139-8: [slowly, warmly] A name's letters always go in the same order. Write the big first letter first, then each letter after it, from left to right.

### Knock, knock (S4143, a-e-and-i)

- S4143-1: [playful] Daphne and Grandpa built an igloo out of pillows. [cheerful] Grandpa crawled inside to guard the door.
- S4143-2: [in a small, clear girl voice, playful] Knock, knock, [softly] said Daphne. [in a low, rumbly grandpa voice, playful] Which letter says the sound your friend's name starts with? [softly] asked Grandpa.
- S4143-3: [playful] Daphne held up her toy elephant and said its name fast. [in a small, clear girl voice, quickly] Elephant! Is it the letter I? [softly] she asked.
- S4143-4: [pause] [in a low, rumbly grandpa voice, gently] Say it slowly, [softly] said Grandpa, [in a low, rumbly grandpa voice, slowly] and listen to its very start. In lots of words, E says the sound at the start of elf. I says the sound at the start of insect.
- S4143-5: [in a small, clear girl voice, slowly] Elephant, [softly] said Daphne slowly. [in a small, clear girl voice, delighted] It starts like elf, so it is E! [cheerful] she said. In marched the elephant.
- S4143-6: [cheerful] Next, Daphne fetched an apple from the kitchen. [in a low, rumbly grandpa voice, slowly] The letter A says the sound at the start of ant, [softly] said Grandpa.
- S4143-7: [in a small, clear girl voice, slowly] Apple, [softly] said Daphne slowly. [in a small, clear girl voice, delighted] Apple starts like ant, so it is the letter A! [cheerful] she said, and in it went.
- S4143-8: [in a low, rumbly grandpa voice, playful] And our igloo? [softly] asked Grandpa. Daphne said it slowly. [in a small, clear girl voice, slowly, then proud] Igloo starts like insect, so it is the letter I! [warmly] she said, and crawled inside.
- S4143-9: [slowly, warmly] In lots of words, the letter A says the sound at the start of apple. E says the sound at the start of elephant. I says the sound at the start of igloo.

### The next tank (S4148, o-and-u)

- S4148-1: [cheerful] It rained all the way to the aquarium. [playful] Mom closed her umbrella at the door, and she and Gideon went to watch an otter swim.
- S4148-2: [in a warm, bright mom voice, slowly] In lots of words, O says the sound at the start of otter, [softly] said Mom. [in a warm, bright mom voice, playful] What else here starts that way?
- S4148-3: [playful] Gideon looked around. [in a small, husky boy voice, sure of himself] Umbrella! [softly] he said, and he pointed at Mom's.
- S4148-4: [pause] [in a warm, bright mom voice, gently] Say them both slowly, [softly] said Mom, [in a warm, bright mom voice, slowly] and listen to the very start. Otter. Umbrella.
- S4148-5: [thoughtful] Gideon said them slowly. [in a small, husky boy voice, surprised] They do not start the same way! [softly] he said.
- S4148-6: [in a warm, bright mom voice, warmly] Right, [softly] said Mom. [in a warm, bright mom voice, slowly] Umbrella starts with the sound that U says, the sound at the start of up.
- S4148-7: [curious] They walked on, and at the next tank something with long, curly arms waved at them. [in a small, husky boy voice, delighted] Octopus! [softly] said Gideon. [in a small, husky boy voice, delighted] Octopus starts like otter!
- S4148-8: [in a warm, bright mom voice, warmly] So it starts with the sound that O says, [softly] said Mom. [cheerful] When it was time to go, the rain had not stopped.
- S4148-9: [in a warm, bright mom voice, playful] Which letter says the sound umbrella starts with, O or U? [softly] asked Mom. [in a small, husky boy voice, proud] U! [cheerful] said Gideon, and up went the umbrella.
- S4148-10: [slowly, warmly] In lots of words, O says the sound at the start of octopus. U says the sound at the start of umbrella and up.

### Pancake letters (S4161, small-letters)

- S4161-1: [cheerful] Dad made pancakes shaped like letters. He put a big round one with a hole in the middle on his own plate. [in a deep, easy dad voice, playful] Big O, [softly] he said.
- S4161-2: [playful] Next he gave Florence a little round one with a hole. [in a small, peppy girl voice, sure of herself] That is not an O, [softly] said Florence. [in a small, peppy girl voice, sure of herself] It is too small!
- S4161-3: [pause] Dad set the two plates side by side. [in a deep, easy dad voice, gently] Look at the shape, [softly] he said. [in a deep, easy dad voice, slowly] Each one goes all the way around.
- S4161-4: [curious] Florence looked from the big one to the little one and back again. [in a small, peppy girl voice, surprised] They are the same shape! [softly] she said. [in a small, peppy girl voice, delighted] Mine is only smaller.
- S4161-5: [in a deep, easy dad voice, slowly] Big O and small o are the same letter, with the same name, [softly] said Dad. [in a deep, easy dad voice, slowly] Big O is tall, and small o is short.
- S4161-6: [playful] They ate their O pancakes. Then Dad crossed two long strips of pancake on his plate and two short ones on hers. [in a small, peppy girl voice, delighted] Big X and small x! [softly] said Florence. [in a small, peppy girl voice, proud] Each one is two lines that cross.
- S4161-7: [cheerful] Last came a pancake with a point at its bottom for each of them. [in a small, peppy girl voice, proud] Big V and small v, [warmly] said Florence, and she held hers up beside his.
- S4161-8: [slowly, warmly] Big or small, it is the same letter. Some small letters look just like their big letters, only smaller.

### The note that came back (S4165, end-marks)

- S4165-1: [hopeful] Quentin wanted his big sister to come out and play. [in a soft, sunny mom voice, playful] Let's slide a note under her door, [softly] said Mom.
- S4165-2: [cheerful] Mom wrote what Quentin said. We have a ball. [in a soft, sunny mom voice, slowly] That sentence tells, so it ends with a period, one little dot, [softly] said Mom.
- S4165-3: [in a small, eager boy voice, asking] Can you play? [softly] said Quentin next. [in a small, eager boy voice, sure of himself] Put a dot on that one too!
- S4165-4: [pause] [curious] Mom read it back with a dot, and her voice went down. [in a soft, sunny mom voice, flat, telling] Can you play. [puzzled] That sounded like telling, and Quentin shook his head.
- S4165-5: [in a small, eager boy voice, surprised] But I am asking! [softly] said Quentin. [in a soft, sunny mom voice, slowly] A sentence that asks ends with a question mark, [softly] said Mom. She drew a curl with a dot under it.
- S4165-6: [playful] They slid the note under the door. [curious] Soon it slid back with new words and a new mark, a line with a dot under it.
- S4165-7: [in a soft, sunny mom voice, warmly] That is an exclamation point, [softly] said Mom. [in a soft, sunny mom voice, slowly] It ends a sentence said with a strong feeling, like the one your sister wrote. [in a soft, sunny mom voice, reading aloud, joyful] I can play!
- S4165-8: [delighted] The door flew open, and out came Nayeli with a ball of her own.
- S4165-9: [slowly, warmly] A period ends a sentence that tells. A question mark ends a sentence that asks. An exclamation point ends one said with a strong feeling.

### Click goes the egg (S4169, almost-the-same)

- S4169-1: [cheerful] Vivian had pulled her yellow toy eggs apart. Each had a big letter on one half and a small letter on the other.
- S4169-2: [curious] She picked up a half with a small letter. The letter was round at its bottom, with a line all the way down its right side.
- S4169-3: [puzzled] Vivian looked for a big letter just like it and found none. [in a small, bright girl voice, worried] This egg has lost its other half! [softly] she said.
- S4169-4: [pause] [in a warm, low aunt voice, gently] Look again, [softly] said her aunt. [in a warm, low aunt voice, slowly] Some small letters look a lot like their big letters, with one small change.
- S4169-5: [curious] Vivian looked again. One big letter was round at its bottom too, and open at its top. [in a small, bright girl voice, surprised] Big U! [softly] she said. [in a small, bright girl voice, delighted] Mine is a little different on one side.
- S4169-6: [in a warm, low aunt voice, slowly] Small u goes straight down on its right side, and big U curves, [softly] said her aunt. [playful] Click went the egg.
- S4169-7: [curious] The next one had a long tail that hung down low. [in a small, bright girl voice, proud] Small y has two arms at its top, like big Y! [softly] said Vivian. [playful] Click.
- S4169-8: [cheerful] Another had a tall line and two short arms. [in a small, bright girl voice, proud] Small k goes with big K! [warmly] said Vivian, and that egg clicked too.
- S4169-9: [slowly, warmly] Some small letters look a lot like their big letters, each with one small change.

### Tap a key (S4173, more-small-letters)

- S4173-1: [cheerful] Grandma let Shawn type on her laptop, where the keys had big letters on them. [in a gentle, crackly grandma voice, playful] Type a T for me, [softly] she said.
- S4173-2: [curious] Shawn tapped the key with the big T. Up came a line with a short line across it, and a little curve at its bottom.
- S4173-3: [in a small, husky boy voice, surprised] That is not T! [softly] said Shawn. [in a small, husky boy voice, sure of himself] Big T has a line across its very top.
- S4173-4: [puzzled] He tapped the key again, and the same letter came up. [in a small, husky boy voice, worried] Your keys are mixed up, Grandma! [softly] he said.
- S4173-5: [pause] [in a gentle, crackly grandma voice, gently] That is small t, [softly] said Grandma. [in a gentle, crackly grandma voice, slowly] Some small letters look different from their big letters, so we learn each small shape.
- S4173-6: [curious] Shawn tapped the key with the big E. Up came a round letter with a line across its middle. [in a small, husky boy voice, delighted] So that is small e! [softly] said Shawn. [in a small, husky boy voice, proud] It goes with big E.
- S4173-7: [playful] Next he tapped the big I. Up came a short line with a dot on top. [in a small, husky boy voice, proud] Small i goes with big I! [warmly] said Shawn.
- S4173-8: [slowly, warmly] Some small letters look different from their big letters, so we learn each small shape and the big letter it goes with.

### Who found the hat? (S4177, listen-to-the-story)

- S4177-1: [cheerful] Grandma brushed Tabitha's hair and told her a story. [playful] Tabitha was busy wiggling her toes.
- S4177-2: [in a soft, sing-song grandma voice, telling a story] A duck lost a hat and felt sad, [softly] said Grandma. [in a soft, sing-song grandma voice, telling a story] The duck looked under the bed, but the hat was not there. Then a bear found the hat in a box, and the duck felt happy.
- S4177-3: [in a soft, sing-song grandma voice, curious] Who found the hat? [softly] asked Grandma. Tabitha had not heard that part. [in a small, chirpy girl voice, sure of herself] It was the duck's hat, so the duck found it! [softly] she said.
- S4177-4: [pause] Grandma put down the brush. [in a soft, sing-song grandma voice, gently] A story tells who is in it and what happens, [softly] she said. [in a soft, sing-song grandma voice, slowly] Listen for who is in it, what they do, and where things are.
- S4177-5: [warmly] She told the story again. [curious] This time Tabitha kept her toes still and listened to every part.
- S4177-6: [in a soft, sing-song grandma voice, playful] Who found the hat, and where? [softly] asked Grandma. [in a small, chirpy girl voice, delighted] The bear found it in the box! And the duck felt happy! [softly] said Tabitha.
- S4177-7: [in a soft, sing-song grandma voice, warmly] And which part of the story did you like best? [softly] asked Grandma. [in a small, chirpy girl voice, happily] When the bear found the hat, [playful] said Tabitha, and she wiggled her toes again.
- S4177-8: [slowly, warmly] When you hear a story, listen for who is in it, what they do, and where things are. Then you can answer questions about it.

### A fish in the mail (S4181, pictures-and-words)

- S4181-1: [cheerful] A card came in the mail for Barnaby. [curious] On its front was a picture of an orange fish.
- S4181-2: [in a small, breathy boy voice, excited] Someone is sending me a fish! [softly] said Barnaby. [puzzled] He looked and looked at the picture, but it did not show him who.
- S4181-3: [pause] Mom turned the card over. [curious] The back had no picture at all, only rows of little letters.
- S4181-4: [in a warm, lively mom voice, gently] These are words, [softly] said Mom, [in a warm, lively mom voice, slowly] and they are made of letters. The picture shows us a fish, and the words tell us something, so we read the words.
- S4181-5: [thoughtful] Barnaby could not read yet. He put his finger under the words and asked, [in a small, breathy boy voice, curious] What does this say?
- S4181-6: [warmly] Mom read the words out loud. [in a warm, lively mom voice, reading aloud] I have a new pet fish, so come and see it. Love, Grandpa.
- S4181-7: [cheerful] So that afternoon they went to Grandpa's house, and there swam the fish, as orange as its picture. A jar on the shelf had words on it, and Barnaby pointed at them. [in a small, breathy boy voice, curious] What does this say? [softly] he asked, and Grandpa read it out loud for him. [in a deep, crinkly grandpa voice, playful] Fish food!
- S4181-8: [slowly, warmly] A picture shows us something, and words tell us something too. When you see words, you can ask a grown-up, what does this say?

### Where did they go? (S4185, story-questions)

- S4185-1: [cheerful] Dad told Desmond a story on the couch, while their dog napped on the rug. [in a warm, easy dad voice, telling a story] One morning, when the sun was up, the fox and the owl went out, [softly] he said.
- S4185-2: [in a warm, easy dad voice, telling a story] The fox found a kite, and the owl found a book, [softly] said Dad. That was the end.
- S4185-3: [curious] Dad had not said where they went, and Desmond wanted to know the place.
- S4185-4: [thoughtful] So he asked, [in a small, quick boy voice, hopeful] Who went? [in a warm, easy dad voice, kindly] The fox and the owl, [softly] said Dad. That was not it, so he asked what they found, and Dad said a kite and a book.
- S4185-5: [pause] [in a warm, easy dad voice, gently] To know a place, start with where, [softly] said Dad. [in a warm, easy dad voice, slowly] A who question asks about someone, and a what question can ask about a thing. A where question asks about a place.
- S4185-6: [in a small, quick boy voice, eager] Where did the fox and the owl go? [softly] asked Desmond. [in a warm, easy dad voice, delighted] To the lake! [softly] said Dad.
- S4185-7: [in a small, quick boy voice, curious] When did they go? [playful] asked Desmond next. Dad said, [in a warm, easy dad voice, warmly] A when question asks about a time. They went one morning, when the sun was up.
- S4185-8: [warmly] Now Desmond knew every part of the story, and he asked for another one.
- S4185-9: [slowly, warmly] Listen for who, what, where and when in a story, and ask questions about it too.

### Then what? (S4189, what-happens-next)

- S4189-1: [cheerful] Dad read Sylvie a book on a blanket under the big tree. [playful] Sylvie loved to guess what came next.
- S4189-2: [in a calm, friendly dad voice, reading aloud] It was night, and the moon was up, [softly] Dad read. [in a calm, friendly dad voice, reading aloud] Ben yawned a big yawn.
- S4189-3: [in a calm, friendly dad voice, curious] What will Ben do next? [softly] asked Dad. Sylvie loved to play ball, so she said, [in a tiny, bubbly girl voice, sure of herself] He will play ball!
- S4189-4: [curious] Dad turned the page. [in a calm, friendly dad voice, reading aloud] Ben went to bed, [softly] he read. Sylvie's smile slid away, and she said, [in a tiny, bubbly girl voice, let down] My guess was not right.
- S4189-5: [pause] [in a calm, friendly dad voice, kindly] That is okay, [softly] said Dad. [in a calm, friendly dad voice, slowly] Clues help us make a good guess. A clue is something the story tells us. The moon and the big yawn were clues that Ben was sleepy.
- S4189-6: [warmly] Dad read on. [in a calm, friendly dad voice, reading aloud] It was very cold, and snow was falling. Ava wanted to play outside, and her cat sat in the window. [in a calm, friendly dad voice, curious] What will Ava do next? [softly] he asked.
- S4189-7: [thoughtful] This time Sylvie thought about the story. [in a tiny, bubbly girl voice, working it out] Snow is cold, [softly] she said, [in a tiny, bubbly girl voice, sure of herself] so Ava will put on her warm coat!
- S4189-8: [in a calm, friendly dad voice, playful] Let's listen and find out, [softly] said Dad. He turned the page.
- S4189-9: [in a calm, friendly dad voice, reading aloud] Ava put on her warm coat, [softly] he read. Sylvie clapped and said, [in a tiny, bubbly girl voice, delighted] The snow was my clue!
- S4189-10: [slowly, warmly] Use clues to guess what will happen next, and then listen to find out.

### How to be a bear (S4193, act-it-out)

- S4193-1: [cheerful] Roscoe and Grandma sat on the rug with a book. [in a bright, twinkly grandma voice, reading aloud] The bear put on a hat, [softly] she read, [in a bright, twinkly grandma voice, reading aloud] and then the bear played with a ball.
- S4193-2: [in a bright, twinkly grandma voice, playful] Let's act it out! [softly] said Grandma. [in a bright, twinkly grandma voice, playful] You can be the bear.
- S4193-3: [puzzled] Roscoe looked down at his arms, and he saw no fur and no big paws. [in a small, husky boy voice, unsure] I can't be the bear, [softly] he said. [in a small, husky boy voice, unsure] I don't look like one.
- S4193-4: [pause] [in a bright, twinkly grandma voice, kindly] You don't have to look like one, [softly] said Grandma. [in a bright, twinkly grandma voice, slowly] To act out a story, we pretend. We do what the friends in the story did, in the same order.
- S4193-5: [thoughtful] Roscoe thought about the story. [in a small, husky boy voice, eager] First the bear put on a hat! [softly] he said.
- S4193-6: [cheerful] So Grandma got her straw hat from the shelf, and Roscoe took a ball from the toy basket. [in a bright, twinkly grandma voice, gently] Things we use to act are called props, [softly] said Grandma.
- S4193-7: [playful] Roscoe growled a big bear growl. [carefully] He put on the hat. [happily] Then he tossed the ball to Grandma, and she tossed it back.
- S4193-8: [in a bright, twinkly grandma voice, delighted] That is just what the bear did! [softly] said Grandma. Roscoe held out the hat to her. [in a small, husky boy voice, playful] Now you be the bear, [softly] he said.
- S4193-9: [slowly, warmly] To act out a story, pretend to be its friends, and do what they did, in order.

### Why the umbrella? (S4197, story-clues)

- S4197-1: [cheerful] The sun was hot, and Grandpa hung the wash on the clothesline. [warmly] Wendell handed him socks from the basket.
- S4197-2: [warmly] Grandpa told him a story. [in a slow, rumbly grandpa voice, telling a story] Leo pulled on his boots and opened his umbrella, [softly] he said.
- S4197-3: [puzzled] Wendell looked up at the bright blue sky. [in a small, piping boy voice, puzzled] Why did Leo do that? [softly] he asked. [in a small, piping boy voice, puzzled] It is sunny!
- S4197-4: [pause] [in a slow, rumbly grandpa voice, kindly] It is sunny here, [softly] said Grandpa, [in a slow, rumbly grandpa voice, gently] but is it sunny where Leo is? The story does not say, so we use its clues.
- S4197-5: [thoughtful] Wendell thought hard. [in a small, piping boy voice, slowly] An umbrella and boots are for rain, [softly] he said, [in a small, piping boy voice, delighted] so it was raining in the story!
- S4197-6: [warmly] Grandpa nodded and went on. [in a slow, rumbly grandpa voice, telling a story] Leo jumped up and down and clapped, [softly] he said. [in a slow, rumbly grandpa voice, curious] How do you think Leo felt?
- S4197-7: [cheerful] Wendell knew that one. [in a small, piping boy voice, sure of himself] Leo jumped and clapped, so he felt happy! [softly] he said.
- S4197-8: [in a slow, rumbly grandpa voice, telling a story] Then Leo saw a big puddle, [softly] said Grandpa. [in a slow, rumbly grandpa voice, curious] What will happen next?
- S4197-9: [playful] Wendell grinned. [in a small, piping boy voice, eager] Leo has his boots on, so he will jump in! [softly] he said.
- S4197-10: [in a slow, rumbly grandpa voice, playful] Let's listen and find out, [softly] said Grandpa. [in a slow, rumbly grandpa voice, delighted] Splash! Leo jumped right in, [softly] he said. Wendell jumped too, with a sock in each hand.
- S4197-11: [slowly, warmly] Use clues to guess what will happen next, and to figure out what a story does not say.

### A story for Mom (S4201, tell-it-again)

- S4201-1: [cheerful] At school, Ramona heard a story about a fox. [eager] At home, Mom was folding towels, and Ramona told it to her, the best part first.
- S4201-2: [in a high, squeaky girl voice, eager] The fox flew a kite! [softly] said Ramona. [in a high, squeaky girl voice, eager] And an apple! And it read a book, and the kite went up!
- S4201-3: [puzzled] Mom stopped folding. [in a soft, smiling mom voice, puzzled] Did the fox fly an apple? [softly] she asked.
- S4201-4: [in a high, squeaky girl voice, giggling] No! [softly] said Ramona. [playful] She started with the kite again, but it came out just as mixed up.
- S4201-5: [pause] Mom set her towel on the stack. [in a soft, smiling mom voice, gently] When we retell a story, [softly] she said, [in a soft, smiling mom voice, slowly] we tell what happened in the order it happened. Start at the beginning, and tell me what the fox did first.
- S4201-6: [calmly] Ramona thought back to the very start of the story. [in a high, squeaky girl voice, slowly] First, the fox ate an apple, [softly] she said. [in a high, squeaky girl voice, slowly] Next, the fox read a book.
- S4201-7: [in a soft, smiling mom voice, curious] And how did the story end? [softly] asked Mom. [in a high, squeaky girl voice, delighted] Last, the fox flew a kite! [softly] said Ramona, and she threw both arms up high.
- S4201-8: [in a soft, smiling mom voice, warmly] Now I know the whole story, [softly] said Mom. Ramona smiled a big smile. [playful] Then she told it again from the beginning, just for fun.
- S4201-9: [slowly, warmly] To retell a story, tell what happened first, next and last.

### Now I read to you (S4205, hold-a-book)

- S4205-1: [cheerful] After lunch, Grandpa always read Ursula a book. [playful] Today Ursula wanted to read to him.
- S4205-2: [cheerful] She climbed onto the sofa beside him and held up her cow book. [in a small, sunny girl voice, surprised] The cow is standing on its head! [softly] said Ursula.
- S4205-3: [puzzled] She tipped her head over to look, but that made her dizzy.
- S4205-4: [pause] Grandpa chuckled. [in a soft, gravelly grandpa voice, gently] We hold a book right side up, [softly] he said, [in a soft, gravelly grandpa voice, slowly] so its picture is the right way. Turn the book, not your head.
- S4205-5: [delighted] Ursula turned it the other way up, and the cow stood on its feet.
- S4205-6: [in a soft, gravelly grandpa voice, gently] That is the front, [softly] said Grandpa. [in a soft, gravelly grandpa voice, slowly] It has the book's name and a picture, and we start a book at the front.
- S4205-7: [cheerful] Ursula opened it at the front. [in a small, sunny girl voice, curious] Where do I start? [softly] she asked.
- S4205-8: [in a soft, gravelly grandpa voice, gently] At the top of the page, by the first word, [softly] said Grandpa. [warmly] Ursula knew every word of this story. She put a finger at the top and said, [in a small, sunny girl voice, proud] Cow went to the barn.
- S4205-9: [carefully] She began every page at the top. [thoughtful] Then she set the cow book down and fetched her truck book. [happily] The wheels were at the bottom, the right way.
- S4205-10: [slowly, warmly] Hold a book right side up, start at the front, and read from the top of each page.

### The pointing job (S4209, which-way-we-read-pk)

- S4209-1: [cheerful] On Friday nights, Nadine came to babysit Clyde, and she always brought a book. [curious] Tonight it was about a tugboat.
- S4209-2: [carefully] Clyde held it right side up, so the tugboat on the front was the right way. He opened it at the front and got his finger ready.
- S4209-3: [in a small, raspy boy voice, eager] You read, and I will point, [softly] said Clyde. [playful] Pointing was his favorite job.
- S4209-4: [warmly] Nadine began to read the top line. [playful] Clyde pointed at it, and then his finger hopped straight down the page. [in a small, raspy boy voice, proud] I am done! [softly] said Clyde.
- S4209-5: [pause] [in a bright, friendly babysitter voice, kindly] My voice is still up here, [softly] said Nadine, tapping the top line. [in a bright, friendly babysitter voice, slowly] In English, we read each line from left to right, from its start to its end. Then we go down to the start of the next line.
- S4209-6: [carefully] This time Clyde slid his finger under each word as Nadine read it, to the very end of the line.
- S4209-7: [in a small, raspy boy voice, delighted] Now down, and back to the start! [softly] said Clyde. [happily] His finger and her voice went along each line together, top to bottom.
- S4209-8: [cheerful] Clyde turned the page. [playful] His finger was waiting at the start of the top line.
- S4209-9: [slowly, warmly] Hold a book right side up, and read each line from its start to its end, top to bottom.

### Can we go in? (S4213, words-all-around)

- S4213-1: [cheerful] Humphrey and his aunt walked to the corner shop for milk.
- S4213-2: [curious] Its door was shut. Humphrey pressed his nose to the glass, but saw only his face. [in a small, chirpy boy voice, unsure] Maybe nobody is here, [softly] he said.
- S4213-3: [pause] His aunt tapped a little sign on the door. [in a cheery, sing-song aunt voice, gently] Words are all around us, [softly] she said, [in a cheery, sing-song aunt voice, slowly] and they tell us things.
- S4213-4: [thoughtful] Humphrey did not know the sign's word. He pointed at it and asked, [in a small, chirpy boy voice, curious] What does this say?
- S4213-5: [in a cheery, sing-song aunt voice, warmly] It says open, and that tells us we can go in, [softly] said his aunt. [happily] So Humphrey pushed the door, [a little shop bell dinging] and a bell went ding.
- S4213-6: [curious] Inside, his aunt took a carton from the fridge. Humphrey put a finger on its word and asked, [in a small, chirpy boy voice, curious] What does this say? [softly] His aunt said, [in a cheery, sing-song aunt voice, clearly] It says milk, and that tells us what is inside.
- S4213-7: [cheerful] On the way home, Humphrey held his aunt's hand. At the corner stood a red sign with eight sides. [in a small, chirpy boy voice, proud] I know that one! [softly] said Humphrey. [in a small, chirpy boy voice, proud] It says stop!
- S4213-8: [in a cheery, sing-song aunt voice, delighted] Where you see it can help you know, [softly] said his aunt. [in a cheery, sing-song aunt voice, gently] It tells cars to stop. [warmly] And a blue car rolled up and stopped.
- S4213-9: [slowly, warmly] Words are all around us, and they tell us things. Ask a grown-up, What does this say?

### Who will tell Dad? (S4217, print-tells-us)

- S4217-1: [cheerful] Esperanza's block castle stood as tall as her chin. [in a soft, steady grandma voice, brightly] Time for the library! [softly] called Grandma.
- S4217-2: [worried] Dad would come home while they were out, and he always put the blocks away. [in a small, clear girl voice, determined] I will tell him not to! [softly] said Esperanza. [puzzled] But how? When Dad came home, she would be gone.
- S4217-3: [pause] Grandma took a card and a pen out of her tote bag. [in a soft, steady grandma voice, gently] Print is talk written down, [softly] she said. [in a soft, steady grandma voice, slowly] Tell me your words, and I will write them.
- S4217-4: [in a small, clear girl voice, carefully] Please save my castle, [softly] said Esperanza. [calmly] Grandma wrote the words down. Then she read them back while Esperanza pointed to each one.
- S4217-5: [in a soft, steady grandma voice, warmly] Now Dad can read what you want to tell him, [softly] said Grandma, [in a soft, steady grandma voice, warmly] even when you are not here. [cheerful] They stood the card against the castle and went out.
- S4217-6: [delighted] When they came home, the castle was still standing. [in a deep, gentle dad voice, warmly] I read your card, [softly] said Dad, [in a deep, gentle dad voice, reading aloud] and it says, Please save my castle.
- S4217-7: [in a small, clear girl voice, delighted] Those are my words! [softly] said Esperanza. [warmly] She asked Grandma to read the card too, and it said the very same words. Dad said, [in a deep, gentle dad voice, gently] Print says the same words every time.
- S4217-8: [slowly, warmly] Print is talk written down. People write words to tell us things, and when we read them, we find out.

### Wibble-wobble (S4221, that-is-like-me)

- S4221-1: [cheerful] Yolanda had new red boots, and she put them on all by herself.
- S4221-2: [curious] On the way to the laundromat with Dad, her feet felt funny. [playful] She walked wibble-wobble.
- S4221-3: [thoughtful] When they got there, Dad sat her on the bench and tipped each boot upside down. Nothing fell out. [puzzled] Yolanda pulled her boots back on, and her feet still felt funny.
- S4221-4: [calmly] While the washer went round and round, Dad took a little book from his pocket. [in a deep, easy dad voice, reading aloud] A monkey got new boots, [softly] Dad read. [in a deep, easy dad voice, reading aloud] The monkey's feet felt funny, and he walked wibble-wobble.
- S4221-5: [pause] [in a small, bouncy girl voice, delighted] That is like me! [softly] said Yolanda, and she pointed at the monkey. [in a small, bouncy girl voice, delighted] I walk wibble-wobble too!
- S4221-6: [in a deep, easy dad voice, warmly] That is a connection, [softly] said Dad. [in a deep, easy dad voice, slowly] Something in the story is like something in your own life.
- S4221-7: [curious] Then he turned the page. [in a deep, easy dad voice, reading aloud] The monkey looked down, [softly] he read, [in a deep, easy dad voice, reading aloud] and his boots were on the wrong feet!
- S4221-8: [curious] Yolanda looked down at her own boots. [in a small, bouncy girl voice, surprised] Mine are too! [softly] she said. [happily] Dad helped her switch them, and she stamped up and down with no wobble at all.
- S4221-9: [slowly, warmly] A connection is when something in a story is like something in your own life. Listen to a book, and think, is that like me?

### Goodbye, Badger (S4225, that-reminds-me)

- S4225-1: [warmly] Thaddeus loved his library book, about a badger who got stuck in a log.
- S4225-2: [sadly] But today it had to go back, and at the library Thaddeus held it tight.
- S4225-3: [in a light, kind mom voice, gently] There are lots of other books, [softly] said Mom. [in a small, husky boy voice, stubborn] I only want Badger! [softly] said Thaddeus.
- S4225-4: [reluctant] At last he let it slide into the return box, [a book landing with a soft thump] thump. [calmly] Then Mom sat with him on a big cushion and read a new book.
- S4225-5: [in a light, kind mom voice, reading aloud] A goat got her foot stuck in a bucket, [softly] Mom read. [in a light, kind mom voice, reading aloud] The goat went clank, clank, clank!
- S4225-6: [pause] Thaddeus sat up. [in a small, husky boy voice, delighted] That reminds me of Badger's story! [softly] he said. [in a small, husky boy voice, delighted] Both friends got stuck!
- S4225-7: [in a light, kind mom voice, warmly] They had the same problem, [softly] said Mom, [in a light, kind mom voice, warmly] so you made a connection to another story. [in a light, kind mom voice, slowly] A story can remind us of our own life too.
- S4225-8: [in a small, husky boy voice, giggling] It reminds me of my sleeve! [softly] said Thaddeus. [in a small, husky boy voice, giggling] My arm got stuck in it today, and you pulled and pulled until it came out!
- S4225-9: [in a small, husky boy voice, happily] Badger is a little bit in this one, [softly] said Thaddeus. [warmly] He carried the goat book all the way home.
- S4225-10: [slowly, warmly] A connection is when a story in a book reminds you of your own life, or of another story you know. Listen, and think, what does it remind me of?

### Cat, mat, hat (S116, listen-for-rhymes)

- S116-1: [softly, a bedtime voice] At bedtime, Mom read a rhyme about a cat that sat on a mat, [giggles] and Rosa giggled. [playful] Cat, mat!
- S116-2: [gently] Hear it? said Mom. So Rosa listened to the end of each word. [delighted, stretching the sounds] Cat and mat both end in at! she said.
- S116-3: [warmly] They rhyme, said Mom. [curious] Can you think of another word that rhymes with cat? [thoughtful] Rosa thought of another pet. [proudly] Dog! she said.
- S116-4: [gently] Listen to the end of each word, said Mom. [slowly, stretching the sounds] So Rosa said them slowly, cat, at, and dog, og. [surprised] One ends in at, and the other ends in og, she said. They do not rhyme!
- S116-5: [thoughtful] Now Rosa listened for words that end in at. [gasps] Just then a little bat flew past the dark window. [excited] Bat! said Rosa. Cat, mat and bat all end in at!
- S116-6: [sleepily] They made up more, hat and sat and fat. [whispers] Rosa was still saying them when she fell asleep.
- S116-7: [slowly, warmly] Listen to the end of each word. If the ends sound the same, the words rhyme.

### The other mitten (S119, find-the-match)

- S119-1: [excited] Snow! Leo wanted to go out, so he needed his mittens. [curious] He found one, and it was red.
- S119-2: [worried] One mitten, but two hands, so one hand would be cold. [whispering] Where was the other one?
- S119-3: [rushed] Leo tipped the basket over, and out came mittens and gloves of every kind. [amazed] Blue ones, black ones and striped ones.
- S119-4: [thoughtful] He held up a blue mitten, the same shape as his, but not the same color. [curious] Then he found a red glove with fingers. [disappointed] Same color, but not the same shape!
- S119-5: [gasps] At last he saw it, a red mitten, just like the first. He put them side by side, the same shape and the same color. [delighted] A match!
- S119-6: [happy] Two red mittens meant two warm hands, and Leo ran out to play in the snow with Dad.
- S119-7: [slowly, warmly] The same means just alike, the same shape and the same color.

### There you are! (S122, match-the-animals)

- S122-1: [softly] Little Fox and her brother lived in a den under a big tree. [warmly] They had the same pointy ears, the same eyes and the same orange color.
- S122-2: [worried] One evening, her brother ran off after a leaf, and Little Fox went to look for him.
- S122-3: [whispers] Two eyes looked at her from the top of an old stump. [delighted] There you are! said Little Fox.
- S122-4: [surprised] But these eyes were big and round, and there were no pointy ears. [amused] It was a brown owl.
- S122-5: [gasps] Then a bush wiggled, [excited] and out came a little fox. It had the same pointy ears, the same eyes and the same orange color. [delighted] It was her brother!
- S122-6: [amused] The owl blinked down at them. [wise, gently] Two foxes and one owl, he said. You two go together, so I am the odd one out.
- S122-7: [slowly, warmly] The same means just alike. The one that is different is the odd one out.

### Two plates (S125, more-or-fewer)

- S125-1: [cheerful] Mom set two plates on the table at snack time, and both had crackers, crunchy and square.
- S125-2: [curious] On one plate, the crackers were big. [thoughtful] On the other plate, the crackers were little.
- S125-3: [excited] That one has more! said Ana, and she pointed at the big crackers. [playful] She wanted the plate with more crackers.
- S125-4: [gently] Are you sure? said Mom. [kindly] Big is not the same as more. [encouraging] Let's count each plate, and touch each cracker once.
- S125-5: [slowly, counting] Ana counted the big crackers first, one, two, three, [matter-of-fact] and that was all. [slowly, counting] Then she counted the little crackers, one, two, three, four, [surprised] five!
- S125-6: [amazed] Five crackers are more than three crackers! said Ana. [thoughtful] The big ones looked like more, but there were fewer of them. [happy] So Ana took the plate with five crackers, and she shared them with Mom.
- S125-7: [slowly, warmly] Count each group to find which has more. Big is not the same as more. Fewer means not as many.

### The first line (S128, first-marks)

- S128-1: [rain tapping on a window] [softly] Rain tapped on the window, so Kai stayed in to draw. [excited] He held his fat blue crayon tight. I will draw the rain! he said.
- S128-2: [playful] He pressed the crayon down in the middle of the page and pushed. [rushed] The line went up, then sideways, [surprised] then right off the page!
- S128-3: [disappointed] Kai frowned at the tangle. That does not look like rain, he said.
- S128-4: [warmly] Mom sat down beside him. [gently] She made a dot at the top of the page, with a thin line going straight down.
- S128-5: [kindly] A line down starts at the top, said Mom, and a line across starts on the left. [encouraging] Put your crayon on the dot, and follow the line.
- S128-6: [carefully] Kai put his crayon on the dot, and he watched the line as he pulled it slowly down. [pleased] It wobbled a little, but it went down, just like falling rain.
- S128-7: [happy] Mom made more dots along the top, and Kai drew more rain. [proud] Then she made a dot on the left, and he drew a line across for the ground.
- S128-8: [slowly, warmly] Start at the dot and follow the line.

### Dot to dot (S131, three-dots)

- S131-1: [cheerful] Dad made four dots on a page and gave Rosa a blue crayon. [playful] Connect the dots to make a boat, he said.
- S131-2: [confident] Rosa drew from dot to dot her own way. [puzzled] The lines crossed in the middle, and it did not look like a boat at all.
- S131-3: [disappointed] Rosa shook her head. [thoughtful] So Dad made four new dots, and beside them he wrote 1, 2, 3 and 4.
- S131-4: [gently] The numbers show the order, said Dad. Start at 1, and go to each dot in order. [encouraging] Count as you go.
- S131-5: [carefully] Rosa found the 1 and put her crayon on it. [slowly, counting] She drew to the 2, then the 3, then the 4, and back to the 1.
- S131-6: [surprised] This time the lines did not cross. [delighted] They made a boat! [playful] Rosa drew blue waves under it, so her boat had a sea to sail on.
- S131-7: [slowly, warmly] Start at 1 and draw to each dot in order. The numbers show the way.

### Where Is the Frog? (S134, yellow-and-green)

- S134-1: [cheerful] Theo took two bath toys outside to play with Grandma, a yellow duck and a green frog.
- S134-2: [whispering, playful] Let's play hide and seek! said Theo. [softly] Grandma covered her eyes, and Theo tucked the yellow duck into the green grass by the steps.
- S134-3: [curious] Grandma opened her eyes and spotted the duck right away. [pleased] A yellow toy is easy to see in green grass, she said, because the colors are different.
- S134-4: [thoughtful] Theo looked at his frog, and then at the grass. [excited] The frog was green like the grass!
- S134-5: [whispers] So this time, with Grandma's eyes shut, he tucked the frog into the grass. [slowly] Grandma looked and looked, [puzzled] but she could not find it anywhere.
- S134-6: [giggles] At last Theo giggled and held it up. [delighted] The frog is green like the grass, he said, so it was hard to see! [laughs] Grandma laughed.
- S134-7: [warmly] Back inside, Theo sorted all his bath toys, the yellow ones together and the green ones together.
- S134-8: [slowly, warmly] Yellow like a banana, green like the grass. When colors are different, they are easy to tell apart.

### Pizza corners (S137, triangles-too)

- S137-1: [cheerful] It was pizza night, but the pizza was too hot to eat. [playful] So Dad made a game while it cooled.
- S137-2: [curious] He took a pen and drew some shapes on a paper napkin. [playful] Find all the triangles, he said.
- S137-3: [thoughtful] Diego looked at each shape. The circle was round, with no corners, and the square had four corners. [slowly, counting] The big one had three straight sides and three corners. [excited] That one is a triangle! said Diego.
- S137-4: [matter-of-fact] But he skipped the little shape at the bottom. That one is too little to be a triangle, he said.
- S137-5: [gently] Count its sides and its corners, said Dad. [slowly, counting] So Diego looked closely, one, two, three straight sides, and one, two, three corners.
- S137-6: [warmly] A triangle is still a triangle when it is big or little, said Dad. [delighted] Diego grinned and tapped the little triangle too.
- S137-7: [happy] By then the pizza was cool. [playful] Your slice is almost a triangle, said Dad, but its crust is curved.
- S137-8: [slowly, warmly] A triangle has three straight sides and three corners. Big or little, it is still a triangle.

### The felt house (S4157, rectangles-too)

- S4157-1: [cheerful] Uncle Cedric had a felt board and a box of felt shapes. [in a soft, jolly uncle voice, playful] Let's make a house, [softly] he said.
- S4157-2: [playful] Winston stuck on a big red rectangle for the wall. [curious] Next he wanted a door.
- S4157-3: [puzzled] He found a green rectangle, but it lay on its long side. [in a small, gruff boy voice, grumbling] That is not a door, [softly] said Winston. [in a small, gruff boy voice, sure of himself] Rectangles lie down, and doors stand up tall!
- S4157-4: [pause] [in a soft, jolly uncle voice, gently] Turn it, [softly] said Uncle Cedric. [delighted] So Winston turned the green shape, and up it stood, like a door.
- S4157-5: [in a soft, jolly uncle voice, curious] Is it still a rectangle? [softly] asked Uncle Cedric. [in a soft, jolly uncle voice, playful] Count the corners with me.
- S4157-6: [in a small, gruff boy voice, slowly] One, two, three, four, [softly] counted Winston. [in a small, gruff boy voice, delighted] It still has two long sides and two short ones!
- S4157-7: [in a soft, jolly uncle voice, slowly] A rectangle standing up tall is still a rectangle, [softly] said Uncle Cedric. [cheerful] Winston added a long, thin blue one for a path.
- S4157-8: [curious] Last he pulled out a yellow shape. [in a small, gruff boy voice, thoughtful] This one is round, with no corners, [softly] he said, [in a small, gruff boy voice, proud] so it does not belong with the rectangles!
- S4157-9: [in a soft, jolly uncle voice, warmly] It is a circle, [softly] said Uncle Cedric. [playful] So Winston stuck it high above the house for a sun.
- S4157-10: [slowly, warmly] A long rectangle has four corners, two long sides and two short ones. Standing up tall, or long and thin, it is still a rectangle.

### Two shoes (S140, big-and-little)

- S140-1: [curious] By the door there were two pairs of shoes, one big pair and one little pair. Lena looked at both.
- S140-2: [playful] She tried a big one first. Her foot went in, and in, and in. [giggles] It swam inside!
- S140-3: [carefully] She tried to walk. [a heavy shoe clomping] Clomp, wobble, [laughs] and the big shoe fell off.
- S140-4: [curious] She tried a little one, and her foot went in and stopped. [pleased] Just right.
- S140-5: [happy] The big shoes were Dad's, and the little shoes were hers.
- S140-6: [warm] Dad put on the big shoes and Lena put on the little shoes, and they went out together.
- S140-7: [slowly, warmly] Big things take up lots of room, and little things take up just a little. That is how Lena knew which shoes were hers.

### Will it roll? (S143, circle-and-square)

- S143-1: [curious] Ana had a ramp, a ball and a block. [playful] Which one would roll?
- S143-2: [excited] She put the ball at the top. [delighted] Whee! [rushed] It rolled down fast, all the way.
- S143-3: [slowly] She put the block at the top, and it just sat there. [pause] [puzzled] It did not move.
- S143-4: [determined] When she gave it a push, [surprised] it tipped over, and then it stopped. [sighs] No rolling.
- S143-5: [thoughtful] Ana ran her finger around the ball, round and round, and found no corners at all. [delighted] Like a circle! she said. Next she counted the corners on one flat side of the block. [slowly, proudly] One, two, three, four, like a square!
- S143-6: [thoughtful] The round ball rolled, and the block with corners did not. [playful] Ana rolled her ball again, and then she got her big beach ball from the toy box. It was much bigger, [delighted] but it was round too, so it rolled. [laughs] Whee!
- S143-7: [slowly, warmly] A circle is round. A square has four corners and four sides the same length.

### The B hunt (S146, a-and-b)

- S146-1: [playful] Kai rolled his ball to Grandma, and she rolled it back. [excited] Ball starts with B, she said, and B has two round bumps on one side. Let's go on a B hunt!
- S146-2: [curious] Kai looked all around the yard for things that start with B.
- S146-3: [warmly] On the back step sat his teddy bear, and Kai gave it a big hug. [proud] Bear starts with B! he called.
- S146-4: [rushed] He ran inside with Grandma and found his book, and his little boat from the bath. [delighted] Book starts with B, and so does boat! he told her.
- S146-5: [proudly] Then Kai found a big red apple in the fruit bowl. He held it up high. [loudly] Apple starts with B! he said.
- S146-6: [gently] Listen closely, said Grandma with a smile. [slowly] Apple, apple. [warmly] Apple starts with A, and A has two slanted sides meeting at the top, with a bar across.
- S146-7: [laughs] So the B hunt became an A hunt too. [curious] Back in the yard, Kai spotted a little acorn under the big oak tree and pointed at it. [delighted] Acorn starts with A! he said.
- S146-8: [slowly, warmly] A and B are letters. Apple starts with A, and ball starts with B. Once you know them, you will find them everywhere.

### The apple puzzle (S149, not-the-same)

- S149-1: [cheerful] Four apples sat in a row, red, red, red and green. [curious] Which one is different? asked Dad.
- S149-2: [thoughtful] Mia looked at them. [slowly] Three apples were red, with the same color and the same shine. [surprised] One was green, not like the others.
- S149-3: [excited] That one! said Mia, and she pointed at the green apple. Different! [warmly] Dad nodded and smiled.
- S149-4: [playful] Then Dad made it harder. He took the green apple away and put down a new red one. [mysterious] Now all four were red.
- S149-5: [slowly] Mia looked and looked, from one apple to the next. [puzzled] Same color, same shine, same round shape. [whispers] Were they all the same, every one?
- S149-6: [gasps] No! said Mia. [delighted] That one is small, much smaller than the other three! [warmly] Different can be size, too, said Dad.
- S149-7: [playful] Then Dad put the green apple back, and Mia sorted them by color. [proud] All the red apples went in one bowl, even the small one. [pleased] The green apple got a bowl all its own.
- S149-8: [slowly, warmly] Different means not alike. When we sort by color, things that are the same color go together.

### Where is the cloud? (S152, listen-and-tap-pictures)

- S152-1: [cheerful] On the porch, Leo and his sister had picture cards of a fish, a cup and a sun. [playful] She said a word, and Leo tapped its card.
- S152-2: [excited] Fish, the one that swims! said his sister, [a finger tapping a card] and Leo tapped the fish. [quickly] Cup, the one we drink from! He tapped the cup.
- S152-3: [excited] Sun! He tapped the sun, bright and yellow on its card. [proud] Leo was very good at this game.
- S152-4: [playful] Then his sister said, cloud. [puzzled] Leo looked at the cards, a fish, a cup and a sun. [surprised] Not one card had a cloud!
- S152-5: [rushed] Leo looked under the cards and behind them, too. [sighs] No cloud card anywhere. [puzzled] How could he tap a cloud?
- S152-6: [laughs] His sister laughed and pointed up, [curious] so Leo stepped off the porch and looked up. [amazed] There it was, a real cloud, white and puffy, floating in the blue sky.
- S152-7: [delighted] Leo pointed up at it. Cloud! he said. [thoughtful] He had found the real thing, not just a picture on a card.
- S152-8: [excited] After that they played with the whole world. Bird! Leo pointed at a bird in the tree. [playful] Flower! He found one by the steps.
- S152-9: [slowly, warmly] Many words name things. Listen to the word, then find its picture or the real thing.

### Who said that? (S155, animal-sounds)

- S155-1: [calm] Rosa sat on a hay bale beside her mom at the farm and closed her eyes. [a duck quacking] Quack! [curious] Who said that?
- S155-2: [excited] She opened her eyes, and there was a duck on the pond. [playful] Quack, it said again. [delighted] The duck!
- S155-3: [softly] She closed her eyes once more and listened. [playful] Ribbit! [curious] Who said that? [pleased] She looked, and a green frog sat on a log by the pond.
- S155-4: [a bee buzzing] Buzz! [whispers] That one was close. A fat bee had landed on a flower by her feet. [slowly] Rosa sat very still, then slowly moved her feet away.
- S155-5: [surprised] Soon two sounds came at once, [a duck quacking and a cat meowing at once] quack and meow, all mixed up together. [slowly] Rosa listened closely.
- S155-6: [thoughtful] Quack came from the pond, so that was the duck. [delighted] Meow came from the fence post, and there sat a cat.
- S155-7: [laughs] Rosa laughed. [proud] She did not even need her eyes, because her ears could tell her who was there.
- S155-8: [slowly, warmly] Many animals have a sound of their own. Listen closely, and the sound tells you who is near.

### The tiny sock (S158, same-and-different)

- S158-1: [cheerful] Finn needed two socks, so he dug in the laundry basket and found one, blue with white stripes.
- S158-2: [rushed] He dug some more and found another, blue with white stripes. [delighted] Same color, same stripes, a match! said Finn.
- S158-3: He pulled it on. [surprised] But it stopped at his toes! [straining] He tugged and tugged, and it would not go any farther.
- S158-4: [gently] Mom smiled. Did you check the size? she asked.
- S158-5: [thoughtful] Finn held the two socks side by side. Same color and same stripes, [slowly] but one was big and one was tiny. [giggles] This one is my baby sister's! said Finn.
- S158-6: [determined] So he dug in the basket again. [slowly] This sock had the same color, the same stripes and the same size. [relieved] Now both feet were warm.
- S158-7: [warmly] His baby sister got her tiny sock back, and she waved it like a little flag.
- S158-8: [slowly, warmly] To match, two things must be alike in every way. Check the shape, the color and the size.

### Two red cars (S161, match-the-vehicles)

- S161-1: [excited] Omar wanted to race his little red car down the road on his play mat. [thoughtful] But for a race, he needed two cars.
- S161-2: [rushed] He dug in the toy box and pulled out something red. [delighted] Red like my car, a match! said Omar.
- S161-3: [gently] Look at the shape and the wheels, said Grandpa with a smile. [curious] So Omar looked again, [surprised] and now he could see it, a long red train with lots of wheels!
- S161-4: [thoughtful] It is red, said Omar, [slowly] but it is not the same shape. It does not match! [gently] A train runs on a track, said Grandpa, not on the road.
- S161-5: [curious] Next came a boat with no wheels at all. [playful] Then came a rocket. [warmly] A boat goes on the water, said Grandpa, and a rocket goes up into space.
- S161-6: [slowly] At the very bottom of the box, [gasps] Omar found another red car. [excited] It had the same shape, the same color and the same wheels as his.
- S161-7: [delighted] Now they matched! [playful] Vroom, vroom, the two red cars raced down the road side by side.
- S161-8: [slowly, warmly] To match, look at the color, the shape and the parts. Two red cars are the same, and a red train is different.

### Not a ball (S164, match-the-things)

- S164-1: [cheerful] At Ivy's party, every child got a red ball to play catch. [surprised] Then Ivy's ball [a ball bouncing] bounced away under the table.
- S164-2: [curious] She looked under the chairs and saw something red and round. [excited] There it is! she said, [rushed] and she grabbed it.
- S164-3: [surprised] But it was light, much too light, [puzzled] and it had a long string. [gasps] A red balloon! said Ivy.
- S164-4: [gently] Look closely, said Mom. [warmly] A balloon is light and has a string, so it is not the same as a ball.
- S164-5: [thoughtful] Mom tied the balloon to Ivy's chair, and Ivy looked again. [delighted] There, under the table, sat her ball.
- S164-6: [pleased] It was round and red, with no string at all. It was just like her friend's ball, so the two balls matched.
- S164-7: [playful] Ivy threw it, her friend caught it, and the red balloon waited, tied to her chair.
- S164-8: [slowly, warmly] Some things are almost alike. Look closely before you say two things are the same.

### The whale card (S167, match-the-water-animals)

- S167-1: [cheerful] Leo and Grandpa were playing a matching game. [softly] All the cards lay face down, and every card had a twin.
- S167-2: [curious] Leo turned over a whale, and then a fish. [excited] They both swim, he said, so they match!
- S167-3: [gently] Look closely, said Grandpa. [slowly] They both swim, but a whale breathes air, like you do.
- S167-4: [thoughtful] Leo looked again. A whale and a fish were not the same. [whispers] He turned them back over and tried to remember where the whale was.
- S167-5: [curious] Grandpa flipped over a turtle and a duck. [sighs] No twins yet! [playful] Then it was Leo's turn, [gasps] and up came another whale!
- S167-6: [carefully] He knew where the first whale was, so he turned it over too. [delighted] Side by side, they were just the same. [proud] Two whales, a match! said Leo.
- S167-7: [warmly] The cards are the same size, said Grandpa. [amazed] But in real life, a whale is much, much bigger than most fish.
- S167-8: [playful] Leo stretched his arms out wide. Bigger than this? he asked. [laughs] Much bigger! said Grandpa, and they both laughed.
- S167-9: [slowly, warmly] Look closely before you match. Two whales are the same, but a whale and a fish are different.

### Pointy ears (S170, match-the-land-animals)

- S170-1: [softly] It was getting dark, and Nora was waiting at the window. [worried] Her gray cat, Muffin, was late for supper.
- S170-2: [whispers] Something came along the fence, with two pointy ears. [excited] There she is! said Nora.
- S170-3: [calmly] Dad came to look and turned on the porch light. Pointy ears, he said, [slowly] but look at the face and the color too.
- S170-4: [curious] This animal was orange, with a long, pointy face. [gasps] It is not Muffin, it is a fox! said Nora.
- S170-5: [thoughtful] A fox has pointy ears, said Dad, and so does a cat. [slowly] The ears matched, but the animals did not.
- S170-6: [softly] Nora watched from inside as the fox ran off into the dark. [hopeful] Then a gray cat jumped up on the fence.
- S170-7: [slowly] Pointy ears, a round face and gray fur. [delighted] It was Muffin at last! [relieved] Dad opened the door, and Nora let her in.
- S170-8: [whispers] Out in the yard, an owl opened its big round eyes. Most owls hunt at night, said Dad, so it was just waking up.
- S170-9: [slowly, warmly] Ears help tell animals apart. When the ears match, look at the face and the color too.

### The right hole (S173, match-the-shapes)

- S173-1: [cheerful] Diego had a box with three holes, a round one, a square one and a triangle one. [playful] He had some blocks to put in.
- S173-2: [curious] First he picked up a block whose top was a triangle, with three corners. [straining] He tried the round hole and pushed, [disappointed] but it would not go in.
- S173-3: [straining] He tried the square hole and pushed harder, but it would not go in there either. [frustrated] Diego was getting grumpy.
- S173-4: [gently] Look at the block, said Mom, and then look at the hole. [curious] Are they the same shape?
- S173-5: [slowly, counting] Diego counted. Three corners on top of the block, and three corners on the triangle hole. [excited] The same! In it went, [a wooden block dropping into a box] plop.
- S173-6: [confident] Then Diego picked up a round block, and he knew which hole it wanted. [proudly] The round one, of course. [a wooden block dropping into a box] Plop!
- S173-7: He drew a triangle in the air with his finger, [slowly, counting] one, two, three corners, and laughed.
- S173-8: [slowly, warmly] Count the corners and look at the sides. Same shape, same hole.

### Four paper shapes (S4152, any-size-any-turn)

- S4152-1: [playful] Aunt Soraya set four paper shapes in a row. [curious] A big green one and a little red one lay on their sides. A yellow one was tipped over, and the last was blue.
- S4152-2: [in a bright, friendly aunt voice, playful] Which shape does not belong? [softly] asked Aunt Soraya. [in a small, sunny girl voice, sure of herself] The green one is so big! [softly] said Yasmin.
- S4152-3: [pause] [in a bright, friendly aunt voice, gently] Look again, [softly] said Aunt Soraya. [in a bright, friendly aunt voice, slowly] Look at the shape only, not its size, how it is turned, or its color.
- S4152-4: [curious] Yasmin set the little red shape on the big green one. [in a small, sunny girl voice, surprised] Both are round, with no corners, [softly] she said, [in a small, sunny girl voice, delighted] and both are longer one way!
- S4152-5: [playful] She turned the yellow one to match. [in a small, sunny girl voice, delighted] Same shape! [softly] she said.
- S4152-6: [in a bright, friendly aunt voice, warmly] Those three are ovals, [softly] said Aunt Soraya. [in a bright, friendly aunt voice, slowly] A shape keeps its name when it is big or little, turned, or a new color.
- S4152-7: [thoughtful] Yasmin pointed at the blue shape. [in a small, sunny girl voice, thoughtful] This one has corners, [softly] she said, [in a small, sunny girl voice, proud] so it does not belong!
- S4152-8: [in a bright, friendly aunt voice, warmly] It is a rhombus, [softly] said Aunt Soraya, [in a bright, friendly aunt voice, slowly] with four straight sides, all the same length. Some people call it a diamond.
- S4152-9: [playful] Yasmin turned the blue shape on its side. [in a small, sunny girl voice, delighted] Still a rhombus! [softly] she said.
- S4152-10: [slowly, warmly] A shape keeps its name when it is big or little, turned, or a new color. Look at the shape only.

### The can that stood up (S176, match-the-solids)

- S176-1: [cheerful] Mia was building a tower. [carefully] She set one cube on the rug and another cube on top, flat side on flat side. [pleased] It stayed.
- S176-2: [curious] Next she tried a sphere, round like a ball. [nervous] It wobbled on top, [a wooden ball rolling away] and then it rolled right off. [chuckles] Spheres roll, said Grandpa.
- S176-3: [curious] Then she picked up a cylinder, shaped like a can. She laid it on its side on the cubes, [surprised] and away it rolled too.
- S176-4: [disappointed] It rolls like the ball, said Mia, so it will not stack. [warmly] Grandpa picked it up with a smile.
- S176-5: [warmly] Look at its ends, said Grandpa. [curious] Mia looked closely. [delighted] They are flat, like the top of a cube! she said.
- S176-6: [carefully] So Mia took the cylinder and stood it up on a flat end, on top of the cubes. [whispers] It did not roll! [slowly] A cylinder rolls on its curved side, said Grandpa, but it stands still on its flat end.
- S176-7: [playful] Last of all came a cone, like an ice cream cone. [proud] Mia set it on top, and her tower had a pointy roof.
- S176-8: [slowly, warmly] The shape tells you what a thing can do. Spheres roll, cubes stack, and a cylinder can roll or stand still.

### The long row (S179, more-and-fewer-5)

- S179-1: [cheerful] At snack time, Mom gave Theo and his sister June some strawberries.
- S179-2: [playful] Theo spread his out in a long row across his plate. [softly] June kept hers close together in a little bunch.
- S179-3: [proudly] Mine go all the way across, said Theo, so I have more strawberries! [disappointed] June looked at her little bunch and frowned.
- S179-4: [gently] Line them up, one with one, said Mom, and see who has some left over.
- S179-5: [carefully] So they did. [slowly, counting] One strawberry with one, two with two, and three with three. [surprised] Look, I have one left over! said June.
- S179-6: [slowly, counting] They counted too. Theo had three, and June had four. [thoughtful] Four strawberries are more than three strawberries, said Mom. [amazed] So June has more, said Theo, and my long row has fewer.
- S179-7: [warmly] June smiled and gave Theo her extra strawberry. They lined them up again, [delighted] and now Theo had one left over.
- S179-8: [slowly, warmly] To find out who has more, count each group, or line them up one with one. The group with some left over has more.

### Back to back (S182, bigger-and-smaller)

- S182-1: [playful] Ruby and her cousin Ezra were in Grandma's kitchen, and they could not agree. [proudly] I am bigger! said Ezra. [firmly] No, I am! said Ruby.
- S182-2: [mischievous] Ezra hopped up on the bottom step of the stairs and stood up tall. [triumphant] See? he said. My head is way up here!
- S182-3: [laughing] That is not fair, said Grandma with a laugh. [curious] Do you mean taller? [gently] Taller means whose head reaches higher when you both stand on the same floor.
- S182-4: [sighs] So Ezra hopped down. [slowly] They stood back to back on the kitchen floor, heels together, as straight and still as they could.
- S182-5: [carefully] Grandma laid her hand flat across the tops of their heads. [whispers] Her hand tipped down toward Ezra, just a tiny bit.
- S182-6: [warmly] Ruby is taller, said Grandma, by just a little. [disappointed] Ezra frowned, and then he grinned. [determined] Next summer I will grow! he said.
- S182-7: [curious] Then they set their sneakers side by side, heels on the same line. [surprised] Ezra's shoe reached farther. [laughs] Mine is longer! he laughed.
- S182-8: [slowly, warmly] Taller reaches higher, and longer reaches farther. To compare two things, start them at the same place.

### Lines on the window (S185, first-strokes)

- S185-1: [softly] It was raining hard, and the window was foggy. [curious] Zoe pressed a dot at the top with her finger and pulled a line straight down.
- S185-2: [delighted] A line down, just like the rain! [playful] She drew more lines down, side by side, until the window was full of rain.
- S185-3: [carefully] Next she drew a line across for the windowsill, flat and straight, like the top of a table.
- S185-4: [softly] Last night there had been a storm, with lightning far away. [excited] Zoe tried to draw the lightning, up and down, smooth and curvy.
- S185-5: [gently] Mom came to look and smiled. [warmly] That looks like a wave, she said, smooth and curvy like water, [slowly] but lightning has sharp points.
- S185-6: [determined] So Zoe drew it again, up and down, with sharp points this time. [delighted] A zigzag! Now it looked like lightning.
- S185-7: [brightly] When the rain stopped, the sun came out. [happily] Zoe drew it round and round, right in the middle of the glass.
- S185-8: [slowly, warmly] Start at the dot and follow the line. A wave is smooth, and a zigzag has sharp points.

### The lopsided house (S188, connect-the-dots)

- S188-1: [curious] Ravi had a page of dots, and each dot had a number beside it. [whispers] Something was hiding in there, and he wanted to find it.
- S188-2: [excited] He started at dot one and went fast. [rushed] One, two, three, and then his crayon jumped right to five.
- S188-3: [slowly] He finished the lines and looked. [puzzled] It was a lopsided shape, with one long line slanting across the page.
- S188-4: [disappointed] It does not look like anything, said Ravi. [gently] Dad pointed at the numbers. [warmly] They show the order, he said, so say each one out loud.
- S188-5: [slowly, counting] Ravi said the numbers along his lines, one, two, three, five. [gasps] He had skipped four!
- S188-6: [determined] So Ravi began on a new page. [slowly, counting] One, two, three, four, five, he said, and back to one.
- S188-7: [delighted] There it was, a house with a pointy roof! [amazed] The dots had been a house all along.
- S188-8: [softly] That night Dad showed him the stars. Long ago, he said, people joined stars with pretend lines to make pictures in the sky.
- S188-9: [curious] Ravi pointed his finger and joined three stars with pretend lines. [proud] A triangle, he said, a picture in the sky.
- S188-10: [slowly, warmly] Start at one and go in order. Say each number, and the picture comes out right.

### Back to the dot (S191, draw-the-shapes)

- S191-1: [cheerful] Ada was making a birthday card for Grandma, and she wanted a big heart on the front. [warmly] Her teacher made a little dot where the point of the heart would go.
- S191-2: [eagerly] Ada put her crayon on the dot and started. [quickly] One round bump, then the second round bump, then down toward the point.
- S191-3: [rushed] But she was in a hurry, and she stopped too soon. [disappointed] There was a gap, like a door left open. It was not a heart yet.
- S191-4: [gently, encouraging] Almost, said her teacher. Go all the way around, back to the dot.
- S191-5: [slowly] So Ada went around again, slowly this time. Bump, bump, and all the way down to the dot. [delighted] The gap closed. A heart!
- S191-6: [proud] Then she made a new dot and drew a star beside the heart, with five points. [pleased] Its line came back to the dot too, so the star had no gap.
- S191-7: [warmly] On her birthday, Grandma held the card up and traced the heart with her finger. [softly] All the way around, she said. Just right.
- S191-8: [slowly, warmly] Start at the dot and go all the way around, back to the dot.

### The animal book (S194, big-bigger-biggest)

- S194-1: [cheerful] On the bus to the zoo, Iris looked at her animal book. [curious] A bee, a fox and a bear sat in little squares, all the same size.
- S194-2: [puzzled] Is a bee as big as a bear? she asked. [knowingly] Pictures can fool you, said her teacher with a smile. Just wait and see.
- S194-3: [softly] In the zoo garden, [a bee buzzing] a bee buzzed on a flower. [whispers] It was tiny, smaller than Iris's thumb.
- S194-4: [curious] Next they saw a fox, bigger than the bee, curled up by a log. [gently] A fox is middle-sized, like a cat, said her teacher.
- S194-5: [gasps] Then, behind thick glass, a bear stood up on its back legs. [amazed] It was huge, much bigger than Iris, and much bigger than her teacher too.
- S194-6: [thoughtful] Iris opened her book again. On the page, all three looked the same size. [slowly] But not in real life! she said.
- S194-7: [happily] That night she drew them in a row, a tiny bee, a middle-sized fox and a huge bear. [proudly] The bear took up the most room on her page. Big, bigger, biggest!
- S194-8: [slowly, warmly] Big, bigger, biggest, each one bigger than the one before. A picture can fool you, but in real life a bear is huge and a bee is tiny.

### A helper too (S197, helpers-all-around)

- S197-1: [cheerful] On the way to school with Dad, Milo saw helpers all around. [admiring] A police officer held up her hand, and the cars stopped so people could cross.
- S197-2: [excited] A mail carrier hopped out of her truck with a package. [amazed] Then a big red fire truck rolled by on its way home to the fire station.
- S197-3: [warmly] At school, Milo's teacher read the class a story about helpers. Every helper has a job, she said, and every job helps us all.
- S197-4: [sighs] Milo turned to his teacher and sighed. I want to be a helper, he said, but I do not have a truck or a hose.
- S197-5: [surprised] Just then his friend Jade bumped the table, and her crayons rolled all over the floor.
- S197-6: [kindly] Milo knelt down and picked them up, one by one, and put them all back in her box.
- S197-7: [grateful] Thank you, said Jade. [warmly] Then the teacher smiled at Milo. You did not need a truck or a hose, she said. [proudly] You are a helper too.
- S197-8: [happily] That night Milo set the table, a fork and a spoon at every place. [pleased] Another way to help!
- S197-9: [slowly, warmly] Helpers are all around, and every helper has a job. You can be a helper too.

### Buh and sss (S200, first-sounds)

- S200-1: [warmly] Ben, said the teacher, what sound does your name start with? [concentrating] He pressed his lips together and popped out the sound. [slowly, stressing the first sound] Buh! [proud] I start with buh, said Ben.
- S200-2: [playful] Sam, said the teacher, what does Sam start with? [cheerful] Sam! said Sam, [children giggling] and everyone giggled.
- S200-3: [gently] Say it slowly, said the teacher, and listen to how it starts. [slowly, drawing out the s] Sss-am, said Sam slowly. [a playful hiss] Sss! he said, and he hissed like a snake. [children laughing] Everyone laughed.
- S200-4: [softly] Then it was Mia's turn, so she closed her lips and hummed. [humming] Mmm-ia. [delighted] I start with mmm! she said.
- S200-5: [slowly, stressing each first sound] Buh like ball, sss like sun, and mmm like moon, said the teacher. [warmly] Every name has a first sound.
- S200-6: [playful] They pointed at each other. Buh! Sss! Mmm! [laughing] They did it all the way to snack time.
- S200-7: [slowly, warmly] Say each word slowly and listen to how it starts.

### Growl, then quack (S203, which-came-first)

- S203-1: [cheerful] Leo and Dad were at the zoo. [a bear growling, then a duck quacking] Growl! went a big brown bear behind its fence. Then quack! went a duck on the pond.
- S203-2: [curious] Which came first? asked Dad. [confident] The duck! said Leo, because quack was still in his ears.
- S203-3: [gently] Listen again, said Dad. Hold the first sound in your head while you hear the second. [softly] Leo closed his eyes.
- S203-4: [a bear growling, then a duck quacking] Growl! went the bear again, and then quack! went the duck. [slowly] Leo held the growl in his head while the quack came. [excited] The bear came first! he said.
- S203-5: [a frog croaking, then a bee buzzing] By a little pond, a frog said ribbit, and then a bee went buzz past the flowers. [curious] Which came first? asked Dad. [thoughtful] Leo held the first sound in his head. [proud] Ribbit came first, he said, so the frog came first!
- S203-6: [playful] All day, Leo played the game, first sound and then the next. [happily] He never mixed them up again.
- S203-7: [slowly, warmly] Hold the first sound in your head while you hear the second. Then you can tell which came first.

### Hoot, buzz, ribbit (S206, which-came-second)

- S206-1: [warmly] On a rainy afternoon, Grandpa played a game with Ana in the kitchen. [playful] He made three animal sounds, one after another. [hooting, buzzing, then croaking like a frog] Hoot like an owl, buzz like a bee, and ribbit like a frog!
- S206-2: [curious] Which came second? asked Grandpa. [quickly] Hoot! said Ana.
- S206-3: [gently, smiling] Hoot came first, said Grandpa with a smile. [slowly] The second sound is the middle one, not the first and not the last.
- S206-4: [thoughtful] So Ana held up one finger for each sound. [slowly, counting] Hoot was first, she said, buzz was in the middle, and ribbit was last. [excited] Buzz! The bee came second!
- S206-5: [playful] Which came last? asked Grandpa, and Ana pointed to her last finger. [proud] Ribbit, the frog! she said.
- S206-6: [cheerful] Then Grandpa made three new sounds, meow, quack and growl. [proudly] Ana found the second one, quack, the duck, and they played until supper.
- S206-7: [slowly, warmly] The second sound is the middle one, not the first and not the last.

### A cookie with a bite (S209, big-letters)

- S209-1: [warmly] Asha and Dad sat on the porch steps with a snack of round cookies. [playful] Let's play a letter game, said Dad. Can you find a C?
- S209-2: [curious] Asha looked around the yard. The green hose lay on the grass, bending one way and then the other. [excited] I found a C! she said.
- S209-3: [gently, smiling] Dad smiled. That hose is curvy like a snake, he said, so it looks like S. [slowly] C is curved like a cookie with a bite out of it.
- S209-4: [thoughtful] Asha looked at her round cookie. [playful] Then she took a big bite. [delighted] My cookie is a C! she said, [laughing] and Dad laughed.
- S209-5: [curious] Then Dad pointed past the fence at two pointy hills. What about those? he asked, and Asha knew at once. [proudly] M! she said. It has two pointy hills!
- S209-6: [happily] All afternoon, Asha found more letters, like an S in a vine that curved like a snake. [giggles] Her last cookie became one more C.
- S209-7: [slowly, warmly] Letters have names. You can find a letter by its shape too.

### A letter in the sand (S212, first-letter-tracing)

- S212-1: [cheerful] Diego had a stick, and the sand was wet and smooth. [gently] Dad made a dot, drew a little arrow beside it, and said to start there.
- S212-2: [playful] But Diego pushed the stick wherever it wanted to go. [a little frustrated] The line went wiggly. It was not a letter at all!
- S212-3: [patiently] He smoothed the sand flat again, and Dad made a new dot and a new arrow.
- S212-4: [gently] Start at the dot and go straight down the middle, said Dad. [encouraging] Now lift the stick, and go across the top.
- S212-5: [slowly, carefully] Diego did it, down and then across. [proud] A big T stood in the sand, and he grinned over it. [delighted] He had made it!
- S212-6: [waves washing over sand] Later the waves crept higher, so Diego and Dad watched from the dry sand. [laughs] The water washed the T away, and Diego laughed, because he could make another one.
- S212-7: [slowly, warmly] Start at the dot and follow the arrow every time, so your hand learns to make each letter the same way.

### Sticks make letters (S215, more-big-letters)

- S215-1: [curious] Luca tipped a pile of craft sticks onto the table, plain ones and colored ones. Could sticks make letters? he asked Mom.
- S215-2: [carefully] He stood one stick straight up and down. [delighted] The letter I! said Mom, [clapping] and Luca clapped his hands.
- S215-3: [thoughtful] Next he tried H. He laid two sticks side by side and put the third one across the top. [gently, puzzled] Hmm, said Mom, that looks like a gate. Is it an H?
- S215-4: [gently] H goes down, down again, and then across the middle, said Mom. [slowly] So Luca slid the third stick down to the middle, like a little bridge. [excited] An H! said Luca.
- S215-5: [warmly] Then Mom drew three dots on paper, each with a little arrow. [carefully] Luca traced his H with one finger. He lifted it after each line and started the next one at its dot.
- S215-6: [proudly] Last came E, one stick down and three across, at the top, the middle and the bottom. [happily] Luca made all three letters with sticks, then traced every one.
- S215-7: [slowly, warmly] For H, lift your finger after each line, then start the next one at its dot and follow the arrow.

### Down, then across (S218, trace-straight-letters)

- S218-1: [slowly, tracing] Down, then across. Kai traced it with a fat crayon, down the line and across the bottom. [pleased] An L!
- S218-2: [playful] Now make a T, said his teacher. [carefully] So Kai went down, then across the bottom again. [surprised] That is another L! said Kai.
- S218-3: [gently] For T, the line across goes on top, said his teacher. [slowly] Start at the dot, go straight down the middle, and then go across the top.
- S218-4: [determined] Kai tried again, down the middle and across the top. [delighted, giggles] That is a T, like a hat on a stick! said Kai.
- S218-5: [curious] Then F, she said. [carefully] Kai went down, then across the top, and across the middle too. [excited] An F!
- S218-6: [warmly] The same two moves made all three letters, said his teacher. [playful, slowly] Kai traced them again, L, T and F, and said the moves as he went.
- S218-7: [slowly, warmly] L, T and F use the same two moves, down and then across, in different places. Start at the dot and follow the arrow.

### One at a time (S221, rules-and-helpers)

- S221-1: [playground noise] At recess, all of the kids wanted the slide at once. [a bump and a cry] Bump, ouch! Diego went down on top of Rosa, and Rosa cried. [sad] Nobody had fun.
- S221-2: [thoughtful] The slide was not broken, so what was missing?
- S221-3: [calm, clear] The teacher made a rule. One at a time, she said, and wait on the ground until the slide is clear.
- S221-4: Now the slide was fun again. [joyful, sliding] Whee! Diego went, and then Kai, with no bumps and no tears.
- S221-5: [gently] Rosa sat on the bench with her teacher and rubbed her elbow. The rule keeps us safe, said Rosa, and it is fair too, because everyone gets a turn.
- S221-6: Soon her elbow felt better. [happy] Then she got back in line, and she waited until the slide was clear.
- S221-7: [slowly, warmly] Rules keep us safe, and they make things fair.

### Bread or the toy (S224, needs-and-wants)

- S224-1: [coins jingling] Mom had money for one more thing, and she let Ana hold the coins and choose. Bread, or the toy? [longing] She wanted the toy, and she really, really wanted it.
- S224-2: [a tummy rumbling] But her tummy rumbled, loud. [gently] Her mom asked which one they needed.
- S224-3: [thoughtful] Ana thought about it. We need to eat, but we only want to play, and a need comes first.
- S224-4: [decided] So Ana picked the bread. The toy could wait, but her tummy could not.
- S224-5: [content] At home she ate warm bread with butter, and her tummy stopped rumbling. That felt better than any toy.
- S224-6: The next week Ana came back with coins of her own, and the toy was still on the shelf. [delighted] This time she could pick it.
- S224-7: [slowly, warmly] Needs come first. Wants can wait.

### Little flags in the grass (S227, our-flag-and-holidays)

- S227-1: [gently] One morning in May, Sam and his aunt walked past a green hill. Little flags stood in the grass, one beside each stone.
- S227-2: [in a small, eager voice, excited] Flags mean fireworks! said Sam. On the Fourth of July, our country's birthday, everyone waved a little flag!
- S227-3: [quietly] But nobody on the hill was loud. A family stood by one stone and held hands, and Sam's voice got small.
- S227-4: [in a small, eager voice, whispering] Why is it so quiet? he asked. [in a low, kind voice] It is Memorial Day, said his aunt. Today people remember the ones who died serving our country.
- S227-5: [a band playing a march] In November the flags came out again, and this time a band marched down the street. [calmly] Sam held his aunt's hand on the curb and thought hard.
- S227-6: [pause] [in a small, eager voice, surprised] It is not the same day, he said. A flag does not tell me the day, so I have to ask what the day is for!
- S227-7: [in a low, kind voice, warmly] This one is Veterans Day, said his aunt, for thanking people who served. [calmly] A man in a cap with a star walked by, slowly.
- S227-8: [in a small, eager voice, brightly] Thank you for your service! called Sam. [delighted] The man smiled and waved back.
- S227-9: [slowly, warmly] Some days are holidays, days to remember something together.

### Grandpa's ship (S230, jobs-people-do)

- S230-1: [curious] Lena found an old photograph in a drawer. A young man in a white sailor hat stood on a big gray ship.
- S230-2: [in a small, quick voice, curious] Who is that? she asked her grandpa. [in a slow, gravelly voice, amused] That is me, he said, and he laughed. I was in the Navy long ago, and that ship was my home.
- S230-3: [calmly] Lena ran to tell her dad. [in a small, quick voice, excited] Grandpa works on a Navy ship, she said, so he is a military member!
- S230-4: [pause] [calmly] Then she stopped and looked out the window. Grandpa was in the garden in his straw hat, watering the beans, and there was no ship anywhere.
- S230-5: [calmly] Lena went out to him. [in a small, quick voice, thoughtful] You are not on a ship now, she said. You served before, and you are done. So you are a veteran!
- S230-6: [in a slow, gravelly voice, warmly] That is the word, said Grandpa. I served long ago, and other people serve now.
- S230-7: [warmly] Lena drew him a card with a ship on it. [in a small, quick voice, brightly] Thank you, Grandpa, she said, and he stood it on the windowsill.
- S230-8: [slowly, warmly] A military member serves now, and a veteran served before. Every one of them helps us.

### Hands up (S233, voting-in-class)

- S233-1: There were two books for story time, a dragon book and a dog book. Some of the class wanted the dragon and some wanted the dog, [children shouting over each other] so everyone shouted.
- S233-2: [frustrated] Nobody could hear a thing, because shouting did not pick a book. It only made the room loud.
- S233-3: [calm, counting hands] The teacher said to put hands up for the dragon, and she counted eight. Then hands up for the dog, and she counted eight.
- S233-4: One vote each, and eight is the same as eight. [surprised] A tie! The class voted one more time, and this time one friend changed her mind. Now the dragon had nine, [cheers] so the dragon won, and the dog would get next week.
- S233-5: Nobody shouted, because everyone had counted, and even the dog voters nodded. [warmly] It was fair.
- S233-6: [happy] The dragon book was good, and the next week the dog book was good too. Both of them got their turn.
- S233-7: [slowly, warmly] Everyone gets one vote, so it is fair. The choice with more votes wins.

### Two flags, one pole (S236, our-two-flags)

- S236-1: [flags flapping in the wind] Two flags flew on one pole, and Kai asked why. [puzzled] One flag is enough, he said, so why two?
- S236-2: [curious] His teacher asked him to count the stars on each one, so Kai squinted up at them.
- S236-3: The top one had fifty, one star for every state, too many to count fast. [surprised] The one below had just one big star.
- S236-4: That was the flag for Texas, our state. [proud] One star, the Lone Star.
- S236-5: [warm] Two flags, one for our whole country, on top, and one for our state, just below it.
- S236-6: [proud] Kai put his right hand over his heart for both of them. Then he drew them, fifty little stars and one big one.
- S236-7: [slowly, warmly] Fifty stars for our whole country and its freedom. One star for Texas, and Texas pride.

### Ten steps (S239, count-to-10)

- S239-1: [cheerful, playground sounds] Sam wanted to know how many steps went up the big slide. It was tall, and it was the best slide in the park. His dad stood at the bottom to watch.
- S239-2: Sam climbed and counted. [slowly, counting] One, two, three, four. [a bird chirping] Then a blue bird flew by, and he stopped to watch it.
- S239-3: When he looked back down, he had lost his place. [puzzled] Was he on five, or six? He did not know.
- S239-4: [frustrated] He tried to start again from the middle, but that did not work. The numbers came out wrong.
- S239-5: So he went back to the bottom and put his finger on the first step. [slowly, counting] One, then two, slowly, one step at a time.
- S239-6: Five, six, seven, higher and higher, then eight, nine, ten. [triumphant] The top! Ten steps, and then, [a whoosh down a slide] whoosh, down the slide.
- S239-7: [slowly, warmly] Count one at a time. The last number is how many.

### Start at the dot (S242, tracing-numbers)

- S242-1: [warm, playful] Lena tried to draw a two, and it came out like a snake. She tried again and got a snake with a hat. [a boy laughing] Her brother laughed.
- S242-2: [puzzled] Where did a two even start? Lena had no idea, so she kept starting in the middle.
- S242-3: Her teacher put a green dot near the top. [gently] Start here, she said, then curve round, and then go down.
- S242-4: Lena put her finger on the dot. Round, down, along the bottom, and stop. [delighted] A two, every time!
- S242-5: Then she put her finger on the dot of a three. Around to the middle, and around again to the bottom. [proudly] After that came a five. Down, around its belly, and then a flat hat across the top.
- S242-6: [warmly] Every number had its own dot, and once she knew where to start, the rest followed.
- S242-7: [slowly, warmly] Start at the dot. Follow the arrow. That draws the number.

### One more, one less (S245, one-more-one-less)

- S245-1: [warm, playful] Four chocolate cookies sat on the plate. Mom put one more on, and Diego said that now there were lots.
- S245-2: Mom asked how many, and Diego was not sure. He did not want to count them all again, [laughing] because cookies do not wait.
- S245-3: One more than four is just the next number, said Mom. So Diego counted up, [slowly, counting] four, five, and there were five cookies!
- S245-4: Then his sister came in and ate one. [a cookie crunching] Crunch. One less than five is the number before, so there were four.
- S245-5: [proud] Diego kept track without counting. One more is the next number, and one less is the number before.
- S245-6: [munching] Then he ate one himself, and four became three. Mom put two more on, and three became four, then five. He had it now.
- S245-7: [slowly, warmly] One more is the next number. One less is the number before.

### Cars in the garage (S248, joining-and-taking-away)

- S248-1: Three cars sat in the toy garage, a red one, a green one and a blue one. Then Ana rolled two more in. [toy cars rolling] Vroom.
- S248-2: [puzzled] Were there more cars now, or fewer? More, said Ana, but she could not tell how many, because the cars were all jumbled.
- S248-3: Then Ana remembered that three cars had been there at the start. So she said three, and she counted on for the two new cars. [slowly, counting] Four, five! Joining had made five cars.
- S248-4: [a toy car rolling away] Then one car drove away, out the door and across the rug.
- S248-5: Taking away leaves fewer. Ana counted again, [slowly, counting] one, two, three, four, and there were four cars now.
- S248-6: She rolled two more in, and joining made six. Then she drove three out, and taking away left three. [proud] Six minus three equals three, said Ana. [happy] The garage was busy all morning.
- S248-7: [slowly, warmly] Joining makes more. Taking away leaves fewer. Say the bigger number, and then count on.

### Which is bigger? (S251, comparing-numbers)

- S251-1: [playful] Leo had six blocks and his friend Max had four. Max said four was bigger, and Leo said six was.
- S251-2: [two children arguing playfully, getting louder] They both said it louder, and then louder still. But being loud did not help, because neither of them could show it.
- S251-3: [blocks clacking] So they made pairs, one of Leo's blocks beside each of Max's. [surprised] Max ran out of blocks first, and two of Leo's had no partner.
- S251-4: Then Leo counted up, [slowly, counting] one, two, three, four, and there was Max's pile. Five, six, and there was his.
- S251-5: [thoughtful] Six comes later than four when you count, and later means bigger. So six is bigger than four.
- S251-6: Max nodded. [happy] Then they put all the blocks together and counted ten. That was enough for one very tall tower.
- S251-7: [slowly, warmly] The number you say later when counting is the bigger one.

### Counting corners (S254, shapes)

- S254-1: [curious] Rosa knew the clock was a circle and the window was a square. But why? They were both just shapes to her.
- S254-2: Her dad asked her to find the corners. On the clock her finger went round, and round, [puzzled] and never found one.
- S254-3: On the window her finger stopped at a corner, and then at another one. [slowly, counting] It stopped four times, so a square has four corners and four sides.
- S254-4: [thoughtful] Four for a square, said Rosa. None for a circle! Then she looked at the sides of the window, and all four were the same length.
- S254-5: Her book had four corners too. But it had two long sides and two short ones, so it was a rectangle and not a square. Her ball had no corners, [delighted] and the roof she drew on paper had three!
- S254-6: [happy] Three corners and three sides make a triangle. Rosa found shapes all day long.
- S254-7: [slowly, warmly] Count the sides and the corners. A triangle has three sides and three corners.

### A fence for the sheep (S257, tracing-shapes)

- S257-1: [playful] Kai cut out some paper sheep, and they needed a fence. So he made a dot with his crayon, and he drew one fast. [quickly, tracing] Across, down, back across, and done!
- S257-2: He set his sheep inside. [playful] Then his cousin walked a paper wolf up to the fence, right through the open side and in among the sheep.
- S257-3: [surprised] Hey! said Kai, and he looked hard at his fence. [puzzled] It has a gap, he said. I forgot the last side!
- S257-4: His cousin walked the wolf back out, and Kai put his crayon where the line had stopped. [slowly, tracing] Up he went, all the way back to the dot where he had started. [proud] Now the fence was closed.
- S257-5: [amused] The wolf walked around and around the square, and it could not find a way in.
- S257-6: [happy] Then his cousin asked for a fence for the wolf, please, a triangle this time. [slowly, tracing] Kai went down the side, across the bottom, and back up to the dot.
- S257-7: [slowly, warmly] Every shape ends back at the dot where it started. When the line comes all the way back, the shape is closed.

### Ten fingers each (S260, counting-by-tens)

- S260-1: Mia wanted to count all the fingers in the room, so she started with one. [slowly, counting] One, two, three. [tired] By the third friend she was tired, and lost.
- S260-2: There were too many fingers to count one by one. [warmly] Stand in a row, said her teacher, and hold up ten fingers each.
- S260-3: Ten. Mia looked at one friend and saw ten fingers. She looked at the next friend, and that was ten more. [excited] Twenty!
- S260-4: So she counted by tens, [rhythmic, counting] ten, twenty, thirty, forty, fifty, and every friend was one jump.
- S260-5: [building excitement] Sixty, seventy, eighty, ninety, one hundred! Ten friends made one hundred fingers.
- S260-6: It took a minute instead of the whole morning. [giggles] Then Mia counted them all once more, just because it was so fast.
- S260-7: [slowly, warmly] Count by tens. Ten, twenty, thirty, all the way to one hundred.

### The stick and the rock (S263, longer-and-heavier)

- S263-1: [a creek babbling] Omar and his grandpa sat by the creek, and Omar's leaf boat was stuck on a rock out in the water. Two sticks lay on the bank. [eager] Omar wanted the longer one, to push his boat free.
- S263-2: One stick lay up on the grass, and one lay lower down, by the water. [confident] The low one reaches farther, said Omar, so it is longer.
- S263-3: [gently] Is that a fair start? asked Grandpa. Omar looked at the other ends. The low stick started a big step ahead. [surprised] No fair! he said.
- S263-4: So he slid it back until both sticks started at the same place. [slowly] Then he looked at where they ended, and the stick from the grass reached farther. [delighted] This one is longer! said Omar.
- S263-5: [carefully] Grandpa held on to Omar, and Omar held on to the longer stick. Omar reached out over the water and gave the leaf boat one little push.
- S263-6: [happy] Off it sailed! It went around the rock and away down the creek, [proud] and Omar waved the long stick over his head like a flag.
- S263-7: [slowly, warmly] Start both things at the same place, and then look at where they end. Longer reaches farther.

### The sock pile (S266, sorting)

- S266-1: [playful] Isla had a mountain of clean socks to pair up. She grabbed two, a red one and a blue one, and that was no good. Two more were blue and white, and that was no good either.
- S266-2: Every pair she grabbed was wrong, and the pile did not get any smaller. [a big sigh] Isla flopped back on the bed.
- S266-3: [gently] Her mom said to sort first, putting the ones that are alike together, and to match after that.
- S266-4: [brisk, cheerful] Red socks went here, blue socks went there, and white socks went in the middle. Alike with alike, in three piles.
- S266-5: Then she counted each pile, [slowly, counting] six red, four blue and two white. Now matching was easy, red with red.
- S266-6: Three red pairs, two blue pairs and one white pair made six rolled-up balls, [triumphant] and the mountain was gone. Then Isla sorted the balls a new way, by size, with big socks for Mom and little socks for her. [delighted] The same socks made new groups!
- S266-7: [slowly, warmly] Put things that are alike together, and count each group. A new rule makes new groups.

### Roll, stack, point (S269, solids)

- S269-1: Mateo tried to stack a ball on top of a block, [a ball rolling away] and it rolled off. He tried again, and it rolled off again, even farther this time.
- S269-2: [curious] Some shapes stack and some do not, and Mateo wanted to know which was which.
- S269-3: [thoughtful] A ball rolls because it is a sphere, round all over. A block stacks because it is a cube, with flat sides all around.
- S269-4: [a can rolling, then set upright] A can rolls when it lies on its side, but stand it up and it stacks. That shape is a cylinder, and it can do both.
- S269-5: A party hat comes to a point at the top. That is a cone, and it sat on top of the tower [pleased] like a little roof.
- S269-6: Cube, cube, cylinder, cone made a tower. [a ball rolling around] The ball rolled around the bottom, because a sphere rolls right off a flat top.
- S269-7: [slowly, warmly] Solid shapes are things you can hold, like a sphere, a cube, a cylinder and a cone.

### Partners for ten (S272, making-ten)

- S272-1: [warm] Hana had ten fingers, and her teacher said to fold three down. How many were still up? [impatient] Hana did not want to count, because counting was slow.
- S272-2: [thoughtful] She looked at her hands. Three fingers were down and the rest were up, but how many was the rest?
- S272-3: She counted them just once. [slowly] Seven. Three and seven together made ten, [delighted] so they were partners!
- S272-4: [gently] Fold two down, said the teacher, and Hana did. Eight were up, so two and eight were partners too.
- S272-5: [rhythmic, playful] Fold five down and five stay up. Five and five. Fold one down and nine stay up. One and nine.
- S272-6: Every number had a partner, and Hana went through them all. After that she did not have to count anymore, [proud] because her hands knew.
- S272-7: [slowly, warmly] Every number up to nine has a partner that makes ten.

### Two buckets (S275, more-and-fewer-10)

- S275-1: [waves on a beach] Kofi and his sister carried two buckets of shells up to Mom's blanket on the beach. My big bucket has more, said Kofi, because it is big. His sister said no.
- S275-2: [gently] Do not guess, said Mom. Match them, one with one, and then you will know.
- S275-3: [shells clattering] So they tipped out both buckets. Kofi laid his shells in a row on the blanket, and his sister set one of hers beside each of his.
- S275-4: Kofi's row ran out first, and his sister still had shells with no partner. [happy] So my little bucket had more, she said.
- S275-5: [curious] How many more? asked Mom. Kofi started to count his sister's whole row, and then he stopped. [thoughtful] I only have to count the ones left over, he said. [slowly, counting] One, two! You have two more.
- S275-6: So Kofi and Mom walked down to the wet sand, and he found two more shells. He set them beside the two with no partner. Now every shell had a partner, and none were left over. [delighted] We are equal! said Kofi.
- S275-7: [slowly, warmly] Match them, one with one, and count only the ones left over. The group with some left over has more.

### The song that holds them (S278, letter-names)

- S278-1: Ben knew lots of letters, but he did not know what came next. [slowly] A, B, C, D, and then he stopped. [stuck] His mouth stayed open and nothing came out.
- S278-2: [a bus rumbling] His sister leaned over the bus seat and told him to sing it. Ben said he could not sing letters. [amused] But the bus ride was long, so he tried.
- S278-3: [singing the alphabet song] A, B, C, D, E, F, G. The tune pulled the next letter out, and he did not have to think.
- S278-4: [singing] H, I, J, K, and still going. L, M, N, O, P. The letters lined up like the bus seats.
- S278-5: [singing, building] Q, R, S, then T, U, V, then W, X, Y and Z! He got all the way to the end, [clapping] and his sister clapped.
- S278-6: The next day he sang it for the whole bus. Then he sang it backward, just to see, [laughing] and that was much harder.
- S278-7: [slowly, warmly] Letters have names and an order. The order never changes, so you can tell what comes next.

### Big G, small g (S281, big-and-small-letters)

- S281-1: [curious] Mia had two cards. One said G and one said g, and they did not look alike at all. One was tall, [playful] and one had a tail like a monkey.
- S281-2: She was sure they were two different letters, because two cards meant two letters. [gently] Her teacher shook her head.
- S281-3: Her teacher pointed at the big G and asked its name, and Mia said gee. Then her teacher pointed at the small g, and Mia said gee again.
- S281-4: [warmly] Same name, so the same letter! They only had different shapes, a big one and a small one.
- S281-5: [playful] Mia tried more cards. Big A and small a were both called ay. Big M and small m were both called em, and every pair had one name.
- S281-6: She lined them up with the big letters on top and the small ones underneath. [proud] Twenty-six pairs and fifty-two cards made one alphabet.
- S281-7: [slowly, warmly] Every letter has a big shape and a small shape, and both have the same name.

### Buh for ball (S284, letter-sounds)

- S284-1: Leo said ball, and his teacher asked what sound it started with. Leo said B. [gently] That is its name, she said, but what is its sound?
- S284-2: [surprised] A letter had a name and a sound? Leo had not known that. So he said ball again, slowly.
- S284-3: He felt his lips pop right at the start. [a soft lip pop] Buh. That was it, and that was the sound.
- S284-4: B was the letter and buh was the sound. [slowly, stressing each first sound] Ball started with buh, and so did bat, and so did bug.
- S284-5: [playground sounds] Leo looked around the playground. Bus was buh, bird was buh, and bench was buh! [delighted] The whole place was full of buh.
- S284-6: He found seven things that started with buh before recess ended. [a ball bouncing] He bounced his ball once for every one of them.
- S284-7: [slowly, warmly] Letters make sounds. The first sound of a word usually tells you its first letter.

### What starts with mmm (S287, beginning-sounds)

- S287-1: [curious] Ana had to find something that started with mmm. She held up a cup, but cup had no mmm. She held up a hat, and hat had no mmm either.
- S287-2: [a little discouraged] So she sat down on the floor. Nothing in her room seemed to start with mmm, not her bed, not her book and not her ball.
- S287-3: Then she saw her mitten on the dresser and said it slowly. [slowly, humming the m] Mmm-itten. Her lips closed, and they hummed.
- S287-4: [delighted] Mmm! That was it. Mitten started with mmm, so she held it up high.
- S287-5: What else? She looked out the window and saw the moon. [slowly, humming] Mmm-oon. Under the bed she found a toy mouse. [slowly, humming] Mmm-ouse.
- S287-6: [proud] Mitten, moon and mouse made a group, because they all started with mmm. [playful] At dinner Ana made a whole sentence start that way. My mouse makes muffins!
- S287-7: [slowly, warmly] Say each word slowly, and listen to how it starts.

### Cat, hat, bat (S290, rhymes)

- S290-1: [softly, a bedtime voice] At bedtime Rosa heard a rhyme about a cat that sat on a hat. [giggling] She giggled, because cat and hat sounded like twins.
- S290-2: [puzzled] Why did they sound alike? The starts were different, cuh and huh, not the same at all.
- S290-3: [thoughtful] The last parts were the same, at and at. [playful] Then a bat flew into the rhyme, and there was at again. Three words shared one last part.
- S290-4: [warmly] That was what made them rhyme. From the middle to the end, they sounded the same. Rosa listened for it after that.
- S290-5: [playful, rhythmic] Mom read on. The dog on a log, og and og! A frog on the log, og! [clapping] Rosa clapped every time.
- S290-6: [delighted] Then she made up rhymes of her own. Cat, hat, bat, mat, sat, rat! [softly] She was still going when the light went out.
- S290-7: [slowly, warmly] Words rhyme when their last parts sound the same, like cat and hat. Say the words out loud, and listen from the middle to the end.

### The T on the window (S293, tracing-letters)

- S293-1: [a finger squeaking on a foggy window] The window was foggy, and Diego pressed a finger on it to make a line. He wanted to make a T, like the one on his cup.
- S293-2: He drew a line across, and then another line across. [puzzled] That looked like an equals sign, not a T.
- S293-3: His mom put a dot at the top of the glass. [gently] Start here, she said. Go down the middle, lift your finger, and then go across the top.
- S293-4: Diego put his finger on the dot. [slowly] Down the middle, lift, then across the top. [delighted] A T, dripping a little!
- S293-5: [playful] He made another one next to it. Then he made an L, down and across the bottom, and an I, which was just down.
- S293-6: By the time the fog cleared, the window was full of letters. [softly, a little wistful] Then the sun came out, and they all faded away.
- S293-7: [slowly, warmly] Lift your finger when one line ends, and start the next line at its own dot.

### The small c sits low (S296, tracing-small-letters)

- S296-1: Lena traced a big C, and it stood up tall. Then came small c, and she made it just as tall. Her teacher looked at the page and read it out loud. [matter-of-fact] Big C, big C, she said.
- S296-2: [puzzled] But that one is small c, said Lena. She looked from one to the other. They went around the same way and stopped in the same place, and they were just the same size.
- S296-3: [gently] A small c has the same shape, said her teacher, but it sits low. Start at the dot, down here, and stay low.
- S296-4: Lena tried it, around and stop. This time small c sat low on the line, like a curled-up cat, [pleased] and nobody could call it big.
- S296-5: [slowly, tracing] Small o sat low too, once around and closed. Then Lena made small l sit low as well, and it looked like small i with its dot gone.
- S296-6: [proud] So small l had to reach up tall, and small t did too. Lena traced a whole line of small letters, the low ones and the tall ones.
- S296-7: [slowly, warmly] Most small letters sit low, and a few reach up tall. Start at the dot.

### The K, one line at a time (S299, tracing-more-letters)

- S299-1: [chalk squeaking] Kai tried to draw a K, the first letter of his name, without lifting his chalk, and he got a wiggly snake with one leg. [giggles] It did not look like a K.
- S299-2: His teacher laughed, kindly. [warmly] A K is not one line, she said. It is three.
- S299-3: [slowly, a steady rhythm] Go down and lift, slant in to the middle and lift, and then slant out to the corner. That is three lines and two lifts.
- S299-4: Kai tried it. [slowly] Down, lift, in, lift, and out to the corner. [proud] A K, clean and straight!
- S299-5: [playful] Then he made an X, two slants that cross in the middle, with one lift. After that came a Y, two slants that meet and one line straight down.
- S299-6: Lift, lift, lift, [chalk squeaking] and the chalk squeaked every time. Kai filled the whole board with letters made of lines.
- S299-7: [slowly, warmly] One line at a time. Lift your finger between lines.

### Clap your name (S302, syllables)

- S302-1: [clapping in a circle] Ben clapped his name in one clap. Maya clapped hers in two. Ma, ya. [unsure] Then it was Elijah's turn, and he was not sure.
- S302-2: He said his name fast, and it came out as one blur. [puzzled] How many claps could anyone hear in a blur?
- S302-3: Say it slowly this time, said the teacher. [slowly, clapping each beat] E. Li. Jah. Clap, clap, clap. Three beats had been hiding in there the whole time.
- S302-4: Elijah clapped it himself, one beat at a time. [slowly, clapping each beat] E, li, jah, [delighted] and that made three! [proud] He grinned, and then he clapped it again, louder.
- S302-5: They went around the circle. Sam was one clap, and Rosa was two. Ro, sa. Then a girl with a long name clapped four. [clapping four beats] Ma, ri, an, na!
- S302-6: [playful, clapping] After that they clapped lots of other words, too, like apple and banana. App, pull. Bah, nan, nuh. [warmly] Every word had beats inside it, just like a name.
- S302-7: [slowly, warmly] Say the word slowly and clap once for each beat. A beat has a grown-up name. It is called a syllable.

### The word on the door (S305, sounding-out)

- S305-1: [curious] There were three letters on the door, C, A and T, and Ana knew each one. What she did not know was the word.
- S305-2: She said the letter names, [slowly] see, ay, tee, but that was not a word. It was just three names in a row.
- S305-3: [helpful] Say the sounds, said her brother, not the names. [slowly, stressing each sound] C says cuh, A says the sound at the start of apple, and T says tuh.
- S305-4: [slowly, then faster] Ana said them slowly, then faster and faster, until the sounds ran together. [excited] Cat! She said it again, louder. Cat!
- S305-5: [a door creaking open] She opened the door, [a cat meowing] and there was the cat, sitting on the mat and looking up at her.
- S305-6: Ana went looking for more doors. The next one had D, O and G on it. She sounded them out the same way, [delighted] and out came dog! [amused] There was no dog behind that door, but she read it anyway.
- S305-7: [slowly, warmly] Say the sounds of the letters in order, and the word says itself! Say the sounds fast, with no stops between them.

### Which way the finger goes (S308, which-way-we-read)

- S308-1: Theo put his finger on the right side of the page and moved it to the left. The words came out backward. [puzzled] Dig can cat the, which made no sense at all.
- S308-2: [frustrated] He tried starting in the middle, and that was even worse. He got half a line, and then nothing.
- S308-3: [gently] [a finger tapping a page] In English, we start on the left, said his teacher, and she tapped the top corner. Go to the right, and at the end of the line, go back to the left and hop down.
- S308-4: Theo started on the left. [slowly, reading] The cat can dig! Now the words made sense, and at the end of the line he hopped down.
- S308-5: [steady, like a journey] Back to the left, then right again, line after line. The page had a road on it, and he was on the road.
- S308-6: [proud] He read the whole page, and then the next one. His finger knew the way now, even with his eyes closed.
- S308-7: [slowly, warmly] In English, start on the left. Go right. Then go back to the left and down to the next line.

### The door was ajar (S311, word-meanings)

- S311-1: [warmly] Grandpa was reading Nia a story. The door was ajar, he read, and Nia put her hand on the page. [puzzled] Ajar? She did not know that word.
- S311-2: [calmly] Grandpa waited while Nia looked at the picture. [slowly] The door was not shut, and it was not wide open. It was open just a little.
- S311-3: [curious] Then she listened to the next words. A kitten squeezed in through the gap, read Grandpa. [thoughtful] A gap! So there was a little space.
- S311-4: [in a bright, quick voice] I think ajar means open a little, said Nia. [thoughtful] Then she checked her guess. Could a kitten squeeze past a door that was open a little? [pleased] Yes, so her guess made sense.
- S311-5: [playful] After the story, Nia went hunting. The closet door was shut, and the front door was shut. But her own bedroom door was open just a little. [delighted] Ajar! said Nia.
- S311-6: [softly] That night Grandpa asked, door shut or door open? [warmly] Ajar, please, said Nia, and the hall light came in through the gap.
- S311-7: [slowly, warmly] So when a book has a new word, look at the picture, listen to the words around it, and check your guess.

### Slants in the sand (S314, trace-slant-letters)

- S314-1: [waves rolling in] Jamal had a stick and a patch of wet sand, and Dad sat on a towel close by. Jamal drew a line straight down and a line straight across. He knew lots of letters made of those two.
- S314-2: His sister asked for a V. Jamal tried straight down and then straight across, but that was not a V. [giggles] That was an L.
- S314-3: [helpful] Slant, she said. Down a slant, then up a slant. Jamal tried it, and there was a point at the bottom. [delighted] A V!
- S314-4: Then came an A, two slants down from one point and a line across the middle. [playful] It looked like a tent with a bar.
- S314-5: [slowly, tracing] Then came an N. It went down, then slanted, then went up. Three lines made an N, and slanted lines had made all three letters.
- S314-6: V, A, N. [a wave washing over sand] Then a wave came and washed them away. Jamal drew them again, bigger and farther up the beach.
- S314-7: [slowly, warmly] Slanted lines make V, A and N. Start at the dot and follow the arrow.

### Not Enough Pouches (S317, break-a-ten)

- S317-1: [warm] Mia was in charge of drinks for the picnic. She had two boxes of ten juice pouches, still shut, and three loose pouches beside them. [confident] Twenty-three, she told Mom.
- S317-2: [excited] Then five cousins ran up, and every one of them wanted a pouch. [worried] Mia looked at her loose ones, and there were only three.
- S317-3: [sadly] There are not enough, she said, and the smallest cousin began to sniff.
- S317-4: [pause] [curious] Mia looked at the boxes again. Ten pouches were right there inside each one! [delighted] She pulled open the flap of one box, and out came ten loose pouches.
- S317-5: [calmly] Now she had one box still shut and thirteen loose pouches. [kindly] Is it still twenty-three? asked Mom. [confident] Yes, said Mia. Nobody took one away, and nobody put one in. One ten just came open.
- S317-6: [warmly] She handed a pouch to each cousin, and the smallest one got the first. [thoughtful] That does change the number, said Mia. One box and eight loose ones were left, and that was eighteen.
- S317-7: [slowly, warmly] A ten can come open, and it is still the same number. Nobody took one away, and nobody put one in.

### Two pockets (S320, adding-to-20)

- S320-1: Leo had crayons in both pockets, three in one and nine in the other. He wanted to know how many in all. He tried to count them inside his pockets, [amused] but pockets are dark.
- S320-2: [crayons clattering onto a floor] So he tipped them out onto the rug, three in one pile and nine in another. Blue ones, green ones, and a red one with no paper.
- S320-3: [slowly] He began with the first pile. Three, and then four, five, six. There were nine to count on, and that was slow.
- S320-4: [pause] [curious] Then Leo looked at the other pile. Why not start with the nine? he asked his sister. [counting on, brisk] Nine, and then ten, eleven, twelve.
- S320-5: [delighted] Twelve! It was the same answer, in three counts instead of nine. Leo put them all in the crayon jar.
- S320-6: [blocks clacking] He tried it with blocks, two and fifteen. Fifteen, then sixteen, seventeen. It worked every time.
- S320-7: [slowly, warmly] Start with the bigger number, wherever it is. Then count on.

### Birds on the wire (S323, subtracting-to-20)

- S323-1: [birds chirping on a wire] Fifteen small brown birds sat on the wire, and Ana counted them twice to be sure. Fifteen.
- S323-2: [wings flapping away] Then six flew away at once, flap, flap, off over the roof. [curious] How many were left?
- S323-3: [a little frustrated] Ana started to count all over again, but the birds kept hopping and moving. Counting from one was slow.
- S323-4: [pause] [thoughtful] Ana thought of ten. Fifteen is ten and five, she told Grandpa. [slowly] Five flew, and that lands on ten. One more flew, and ten take away one is nine.
- S323-5: [pleased] Nine! Nine birds were left on the wire. Ana counted them the slow way to check, and it was nine, the same answer.
- S323-6: Then two more flew off, so nine became eight, then seven. Seven birds. [a flurry of wings] Then all of them left at once, [amused] and that was zero.
- S323-7: [slowly, warmly] Land on ten first, and take a rest there. Then take away the rest.

### Bundles of ten (S326, tens-and-ones)

- S326-1: [sticks clattering] Sam had a pile of craft sticks, flat and smooth, and his teacher asked how many. He started counting one at a time, but the pile did not seem to get any smaller.
- S326-2: Then she handed him rubber bands. Ten sticks and one band made a bundle, so Sam counted ten [a rubber band snapping] and snapped a band on.
- S326-3: [steady] He made three bundles, and four sticks were left over, not enough for another bundle.
- S326-4: Three tens and four ones. Three, four. [delighted] Thirty-four! He read the number right off the bundles.
- S326-5: [confident] His friend had five bundles and two loose, fifty-two. Sam could read it without counting a single stick.
- S326-6: [cheerful] Then they pushed all their sticks together on the table. [calmly] Eight bundles and six loose ones. [delighted] Eighty-six! they said at once, and their teacher laughed.
- S326-7: [slowly, warmly] Tens come in bundles. The ones are the loose ones.

### Two jars of buttons (S329, comparing-to-100)

- S329-1: [buttons rattling in jars] Grandma had two big jars of buttons, and Rosa wanted the one with more for her sewing. [curious] The jars looked the same size, and both were nearly full.
- S329-2: [thoughtful] Rosa did not want to count a hundred buttons one by one, so there had to be a faster way.
- S329-3: [pleased] So she made stacks of ten. The first jar had six stacks and two loose. Sixty-two.
- S329-4: The second jar had four stacks and eight loose, forty-eight. [in a warm, teasing voice] Eight loose ones is more than two, said Grandma, so which jar wins?
- S329-5: [pause] [sure] The first one, said Rosa. Six tens is more than four tens, so the ones do not even matter. Sixty-two is greater than forty-eight!
- S329-6: [pleased] Rosa took that jar and sewed six buttons on her coat. That left fifty-six, which was still more than forty-eight.
- S329-7: [slowly, warmly] Look at the tens first. If the tens match, the ones decide.

### Way more than seventeen (S332, writing-numbers)

- S332-1: [cheerfully] Lena and her little brother Benji packed cans for the food drive, ten to a box. They filled ten boxes, with seven cans left over. [in a clear, eager voice] One hundred seven! said Lena.
- S332-2: [calmly] Lena wrote a sign, a 1 for the hundred and a 7 for the loose cans. [in a small, teasing voice] Seventeen! said Benji. We have way more than that.
- S332-3: [calmly] So Lena wrote what she heard, a 100 and then a 7. That made four digits. [in a small, teasing voice] That is way too long, said Benji. That is a train.
- S332-4: [pause] [curious] Lena stopped looking at the sign and looked at the pile. [in a clear, eager voice] One hundred, she said, [calmly] patting the ten full boxes. No other box was full, so there were no tens. Then came seven loose cans.
- S332-5: [in a clear, eager voice] No tens! said Lena. The tens place is empty, so the 7 keeps sliding into it. A zero can hold that place. [proud] She wrote a 1, a 0 and a 7.
- S332-6: [warmly] In came Mom with five more cans! Benji filled one more box and had two cans left over. Lena wrote a 1, a 1 and a 2. [in a small, teasing voice] Still way more than seventeen, said Benji.
- S332-7: [slowly, warmly] Each one has its own place. When the tens place is empty, a 0 holds it.

### The Tall, Thin Triangle (S3794, flat-shapes-1)

- S3794-1: [cheerful] Chloe was making a paper picture for her grandmother. [scissors snipping paper] She cut a tall, thin triangle for the roof of the house. Her cousin Ben looked at it and frowned.
- S3794-2: [doubtful] That is not a triangle, he said. A triangle is short and wide, the way the one on the wall chart is.
- S3794-3: Chloe looked at the chart. [unsure] Her roof did not look like that triangle, so maybe Ben was right. She picked up the scissors to cut a new one.
- S3794-4: [thoughtful] Then she stopped and counted instead. [slowly] One side, two sides, three sides, and three corners where the sides met. The chart triangle had three sides and three corners too.
- S3794-5: Being tall and thin did not change the sides. [confident] A shape is named by its sides and its vertices, not by its look.
- S3794-6: Ben counted the sides of her roof himself. [pleased] Three, he said, and he grinned.
- S3794-7: Chloe cut a hexagon for the window, and Ben counted six sides. [thoughtful] The door had four sides. Chloe looked at its corners too, all square, so it was a rectangle.
- S3794-8: [slowly, warmly] Count the sides and the vertices. When a shape has four sides, counting is not enough, so look at its corners too.

### The Hexagon With a Gap (S3799, drawing-shapes)

- S3799-1: [energetic] Milo liked to draw fast. [crayon scribbling] He drew a circle in one swoop and a square in one swoop. Then he tried a hexagon, six sides, all in one swoop.
- S3799-2: [disappointed] It came out wrong. The sides were different lengths, and one corner was round. The line stopped before it got back to the start, so there was a gap.
- S3799-3: His sister looked at it. [kindly] A shape with a gap is not finished, she said. The line has to come all the way back to the dot.
- S3799-4: She showed him the trick. [slowly] Put your finger on the dot, go to the first corner, and stop. Turn, go to the next corner, and stop again.
- S3799-5: Milo tried it slowly, saying stop out loud at every corner. [slowly] Across the top, stop. Slant down and out, stop. [pleased] Six corners and six stops later, the line came back to the dot.
- S3799-6: [delighted] It was a real hexagon, with six straight sides and six corners. A rhombus and a rectangle came next. [playful] Last came a long, lopsided hexagon that nobody in the whole world had ever drawn before.
- S3799-7: [slowly, warmly] Start at the dot, and come all the way back. Count six straight sides, and close it up!

### The Tower That Fell (S3804, solid-shapes-1)

- S3804-1: [excited] Omar wanted to build the tallest tower in the kitchen. He put the ball down first, then the soup can, then the cereal box.
- S3804-2: [a tower of cans and boxes toppling] The tower fell before he let go. [sighs] He tried again with the ball at the bottom, and it fell again. [a ball rolling across a floor] The ball rolled under the table.
- S3804-3: Dad picked up the ball. [warmly] A ball is a sphere, he said. It is round all over, with no flat face, so nothing can sit still on it.
- S3804-4: [thoughtful] Omar looked at the cereal box. Every side of it was flat, a face. The can had two flat faces, one at each end.
- S3804-5: So the box went first, lying on its biggest face. [carefully] The can stood on one flat end, and a block, a cube, sat on top.
- S3804-6: [delighted] The tower stood, and the sphere went into the fruit bowl. [curious] How many faces did the block have? From one spot, Omar could see just three.
- S3804-7: [thoughtful] Then he lifted the block and turned it around. There were three more, and one was the face it had been standing on. [surprised] Six!
- S3804-8: [slowly, warmly] A cube has six faces! From one spot you can see just three, so count the one it stands on.

### The Missing Tile (S3809, joining-shapes)

- S3809-1: [cheerful] Theo was laying a tile floor in his toy house. The floor was almost done, and one gap was left, a square gap.
- S3809-2: He reached for a square tile. [puzzled] The box was empty. All that was left were triangles, little ones with one long side.
- S3809-3: [a small tile clicking into place] Theo tried one triangle in the gap. It filled half, with a slanted edge across the middle. [worried] The floor could not have a hole.
- S3809-4: His grandpa looked over the top of his newspaper. [warmly] What have you got left? he asked. [glum] Only more triangles, said Theo.
- S3809-5: [pause] [curious] So Theo picked up a second triangle and turned it until the two long sides touched. [a tile clicking into place] The pieces met along a seam, and the gap was gone. [delighted] Two triangles made a square!
- S3809-6: There was one more gap, a long rectangle. Theo made two more squares from triangles and set them side by side, and they fit. [playful] Then he made a hexagon from six triangles, just for fun.
- S3809-7: [slowly, warmly] Join shapes to make new shapes. The same shape can be made more than one way.

### The Unfair Sandwich (S3814, halves-and-fourths)

- S3814-1: Nia cut the sandwich in two so she and Kai could share. One piece was big and one piece was small. [a little sheepish] She handed Kai the small one.
- S3814-2: [indignant] That is not half, said Kai. You cut it into two pieces, but my piece is not the same as yours.
- S3814-3: Nia looked at the two pieces. [sighs] He was right. Two pieces are only halves when they are the same size.
- S3814-4: [a knife cutting through bread] Mom helped her cut a new sandwich right down the middle. [doubtful] How can we check? asked Kai. [pleased] Nia laid one piece on top of the other, like a folded napkin, and the edges matched. So each piece was one half.
- S3814-5: Then Dad came in hungry, and so did Grandma. Mom was full, so four people had to share. [cheerful] She helped Nia cut each half across the middle, and now there were four pieces the same size, four fourths.
- S3814-6: [thoughtful] A fourth was smaller than a half, because the same sandwich was shared by more people. [warmly] Nobody minded, because every piece was fair.
- S3814-7: [slowly, warmly] Halves have to be the same size. How can you check? Fold it!

### Six Clips and Eight Cubes (S3819, two-units)

- S3819-1: [cheerful] Ruby had a new little shelf for her books. She wanted it in the gap between her dresser and the wall. [curious] Would it fit?
- S3819-2: She measured the shelf with paper clips, laid end to end with no gaps. [slowly] One, two, three, four, five, six. The shelf was six paper clips long.
- S3819-3: Then she measured the gap with cubes, because the cube box was closer. Eight cubes reached across it.
- S3819-4: [confident] Six is smaller than eight, so the shelf would fit. Ruby was sure. [wood bumping against a wall] She carried it over and pushed it into the gap.
- S3819-5: [surprised] It did not fit. It stuck out past the dresser. Ruby stared at the shelf and then at her two numbers.
- S3819-6: Dad knelt down beside her and set one paper clip next to one cube. [surprised] The clip is longer! said Ruby. [slowly] So fewer clips fit. I measured the shelf and the gap with different units!
- S3819-7: Ruby measured the shelf again, this time with cubes. [slowly] Nine. Nine is more than eight, so the shelf was longer than the gap.
- S3819-8: [slowly, warmly] The shorter the unit, the more of them fit. Measure both things with the same unit, and then the numbers can be compared.

### Half Past Soccer (S3824, half-past)

- S3824-1: [excited] Jonah had a soccer game, and he and Grandpa had to leave at half past three. He checked the kitchen clock again and again, because he did not want to be late.
- S3824-2: At three o'clock the long hand pointed straight up and the short hand pointed right at the 3. [a clock ticking] Not yet.
- S3824-3: A while later he looked again, and the short hand had moved. It sat half way between the 3 and the 4.
- S3824-4: [alarmed] It is almost four, Jonah said. We are late! He grabbed his ball and his shoes and ran to find Grandpa.
- S3824-5: Grandpa looked at the clock and smiled. [warmly] Where is the long hand? he asked. Jonah looked again. [slowly] It points straight down to the 6, he said, and that means half past.
- S3824-6: [delighted] And the short hand has only gone past the 3, said Jonah. It has not come to the 4 yet. [cheerful] So it is half past three, and it is time to go!
- S3824-7: [cheerful] Jonah and Grandpa walked to the field together, and they were not late at all.
- S3824-8: [slowly, warmly] The long hand is at the 6, so we say half past. Then look for the number the short hand has gone past.

### Which Snack Wins (S3829, tallies-and-graphs)

- S3829-1: The class party needed one snack, and Zara had to choose it. [children all talking at once] Everyone called out at once. Oranges! Pretzels! Crackers! [overwhelmed] She could not tell which was the favorite.
- S3829-2: Her teacher gave her a marker. [calmly] Ask one at a time, she said, and write each answer down. That is collecting data.
- S3829-3: Zara drew three rows on the whiteboard, one for oranges, one for pretzels and one for crackers. [a marker squeaking on a whiteboard] For every answer she made one small line, a tally mark.
- S3829-4: When a row reached five, she drew the fifth line across the other four, closing it off. Then she could count the marks by fives.
- S3829-5: [slowly] Oranges had a gate and two more, seven. Pretzels had five. Crackers had three. [pleased] Now the answer was easy to see.
- S3829-6: To be sure, Zara counted the children, and there were fifteen. [slowly] Then she counted every mark, and there were fifteen marks too. One mark was one child's answer, so nobody was missed. [delighted] Oranges won.
- S3829-7: [slowly, warmly] One mark is one child's answer. With just as many marks as children, every answer is there.

### Seeing Five (S3834, quick-looks)

- S3834-1: [cheerful] Elio and his sister Pia were playing a board game. [a dice rattling and landing] Every turn, Pia rolled the dice, said the number right away, and moved her piece.
- S3834-2: Elio rolled and bent over the dice. [slowly] One, two, three, four, five. He touched every dot with his finger. [sighs] By the time he moved, Pia was far ahead.
- S3834-3: [puzzled] How do you know so fast, he asked. You do not even count. Pia laughed. I do not have to, she said. I know the pattern.
- S3834-4: She pointed at the dice. [patiently] Four corners and one in the middle is always five. One dot in every corner is four. Two rows of three is six.
- S3834-5: Elio rolled again. Four corners and one in the middle. [quickly] Five, he said, before his finger could move. He slid his piece five spaces.
- S3834-6: [cheerful] After that the game went fast. They tried dominoes next, and Elio saw each side at a glance and added. Four and three, seven.
- S3834-7: Pia still won, but only by two spaces. Elio did not mind. [proud] He had a new way of seeing.
- S3834-8: [slowly, warmly] Four corners and a middle make five. Learn the pattern, and you do not have to count.

### Caps, Juice and a Cat (S3839, counting-to-120)

- S3839-1: [cheerfully] Maya laid the bottle caps from the big jar in a long line on the kitchen table. [bottle caps clinking] Then she counted. [excited] She had never counted past one hundred before.
- S3839-2: [calmly] At ninety-nine her little brother asked for juice. Maya kept one finger on her cap the whole time Dad poured. [in a bright, careful voice] One hundred, she said, one hundred one, [calmly] and on she went.
- S3839-3: [phone ringing] At one hundred nine the phone rang, and Maya stopped. [puzzled] What came after one hundred nine? [in a bright, careful voice] Two hundred, she said. [doubtful] That sounded too big for one little cap.
- S3839-4: [pause] [curious] The cat jumped onto a chair and stared at the start of the line. Maya looked there too. [in a bright, careful voice] One, two, three, she counted, up to nine. [surprised] After nine came ten.
- S3839-5: [in a bright, careful voice] It is the same little count! said Maya. After nine comes ten, so after one hundred nine comes one hundred ten. [delighted] On she went, up to one hundred fourteen.
- S3839-6: [playfully] Then out came a paw, and the cat batted one cap off the table. [in a bright, careful voice] One less, said Maya, [amused] and she counted back. One hundred thirteen on the table, and one on the floor.
- S3839-7: [slowly, warmly] After one hundred, the little count starts again. After nine comes ten, and after one hundred nine comes one hundred ten.

### Standing on Forty-five (S3844, open-number-lines)

- S3844-1: [cheerful] The class drew a long line in chalk on the playground. The teacher wrote forty at one end and fifty at the other. [slowly] There was nothing in between, not even a mark.
- S3844-2: Finn, stand on forty-five, said the teacher. [running footsteps] Finn ran along the line and looked for marks to count. [puzzled] He could not find a single one.
- S3844-3: It is not here, he said, and he threw up his hands. The teacher smiled. [kindly] It is there, she said, but you have to think.
- S3844-4: [pause] So Finn thought. [slowly] Forty-five is five steps from forty, he said, and five steps from fifty. [delighted] That is halfway! He stood right in the middle and waved both arms.
- S3844-5: Lily, stand on forty-nine, said the teacher. Lily did not go to the middle. [confident] Forty-nine is far from forty, she said, and just one step from fifty. [calmly] She stood near the fifty, to the right of Finn.
- S3844-6: Then Noor stood on forty-two, to the left of them both. The teacher pointed from left to right. [slowly] Forty-two, forty-five, forty-nine, least to greatest.
- S3844-7: [slowly, warmly] You put on only the numbers you need. Numbers get greater as you go to the right, and less as you go to the left.

### Both Sides the Same (S3849, the-equal-sign)

- S3849-1: [cheerful] Ivy was adding up the blocks for her tower. [blocks clicking together] Four blue ones and three red ones made seven. Then two yellow ones made nine.
- S3849-2: She wrote it all in one line on the whiteboard. [a marker squeaking] Four plus three equals seven plus two equals nine. [proud] It looked neat.
- S3849-3: Her friend Tomas read it and stopped at the first equal sign. [carefully] That part says four plus three is the same as seven plus two, he said. It is not.
- S3849-4: [puzzled] Ivy frowned. The equal sign just means the answer comes next, she said. Tomas shook his head. [kindly] It means both sides are the same.
- S3849-5: They got out the pan balance. Four blocks and three blocks on the left pan, seven on the right. [pleased] The pans sat level.
- S3849-6: Then Ivy put seven on the left and seven and two on the right. [a pan clunking down] The right pan dropped. Seven is not the same as nine.
- S3849-7: So Ivy wrote two number sentences instead of one long chain. [slowly] Four plus three equals seven, and seven plus two equals nine. [delighted] Both were true, and the balance agreed.
- S3849-8: [slowly, warmly] The equal sign means the same as. Check that both sides match.

### The Missing Number (S3854, number-sentences-and-stories)

- S3854-1: Oscar found four blocks under the couch and put them in his bag. [wooden blocks clattering onto a table] Then he emptied the bag and counted. Eleven blocks.
- S3854-2: [puzzled] How many had been in the bag before he found the four? He did not know. He had never counted them.
- S3854-3: Grandpa gave him a scrap of paper and a pencil. [warmly] Watch the story in your head first, he said. [pause] Oscar shut his eyes. [slowly] Some blocks were in the bag, and then four more went in, said Oscar. [delighted] Some plus four is eleven! He drew a little box where the some should go.
- S3854-4: Oscar counted on from four. [slowly] Five, six, seven, eight, nine, ten, eleven. He put up a finger for each number. Seven fingers.
- S3854-5: [pleased] The box was seven. Seven blocks had been in the bag before, and seven plus four is eleven. He checked it with the blocks themselves.
- S3854-6: Then he explained it to Grandpa, with the paper, with his fingers and with the blocks. [proud] Grandpa said that was three ways to be sure.
- S3854-7: [slowly, warmly] Watch the story in your head first. Then find the mystery number.

### Boots by the Door (S5077, count-the-groups)

- S5077-1: [cheerful] Hugo and his four cousins came in from Grandma's yard, and wet boots flew off everywhere. [calmly] Grandma wanted them all on the mat. [in a warm, crackly voice] How many boots is that, Hugo? she asked.
- S5077-2: [calmly] Hugo did not want to count one by one. [eagerly] So he stood the boots up in pairs, and each pair was one group of two.
- S5077-3: [confidently] He jumped once for each pair in the row. [in a quick, sure voice] Two, four, six, eight, ten! Ten boots, he told Grandma.
- S5077-4: [pause] [curious] But the last red boot stood all by itself, and Hugo had jumped two for it anyway. [in a quick, sure voice] A jump of two is right only when every group has two, he said. So it is eight, and one more makes nine.
- S5077-5: [surprised] Nine boots for five children? One boot was missing! [playfully] The cousins all got down to look under the bench.
- S5077-6: [delighted] Then Hugo looked down and laughed. The other red boot was still on his left foot! [warmly] He stood it by its partner and jumped again. Two, four, six, eight, ten.
- S5077-7: [slowly, warmly] Jumping works when every group has the same number of things. The last number you say tells how many things there are.

### The Ladybug Mailbox (S5082, ten-more-ten-less)

- S5082-1: [cheerful] Farah had two birthday invitations to deliver, one for apartment forty-four and one for apartment twenty-four. [calmly] The mailboxes filled a whole wall of the lobby, in rows of ten brass doors.
- S5082-2: [worried] But the numbers had rubbed off those doors. [gently] Farah knew only her own box, thirty-four, because of its ladybug sticker.
- S5082-3: [carefully] She started at the ladybug and counted on, one door at a time. Thirty-five, thirty-six, thirty-seven. [flustered] At the end of the row she lost her place and had to start over.
- S5082-4: [pause] [curious] Then she looked at the door right under the ladybug. [in a small, bright voice] Every row has ten doors, she told Dad, so one row down is ten more. Thirty-four, forty-four!
- S5082-5: [in a deep, gentle voice] And twenty-four? asked Dad. [delighted] Farah's finger went up one row, to the door right above the ladybug. [in a small, bright voice] Ten less, she said.
- S5082-6: [in a small, bright voice] Only the tens changed, said Farah, and the four stayed. [warmly] She slid the invitations in, and the three doors stood in one neat line. [in a deep, gentle voice] Dad said the ladybug should get an invitation too.
- S5082-7: [slowly, warmly] The tens changed, and the ones stayed the same. Going down one row is ten more. Going up one row is ten less.

### Two Heaps of Pinecones (S5087, greater-and-less-signs)

- S5087-1: [cheerful] Jamal and his cousin Kira picked up pinecones in the park all morning, with Grandpa close by. [calmly] Jamal had fifty-two in his heap, and Kira had thirty-eight in hers.
- S5087-2: [eagerly] Jamal made a sign between the heaps with two sticks. Its wide end opened toward his heap, and its small point was by Kira's.
- S5087-3: [in a high, teasing voice] That is an arrow, said Kira, and it points at me. So I win!
- S5087-4: [in a steady, friendly voice] It is not an arrow, said Jamal. The wide end goes by the greater number, and fifty-two is greater than thirty-eight.
- S5087-5: [pause] [calmly] Just then Grandpa waved from his bench on the far side. From there, Kira's heap came first. [hurried] Jamal ran around to turn the sticks, and he stopped with his hands in the air.
- S5087-6: [surprised] The sign had turned around all by itself! [warmly] Its point was still by Kira's heap, and its wide end still opened toward his. [in a steady, friendly voice] Thirty-eight is less than fifty-two, he read. Both ways are true!
- S5087-7: [in a high, teasing voice] Then I lose both ways, said Kira, [playfully] and she went off to find more pinecones.
- S5087-8: [slowly, warmly] The wide end goes by the greater number. When the numbers trade places, the sign turns around too.

### Darius Wants to Trade (S5092, what-a-coin-is-worth)

- S5092-1: [calmly] Luz kept one small dime on the windowsill above Aunt Ines's sink. [playfully] Her big cousin Darius stared at it while Aunt Ines dried the cups.
- S5092-2: [in a smooth, teasing voice] I will trade you, said Darius, and he set a nickel beside it. Look how big mine is! Bigger is better.
- S5092-3: [uncertain] The nickel was bigger, and thicker too. [slowly] Luz reached out her hand to trade.
- S5092-4: [pause] [curious] Then she stopped and thought about what each coin was worth. [in a clear, careful voice] A nickel is worth five cents, she said, and my dime is worth ten. I would give ten cents and get just five.
- S5092-5: [in a smooth, teasing voice] Three coins, then! said Darius. [calmly] He put down the nickel and two pennies, and Luz counted the cents, not the coins. [in a clear, careful voice] Five, six, seven. Still no.
- S5092-6: [brightly] Luz had an idea of her own. [in a clear, careful voice] Two nickels for my dime, she said. That is ten cents for ten cents. [in a smooth, teasing voice] You used to be easier to trade with, said Darius, [warmly] and he dug out another nickel.
- S5092-7: [slowly, warmly] A trade is fair when both sides are worth the same number of cents. It does not matter how many coins there are, or how big they are.

### Six Cents or Sixty? (S5097, count-the-coins)

- S5097-1: [cheerful] Wendell tipped his jar out on the rug beside Dad's chair. [calmly] A lemon ice at the corner stand cost twenty-five cents, and Dad would walk them there. [curious] Did Wendell have enough?
- S5097-2: [gently] His little sister Esme touched each coin with her finger. [in a tiny, sure voice] One, two, three, four, five, six. Six cents, she said.
- S5097-3: [in a quick, eager voice] No, coins are worth more than that, said Wendell. [calmly] He counted every coin by tens, the way he counted dimes. [in a quick, eager voice] Ten, twenty, thirty, forty, fifty, sixty. Sixty cents!
- S5097-4: [pause] [puzzled] Could one jar be worth six cents and sixty cents at once? [thoughtfully] Wendell looked closer, and the coins were not all the same.
- S5097-5: [calmly] So he put them in order, two dimes, then one nickel, then three brown pennies. [in a quick, eager voice] When the coin changes, I have to change my jump, he said.
- S5097-6: [carefully] Wendell touched each coin as he counted. [in a quick, eager voice] Ten, twenty, then twenty-five, then twenty-six, twenty-seven, twenty-eight. [delighted] Twenty-eight cents was enough for the lemon ice, with three cents left.
- S5097-7: [in a tiny, sure voice] I still count six, said Esme. [in a low, laughing voice] Six coins, said Dad, and twenty-eight cents.
- S5097-8: [slowly, warmly] When the coin changes, the jump changes. Jump ten for a dime, five for a nickel, and one for a penny.

### Dumpling Night (S5102, make-ten-to-add)

- S5102-1: [warmly] It was dumpling night, and Adela pinched the edges shut while Grandma rolled the dough. [calmly] Grandma's long tray had ten places, in two rows of five.
- S5102-2: [calmly] Eight dumplings sat on the tray, and five more waited on the floury board. [in a deep, cheerful voice] How many have we made so far? called Dad from the stove.
- S5102-3: [carefully] Adela said eight, and she counted on. Nine, ten, eleven. [flustered] Then Grandma asked for the spoon, and Adela lost her place.
- S5102-4: [pause] [curious] Adela looked at the two empty places on the tray. [brightly] So she moved two dumplings over from the board, and the tray was full.
- S5102-5: [in a soft, quick voice] A full ten and three more, said Adela. That makes thirteen! [worried] But had moving the dumplings changed the number?
- S5102-6: [in a soft, quick voice] No, she told Dad, because two dumplings only moved next door. No dumpling came, and no dumpling left. [playfully] Just then Grandma pinched one more dumpling shut. [in a soft, quick voice] Now one did come, said Adela. Fourteen!
- S5102-7: [slowly, warmly] Two dots only moved next door. No dot came and no dot left. Fill the frame, then add what is left.

### The Long Table (S5107, doubles-and-near)

- S5107-1: [cheerful] The whole family was coming for supper, and Yusuf had the long table to set. [calmly] Six chairs stood on one side, and six faced them from the other.
- S5107-2: [confidently] Every chair had a twin, so Yusuf did not count. [in a bright, proud voice] Six and six is twelve, he said, and he set out twelve plates.
- S5107-3: [surprised] Then the doorbell rang. Aunt Samira had brought a friend with a red accordion. [warmly] Mom squeezed one more chair in at the end of one side.
- S5107-4: [uncertain] Now there were six chairs on one side and seven on the other. [slowly] Yusuf began to count every chair from one, and the cousins kept sitting down and getting up.
- S5107-5: [pause] [curious] Yusuf stopped at the new chair, the only one with no twin. [in a bright, proud voice] I know six and six, he said. Six and seven is right next door, so it is one more. Thirteen!
- S5107-6: [delighted] Yusuf set the thirteenth plate without counting anything. [playfully] The man in the chair with no twin played his accordion until the soup came.
- S5107-7: [slowly, warmly] One more came, and it has no twin. Six and six is twelve, so six and seven is right next door.

### Library Day (S5112, add-to-subtract)

- S5112-1: [calmly] It was library day, and Morwenna had thirteen books to take back. [worried] She piled them up by the door, and there were only nine.
- S5112-2: [uncertain] How many were still hiding in the house? [slowly] Morwenna started to count back nine steps from thirteen, and she got mixed up on the way down.
- S5112-3: [pause] [curious] So she asked it another way. [in a low, thoughtful voice] Nine and what number make thirteen? she said. Ten, eleven, twelve, thirteen. Four books are hiding!
- S5112-4: [eagerly] So Morwenna went hunting through the house, one room at a time. One book was under her bed, one was behind the couch, and one was in the laundry basket.
- S5112-5: [calmly] Morwenna put them on the pile and checked. [in a low, thoughtful voice] Nine and three make twelve, she said, not thirteen. One book is still out there.
- S5112-6: [delighted] She found it in the kitchen, where Mom was reading it with her feet up. [in a warm, laughing voice] It is about dinosaurs, said Mom, and I am not done! [warmly] Morwenna waited two more pages, and then nine and four made thirteen.
- S5112-7: [slowly, warmly] A whole and its two parts belong together. So when you take away, ask it as adding. Adding is a good way to check, too.

### Under the Blue Bowl (S5117, the-missing-number)

- S5117-1: [cheerful] Mom had baked eleven little lemon cakes for the party next door. [calmly] Eight sat on the big plate, and the rest were under a blue bowl, saved for Grandpa.
- S5117-2: [in a calm, kind voice] No peeking until Grandpa comes, said Mom. [curious] But Araceli wanted to know how many cakes were hiding under there.
- S5117-3: [eagerly] Araceli saw an eight and an eleven, so she added them. [in a quick, bubbly voice] Nineteen cakes for Grandpa! she said.
- S5117-4: [pause] [thoughtfully] Then she put her number in to check it. Eight cakes and nineteen more would be far more than eleven. [in a quick, bubbly voice] Eleven is the whole already, said Araceli.
- S5117-5: [carefully] So she started at eight and counted on to eleven. Nine, ten, eleven. [in a quick, bubbly voice] Three are hiding, she said, and she checked again. Eight and three make eleven!
- S5117-6: [warmly] At last Grandpa came, and he lifted the blue bowl. [surprised] Only two cakes sat under it. [playfully] Everybody turned to look at her little brother Zain, who had yellow crumbs on his chin.
- S5117-7: [in a quick, bubbly voice] My number was right, said Araceli. Somebody changed the cakes!
- S5117-8: [slowly, warmly] Both sides have to be the same. Always put your number in and check.

### Apples for the Pie (S5122, three-numbers)

- S5122-1: [cheerful] Grandpa's pie needed fifteen apples, so everybody picked from the little tree in the yard. [calmly] Vikram picked seven, his sister Parvati picked five, and Grandpa picked three.
- S5122-2: [uncertain] Was that enough for a pie? [carefully] Vikram tried to add all three numbers at once, and they tangled up in his head.
- S5122-3: [in a gruff, kind voice] You can add only two at a time, said Grandpa. [calmly] So Vikram began with seven and five, and he ran out of fingers.
- S5122-4: [pause] [curious] Then he looked at the three heaps again. [in a clear, eager voice] Seven and three make ten! he said. [calmly] He pushed his heap and Grandpa's together, and he skipped right over Parvati's.
- S5122-5: [in a small, firm voice] You skipped me, said Parvati, and she folded her arms. [in a clear, eager voice] It is fair, Vikram told her, because I can add in any order. No apple came, and no apple left.
- S5122-6: [warmly] Vikram added her five last, and ten and five made fifteen, just enough for the pie. Parvati thought it over. [in a small, firm voice] Last is the best place, she said, [gently] and she carried her five apples in all by herself.
- S5122-7: [slowly, warmly] You can add only two at a time. Look for two that make ten, because you can add in any order.

### Being Fair to Bruno (S5127, how-many-more-1)

- S5127-1: [cheerful] Celia and her little brother Bruno picked strawberries in Grandma's garden, and Grandma rinsed them. [calmly] On the porch they counted. Celia had ten, and Bruno had six.
- S5127-2: [in a small, wobbly voice] You have more, said Bruno. [calmly] They lined the berries up in pairs on the step, and four of Celia's had no partner. She had four more.
- S5127-3: [gently] Celia wanted to be fair. [warmly] So she slid her four extra berries over to Bruno's row.
- S5127-4: [pause] [surprised] Now Bruno's row was the long one! They lined the berries up again, and four of his had no partner. [in a clear, steady voice] The gap is still four, said Celia. It only changed sides.
- S5127-5: [thoughtfully] Celia took the four back and tried something slower. [carefully] She slid one berry over, and then one more, and she looked at the pairs each time.
- S5127-6: [delighted] After two berries, every berry had a partner. [in a clear, steady voice] Eight and eight, said Celia. Nobody has more now! [playfully] Then Bruno ate one of his, and the lining up began all over again.
- S5127-7: [slowly, warmly] There is just one gap, and you can say it two ways. When every one has a partner, nobody has more.

### Chairs for the Puppet Show (S5132, past-the-next-ten)

- S5132-1: [cheerful] The library's puppet show was starting soon, and Tariq was in charge of the chairs. [calmly] He had set out twenty-eight, in rows of ten.
- S5132-2: [calmly] Two rows were full, and the last row had eight chairs and room for two more. [brightly] Then Mr. Abel, the librarian, rolled in a cart with five more chairs.
- S5132-3: [in a soft, friendly voice] How many tickets may I hand out, Tariq? asked Mr. Abel. [uneasy] Tariq began to count every chair from one, and the first families were already at the door.
- S5132-4: [pause] [curious] Tariq looked at the gap at the end of the last row. [in a quick, clear voice] Fill the row first, he said. [calmly] Two chairs went into the gap, and that made three full rows, thirty chairs.
- S5132-5: [carefully] Three chairs were left on the cart, so they started a new row. [in a quick, clear voice] Thirty and three make thirty-three, Tariq told Mr. Abel. Thirty-three tickets!
- S5132-6: [delighted] Every seat was taken when the curtain opened. [playfully] The new row went to three grandmas, who said it was the best row in the house.
- S5132-7: [slowly, warmly] Fill the row first! Then add the ones that are left, and they start a new row.

### The password (S5172, sounds-in-a-row)

- S5172-1: [playfully] Devi built a fort out of two chairs and a blanket, and she made a rule. [in a firm, big-sister voice] Say the password, said Devi, and knock one time for every sound in it.
- S5172-2: [calmly] Today the password was blimp, like the fat airship on Kiran's pajamas. [in a small, eager voice] Easy, said Kiran. Buh, lll, the igloo sound, puh. [calmly] He knocked on the chair four times, and the blanket stayed shut.
- S5172-3: [in a firm, big-sister voice] Wrong, said Devi from inside. [calmly] So Kiran said it louder and faster. He knocked four times again, and the blanket did not move.
- S5172-4: [pause] [thoughtful] Kiran sat down and said the word as slowly as a snail. His lips shut for a moment, right before puh. [in a small, eager voice] Mmm, said Kiran. Mmm was hiding right before puh!
- S5172-5: [calmly] He touched one finger for each sound. Buh, lll, the igloo sound, mmm, puh. [in a small, eager voice] Five! said Kiran. [delighted] He knocked five times, and the blanket flew open.
- S5172-6: [in a small, eager voice] Tomorrow I pick the password, said Kiran. [playfully] He picked stump, and it was Devi who sat outside and knocked four times. [in a small, eager voice] Wrong, said Kiran happily.
- S5172-7: [slowly, warmly] Sounds that stand side by side like to hide. So listen for every sound, and listen for its place.

### Gas, said Nico (S5177, change-one-sound)

- S5177-1: [gently] Nico was two, and he stood by the back door with one small word. [in a tiny, sure voice] Gas, said Nico. Gas!
- S5177-2: [in a soft, puzzled voice] We have no gas for you, little one, said Mom. [calmly] She asked him to say it again, and he said it louder. It was still gas.
- S5177-3: [thoughtful] His big sister Ines knew how Nico talked. He said nail for snail, and he said cap for clap. [pause] [in a clear, quick voice] He takes one sound out, said Ines, so I will put one back in!
- S5177-4: [in a clear, quick voice] I will put in lll, right after guh, said Ines. Glass! [calmly] She held out his blue plastic glass of water, and Nico pushed it away with both hands.
- S5177-5: [in a clear, quick voice] So it matters what I put in, said Ines. I will try rrr in the same place. Grass!
- S5177-6: [delighted] Nico clapped his hands and pulled at the door. [warmly] Mom opened it, and all three of them walked out onto the cool green grass. [in a tiny, sure voice] Gas, said Nico happily, and he sat right down in it.
- S5177-7: [slowly, warmly] Words are made of sounds, and one new sound makes a new word. It matters what you put in.

### A turn on the slide (S5182, same-end-same-start)

- S5182-1: [cheerfully] At the park, Tessa stood at the foot of the slide and made up a game. [in a bright, bossy voice] Say a word that fits my row, said Tessa, and you get a turn. [calmly] Marcus's aunt Joy watched from the bench.
- S5182-2: [in a bright, bossy voice] Cake, lake, snake, said Tessa. [in a quick, sure voice] Cat, said Marcus, because cat started just like cake. [calmly] Tessa shook her head and sent him to the back of the line.
- S5182-3: [in a bright, bossy voice] Ball, bug, boat, said Tessa on his next turn. [calmly] Marcus was ready with a rhyme. [in a quick, sure voice] Coat, said Marcus. [calmly] Back he went, behind a very small girl in a very big hat.
- S5182-4: [pause] [thoughtful] Marcus crossed his arms and went over both rows. [in a quick, sure voice] The first row shared its end, said Marcus, and the second shared its start. I picked before I heard the whole row!
- S5182-5: [calmly] On his third turn he waited until Tessa was done. [in a bright, bossy voice] Sock, rock, block, said Tessa. [in a quick, sure voice] Same end, said Marcus. Lock!
- S5182-6: [delighted] Down the slide he went, with Aunt Joy clapping. [playfully] Marcus made a row of his own. Six, silly, seals. Tessa had to think for a long time.
- S5182-7: [slowly, warmly] A row can go two ways. Listen to the whole row to find out which.

### The best ride at the lake (S5187, blends-both-ends)

- S5187-1: [cheerfully] Grandpa had the best ride at the lake fair, a wide wooden raft with a bench. He hung up his sign, letter by letter, and Yara buckled her life vest.
- S5187-2: [calmly] They waited all morning, and nobody came. One family read the sign, made a face, and hurried away. [in a deep, gravelly voice] Maybe they cannot see us, said Grandpa.
- S5187-3: [bell ringing] [calmly] So he rang his bell and waved his hat in big circles. A boy looked up at the sign and ran to hide behind his mother.
- S5187-4: [pause] [curious] Yara walked around to the front and read the sign herself, one sound at a time. [in a clear, small voice] Rrr, the apple sound, tuh, said Yara. Rat rides? Grandpa, a letter fell off!
- S5187-5: [surprised] Yara hunted in the tall grass by the dock and found a wooden letter f. [in a clear, small voice] Raft ends with fff, tuh, said Yara. With no fff, it says rat!
- S5187-6: [delighted] Grandpa hung the letter back in its place, laughing so hard that his hat fell off. Soon there was a line all down the dock, and Yara handed out the vests.
- S5187-7: [slowly, warmly] In a blend, every letter keeps its sound. Skip a sound, and you read the wrong word.

### The diver and the king (S5192, ck-ng-wh)

- S5192-1: [playfully] The blue rug was the sea, and the couch was the castle. Sofia was the king, and the king's big golden ring lay at the bottom.
- S5192-2: [calmly] Her little brother Sami was the diver. He held his nose, jumped in, and came up with the ring. [amused] But he kept his nose pinched shut, and ring and king came out wrong.
- S5192-3: [in a grand, giggly voice] Say it louder, said Sofia. [calmly] Sami pinched harder and shouted, and the words came out worse. Dad laughed from his chair. Sami's chin began to shake.
- S5192-4: [pause] [curious] Sofia pinched her own nose and tried. Sing would not sing, and king would not ring. [in a grand, giggly voice] That sound comes out of your nose, said Sofia, and you shut the door on it!
- S5192-5: [in a grand, giggly voice] Let go of your nose, diver, said Sofia. [calmly] Sami let go and took the biggest breath he could. [in a small, proud voice] I have the ring, my king, said Sami. [calmly] Every word rang like a bell.
- S5192-6: [delighted] The king gave the diver a foil medal. Then they both pinched their noses and tried sing, swing and string. They fell over on the sea, laughing.
- S5192-7: [slowly, warmly] N and g together make sing's last sound. Pinch your nose, and it stops!

### Two jobs on the fridge (S5197, three-letter-teams)

- S5197-1: [cheerfully] Dad left a list on the fridge with two jobs on it. Leandro wanted to read it by himself, so Dad went on fixing the sink.
- S5197-2: [thoughtful] The first job had a hard word before the socks. Leandro said a sound for every letter, and it ended tuh, cuh, huh. That was no word.
- S5197-3: [in a husky, cheerful voice] Wait, said Leandro. Those last three letters are a team, and they say just the chair sound. Match! [calmly] He matched every sock.
- S5197-4: [calmly] The second job had a long word before the tub. It began with three letters in a row. [thoughtful] Another team, thought Leandro, so he gave them just one sound. [in a husky, cheerful voice] Rub the tub, said Leandro.
- S5197-5: [playfully] So he rubbed the tub, patting it kindly with a dry sock, the way you pat a puppy. [amused] Dad looked in and asked if the tub felt better.
- S5197-6: [pause] [curious] Leandro ran back and looked hard at the long word. [in a husky, cheerful voice] These three each keep a sound, said Leandro. Sss, cuh, rrr. Scrub! [calmly] Out came the brush, and the tub got a real bath.
- S5197-7: [slowly, warmly] Three letters side by side are not always a team. Say all three, or scrub turns into rub.

### What is a be? (S5202, open-vowels)

- S5202-1: [softly] It was Leila's turn to read the bedtime book to Zaid. She held the big book open, and her thumbs lay on the page.
- S5202-2: [in a clear, careful voice] The cat sat on the be, read Leila. [in a sleepy, squeaky voice] What is a be? asked Zaid. [calmly] Leila did not know, so she read the next line.
- S5202-3: [in a clear, careful voice] A bug was in the we, read Leila. [amused] Zaid laughed so hard that his pillow slid to the floor. [calmly] She read both lines again, loudly. They were just as silly.
- S5202-4: [pause] [curious] Just then Leila saw the tip of a letter under her thumb. She slid her thumb away, and there sat the letter d. [in a clear, careful voice] My thumb hid the last letter, said Leila.
- S5202-5: [in a clear, careful voice] That letter shuts the vowel in, said Leila, so the vowel is short. Bed! The cat sat on the bed. [calmly] Under her other thumb was the letter b, and the bug was in a web.
- S5202-6: [warmly] Zaid fell asleep before the last page. Leila read on with both thumbs sticking straight up, and every bed stayed a bed.
- S5202-7: [slowly, warmly] A letter after a vowel can shut it in. Put one more letter at the end, and the vowel is short again.

### Rain all day (S5207, ai-ay-ee-ea)

- S5207-1: [softly] It rained all morning, so Mina painted the rain. She wanted its name across the top, so she wrote the letters r, a, y and n.
- S5207-2: [in a low, lazy voice] That looks funny, said her brother Jun, but I cannot say why. [in a small, stubborn voice] It sounds right, said Mina. [calmly] It did sound right, and it still looked funny.
- S5207-3: [calmly] Mina pulled her snail book off the shelf and hunted for that same sound. She found rain, snail, tail and train. Later she found tray and hay.
- S5207-4: [pause] [thoughtful] Mina laid a finger on each word and looked at where the two letters stood. [in a small, stubborn voice] The letters A and I hide inside a word, said Mina. The letters A and Y wait at the end!
- S5207-5: [calmly] Rain had its sound inside. So Mina painted over the letter y and put the letter i in its place. [in a low, lazy voice] Now it looks right, said Jun.
- S5207-6: [playfully] Mina added two more words, all and day, and she checked the last one twice. Rain all day. Outside, the rain kept on saying so.
- S5207-7: [slowly, warmly] Both teams say the name of the letter A. So use A and I inside a word, and A and Y at the end.

### The last line in the tent (S5212, oa-ow-igh)

- S5212-1: [softly] Three cousins lay in a tent in the yard, with Uncle Basilio on the porch. They had one flashlight, and all three wanted it, so all three held it.
- S5212-2: [calmly] Diego read the story aloud, and its last line had two words. The first was good. [thoughtful] The second had five letters, and nobody knew it.
- S5212-3: [in a quick, whispery voice] Let us each take a letter, said Diego. [calmly] He said nnn and the igloo sound, Luz said guh, Paco said huh, and Diego said tuh. It sounded like a sneeze.
- S5212-4: [pause] [curious] Diego looked at their three hands, wrapped around one flashlight. [in a quick, whispery voice] Three hands make one light, said Diego. What if these three letters make one sound?
- S5212-5: [in a quick, whispery voice] The letter I comes first, so let us say its name, said Diego. [calmly] All three said it together, like one voice. Nnn, eye, tuh. Night! [delighted] The last line said good night.
- S5212-6: [warmly] Just then Uncle Basilio called those same two words from the porch. [in a quick, whispery voice] Good night, Diego called back. [flashlight clicking] [softly] With a click, three thumbs pushed one button, and the light went out.
- S5212-7: [slowly, warmly] The letters I, G and H work together, and they make just one sound. Five letters, and only three sounds!

### The longest sound (S5217, oi-ou)

- S5217-1: [playfully] On the porch, Uncle Malik and Aisha played the longest sound. One picked a sound, and the other had to hold it without changing it.
- S5217-2: [calmly] Aisha held mmm until her lips tickled. She held ooh until her face turned pink, and her mouth never moved. [in a deep, teasing voice] Now hold oy, said Uncle Malik.
- S5217-3: [calmly] Aisha took a huge breath and began. Her oy slid away and turned into a long ee. [in a deep, teasing voice] That is not oy anymore, said Uncle Malik. [calmly] He took the point.
- S5217-4: [determined] Aisha tried again with more air, and again with her hands on her cheeks. Each time the sound slipped away like a wet bar of soap.
- S5217-5: [pause] [curious] So Aisha said it slowly and felt her own face. [in a bright, bouncy voice] My mouth moved, said Aisha. Oy will not stay still, because it slides! Nobody can hold it.
- S5217-6: [in a bright, bouncy voice] Your turn, Uncle, said Aisha. Hold ow, as if you bumped your toe. [delighted] His ow slid into an ooh before he could stop it. Aisha took the point, and soon the whole game.
- S5217-7: [slowly, warmly] Hold ooh, and your mouth stays still. Say oy or ow, and you can feel your mouth move. Some vowel sounds slide!

### Look in the what? (S5222, oo-ew-aw)

- S5222-1: [cheerfully] Dad had hidden a prize in the house, and a card on the rug told where to look. Elena read it out to her little cousin Lalo.
- S5222-2: [in a bright, giggly voice] Look in the, read Elena, [calmly] and then came a word with two O's. She gave them the short sound in book, and the word came out strange.
- S5222-3: [in a small, squeaky voice] Look in the what? asked Lalo. [calmly] Elena read it again, louder, with the same sound. [amused] Lalo looked under the rug anyway, and all he found was one sock.
- S5222-4: [pause] [thoughtful] Elena frowned at the word on the card. [in a bright, giggly voice] Two O's can say two sounds, said Elena. I tried the sound in book, so now I will try the sound in moon. Boot!
- S5222-5: [excited] They raced to the back door. Deep in the toe of Dad's biggest boot, Lalo found the next card.
- S5222-6: [playfully] The word on this one had two O's as well, and the moon sound did not work. Elena did not even stop. She tried the sound in book. [in a bright, giggly voice] Hook! said Elena, [delighted] and there on the coat hook hung a new jump rope.
- S5222-7: [slowly, warmly] One team, two sounds! Try the sound in moon, then try the sound in book. Keep the one that makes a word you know.

### The Great Ravi (S5227, r-changes-it)

- S5227-1: [cheerfully] The Great Ravi wore a paper top hat, and his show had one trick. He would turn a cat into a cart with one letter.
- S5227-2: [calmly] Grandma and his sister Anu clapped before he began. Ravi held up a card that said cat, and he slid the letter r in after the vowel.
- S5227-3: [in a big, showy voice] Behold, said Ravi, and he read the word. Cuh, the apple sound, rrr, tuh. [calmly] It came out bumpy, like a cat with a growl stuck in it. Anu giggled behind her hand.
- S5227-4: [calmly] Ravi tried it faster, and it was still no word. Tapping the card with his wand did not help.
- S5227-5: [pause] [curious] Ravi said cart to himself and listened for the apple sound. [in a big, showy voice] It is gone, said Ravi. The letter r is the boss, and it changed the vowel! Cuh, the vowel sound in car, tuh. Cart!
- S5227-6: [delighted] Ravi turned a bid into a bird and a chip into a chirp. For his last trick, he rolled out a toy cart with his toy cat inside.
- S5227-7: [slowly, warmly] When the letter r stands right after a vowel, the letter r is the boss. The two letters make a new sound together.

### The word on the box (S335, read-the-word)

- S335-1: [curious] There were three letters on the box, M, A and P, and Kai knew them all. [slowly, letter names] Em, ay, pee. He said the names, but that was not a word.
- S335-2: [gently] Letter names do not make words, said Dad. Sounds do. He tapped the M and asked what sound it makes.
- S335-3: [slowly, each sound] Mmm. After that came the A. [gently] The P shuts it in like a door, said Dad. So it says its short sound, the sound at the start of apple, [slowly, each sound] and last came the P, puh.
- S335-4: [curious] What if I push them together? asked Kai. He slid his finger under the letters. [faster and faster] Mmm, the apple sound, puh. Map!
- S335-5: [a box opening, paper rustling] He opened the box, and inside was a map, a big folded one. The word had told him what was inside.
- S335-6: [excited] Kai looked for more boxes. Cuh, the umbrella sound, puh. That was cup, and there was a cup inside. He read every box in the garage.
- S335-7: [slowly, warmly] A vowel that is shut in says its short sound. Say each sound, and push them together.

### Shell, chair, thumb (S338, sh-ch-th)

- S338-1: [ocean waves] On the beach with Mom, Ana found a shell, pink and curly, and held it to her ear. Then she tried to read the word on the sign. S, h, e, l, l. [puzzled] Sss-huh. That was not shell.
- S338-2: [determined] Ana read the whole sign again, louder than before, and it still sounded nothing like a shell. One letter at a time was not helping.
- S338-3: [softly] Then she held the shell to her ear again. Shh, it said, the way Mom does when she wants quiet. [pause] [delighted] S and H! said Ana. Those two letters are a team, and together they say shh. Shell!
- S338-4: [playful] Ana looked around. C and H together say the sound at the start of chair. So she sat in the beach chair.
- S338-5: [playful] T and H together say the sound at the start of thumb, so she held up her thumb. Two letters, one sound.
- S338-6: [waves, warmly] Shell, chair, thumb. Ana found all three on the beach, and she said them along with the sea.
- S338-7: [slowly, warmly] Two letters can work as a team and make one sound. Say a team as one sound, never two.

### The quiet e (S341, silent-e)

- S341-1: Leo read cap, a hat, and put it on. Then he saw cape and read it cap-eh. [laughing] His sister laughed, because there was no eh.
- S341-2: [curious] The e at the end made no sound at all. So what was it for? Was it just sitting there?
- S341-3: [slowly] Leo said the two words, one after the other. Cap, cape. [delighted] It is there to change the a! he said. In cap, the a says the apple sound, but in cape, the a says its name. Cape!
- S341-4: [softly] The e was silent, and it worked by staying quiet. It reached back and changed the a.
- S341-5: [confident] Leo tried more. Kit became kite, and the i said its name. Cub became cube, and the u said its name. The quiet e did it every time.
- S341-6: [playful, swooping around a room] Leo put on the cape and flew around the room. Cape, not cap. He knew the difference now.
- S341-7: [slowly, warmly] A silent e at the end makes the vowel say its name. So look all the way to the end of a word before you say it.

### From the capital to the period (S344, read-the-sentence)

- S344-1: Rosa read the words one at a time. [flat, word by word] The. Dog. Is. Out. Four words, said like a list, and she did not know when to stop.
- S344-2: [thoughtful] A sentence is not a pile of words. It has a start and an end, and Rosa had to find both.
- S344-3: [gently] Start at the capital letter, said her teacher, the big T. Read across, and stop at the period, the little dot.
- S344-4: [smoothly] The dog is out. Rosa read from the capital to the period, and now it said one whole thing. [delighted] A dog was out!
- S344-5: [steady] On the next line, Rosa read from the capital to the period again. The big dog. [puzzled] But what about the dog, and what did he do? Nobody said! [thoughtful] So a big letter and a period were not enough.
- S344-6: [warm, excited] So Rosa read the whole page that way, asking each line if it was whole. One sentence ended with a question mark, and one ended with an exclamation point.
- S344-7: [slowly, warmly] A sentence says one whole thing. It starts with a capital letter, and it ends with a mark.

### First, then, last (S347, what-happened)

- S347-1: Sam told the story of his kite. [jumbled, hurried] Dad got it down, it went up, it got stuck. [puzzled] His mom looked confused and asked what happened first.
- S347-2: [thoughtful] All of it was true, but it was in the wrong order, with the end at the start.
- S347-3: [wind blowing] Sam tried again. First, the kite went up, high in the wind. Then it caught in a tree and got stuck.
- S347-4: [clear, in order] Last, Dad reached up and got it down. Three little words, first, then, last, and now the day made sense.
- S347-5: [pleased] Mom nodded, because she could see it now. Up, stuck, down, in that order.
- S347-6: [warm] Sam told the story again at dinner, in new words this time. What happened stayed the same, first, then, last, and everyone understood it.
- S347-7: [slowly, warmly] First, then and last put the parts in order. The words can change, but what happened has to stay the same.

### What was in the truck (S5232, two-words-in-one)

- S5232-1: [cheerful] Fergus had a new trick for the long words in his book. He found a little word at the start, and then he read the rest.
- S5232-2: [calmly] It worked all morning. A raincoat was a coat for the rain, and a mailbox was a box for mail.
- S5232-3: [curious] After lunch a truck stopped outside, with one long word on its side. Fergus read it in two parts. [in a loud, eager voice] A car and a pet! he shouted to Grandma.
- S5232-4: [excited] Fergus filled a bowl with water for the pet. The driver rolled up the back door, and inside lay one fat roll, as long as a bed.
- S5232-5: [pause] [puzzled] Fergus watched the driver carry the roll indoors, and he said the long word again, all in one go.
- S5232-6: [in a loud, eager voice] Carpet, said Fergus. It is not a car, and it is not a pet! Those words are only hiding in it. [warmly] Grandma unrolled the carpet, and Fergus parked his toy car on it. [in a loud, eager voice] Now it has a car, he said.
- S5232-7: [slowly, warmly] Some words only look like two in one. A car and a pet are hiding in carpet, but a carpet is not a car or a pet!

### One word only (S5237, one-or-more)

- S5237-1: [cheerful] Grandpa was off to the market with his basket, and he had a game. [in a slow, teasing voice] Write me one word, said Grandpa, and I will bring back what it says. One word only!
- S5237-2: [eager] Suresh wanted peaches, a whole heap of them. He wrote peach three times on the paper. [in a slow, teasing voice] That is three words, said Grandpa, and he handed it back.
- S5237-3: [pause] [thoughtful] Suresh chewed the end of his pencil. How could one word ask for more than one peach?
- S5237-4: [excited] Then he had it. He needed an ending! [in a quick, proud voice] Peach ends with the chair sound, said Suresh, so it takes E and S.
- S5237-5: [in a quick, proud voice] Peaches, he read. One word, and it means more than one! [calmly] Grandpa read it to the very end and set off.
- S5237-6: [curious] Later, Grandpa put a paper bag on the table. Suresh looked inside and counted. Two peaches! [in a slow, teasing voice] Two is more than one, said Grandpa. You never said how many.
- S5237-7: [warmly] Suresh had pictured a heap, and Grandpa had pictured two. They ate one peach each.
- S5237-8: [slowly, warmly] The letter S at the end of a word can mean more than one. Read to the very end, because a small ending changes the picture in your mind.

### The board at the garden gate (S5242, now-or-done)

- S5242-1: [cheerful] The board at the garden gate had new chalk words every morning. Kofi's big sister Ayodele read it through the fence, and she came back with news.
- S5242-2: [in a quick, sure voice] Too late, said Ayodele. It says they planted the apple trees. [sadly] Kofi's shoulders sank, because he had waited all week to dig.
- S5242-3: [in a small, clear voice] If they planted them, it is over, said Kofi. [gently] He dropped his little spade back into the bucket.
- S5242-4: [curious] Still, he wanted to see that word himself, so Grandpa walked him to the gate. Kofi covered the ending with one finger and read plant. Then he lifted the finger.
- S5242-5: [pause] [surprised] The ending was not E and D at all. It was I, N and G.
- S5242-6: [in a small, clear voice] They are planting! said Kofi. That means it is still going on! [delighted] He ran back for his spade, and the gardeners gave him a whole row to dig. Ayodele came too, and she read the board twice on her way in.
- S5242-7: [slowly, warmly] One little ending tells you when. Read it, and you know if there is still time to help!

### Boom for every beat (S5247, every-beat-has-a-vowel)

- S5247-1: [cheerful] Uncle had a drum game on the porch. He held up a word card, and Jacinta hit the drum once for every beat.
- S5247-2: [proud] Her trick was to count the vowel letters. Rabbit had two, so she hit the drum twice, boom, boom. Robot had two as well.
- S5247-3: [curious] Then Uncle held up boat. Jacinta saw two vowel letters and hit the drum twice. [puzzled] She tried to say boat in two beats, and it sounded silly.
- S5247-4: [worried] Kite went wrong the same way, and her trick was broken.
- S5247-5: [pause] [thoughtful] She put the sticks down and said boat slowly, with a hand on her chin. Her mouth opened just one time.
- S5247-6: [in a high, sure voice] The O and the A are a team, said Jacinta, and a team makes one sound. The E in kite is silent. I have to count the sounds, not the letters!
- S5247-7: [playful] Uncle held up the longest card he had. Jacinta said its word slowly and hit the drum three times, boom, boom, boom. [in a deep, jolly voice] Fantastic, said Uncle, [warmly] and that was just what the card said.
- S5247-8: [slowly, warmly] Every beat needs a vowel sound. A team makes one sound, so count the sounds, not the letters.

### The card that promised cake (S5252, quick-words-1)

- S5252-1: [warmly] Lachlan made a birthday card for his big sister Severine, and inside it he wrote the nicest thing he could think of.
- S5252-2: [cheerful] Severine read the card out loud at breakfast. [in a bright, bouncy voice] I like you more, then cake, she read. Oh good, where is the cake?
- S5252-3: [worried] Lachlan had not made a cake, and he could not think why she asked. He looked at his card, and every word looked right to him.
- S5252-4: [pause] [carefully] So he read his line again slowly, and he looked at every letter. One small word was not the word he wanted.
- S5252-5: [in a small, serious voice] I wrote then, said Lachlan, and then tells what comes next. I wanted than! Than puts two things side by side, you and cake.
- S5252-6: [calmly] Only one letter was different. He rubbed out the E and wrote an A. [in a bright, bouncy voice] More than cake, read Severine from the card, [warmly] and she hugged him hard.
- S5252-7: [delighted] Just then Dad came in with a birthday cake. [in a bright, bouncy voice] More than cake, said Severine, and then cake!
- S5252-8: [slowly, warmly] Than puts two things side by side, and then tells what comes next. Only one letter is different, so look at every one.

### The book with the hearts (S5257, quick-words-2)

- S5257-1: [cheerful] Prudence was writing a book about a pig and a hen. She wrote every word by its sounds, and it was going well.
- S5257-2: [curious] On page two, the pig had to say something. Prudence listened hard to the word said. She wrote three letters, with the letter E in the middle.
- S5257-3: [puzzled] It did not look right. In her favorite book, the word had the letters A and I in the middle, just like rain.
- S5257-4: [playful] So she tried saying it the way she said rain, and that sounded all wrong!
- S5257-5: [pause] [thoughtful] Prudence put her finger under one letter at a time. The start said sss, and the end said duh. Only the middle was different.
- S5257-6: [in a clear, busy voice] That is the one part I have to learn by heart, said Prudence. [calmly] She drew a tiny heart under those two letters, and under every said in her book.
- S5257-7: [warmly] Grandma read all six pages that night. [in a soft, crinkly voice] This is the most loving book about a pig that I ever read, said Grandma.
- S5257-8: [slowly, warmly] Some words have one part to learn by heart. In said, the letters A and I say the elephant sound. That is the part to learn!

### Three answers on the phone (S5262, quick-words-3)

- S5262-1: [curious] Mom was on the phone with Grandma, and Thibault could hear only Mom's half. He tugged her sleeve to ask, and Mom put a finger to her lips.
- S5262-2: [in a low, smiling voice] At six, said Mom into the phone, and after a while, by bus. [calmly] The last thing she said was just, the red one.
- S5262-3: [frustrated] Three answers and not one question! Thibault flopped down on the rug and thought about Grandma. What had she asked?
- S5262-4: [pause] [thoughtful] He turned the first answer over in his head. [in a quiet, careful voice] At six is a time, whispered Thibault, so Grandma asked when.
- S5262-5: [in a quiet, careful voice] By bus tells the way, so she asked how. The red one picks one out of a few, so Grandma must have asked which. [excited] Thibault knew of only one red thing that went on trips.
- S5262-6: [warmly] Mom put down the phone and found him by the door with his red backpack on. [in a quiet, careful voice] We go to Grandma's at six, by bus, said Thibault.
- S5262-7: [in a low, smiling voice] Who told you? asked Mom. [in a quiet, careful voice] You did, said Thibault.
- S5262-8: [slowly, warmly] The answer tells you what was asked. When asks for a time, which asks you to pick one, and how asks the way to do something.

### Four letters, three slots (S5267, spell-it-in-order)

- S5267-1: [cheerful] Meredith had a new fish, and its shelf needed a name card. Grandpa had made her a wooden rack with three slots, and a box of tiles to slide in.
- S5267-2: [curious] She picked out the letters for fish and laid them in a row. [surprised] Four letters, and only three slots!
- S5267-3: [calmly] So she left the H in the box. Now the word ended with a hiss, sss, and that was no fish at all.
- S5267-4: [pause] [thoughtful] Meredith said fish very slowly and put up a finger for each sound. Fff, the igloo sound, shh. Three fingers were up.
- S5267-5: [in a light, quick voice] Three sounds and three slots, said Meredith. The S and the H make just one sound, so they need one tile!
- S5267-6: [delighted] She dug to the bottom of the box. There lay a tile with both letters on it, and fish fit the rack.
- S5267-7: [playful] Ship, for her toy boat, took three tiles as well. [in a warm, gruff voice] Now do one that says Grandpa, said Grandpa. [in a light, quick voice] Count your sounds first, said Meredith. You need a bigger rack.
- S5267-8: [slowly, warmly] Say the word slowly, and give every sound its letters. Fish takes three tiles, one for each sound.

### A sign for the egg (S5272, which-spelling)

- S5272-1: [hushed] In the warm box on Grandma's porch, one brown egg had been cracking since breakfast. [eager] Obadiah wanted to make a sign, fast, to say it would hatch.
- S5272-2: [calmly] He knew how to write the chair sound. Bench and peach both ended with the letters C and H. So he ended hatch on his card the same way.
- S5272-3: [puzzled] It looked too short. Grandma's sign for the pumpkin patch leaned by the door, and patch ended with T, C and H. Why did patch get a T?
- S5272-4: [an eggshell tapping] Tap, tap went the egg. [pause] [thoughtful] Obadiah said the three words slowly, and he listened to what came right before the chair sound.
- S5272-5: [in a low, steady voice] In bench it is nnn, said Obadiah, and in peach the vowel says its name. In patch it is the apple sound, a short vowel. Hatch has the apple sound too!
- S5272-6: [excited] He squeezed in a T and held up the sign. A small wet chick was already looking at it. [in a dry, merry voice] Too late, said Grandma. We will keep it for the next egg.
- S5272-7: [slowly, warmly] The secret is what comes right before it. After a short vowel, the chair sound takes three letters, T, C and H.

### The pup on the clock (S5277, read-it-like-talk)

- S5277-1: [cheerful] Giselle had a new joke book, and she stood up at supper to read from it. Grandpa and her little cousin Hamish put down their forks.
- S5277-2: [carefully] She read one word at a time, so that she got every word right. Why, did, the, pup, sit, on, the, clock? It, wanted, to, be, on, time.
- S5277-3: [calmly] Nobody laughed. Grandpa waited politely for the rest of it.
- S5277-4: [quickly] So Giselle put her nose in the book and read it again, as fast as she could go. The words ran into each other, and half of them got lost. [in a tiny, puzzled voice] What is a pupsit? asked Hamish.
- S5277-5: [pause] [thoughtful] Giselle looked down at the page. [in a clear, sunny voice] I got every word right the first time, she said. Now I can go back and read it like talking.
- S5277-6: [in a clear, sunny voice] Why did the pup sit on the clock? read Giselle. It wanted to be on time! [delighted] Grandpa laughed until his glasses slid down his nose.
- S5277-7: [in a tiny, puzzled voice] Now read the pupsit one again, said Hamish.
- S5277-8: [slowly, warmly] One word at a time is fine at first, because you have to get every word right. Then go back, and read it like talking.

### In the hand (S5282, fix-it-as-you-read)

- S5282-1: [warmly] Under one blanket on the couch, Indira read a picture book to her little brother Raghav. One page had a pup at the beach, and under it stood one line of words.
- S5282-2: [cheerful] Indira read it fast. [in a clear, steady voice] The pup dug in the hand, she read. [in a squeaky, giggly voice] In the hand? Ow! said Raghav, [calmly] and he hid his own hands under the blanket.
- S5282-3: [curious] That made no sense, so Indira picked a word that did. [in a clear, steady voice] The pup dug in the dirt, she read. [doubtful] But the word on the page began with sss, and dirt did not.
- S5282-4: [pause] [thoughtful] One word made no sense, and one word did not fit the letters. Indira put her finger under the word and went slowly.
- S5282-5: [in a clear, steady voice] Sss, the apple sound, nnn, duh, said Indira. Sand! The letters fit, and a pup can dig in sand. It has to pass both tests.
- S5282-6: [warmly] She read the whole line one more time, from the start to the period, and now it was right. [cheerful] Raghav took out both hands and pointed at the pup. [in a squeaky, giggly voice] Dig in the sand, he told it, not in me!
- S5282-7: [slowly, warmly] A word has to pass two tests. Do the letters fit? Does it make sense?

### Not for Dad (S350, tracing-more-small-letters)

- S350-1: [cheerfully] Dad loved hot dip more than anything. So Mia made a card for his bowl, on writing paper with lines. She wrote hot, and she stood the card by the bowl.
- S350-2: [calmly] Dad read the card and pushed the bowl away. [in a deep, slow voice] It says not, said Dad. Not for me, I suppose. [puzzled] Mia looked at the card, and she saw it too.
- S350-3: [calmly] So she wrote it again, and this time she pressed hard and made it dark. [amused] Now it said the same thing, louder.
- S350-4: [pause] [curious] Mia looked at the lines on her paper. Her first letter stopped at the dashed line in the middle. [in a soft, careful voice] Small h is tall, said Mia. It has to reach the top line, or it looks like a small n.
- S350-5: [warmly] She wrote it one more time, and up went the stick, all the way to the top line. [in a deep, slow voice] Hot! read Dad, [delighted] and he pulled the bowl right back.
- S350-6: [playfully] The other bowl got a card too, and it said dip. Mia made the d tall, kept the i small, and let the tail of the p hang below the bottom line.
- S350-7: [slowly, warmly] Every letter sits on the bottom line. Some stay small, some reach up tall, and some hang below.

### One white shoe (S353, trace-small-letters-3)

- S353-1: [warmly] Rain had left a patch of mud across the front walk. [eagerly] Theo got his fat chalk, because Grandma was coming, and Grandma had new white shoes.
- S353-2: [proudly] He would write mud, and he made each letter as big as he could, so nobody could miss it. Each one filled a whole square of the walk.
- S353-3: [in a slow, sweet voice] Mmm, read Grandma at the first square, [calmly] and she walked on to look for more. [in a slow, sweet voice] Is it one word, or three? asked Grandma. [surprised] Squish went one white shoe.
- S353-4: [pause] [thoughtful] Theo looked back down the walk. [in a quick, eager voice] They are too far apart to be a word, said Theo. The letters of a word stay close.
- S353-5: [calmly] He wrote it again by the gate, in the order he heard it. Mmm went first, the middle sound went right beside it, and duh went last, all three along one crack in the walk.
- S353-6: [cheerfully] Dad came home next. [in a deep, cheerful voice] Mud! read Dad in one look, [cheerfully] and he went around on the grass. Grandma clapped from the step in her socks.
- S353-7: [slowly, warmly] Write the letters in the order you hear them, close together, all on one line.

### The dog with the long name (S356, trace-small-letters-4)

- S356-1: [cheerfully] Nia drew her dog, Waffle, hopping over a stick. Under the picture she wrote what it showed, my dog can hop, and she held it up for her big brother Anton.
- S356-2: [in a big, teasing voice] What a long name your dog has! said Anton. [amused] He read all four words in one breath, like one long word, and bowed to the dog.
- S356-3: [in a clear, bossy voice] That is not his name! said Nia. [calmly] She told him what it said, nice and slowly. [amused] But Anton only pointed at the paper, where the words held on to each other like a train.
- S356-4: [pause] [curious] Nia looked hard at the place where one word ended and the next began. [in a clear, bossy voice] They are touching, said Nia. A space goes between two words.
- S356-5: [gently] So she got new paper, and after each word she put one finger down. She started the next word on the other side of it. She gave the first word a big letter, and she tapped one small dot at the end.
- S356-6: [in a big, teasing voice] My dog can hop, read Anton, one word at a time. Can he really? [delighted] Waffle hopped right over Anton's foot.
- S356-7: [slowly, warmly] Start with a big letter, leave a finger space after each word, and end with a mark.

### In my bed (S359, trace-small-letters-5)

- S359-1: [warmly] Grandpa had mailed Eli a gray rock with a white stripe, and today a letter came. [curious] Where is the rock I sent you? Grandpa wrote.
- S359-2: [cheerfully] Eli took a card, and three words were quick to write. In my bed, said the card. He left it on the table and went for a stamp.
- S359-3: [calmly] Mom found the card first and read it. [in a warm, low voice] In my bed? What is in his bed? asked Mom. [worried] She hurried down the hall, sure it was a frog, and found a rock under the blanket.
- S359-4: [pause] [thoughtful] Eli laughed, and then he stopped. [in a husky, careful voice] You never saw the question, said Eli, and Grandpa might forget what he asked. My card has to make sense by itself.
- S359-5: [in a husky, careful voice] The question can lend me its words, said Eli. It asks, where is the rock, so I will turn that around. The rock is! [calmly] He wrote that first, and then he added what he knew.
- S359-6: [in a warm, low voice] The rock is in my bed, read Mom from the new card. [warmly] Now anybody could understand it. [playfully] Eli stuck on the stamp, and Mom let the rock keep its blanket.
- S359-7: [slowly, warmly] Turn the words of the question around to start your answer, and then add what you know.

### The same place every day (S362, sun-moon-patterns)

- S362-1: [birds at dawn] Rosa woke early and saw the sun come up over the fence. The next day it came up over the fence again, and the next. [curious] Was it always the same fence?
- S362-2: [determined] She decided to check, every morning for a week. She made a chart with a sun for each day.
- S362-3: [steady] Every morning it rose in the east, over the fence. Every evening it set in the west, behind the far hill. Not once did it change.
- S362-4: [softly, night crickets] Then she watched the moon. One night it was a thin curve. A few nights later it was half, and a week after that it was round and full.
- S362-5: [slow, wondering] The moon looked a little different each night, round, then thin, then round again. It was slow, but it was the same every month.
- S362-6: [proud] Rosa showed her chart to the class. The sun in the east, the sun in the west, and the moon getting round. Patterns that repeat.
- S362-7: [slowly, warmly] The sun and moon follow patterns that repeat.

### Ice, water, ice (S365, water-changes)

- S365-1: Leo left an ice cube on the step. It was hard, cold and slippery, but when he came back it was a puddle. [puzzled] Where did the ice go?
- S365-2: [gently amused] Nowhere, said Mom. It is right there. The sun warmed it, and heat melts ice into water.
- S365-3: [a freezer door opening and closing] Leo scooped the puddle into a tray and put the tray in the freezer. It was cold in there, very cold.
- S365-4: [amazed] In the morning it was hard again, an ice cube, the same water frozen back.
- S365-5: [thoughtful] Cold makes ice, and heat melts it back, round and round. It was the same water each time. It just changed.
- S365-6: [playful] Leo tried a snowball next. Warm hands melted it into water, and the freezer froze it into ice again. He did it three times.
- S365-7: [slowly, warmly] Cold makes ice. Heat melts it back to water.

### The duck that did not splash (S368, animal-needs)

- S368-1: [cheerful] Flora kicked as hard as she could in the shallow water of the lake. Aunt Josie held her up, and Flora went nowhere at all.
- S368-2: [determined] She kicked faster, and the water splashed white. [amused] A duck paddled past her, as easy as anything, and it did not even splash.
- S368-3: [curious] Flora put her face in the water and watched the duck. Its toes spread out wide, with skin between them. Each foot pushed the water back.
- S368-4: [pause] [thoughtful] Flora stood up and spread her own toes as wide as they would go. There was no skin between them at all.
- S368-5: [in a bright, bubbly voice] I do not have the right part! said Flora. A duck has webbed feet, and a fish has a tail. I only have toes.
- S368-6: [calmly] On the dock lay the swim fins Aunt Josie had brought for her, wide and flat. Flora looked at them, and she looked at the duck. [in a bright, bubbly voice] Duck feet! she shouted. [delighted] She pulled the fins on and kicked, and away she went, with Aunt Josie beside her.
- S368-7: [slowly, warmly] A duck has webbed feet, and each foot pushes the water back. Swim fins are wide and flat, just like them.

### A boat for the ocean (S5540, puddle-to-ocean)

- S5540-1: [cheerful] Coralie made a boat out of one brown leaf. It was going to sail all the way to the ocean.
- S5540-2: [calmly] After the rain, Dad watched her set it on the biggest puddle on the sidewalk. [amused] The leaf sat there. She blew, and it turned in a slow circle.
- S5540-3: [calmly] So Dad walked her to the pond in the park. She held his hand and set the leaf down. [disappointed] It sat still on the quiet water.
- S5540-4: [pause] [thoughtful] Coralie looked across the pond. [in a small, bright voice] It has land all the way around it, she said. I need water that runs along!
- S5540-5: [excited] Behind the park a thin stream ran downhill. Dad held her hand, and Coralie let the leaf go. Off it rode with the water, around a stone and away.
- S5540-6: [in a small, bright voice] Where is it going? asked Coralie. [in a deep, easy voice] Streams run together and make a river, said Dad, and many rivers run to the ocean. [warmly] Coralie waved until the leaf was gone.
- S5540-7: [slowly, warmly] On a pond, a leaf sits still on quiet water. A stream is long and thin, and its water runs one way, downhill. A leaf on a stream rides away with the water.

### Pepper will not play (S5545, how-animals-grow)

- S5545-1: [worried] Pepper the hen would not come out to play. She sat in her nest box all day long, and Demetri thought she must be sad.
- S5545-2: [hopeful] He shook the corn tin, which always worked. Pepper looked at him, and she did not get up. [calmly] The next day he tried again, and the day after that.
- S5545-3: [curious] On Saturday Demetri asked Grandma to lift the lid of the nest box. He held his hand just over the straw beside Pepper, and it was as warm as toast.
- S5545-4: [pause] [in a quick, husky voice] She is not sad, said Demetri. She has a job! There is an egg under her, and she is keeping it warm.
- S5545-5: [in a warm, creaky voice] A hen sits for about three weeks, said Grandma. [calmly] So every night Demetri looked in on her, washed his hands and made a mark on the wall chart.
- S5545-6: [eggshell cracking] [delighted] One morning something went crack, and a chick hatched! Soon it was covered in soft, fluffy down. [warmly] Pepper came out into the yard at last, and the chick came with her.
- S5545-7: [slowly, warmly] A hen lays an egg, and she sits on it to keep it warm. After about three weeks, a chick hatches.

### The brown zebra (S5550, like-their-parents)

- S5550-1: [sadly] Ilana lost her black crayon on the day she drew a zebra foal. So she gave it brown stripes, and she did not like her drawing one bit.
- S5550-2: [in a loud, sure voice] Zebras are black and white, said her cousin Joss. Everybody knows that. [calmly] Ilana folded the drawing small and pushed it deep into her pocket.
- S5550-3: [calmly] On Sunday Aunt Vera took them both to the zoo. A zebra stood in the grass, black and white, and Joss gave Ilana a look.
- S5550-4: [pause] [surprised] Then a foal stepped out from behind its mother. Ilana looked once, looked twice, and pulled the folded paper out of her pocket.
- S5550-5: [in a soft, quick voice] It has stripes and hooves like its mother, said Ilana. But it is smaller, and its stripes are brown. Brown, Joss, just like mine!
- S5550-6: [in a kind, low voice] They will turn black as the foal grows, said Aunt Vera. [amused] Ilana held her drawing up beside the foal. [in a soft, quick voice] So my zebra is right today, she said, and one day it will be wrong.
- S5550-7: [slowly, warmly] A foal has stripes and hooves, and so does the zebra. It is smaller, and its stripes are brown. They will turn black as the foal grows.

### The quietest baby (S5555, how-parents-help)

- S5555-1: [curious] Galen found a fawn in the tall grass behind the garden. It lay curled up as small as a cat, and no mother was anywhere.
- S5555-2: [worried] He ran inside for a blanket and a bowl of milk. A baby all alone must be lost, he thought! [in a calm, low voice] Wait, said Mom. Let us watch from the window first.
- S5555-3: [calmly] So they watched. The kitten next door got shut out, and it cried mew, mew until its mother came. [puzzled] The fawn made no sound at all, and it never lifted its head.
- S5555-4: [pause] [in a small, husky voice] A lost baby calls, said Galen slowly. That one is not calling. I think it is hiding, and I think it is waiting for somebody.
- S5555-5: [calmly] The blanket went back on the bed. Galen and Mom stayed at the window all afternoon.
- S5555-6: [softly] When the sun was low, a big deer stepped out of the trees. The fawn stood up on its thin legs and drank its milk. [delighted] Galen drank the milk in the bowl himself.
- S5555-7: [slowly, warmly] A fawn alone in the grass is not lost. It is waiting. If you ever see one, do not touch it, and tell a grown-up.

### Nobody else sits here (S5560, who-uses-the-earth)

- S5560-1: [proudly] Ember had a flat, dark rock at the end of the yard, and it was her seat. She put her red hat on it, so nobody else would sit there.
- S5560-2: [surprised] After breakfast a lizard lay on her hat in the sun. Ember waited. At last it ran off, and it did not hurry.
- S5560-3: [grumpy] After lunch a beetle walked out from under the rock. In the crack on top, a little plant held on with its roots. Was everybody using her seat?
- S5560-4: [pause] [thoughtful] Ember sat down in the grass with her hat. She looked at her rock for a long time.
- S5560-5: [in a clear, slow voice] The lizard uses it to get warm, said Ember. The plant uses the crack to hold on with its roots, and a beetle may need it too. It was never only my rock!
- S5560-6: [warmly] That evening Ember sat on one end of the rock and left the other end free. The lizard came back and took it. [amused] Her hat went on her head.
- S5560-7: [slowly, warmly] The sun heats a dark rock fast, and the lizard lies down on top. A little plant uses the crack to hold on with its roots. One rock can help many living things.

### The quiet drip (S5565, save-the-water)

- S5565-1: [water dripping] [softly] Drip, drip, drip. Fidel lay in bed and listened, and the whole house was dark and still.
- S5565-2: [calmly] He followed the sound down the hall to the bathroom sink. He turned the tap as hard as he could, and it dripped on.
- S5565-3: [pleased] So Fidel had a clever idea. He set a bowl in the sink and laid a washcloth in it. Now the drip made no sound at all. He went back to bed and slept.
- S5565-4: [pause] [surprised] In the morning the washcloth was soaked, and the bowl was full to the top. Fidel stared at it. All of that water had come from one little drip!
- S5565-5: [in a small, clear voice] I made it quiet, Fidel told Grandma, but I did not make it stop. It wasted water all night long. Can you fix it?
- S5565-6: [calmly] Grandma got her wrench and tightened the tap, and the drip stopped. [warmly] Fidel carried the bowl outside with both hands. He gave every drop to the tomato plant.
- S5565-7: [slowly, warmly] A dripping tap wastes water all day long, so tell a grown-up who can fix it. Is there water left over? Give it to a plant.

### Who watered the fern? (S5570, inside-a-terrarium)

- S5570-1: [worried] Celestine had one job, to look after the little world in glass on the classroom shelf. Before the long break, she forgot to give it water.
- S5570-2: [sadly] All week at home she thought about the fern and the moss. A snail must not dry out, she told her dad, and she could hardly eat.
- S5570-3: [calmly] On Monday Celestine ran in first. She had a full cup in her hand. The soil was dark and damp, and the snail was out on a leaf. [puzzled] Who had watered it?
- S5570-4: [pause] [curious] Celestine put her nose near the glass. Little drops sat all over the inside of it. One got big and heavy, and it ran down into the soil.
- S5570-5: [in a high, quick voice] It is like rain! said Celestine. The drops go down, and the roots drink them again. The lid is on, so the water stays inside!
- S5570-6: [in a slow, kind voice] So who watered it? asked her teacher, Mr. Abara. [in a high, quick voice] The lid did, said Celestine. [amused] The plant on the windowsill had no lid, so it got the cup of water.
- S5570-7: [slowly, warmly] The drops get big and heavy, and they go down into the soil. It is like rain! The lid is on, so the water stays inside.

### A rug for the bluebird (S5575, who-eats-what)

- S5575-1: [warmly] A bluebird sat on the fence behind Grandpa's house every morning, and Clemens loved it. He wanted to give it something nice.
- S5575-2: [cheerful] The grass under the fence was tall and messy. So Clemens and Grandpa spread an old blue bedsheet over it, with a stone on each corner. Now the yard looked as smooth as a rug.
- S5575-3: [sadly] All that week the fence stayed empty. Clemens pulled some grass by the gate and put a pile of it on a post, and nobody came for it.
- S5575-4: [pause] [thoughtful] Clemens lifted a corner of the sheet and looked under it. The grass lay flat and yellow. Not one grasshopper jumped away, and last week that grass had been hopping with them.
- S5575-5: [in a slow, careful voice] The bluebird never eats grass, said Clemens. It eats grasshoppers, and the grasshoppers eat the grass. Grandpa, we covered up its lunch!
- S5575-6: [calmly] So they rolled up the sheet, and the grass grew tall and messy again. The grasshoppers came back first. [delighted] One morning there was a flash of blue on the fence.
- S5575-7: [slowly, warmly] The bluebird never takes a bite of grass, but it needs the grass. No grass, no grasshoppers, and no lunch for the bluebird.

### Near and far (S371, leaders-near-and-far)

- S371-1: [curious] Kai heard about a mayor, a governor and a president, all in one day. Three leaders, and he thought they all did the same job.
- S371-2: [explaining] They do the same kind of job, said his teacher, for places of different sizes. Small, medium and big.
- S371-3: [warm] The mayor leads the city, and that is near. Kai could walk to the town hall, and the mayor had cut the ribbon at his park.
- S371-4: The governor leads the whole state, which is bigger, [emphatic, proud] and Texas is huge. That is farther. The president leads the whole country, and that is far.
- S371-5: [a pencil drawing] Kai drew three circles. A small one was for the city, and a bigger one around it was for the state. The biggest was for the country.
- S371-6: The mayor went in the small circle and the governor in the middle. The president went in the big one. [slowly] Near, farther, far.
- S371-7: [slowly, warmly] Mayor for the city, governor for the state, president for the country.

### The hat and the haircut (S374, goods-and-services)

- S374-1: [a busy street] Mia bought a hat and got a haircut on the same street. Both cost money and both came from a shop. Only one of them went home in a bag.
- S374-2: [puzzled] The haircut was not a thing she could hold, so what had she paid for?
- S374-3: The hat was a good, a thing people make that you can buy and touch. [a bag rustling] This good went home in a bag.
- S374-4: The haircut was a service, work someone did for her. [scissors snipping] Snip, snip. She could not put it in a bag, but she had it.
- S374-5: [warm] Both were paid for with money, and money comes from work. Mom worked at the bakery, and that paid for the hat and the haircut.
- S374-6: [pleased] Mia looked down the street. The toy shop sold goods and the car wash sold a service. She could tell them apart now.
- S374-7: [slowly, warmly] Goods are things. Services are work done for you.

### Where the sun comes up (S377, maps-of-my-world)

- S377-1: [puzzled] Sam had a map of his yard, and it said north at the top. He turned it every way, and he still could not tell which way was which.
- S377-2: [patient] The map needed one true direction to start from, and Dad said to wait for the sun.
- S377-3: [morning birds] The sun rose over the fence, so that way was east. Sam faced the fence where the sun came up, and he turned the map until its east side pointed at it.
- S377-4: [slowly, turning] Now north was on his left, where the tree stood. South was on his right, by the door. West was behind him. Four directions, like a cross laid over the yard.
- S377-5: [proud] Sam drew the cross on the map, north, south, east and west. Now he would never have to wait for the sun again.
- S377-6: He walked the yard, north to the tree, east to the fence and south to the door. Then west, back toward the house. [satisfied] The map matched the world.
- S377-7: [slowly, warmly] North, south, east, west. The sun rises in the east.

### The sign that stopped everyone (S380, signs-around-town)

- S380-1: [cars braking at a stop sign] Rosa watched a red sign with eight sides, and every car that came to it stopped. Nobody told the drivers to. [curious] How did they all know?
- S380-2: [explaining] The sign told them, all of them at once, and that is what signs do.
- S380-3: [steady] A stop sign says stop, in red, with eight sides. A green sign says the street's name, like Oak Street, that way.
- S380-4: [careful] A yellow sign says be careful, and its picture tells what may be ahead. This one had a deer on it, so a deer might cross the road.
- S380-5: [confident] Rosa read the signs all the way home, stop, Oak Street and deer. She knew what each one meant.
- S380-6: Then she made a sign for her room, red with eight sides, and it said stop. Her brother stopped at the door. [triumphant, giggling] It worked.
- S380-7: [slowly, warmly] Signs tell everyone the same thing at once.

### The finger that fell in the sea (S5585, texas-on-the-map)

- S5585-1: [excited] Davit was going to see Grandma in El Paso, and he wanted to know the way. Dad opened a big map of Texas on the floor.
- S5585-2: [calmly] Davit found Houston, his own city, near the water. He slid his finger to the right, the way he reads a page. [amused] It went off the land and into the blue sea.
- S5585-3: [in a deep, slow voice] Grandma does not live in the sea, said Dad. [calmly] Davit tried up, and he tried down, and he still could not find El Paso.
- S5585-4: [pause] [curious] In the corner of the map sat a little drawing with four arms, the compass rose. Davit put his finger back on Houston.
- S5585-5: [in a quick, light voice] This arm points to the W, said Davit, so that way is west. [calmly] He slid his finger west, across all of Texas, to a red dot by a long blue river. [in a quick, light voice] El Paso! It is in the far west of Texas.
- S5585-6: [in a deep, slow voice] And which way will we come home? asked Dad. [in a quick, light voice] East, said Davit, but we stop before the sea.
- S5585-7: [slowly, warmly] Houston is east of El Paso, and El Paso is west of Houston. Can you slide your finger both ways?

### The neatest girl in school (S5590, how-we-know-long-ago)

- S5590-1: [proudly] Great-Aunt Odile said she had been the neatest girl in her school, with never one spot on her. Eliana believed every word.
- S5590-2: [calmly] One rainy day they opened her old trunk. Out came a small school coat, with a patch on each elbow and a patch on the back.
- S5590-3: [in a dry, crackly voice] Moths, said Great-Aunt Odile quickly. [calmly] Under the coat lay a letter. Her own mother had written it when Odile was seven.
- S5590-4: [calmly] Great-Aunt Odile read the letter out loud, and soon she slowed down. [in a dry, crackly voice] Odile climbed the plum tree in her school coat again, she read. I have mended it three times.
- S5590-5: [pause] [thoughtful] Eliana counted the patches on the coat, one, two, three. She looked at the letter in her great-aunt's hand.
- S5590-6: [in a small, sure voice] You told me your story later, said Eliana. But the letter was made back then, by somebody who was there, and I can see three patches. I think you climbed trees! [warmly] Great-Aunt Odile laughed until she had to sit down.
- S5590-7: [slowly, warmly] Some sources were made back then, by somebody who was there, and that is a primary source. So ask two questions about any clue. Who made it, and when?

### Which came first? (S5595, before-and-after)

- S5595-1: [cheerful] Gianna had four drawings of herself on a string in the hall. They showed a bike ride, a baby, a smile with a gap in it and a first step.
- S5595-2: [surprised] Whoosh! The cat ran down the hall, and all four drawings fell in a heap. [worried] Nothing on them said which came first.
- S5595-3: [calmly] Gianna pinned up the bike first, because she liked it best. Her brother Enzo laughed. [in a loud, teasing voice] You rode a bike before you were a baby? he asked.
- S5595-4: [pause] [thoughtful] Gianna laid all four drawings on the floor, and she looked hard at each one.
- S5595-5: [in a soft, busy voice] A baby comes before everything, said Gianna, so the baby goes at the left end. I could not ride before I could walk, so the first step comes next.
- S5595-6: [calmly] Two drawings were left. On the bike she had a big smile with every tooth in it. Gianna touched the gap in her teeth with her tongue. [in a soft, busy voice] I still have the gap, said Gianna, so it is the newest, and it goes at the right end!
- S5595-7: [slowly, warmly] A timeline shows when things happened, in order. The left end has what happened longest ago, and the newest one is at the right end.

### He does too! (S5600, when-we-disagree)

- S5600-1: [cheerful] Carmine and his cousin Rufus were picking beans in Grandma's garden, one on each side of the scarecrow. [in a bright, loud voice] I like his big smile, said Carmine.
- S5600-2: [in a low, grumbly voice] He has no smile, said Rufus, and he has no face at all. [in a bright, loud voice] He does too! said Carmine. [calmly] Rufus said it again, and soon both of them were shouting across the beans.
- S5600-3: [calmly] Carmine threw down his basket. Anybody could see that smile, he thought, so Rufus was only being mean. Carmine took a big breath to shout it one more time.
- S5600-4: [pause] [thoughtful] But Rufus looked so sure. Carmine let the breath out, and he asked something he had never asked in a fight.
- S5600-5: [in a bright, loud voice] What do you see from there? asked Carmine. [in a low, grumbly voice] Straw, said Rufus, and the back of an old coat. Come and look.
- S5600-6: [calmly] Carmine walked around the scarecrow, and Rufus walked around the other way. [amused] From the back there was no face at all, and from the front there was a big smile. Both boys had been right, and both had been shouting.
- S5600-7: [slowly, warmly] Ask before you say no. What do you see from there? That question can turn a fight into a talk.

### Give it back to the sheep (S5605, farmers-ranchers-shoppers)

- S5605-1: [grumpy] Ebba had a new wool sweater, and it itched. She wanted to take it back to where it started, so Grandma walked her to the store.
- S5605-2: [in a warm, round voice] It did not start here, said Nadia at the store. I only sell sweaters. [calmly] Ebba did not know where to go next.
- S5605-3: [calmly] On Saturday Grandma took her to the fair. A woman spun soft wool into yarn at a wheel. Next to her, a rancher cut the wool off a sheep, like a haircut.
- S5605-4: [pause] [curious] Ebba looked at the yarn, and she looked at her sleeve. She looked at the sheep, who had lost its coat.
- S5605-5: [in a small, firm voice] The yarn becomes a sweater, said Ebba. Before that, somebody cut the wool, and first of all there was a sheep. So it started with you!
- S5605-6: [amused] She held the sweater out over the fence to give it back. The sheep sniffed it and went on eating grass. [warmly] So Ebba washed her hands, and she kept her sweater after all.
- S5605-7: [slowly, warmly] First comes a sheep, and next somebody cuts its wool, like a haircut. Then the wool is spun into yarn. Last, the yarn becomes a sweater.

### A plain day (S5665, onates-thanksgiving)

- S5665-1: [warmly] At breakfast, Mom asked everybody for one thing they were thankful for. [in a small, breezy voice] I cannot think of anything, said Inez. Today is just a plain day.
- S5665-2: [calmly] After breakfast, a truck came to fix a pipe under the street. The water in the house went off. [in a low, calm voice] It will be back by supper, said Mom, and we have two full jugs for drinking.
- S5665-3: [calmly] Inez painted all morning and went to wash her hands. Nothing came out of the faucet, not one drop. [amused] Her fingers stayed blue all day.
- S5665-4: [calmly] Inez tried to think about something else. All afternoon, though, she kept walking to the sink and turning the handle.
- S5665-5: [a faucet sputtering, then water running] At supper time, the faucet coughed twice and ran. [delighted] Inez cheered so loudly that Mom came running.
- S5665-6: [pause] [in a small, breezy voice] I know my one thing now, said Inez. It is water! I went without it at the sink all day, and that is how I found out. [warmly] She filled every glass and set the pitcher in the middle of the table, like a cake.
- S5665-7: [slowly, warmly] What people went without tells you what they are thankful for, like something to drink or something to eat.

### Why are you moving? (S5670, pilgrims-cross-the-ocean)

- S5670-1: [calmly] Meera's family was moving on Saturday, to a house across the city. Her friend Wim sat on a box and asked why.
- S5670-2: [in a soft, careful voice] Because our home is too small, said Meera. Grandma sleeps on the couch. [calmly] Wim looked around the room where they always played. [in a gruff little voice] So you do not like it here, said Wim.
- S5670-3: [in a soft, careful voice] I love it here, said Meera. [calmly] She tried again and said that the stairs hurt Grandma's knees. That sounded even worse.
- S5670-4: [thoughtful] So Meera got paper and drew. She drew the couch and the stairs. Then she drew a yard for a garden, and her cousins on the new street.
- S5670-5: [pause] [calmly] Meera slid her four pictures into two piles. [in a soft, careful voice] These two are why we are leaving, said Meera, and these two are what we hope for there. I kept telling you only half!
- S5670-6: [warmly] Wim looked hard at the garden picture. [in a gruff little voice] Can I hope for something too? asked Wim. [calmly] He drew himself in that yard with a watering can.
- S5670-7: [slowly, warmly] People who move often have two kinds of reasons. Something hard at home is a reason to leave. Something good far away is a hope for the new place.

### Push me again (S5675, the-plymouth-thanksgiving)

- S5675-1: [cheerfully] Kaia's little brother, Kimo, loved the swing in Grandpa's yard. He could not make it go by himself. [in a high, squeaky voice] Push me, Kaia! called Kimo.
- S5675-2: [calmly] Kaia pushed him and went back to her chalk drawing. [in a high, squeaky voice] Push me again! called Kimo, as soon as the swing slowed down. [calmly] Her rabbit had only one ear.
- S5675-3: [in a sure, steady voice] I will give you a good strong push, said Kaia, so that it lasts. [calmly] Grandpa watched from the porch, and the push lasted until the rabbit had two ears.
- S5675-4: [thoughtful] Kaia put down her chalk. [pause] [in a sure, steady voice] My pushes only help for now, said Kaia. I will show you how, and that help will last.
- S5675-5: [calmly] So she sat down on the other swing beside him and showed him how. [in a sure, steady voice] Lean back and kick your legs out, said Kaia, and now tuck them under and lean in. [warmly] Kimo wobbled, tried again and went a little higher.
- S5675-6: [delighted] By supper, he was swinging by himself. The next day, Kaia found him teaching the small girl from next door to kick her legs out.
- S5675-7: [slowly, warmly] A push is help for now, and it is kind. Show somebody how to do it, and your help will last, too.

### The door full of rules (S5680, pilgrims-make-rules)

- S5680-1: [calmly] Three cousins shared one room at Grandma's house for a week. Ludo was the oldest, so he drew the rules himself and taped them to the door.
- S5680-2: [in a big, bossy voice] Lights out when I say so, said Ludo. No talking while I read, and the window bed is mine. [amused] By the next night, nobody was keeping even one.
- S5680-3: [calmly] Ludo drew more rules, with bigger pictures. His cousins said that they forgot. Soon the door was full, and the room was louder than ever.
- S5680-4: [thoughtful] But every night, the shoes all landed in the basket. Little Tibby had made up that rule herself. [pause] [in a big, bossy voice] You keep that one because you made it, said Ludo slowly.
- S5680-5: [calmly] Ludo took every paper off the door. The three of them sat on the floor and talked. [in a tiny, proud voice] Quiet after the last story, said Tibby, and all three said yes.
- S5680-6: [warmly] They made three rules that way. Everybody signed the new paper, and Tibby signed with a drawing of a shoe. [cheerfully] On the last night, the room was quiet before Grandma came upstairs.
- S5680-7: [slowly, warmly] The people who live by the rules make the rules. In an agreement, everybody says yes to the same promise.

### The bell and the torch (S383, symbols-of-our-country)

- S383-1: [curious] Leo saw a picture of a bell with a big crack in it. Why keep a broken bell? His teacher said it was famous all over our country.
- S383-2: [puzzled] Famous for what? A crack is a crack, and Leo did not get it.
- S383-3: [gently] The Liberty Bell has the word Liberty on it, said his teacher, and liberty means freedom. A crack grew in it long ago, and they kept the bell anyway.
- S383-4: [harbor waves, gulls] The Statue of Liberty holds up a torch, and its light shows the way to freedom. She stands in the harbor, green and tall.
- S383-5: [respectful] The bald eagle is our national bird, and it is on our country's seal. It stands for our country, strong and free.
- S383-6: [proud] Each one stands for something bigger than itself, said Leo. He drew all three, the bell, the statue and the eagle.
- S383-7: [slowly, warmly] The bell, the statue and the eagle are all symbols of freedom and independence.

### A ribbon for Samir (S5760, the-lone-star)

- S5760-1: [cheerful] For Texas Day, the class cut ribbons in the colors of the Texas flag. [calmly] Each child could give one to a friend, and Maximilian knew that his was for Samir.
- S5760-2: [calmly] Yesterday Maximilian had twisted his ankle and sat out recess on the bench. Samir loved kickball more than cake. [warmly] But Samir sat on that bench the whole time, right beside him.
- S5760-3: [in a quick, husky voice] Red is for brave, said Maximilian, and Samir once held a beetle as big as a plum! [calmly] So he picked up a red ribbon.
- S5760-4: [pause] [curious] Then Maximilian looked at it again, and something did not fit. Had Samir been scared? [in a quick, husky voice] Nobody is scared of a bench, said Maximilian.
- S5760-5: [thoughtful] So why had Samir stayed? The game was loud and close, and he had watched every single kick. [in a quick, husky voice] Staying was hard, said Maximilian. He stuck by me anyway.
- S5760-6: [delighted] Back went the red ribbon, and Maximilian took a blue one. [in a quick, husky voice] Blue is for loyal, he told Samir, and he tied it to Samir's backpack. [warmly] Samir wore it all day, even at kickball.
- S5760-7: [slowly, warmly] Loyal means you stick by your friends, even when it is hard. That is blue, for loyal!

### The seam down the middle (S5765, a-country-divided)

- S5765-1: [warmly] Grandma's picnic quilt was older than Devika's mother. [surprised] One windy day it caught on the garden gate and tore right down the middle.
- S5765-2: [gently] Grandma sewed the halves together that night. [in a soft, creaky voice] Long ago, our country tore in two over slavery, and slavery was wrong, said Grandma. Then it became one country again.
- S5765-3: [worried] In the morning, Devika could still see the seam. [calmly] She turned the quilt over, but it showed on the back as well.
- S5765-4: [amused] At the next picnic, Devika sat right on top of the seam to hide it. [calmly] She could not reach the strawberries from there.
- S5765-5: [pause] [curious] Then her little cousin Ishaan crawled over and ran one finger along the bumpy seam. [in a tiny, bright voice] What happened here? asked Ishaan.
- S5765-6: [warmly] So Devika told him about the wind and the gate. [in a clear, quick voice] If the seam were hidden, said Devika, nobody would ask, and nobody would be careful!
- S5765-7: [calmly] She moved over and got a strawberry at last. [in a clear, quick voice] I think people can still find the place where our country tore, too, said Devika.
- S5765-8: [slowly, warmly] You can still find the place where it tore. People still work today so that our country is fair to everyone.

### The photo that did not fit (S5770, lincolns-life)

- S5770-1: [cheerful] Grandpa was turning seventy. Reuben had to put six old photos of him in order on a board. [worried] Not one photo had a date.
- S5770-2: [calmly] First he put the biggest photo first and the smallest last. [amused] That put Grandpa in a wedding suit before Grandpa in a diaper!
- S5770-3: [pause] [curious] Then Reuben saw it. In some photos Grandpa had a bushy mustache, and in some he had none. [in a bright, eager voice] Like Abraham Lincoln and his beard, said Reuben. The mustache is a clue!
- S5770-4: [in a slow, smiling voice] He grew it the year your mother was born, said Grandma. [calmly] So the bare faces went first and the mustaches after.
- S5770-5: [surprised] One photo did not fit. It showed a boy of five with a thick white mustache. [in a bright, eager voice] That is milk! said Reuben. [calmly] He moved it up with the childhood photos.
- S5770-6: [delighted] At the party, Grandpa walked along the board from the baby to the old man. [in a deep, rumbly voice] My whole life, one step at a time, said Grandpa. [warmly] He laughed loudest at the milk.
- S5770-7: [slowly, warmly] Abraham Lincoln's beard is a clue, too! No beard is from before people chose him for president. A beard is from after.

### The last half mile (S5775, juneteenth)

- S5775-1: [cheerful] On Juneteenth morning, Joel and Grandpa walked at the park before the picnic. [in a low, easy voice] Dr. Opal Lee walked two and a half miles, said Grandpa, so we will too. A mile for each year the news of freedom was late. And half a mile for the half year.
- S5775-2: [calmly] The path around the pond was half a mile, so they needed five laps.
- S5775-3: [amused] Joel ran the first lap, and by the second his legs were noodles.
- S5775-4: [calmly] After four laps, Grandpa sat on a bench and fanned himself with his hat. [in a low, easy voice] Two miles is plenty, said Grandpa. I can smell that red cake from here.
- S5775-5: [pause] [thoughtful] Joel wanted cake too. But people had waited through that last half year as well, every day of it.
- S5775-6: [in a firm little voice] The half counts, Grandpa, said Joel. They waited the whole time, so we walk the whole way. [warmly] Joel held out his hand, and Grandpa took it.
- S5775-7: [calmly] They walked the last lap slowly. [delighted] Then came red cake, red punch and a drum.
- S5775-8: [slowly, warmly] One mile for each year that the news was late, and half a mile for the half year. People also stop and remember how long the wait was, and that it was wrong.

### Who drank the puddle? (S5780, deep-in-the-ground)

- S5780-1: [warmly] On a hot morning, Ximeno poured water onto an old red brick in the garden. It made a puddle for the birds. [surprised] When he came back with Abuela, the puddle was gone.
- S5780-2: [amused] Canela the dog lay close by, licking her whiskers. [in a bright, bossy voice] You drank it! said Ximeno. [calmly] So he poured another cup and kept both eyes on Canela.
- S5780-3: [calmly] Canela went to sleep. [puzzled] The water sank away all the same, right in front of his nose.
- S5780-4: [curious] Ximeno lifted the brick with both hands, and the dirt below was as dry as toast.
- S5780-5: [pause] [thoughtful] But the brick had turned dark, and its face was full of tiny holes. [in a bright, bossy voice] The water is inside the brick, said Ximeno. It hides in the little holes, like water in a sponge!
- S5780-6: [in a warm, crackly voice] Some rock deep in the ground holds oil the very same way, said Abuela. [in a bright, bossy voice] Then nobody finds a lake of oil down there, said Ximeno. [gently] He told Canela he was sorry.
- S5780-7: [slowly, warmly] The water is not in one big puddle. It hides in all the little holes. Some rock can hold oil the same way.

### The wagon that would not roll (S5785, the-gusher-at-spindletop)

- S5785-1: [warmly] Fidelma found an old red wagon behind the shed, and one wheel would not turn. [in a clear, stubborn voice] There is a good wagon in there, said Fidelma.
- S5785-2: [calmly] She pushed the wheel with both hands, and it stayed stuck. She pulled the wagon, and it only dug a line in the grass.
- S5785-3: [amused] Her brother Declan called it junk, and even Dad said the rust had won. [calmly] Did Fidelma stop? She did not.
- S5785-4: [pause] [thoughtful] But pushing harder was not working, and she did not know wheels. [calmly] So she made an ad, a note for everybody, with a drawing of the wagon. Dad helped her tape it to the front fence.
- S5785-5: [calmly] For three days, people walked right past it. [surprised] On the fourth day, one person answered. It was old Mrs. Halloran from the corner, with a tiny can of oil. [in a dry, merry voice] I fixed sewing machines for forty years, said Mrs. Halloran.
- S5785-6: [calmly] Three drops went in. [a rusty squeak] The wheel squeaked and shivered, and then it spun. [delighted] That afternoon, Fidelma and Dad rolled Mrs. Halloran's groceries home in the wagon.
- S5785-7: [slowly, warmly] An ad is a note for everybody. When something is hard, keep on trying, and find somebody who can help.

### A ticket for the giraffe (S5790, builders-of-the-oil-years)

- S5790-1: [cheerful] At the school fair, Shreya had four tickets. Two would buy a mango ice pop for sure. [excited] One would buy a throw at the ring game, and the prize was a giant giraffe.
- S5790-2: [calmly] Her cousin Anil said the game was easy, so Shreya paid one ticket and threw fast. [disappointed] The ring bounced off.
- S5790-3: [cross] She pulled out another ticket at once. [pause] Then she stopped, with three tickets in her fist.
- S5790-4: [in a soft, careful voice] What could go right? I could win the giraffe, Shreya told herself. What could go wrong? I could miss again and get no ice pop. [calmly] So she bought the ice pop first, and one ticket was left.
- S5790-5: [thoughtful] Shreya asked the two things again. [in a soft, careful voice] Now only one ticket can go wrong, said Shreya, and the giraffe can still go right!
- S5790-6: [calmly] She took a slow breath and threw. The ring wobbled on the peg and fell off. [amused] Shreya shrugged and licked her ice pop, since she had known it could go wrong.
- S5790-7: [in a soft, careful voice] That giraffe would never fit in our car anyway, she told Anil.
- S5790-8: [slowly, warmly] Before you take a chance, ask two things. What could go right? What could go wrong?

### Seven empty buses (S5795, brave-on-the-bus)

- S5795-1: [warmly] Picture a girl named Marigold in Montgomery, when the bus law was unfair and thousands of people stayed off the buses. [calmly] Every morning she walked a long way to the laundry with Aunt Corinne.
- S5795-2: [tired] One cold morning her feet hurt before they were halfway. A bus rolled up beside them and opened its door. [calmly] Every seat inside was empty.
- S5795-3: [in a small, clear voice] One girl would not matter, said Marigold. Nobody would even see me. [gently] Aunt Corinne only looked at the bus until it rolled away.
- S5795-4: [pause] [curious] Marigold looked too. She could see right through the windows, from the front seat to the back. One girl in there would show like a lit window on a dark street.
- S5795-5: [thoughtful] Then Marigold saw a man at a shop door, counting the empty seats and shaking his head. [in a small, clear voice] The empty seats are how we say it, said Marigold. Everybody can see them!
- S5795-6: [cheerful] So she counted every empty bus out loud, like a game. [warmly] There were seven by the laundry door, and Aunt Corinne counted the last one with her.
- S5795-7: [slowly, warmly] When many people stop using something until it is fair, it is a boycott. Everybody could see how many people wanted a fair law.

### What is she like? (S5800, dr-kings-story)

- S5800-1: [cheerful] A new family moved in across the street, and Primrose ran to phone Grandma. [in a quick, breathy voice] There is a girl my size, said Primrose. She has two long braids and green boots!
- S5800-2: [in a warm, slow voice] That is how she looks, said Grandma. What is she like? [calmly] Primrose did not know, because she had only looked.
- S5800-3: [calmly] So she looked harder, from the window. The new girl stood in her yard and frowned at the sky. [in a quick, breathy voice] She is grumpy, Primrose told Grandma that evening.
- S5800-4: [pause] [surprised] The next morning it rained, and Primrose stood at the bus stop with Dad and no umbrella. The girl with the braids came over and held her umbrella over Primrose too.
- S5800-5: [calmly] Her name was Nuria, and she had frowned because rain was coming. [amused] Then she said that she had stepped on Primrose's chalk, and she was sorry.
- S5800-6: [delighted] After school, Primrose called Grandma again. [in a quick, breathy voice] I know what she is like now! said Primrose. She shares, and she tells the truth, and I could not see that from the window!
- S5800-7: [slowly, warmly] Your character is how you act and what you do. Nobody can see it by looking at your skin.

### The second day (S5805, ruby-goes-to-school)

- S5805-1: [gently] Federica's first day at her new school had been long. She got lost on the way to the lunchroom, and nobody learned her name. [worried] The next morning her stomach felt full of bees.
- S5805-2: [in a small, wobbly voice] Can I be scared and still go? Federica asked Papa at the gate. [in a deep, kind voice] You can, said Papa. [calmly] So Federica took a big breath and walked in.
- S5805-3: [calmly] Her plan was to wait for somebody to say hello. She waited by the coat hooks, and nobody did.
- S5805-4: [pause] [surprised] Then Federica saw a boy by the door who was even newer than she was. He held his lunch bag in both arms and looked at every door.
- S5805-5: [thoughtful] Federica knew that look, because yesterday it had been on her own face. [in a small, wobbly voice] Hello, I am Federica, she said. Are you looking for the lunchroom?
- S5805-6: [warmly] He was, and his name was Zubair. They walked there together, and Federica got lost only once. [in a small, wobbly voice] Do you want to play with us? she asked at recess. [amused] Us was only Federica so far.
- S5805-7: [slowly, warmly] Can you feel scared and still be brave? Yes, you can. Say hello and tell your name, and walk there together.

### The letter nobody answered (S5810, dr-hector-garcia)

- S5810-1: [calmly] The crossing by Emilio's building had no painted lines, and the cars never slowed down. [determined] So Emilio and Mama wrote to the city and asked for a safe place to cross the street.
- S5810-2: [calmly] Three weeks went by, and no answer came. Emilio wrote again in bigger letters, with a red crayon. [sadly] No answer came to that one, either.
- S5810-3: [in a quick, sure voice] They lost it, said Emilio. One letter is easy to lose!
- S5810-4: [pause] [curious] That Sunday the whole building ate together in the courtyard, at one long table. Emilio counted the heads around it. Every one of those people crossed that same street.
- S5810-5: [in a quick, sure voice] Will you all write one? asked Emilio. [calmly] He passed out paper between the rice and the beans. [amused] Grandpa Chuy wrote four pages. Baby Nena made one long purple scribble, because a picture can be a letter too.
- S5810-6: [delighted] Mama mailed twenty letters in one fat bundle. Two weeks later, a truck came with white paint. [warmly] Emilio held Mama's hand and crossed on the brand-new lines.
- S5810-7: [slowly, warmly] A leader may lose one letter. It is hard to lose hundreds of letters!

### A statue like a potato (S5815, two-memorials)

- S5815-1: [warmly] For thirty years, Mr. Bankole had fixed every bike on Plum Street for free. Now he had moved far away. [calmly] The neighbors wanted a memorial, so that nobody would forget him.
- S5815-2: [in a loud, happy voice] I will make a statue! said Violetta. [calmly] She worked all afternoon with a big lump of clay. [amused] When she was done, it looked like a potato with ears.
- S5815-3: [calmly] Her brother Fergal asked who it was. Even Violetta could not find Mr. Bankole anywhere in that potato.
- S5815-4: [pause] [thoughtful] Violetta sat on the front step beside her bike, which had a soft tire. Who would pump it up now that Mr. Bankole was gone?
- S5815-5: [in a loud, happy voice] That is it! said Violetta. It does not have to show his face. It has to tell what he did!
- S5815-6: [delighted] So the neighbors set a strong post at the corner, with a bike pump on a chain. [warmly] Children stopped there every day, and the big ones told the little ones whose pump it was.
- S5815-7: [amused] The clay potato went to live in the garden, where the snails liked it very much.
- S5815-8: [slowly, warmly] A memorial is a place or a thing that helps us remember somebody. A memorial can be small.

### The sound at the end (S1172, ending-sounds)

- S1172-1: [curious] Sam could hear the start of cat, cuh, but he could not hear the end. It went by too fast. [quickly] Cat, and it was gone.
- S1172-2: His dad told him to say it slowly. Sam said cat. [slowly, teasing] Slower, said his dad, like a snail.
- S1172-3: [very slowly] Caaat. There it was, a little tuh at the very end. His tongue tapped behind his teeth to make it.
- S1172-4: Then came bus. Busss. The last sound was sss, a hiss like a snake.
- S1172-5: [slowly, stressing the last sounds] Then dog, with guh at the end. After that came cup, and his lips popped on the puh at the very end.
- S1172-6: [slowly] Slowly, slowly, Sam said every word he could find in the kitchen. Pan ended in nnn, and fork ended in cuh, but noodles had nnn right at the start. [surprised] So the same sound could start one word and end another!
- S1172-7: [slowly, warmly] Say the word slowly. The last sound is the ending sound.

### Wesley and the hug (S4229, my-body-my-space)

- S4229-1: [cheerful] Wesley was so happy to see Gemma at school. [eagerly] He ran across the rug with his arms out wide for a big hug.
- S4229-2: [surprised] Gemma saw him coming fast, and she took a step back. [relieved] Wesley stopped just in time, with no bump.
- S4229-3: [calmly] Their teacher knelt beside them. [pause] [in a warm, gentle teacher's voice] Gemma has a space bubble all around her body, she said, just like you. Stretch your arms out wide, Wesley, and feel your own bubble.
- S4229-4: [curious] Wesley stretched out his arms, and Gemma stretched out hers, and their fingers did not even touch. [in a warm, gentle teacher's voice] Before you hug a friend, ask first, said their teacher.
- S4229-5: [gently] So Wesley asked, [in a small, eager voice, hopeful] can I give you a hug? [softly] Gemma shook her head. [in a small, clear voice] No thank you, she said.
- S4229-6: [quietly] Wesley let his arms drop down to his sides. [in a small, eager voice, softly] Okay, he said, [gently] and he did not hug her anyway. [brightening] He gave her a wave and a happy smile instead, and Gemma waved right back.
- S4229-7: [cheerful] At playtime, Gemma came over to Wesley. [in a small, clear voice, hopeful] Can I hold your hand? she asked. [in a small, eager voice, delighted] Yes, please! said Wesley, [warmly] and they walked slowly to the blocks, hand in hand.
- S4229-8: [slowly, warmly] Your space bubble is all around your body. Ask before a hug, and a no thank you is okay.

### The best color (S4233, like-and-can-do)

- S4233-1: [warmly] Gemma was drawing a big round sun with her red crayon, the color she liked best.
- S4233-2: [calmly] Beside her, Wesley was building with blocks. [eagerly] Gemma picked a red block from his pile and held it out. [in a small, clear voice, proudly] Here, Wesley, use red, she said, because red is the best color!
- S4233-3: [gently] But Wesley shook his head. [in a small, eager voice] I like blue best, he said, [calmly] and he put a blue block on top.
- S4233-4: [puzzled] Gemma looked down at the red block in her hand. [pause] How could red not be the best?
- S4233-5: [calmly] Their teacher sat down beside them. [in a warm, gentle teacher's voice] Your favorite is the one you like best, she said. Red is Gemma's favorite color, and blue is Wesley's. Friends can like different things best, and that is okay.
- S4233-6: [thoughtful] Gemma thought about that, and she put the red block back on the pile. [in a small, eager voice, proudly] Look, said Wesley, I can build a tall tower! [in a small, clear voice, proudly] Look, said Gemma, I can draw a big round sun!
- S4233-7: [cheerful] So Wesley built his tower tall and blue. [delighted] Gemma held her big red sun up behind it, and now the sun shone over the tower.
- S4233-8: [slowly, warmly] Your favorite is the one you like best. Friends can like different things, and friends can do different things.

### The yellow coat (S4237, try-again)

- S4237-1: [eagerly] Dad had raked red and yellow leaves into a big pile, and Heidi wanted to jump in.
- S4237-2: [calmly] First she needed her coat. [a zipper clicking together] Dad clicked the zipper together at the bottom. [in a small, bright voice, proudly] I do the rest! said Heidi.
- S4237-3: [straining] She pulled the zipper up, and the whole coat came up with it. [frustrated] She pulled harder, and still it would not zip.
- S4237-4: [sadly] A tear rolled out, and Heidi felt sad. [softly] Dad knelt down beside her and waited. [pause] [in a low, kind voice] That is okay, he said. Zippers are hard.
- S4237-5: [slowly] So Heidi took a slow breath, in and out. [sighs] She tried again, and up came the coat again.
- S4237-6: [in a small, bright voice, quietly] Can you help me, please? she asked. [in a low, kind voice] Yes, said Dad, [calmly] and he kept his hands on his knees. [in a low, kind voice] Try another way, he said. Hold the bottom of the zipper still, and pull up slowly.
- S4237-7: [carefully] Heidi held the bottom still with one hand. [slowly] With the other she pulled up slowly, [a zipper zipping up] and zip, up it went to the top!
- S4237-8: [in a low, kind voice, proudly] You asked, and you tried a new way, said Dad. [joyful] He opened the door, and out they went. Heidi jumped, [dry leaves crunching] and leaves crunched around her.
- S4237-9: [slowly, warmly] When something is hard, take a slow breath. Then try again, try another way, or ask for help.

### First the turtle (S4241, one-thing-at-a-time)

- S4241-1: [calmly] Enzo was coloring a picture of a big green turtle for Grandma. [warmly] The shell was done, and the legs were still white.
- S4241-2: [a ball thumping on the floor] Thump! [playful] His dog dropped a ball beside his chair and wagged her tail.
- S4241-3: [cheerful] So Enzo rolled the ball. [playful] Then he colored one leg, rolled the ball again, and colored a little bit more. [sighs] The turtle did not get done.
- S4241-4: [calmly] Grandma looked up from her book. [in a soft, slow voice] You are doing two things at once, she said. [pause] What could you do first?
- S4241-5: [thoughtful] Enzo looked at the ball, and then at his turtle. [in a small, quick voice, sure] First I color, he said, then I play with the ball!
- S4241-6: [gently] He put the ball in the toy box for now. [softly] His dog lay down beside the box, with her chin on her paws, to wait.
- S4241-7: [quietly] Enzo thought about the ball once, and he looked back at his picture. [delighted] He colored the last leg, and his turtle was done!
- S4241-8: [in a soft, slow voice, proudly] You stayed with your picture until it was done, said Grandma. [joyful] Then Enzo took the ball out of the box, and he and his dog played and played.
- S4241-9: [slowly, warmly] Do one thing at a time, and stay with it until it is done. First this, then that.

### Spin, spin, stop (S4245, my-space-your-space)

- S4245-1: [in a small, husky voice, eager] Can we hold hands and spin? Jonah asked at playtime. [in a small, lively voice, happy] Yes! said Anjali, [cheerful] and they spun around and around, laughing. [playful] The trees went by, and their teacher on her bench went by.
- S4245-2: [uneasy] Then Jonah's tummy felt funny. [in a small, husky voice, firmly] Stop! he said, [softly] but he was still laughing a little.
- S4245-3: [wistful] Anjali wanted one more spin. [steady] But when a friend says stop, you stop right away, her teacher always said. [gently] So Anjali slowed down until they stood still. Then she let go of his hands.
- S4245-4: [calmly] Jonah sat down on the grass beside his ball until his tummy felt better. [thoughtful] Anjali reached out to pull him up, and then she pulled her hand back.
- S4245-5: [in a small, lively voice, quietly] Ask first, she told herself. [in a small, lively voice, hopeful] Can I hold your hand? she asked. [pause] [slowly] Then she did the hard part, and waited for the answer.
- S4245-6: [thoughtful] Jonah thought about it. [in a small, husky voice, kindly] No thank you, he said, I want both hands for my ball.
- S4245-7: [in a small, lively voice, warmly] Okay, said Anjali. [gently] She did not grab his hand anyway. She sat down beside him instead, with a little space in between.
- S4245-8: [playful] Jonah rolled his ball to her, and Anjali rolled it back. [happy] Soon they were laughing again.
- S4245-9: [slowly, warmly] Ask first, wait for the answer, and stop when a friend says stop.

### Jonah and the laces (S4249, i-can-not-yet)

- S4249-1: [proud] Jonah set the last block on top of his tall tower. [in a small, husky voice, proudly] I can do it! he said.
- S4249-2: [cheerful] Then it was time to go outside, and Anjali already had her kite. [calmly] Jonah sat down to tie his shoes.
- S4249-3: [carefully] He made a loop, and the laces came undone. [sighs] He made another loop, and they came undone again.
- S4249-4: [sadly] Jonah's shoulders dropped. [in a small, husky voice, glum] I can not do it, he said.
- S4249-5: [calmly] His teacher sat down on the floor beside him. [pause] [in a warm, calm teacher's voice] You can not do it yet, she said, and I am still learning too, like whistling.
- S4249-6: [playful] She made a tiny hole with her lips, [a soft puff of air] and only air came out. [giggles] Jonah giggled. [in a small, husky voice, hopeful] Can you help me, please? he asked.
- S4249-7: [in a warm, calm teacher's voice] You do not have to do it all by yourself, said his teacher. Cross the laces, tuck one under, and pull them tight.
- S4249-8: [carefully] Jonah crossed, tucked and pulled. [delighted] The cross stayed tight! [warmly] Then his teacher tied the bow slowly, so he could watch.
- S4249-9: [in a small, husky voice, cheerful] Not yet, Jonah told his shoes, I am still learning! [joyful] He got his ball and ran outside to bounce it under Anjali's kite.
- S4249-10: [slowly, warmly] A strength is something you can do well. Not yet means you are still learning, and you can ask for help.

### Plunk! (S4253, when-it-is-hard)

- S4253-1: [cheerful] Mom set a red bucket on the grass and handed Simone a ball. [in a warm, easy voice] Can you toss it in? she asked.
- S4253-2: [uneasy] Simone had never tried that before. [nervously] She felt a little worried, and her mouth went wiggly. [in a warm, easy voice, gently] Trying something new can feel that way, said Mom, and that is okay.
- S4253-3: [hopeful] Simone threw the ball, and it dropped in the grass in front of the bucket. [sighs] She got the ball and threw again the same way, and it dropped short again.
- S4253-4: [frustrated] Her eyebrows squeezed down. [in a small, careful voice, loudly] I feel frustrated! she said. [in a small, careful voice, slowly] One, two, three, four, five, she counted slowly, [calm] until she felt calm again.
- S4253-5: [calmly] Mom waited. [pause] [in a warm, easy voice, curious] What else could you try? she asked.
- S4253-6: [thoughtful] Simone picked up the ball and looked at the bucket, a little too far away. [slowly] Then she took one big step closer.
- S4253-7: [hopeful] She threw the ball, [a ball plunking into a bucket] and plunk! [delighted] In it went.
- S4253-8: [in a warm, easy voice, proudly] You kept trying, and you tried another way, said Mom. [joyful] Simone ran to get the ball, because she wanted to do it again.
- S4253-9: [slowly, warmly] When something is hard, you can count to five, try again, or try another way.

### The last crayon (S4257, stay-with-it)

- S4257-1: [calmly] Before supper, it was time to clean up a rug covered with blocks, books and crayons. [sighs] Curtis looked at it all and flopped down.
- S4257-2: [in a small, sturdy voice, glum] It is too much! he said. [in a deep, gentle voice] It is a big job, said his uncle, so go one step at a time. [pause] What comes first?
- S4257-3: [in a small, sturdy voice, thoughtful] First the blocks, said Curtis. [steady] He dropped one block in the toy box, [a wooden block clunking into a box] clunk, and then the next, until the blocks were done.
- S4257-4: [calmly] Next came the books. [playful] He was stacking them when his sister called, [in a tiny, sing-song voice] come play with me! [in a small, sturdy voice, firmly] First I finish cleaning up, he called back, and then I can play.
- S4257-5: [a truck horn honking] Honk! [eagerly] A big truck went by, and Curtis ran to the window to look. [calmly] Then he came back to his job.
- S4257-6: [steady] Last came the crayons. [calmly] He picked them up one at a time, and then he looked to see what was left. [curious] Just one, under the chair!
- S4257-7: [satisfied] He put the last crayon in the box. [in a deep, gentle voice, proudly] You stayed with your job until the end, said his uncle. [joyful] Curtis ran off to play with his sister.
- S4257-8: [slowly, warmly] Stay with one thing until it is done. Go one step at a time, and come back when something pulls you away.

### The digger book (S4261, clean-up-time)

- S4261-1: [warmly] Hamish loved the book with the big yellow digger on the front. [eagerly] At school, he went straight to the shelf to get it.
- S4261-2: [puzzled] The digger book was not there. [slowly] He looked along the whole shelf, and then he looked again.
- S4261-3: [softly] His lip began to wobble, and his teacher knelt down beside him. [pause] [in a calm, friendly voice] Where did you read it last? his teacher asked.
- S4261-4: [thoughtful] Hamish thought hard. [in a small, husky voice, brightening] By the blocks! he said, [eagerly] and he hurried over to look.
- S4261-5: [delighted] There lay the digger book, flat on the floor by the box of blocks. [in a small, husky voice, surprised] I left it here! said Hamish.
- S4261-6: [in a calm, friendly voice] Books go back on the shelf when we are done, said his teacher. Then everyone can find them.
- S4261-7: [calmly] So Hamish read his book, turning each page gently. [in a calm, friendly voice, calling] Clean-up time! called his teacher. [steady] Hamish slid the book back into its place on the shelf, [a book thumping softly onto a wooden shelf] thump. His friends put the blocks in the box.
- S4261-8: [cheerful] After snack, a girl went to the shelf. [warmly] She found the digger book right away, and Hamish smiled.
- S4261-9: [slowly, warmly] When we are done, we put our things back where they go, so everyone can use them.

### The heavy watering can (S4265, classroom-helpers)

- S4265-1: [warmly] Every morning, Tallulah looked at the helper chart. [hopeful] She wanted to be the line leader and walk first in the line.
- S4265-2: [calmly] But today her picture was beside the watering can. [in a bright, kind voice] You are our plant helper, said her teacher.
- S4265-3: [softly] Tallulah's shoulders dropped. [in a small, clear voice, glum] I want to be the line leader, she said. [in a bright, kind voice, gently] The jobs change, so everyone gets a turn, said her teacher. Today the plant needs you.
- S4265-4: [calmly] So Tallulah went to get the watering can. It was full, and it was heavy. [straining] She pulled with both hands, [water sloshing in a can] and water sloshed onto her shoe.
- S4265-5: [calmly] Her teacher waited close by. [pause] [in a small, clear voice] Can you help me, please? asked Tallulah. [in a bright, kind voice] Yes, said her teacher, and she held the bottom of the can.
- S4265-6: [steady] Together they tipped it. [water glugging out of a watering can] Glug, glug, glug went the water, down to the thirsty plant.
- S4265-7: [in a bright, kind voice, proudly] You did a job for our whole class, said her teacher, and Tallulah stood up tall.
- S4265-8: [cheerful] The next morning, the jobs had changed, and a boy was the plant helper. [delighted] Tallulah was the line leader! [proudly] She walked first in the line, all the way to the door.
- S4265-9: [slowly, warmly] A helper job is something you do for our class. Everyone gets a turn, and a grown-up helps.

### The paper passer (S4269, our-classroom-jobs)

- S4269-1: [warmly] This week, Henrik was the paper passer. The job chart had his clothespin right beside that job.
- S4269-2: [eagerly] At drawing time, he hurried to his table and picked a green crayon for a crocodile.
- S4269-3: [puzzled] Then he looked down, and he had no paper. [surprised] Nobody had paper! [slowly] His friends all sat holding their crayons and waiting.
- S4269-4: [in a small, bright voice, puzzled] Why is nobody drawing? asked Henrik. [quietly] His teacher did not say a word. [pause] She just looked at the job chart, and then at him.
- S4269-5: [slowly] Henrik looked up at the job chart too. [in a small, bright voice, gasping] Oops! he said. I am the paper passer!
- S4269-6: [lively] He jumped up and got the stack of paper. [steady] A friend helped him carry it, [sheets of paper swishing onto a table] and swish, swish, he set one sheet at every place.
- S4269-7: [in happy children's voices, calling] Thank you, Henrik! called his friends, [cheerful] and crayons began to scratch all over the room. [in a soft, smiling voice] Your friends count on you, said his teacher. You forgot, you said oops, and you did your job.
- S4269-8: [calmly] The next week, the jobs changed. [warmly] Henrik was the light helper, and a new paper passer set a sheet in front of him.
- S4269-9: [slowly, warmly] A classroom job is a way to help our class. Friends count on you, so do your job, and everyone gets a turn.

### The slippery leaf (S4273, take-care-of-things)

- S4273-1: [warmly] Octavia was making a paper tree. [calmly] She had a brown trunk on her page and a pile of green paper leaves.
- S4273-2: [playful] She squeezed the glue bottle hard, and out came a big white puddle. [in a small, sure voice] Lots of glue will hold it tight, she said.
- S4273-3: [calmly] She pressed a leaf on top. [puzzled] It slid one way and then the other, and it would not stay put.
- S4273-4: [calmly] Her teacher sat down beside her and watched. [pause] [in a slow, kind voice] Glue works best with just a dot, he said. A dot, not a lot.
- S4273-5: [carefully] So Octavia squeezed out one small dot and pressed a new leaf on it. [delighted] This leaf did not slide at all!
- S4273-6: [playful] Dot, leaf, dot, leaf, she went, until her tree was green all over.
- S4273-7: [proudly] Nobody had to tell her what came next. [steady] She checked the floor and found one last leaf by her shoe, and she gave it a dot too.
- S4273-8: [steady] Then she snapped the lid back on the glue, [a plastic lid clicking shut] click. [calmly] She set the bottle in the bin with the glue picture on it. [in a slow, kind voice, proudly] You did that all by yourself, said her teacher.
- S4273-9: [slowly, warmly] Use each thing the right way, take care of it, and put it back where it goes, all by yourself.

### The deep hole (S4277, play-beside-play-with)

- S4277-1: [warmly] Vikram was digging a deep hole at the sand table. [calmly] His friend Saskia came over with a yellow cup.
- S4277-2: [in a small, eager voice] Dig with me! said Vikram. [gently] But Saskia shook her head. [playful] She packed her cup full of sand and tipped it over, pat, pat.
- S4277-3: [softly] Vikram frowned down at his hole. [in a small, eager voice, glum] Saskia does not want to play with me, he told his teacher.
- S4277-4: [calmly] His teacher knelt down by the sand table. [pause] [in a warm, easy voice] Look, she said. Saskia is playing right beside you, and that is a good way to play.
- S4277-5: [curious] Vikram looked. A row of little sand cakes sat by Saskia's cup. [in a small, eager voice, kindly] I like your cakes, he said, [warmly] and Saskia smiled.
- S4277-6: [in a small, eager voice, proudly] Look at mine, said Vikram. I made a deep hole! [playful] Saskia poked a finger all the way down into it. [in a tiny, light voice, amazed] So deep! she said.
- S4277-7: [in a small, eager voice, hopeful] Can I have a turn with your cup, please? asked Vikram. [cheerful] Saskia gave him the cup, and he gave her his blue shovel.
- S4277-8: [in a warm, easy voice] Now you are playing with each other, said his teacher. [happily] Vikram made a cake and Saskia dug, and the cool sand ran through their fingers.
- S4277-9: [slowly, warmly] You can play beside a friend, or play with a friend. Both are good ways to play!

### A day without Ferris (S4281, my-friends)

- S4281-1: [warmly] Every morning, Delphine played trains with Ferris. He was the friend she liked to play with most.
- S4281-2: [softly] But today Ferris was not at school. [slowly] Delphine stood by the train track with the red engine in her hand, and she waited.
- S4281-3: [sadly] She waited some more, and still no Ferris came. Her chin began to shake.
- S4281-4: [gently] Her teacher bent down beside her. [pause] [in a deep, soft voice] Ferris is at home today, said her teacher. You can play with another friend, and it starts with hi.
- S4281-5: [curious] Delphine looked around the room. A girl named Zinnia was watching the trains.
- S4281-6: [shyly] Delphine gave a little wave. [in a small, soft voice] Hi, she said, [gently] and she held out the red engine to show her. [in a small, soft voice, hopeful] Do you want to play?
- S4281-7: [in a tiny, chirpy voice, delighted] Yes! said Zinnia, [warmly] with a great big smile. [a toy train chugging along a wooden track] Choo, choo! went the red engine, around and around the track.
- S4281-8: [calmly] At going-home time, Delphine waved again. [in a small, soft voice, calling] Bye, Zinnia! she called, [warmly] and Zinnia waved back. [joyful] The next morning Ferris came back, and all three friends played trains.
- S4281-9: [slowly, warmly] A friend is someone you like to play with. Say hi, and be kind to every friend.

### The tiger puzzle (S4285, keep-a-friend)

- S4285-1: [warmly] Juniper and Clement played together again and again. [cheerful] Today they were making the big tiger puzzle on the floor.
- S4285-2: [playful] Clement always liked to put in the last piece.
- S4285-3: [calmly] Juniper stood up to get her water bottle, and her foot bumped the puzzle. [puzzle pieces clattering across a floor] Clatter! [dismayed] Half of the tiger came apart.
- S4285-4: [in a small, gruff voice, upset] You broke it! said Clement, and he turned his back. [in a small, quick voice, hurt] I did not mean to! said Juniper. [quietly] But Clement did not turn around.
- S4285-5: [calmly] Their teacher sat down on the floor and waited a little while. [pause] [in a gentle, steady voice] It was an accident, she said. What can a friend say after a mistake?
- S4285-6: [softly] Juniper sat down beside Clement. [in a small, quick voice, gently] I am sorry I broke the puzzle, she said. Can I help you fix it?
- S4285-7: [slowly] Clement turned around. [in a small, gruff voice, softly] Thank you for saying sorry, he said. Let's fix it! [steady] They put the tiger back together, piece by piece, taking turns.
- S4285-8: [calmly] Soon only the tip of the tail was left. Juniper held it out to Clement, because he liked the last piece best. [delighted] He grinned and pressed it in, [a puzzle piece clicking into place] click. [in a small, gruff voice, hopeful] Want to play again tomorrow? he asked.
- S4285-9: [slowly, warmly] A friend is someone you play with again and again. Be kind, say sorry, and make up, so you stay friends.

### Step, step, step (S4289, rules-at-school)

- S4289-1: [warmly] It was nearly snack time, and Xavier's tummy was rumbling. [lively] In through the door he ran.
- S4289-2: [shoes slapping quickly across a floor] Slap, slap, slap went his shoes across the floor. [surprised] A girl with a stack of cups stepped out of his way.
- S4289-3: [in a clear, kind voice, calling] Walking feet, Xavier! called his teacher. [calmly] Xavier stopped. [playful] But his legs still wanted to run, and his knees went bounce, bounce.
- S4289-4: [calmly] His teacher knelt down beside him. [pause] [in a clear, kind voice, gently] Everyone forgets sometimes, she said. Now breathe in slowly with me, all the way in, and breathe out.
- S4289-5: [slowly] In went the air, and out it went. [exhales] Xavier's knees grew still.
- S4289-6: [in a clear, kind voice] Walking feet keep us safe, said his teacher. Can you fix it? [calmly] Xavier nodded and went back to the door.
- S4289-7: [steady] This time he walked, step, step, step, all the way in. [calmly] He hung his coat on its hook. Then he washed his hands with water and soap, and he rubbed, rinsed and dried them.
- S4289-8: [cheerful] At last it was snack time. [in a clear, kind voice, proudly] You stopped, and you fixed it, said his teacher, [warmly] and Xavier sat down with his friends.
- S4289-9: [slowly, warmly] Rules help us stay safe at school. When you forget, a grown-up reminds you, and you can stop and fix it.

### Happy hands (S4293, remember-the-rules)

- S4293-1: [warmly] Dmitri had big, happy hands. [playful] When he was glad, his hands were glad too, and they moved fast.
- S4293-2: [cheerful] This morning Ophelia stacked three paper cups. [in a small, breathy voice, gleeful] Yay! said Dmitri, and he gave her a high five, [two hands smacking together] smack! [in a light, clear voice, wincing] Ow, said Ophelia, shaking her fingers.
- S4293-3: [in a low, warm voice] Gentle hands, Dmitri, said his teacher, pointing to the rules picture. Gentle hands keep our friends safe.
- S4293-4: [softly] Dmitri's face felt hot, and he looked at his shoes. [pause] [in a low, warm voice, kindly] A reminder does not mean you are bad, said his teacher. It just helps. Next time, stop and think.
- S4293-5: [calmly] After lunch, Ophelia built a cup tower as tall as her chin, by her pile of cups. [in a light, clear voice, calling] Look! she called.
- S4293-6: [eagerly] Dmitri's hand shot out to grab the top cup. [slowly] Then he pulled it back. [in a small, breathy voice, whispering] Stop and think, he whispered, gentle hands.
- S4293-7: [in a small, breathy voice, softly] Can I put one on? he asked. [in a light, clear voice, brightly] Yes! said Ophelia. [carefully] He took a cup from her pile and set it on top, softly. [hushed] The tower wobbled, and it stood.
- S4293-8: [in a low, warm voice, proudly] You remembered the rule yourself, said his teacher. [warmly] Dmitri held up his hand, and Ophelia gave him a high five as soft as a feather.
- S4293-9: [slowly, warmly] Stop and think, and remember the rule yourself. A reminder from a grown-up helps too.

### Someone small (S4297, i-like-books)

- S4297-1: [warmly] Ambrose had a new book about a big red barn. [lively] He turned the pages fast, [pages flipping quickly] flip, flip, flip.
- S4297-2: [in a little, piping voice, proudly] The end! he said.
- S4297-3: [calmly] He shut it, and Dad sat down beside him. [pause] [in a deep, gentle voice] When we like a book, we look closely at its pictures, said Dad. [in a deep, gentle voice, playful] Someone small is hiding in this one.
- S4297-4: [curious] Ambrose opened the book again and looked closely. [slowly] Something with two round ears peeked out from behind the hay. [in a little, piping voice, delighted] A mouse! said Ambrose.
- S4297-5: [calmly] Dad turned the page. [in a deep, gentle voice, puzzled] Now I cannot find the mouse, he said. [brightly] Ambrose found it in the hen's nest, and he pointed to it so Dad could see.
- S4297-6: [warmly] Now Dad saw it too. [in a deep, gentle voice] The words tell the story, he said, and we can point to them.
- S4297-7: [softly] So Ambrose pointed to the words, and he listened. [in a deep, gentle voice, reading aloud] The little mouse is looking for a soft, warm bed, read Dad.
- S4297-8: [calmly] Dad read all the way to the last page. [in a deep, gentle voice, reading aloud] The end, he read. [warmly] Ambrose held the book wide open. [in a little, piping voice, hopeful] Can you read it again? he asked.
- S4297-9: [cheerful] So Dad read it again, and Ambrose found the mouse on every page.
- S4297-10: [slowly, warmly] Books are fun! Look closely at the pictures, point to the words, listen to the story, and ask about it.

### You pick (S4302, pick-a-book)

- S4302-1: [warmly] Grandpa sat at the table writing his shopping list, [a pencil scratching on paper] scritch, scratch. [in a slow, rumbly voice] You pick a book, Dorothy, he said.
- S4302-2: [playful] Three books lay in a pile on the rug, and Dorothy took the top one without a look.
- S4302-3: [calmly] She opened it and saw trucks, trucks and more trucks. [flatly] Dorothy did not love trucks. [in a light, lively voice, glum] This book is not for me, she said.
- S4302-4: [calmly] Grandpa looked up. [pause] [in a slow, rumbly voice, kindly] Look at the picture on each cover, he said, and pick a book about something you love.
- S4302-5: [curious] Dorothy spread the books out. [slowly] One cover showed the sea, and one showed a brown dog. [delighted] Dorothy loved dogs!
- S4302-6: [in a light, lively voice, happily] The dog book! she said. [warmly] Grandpa read her its title, and she talked about every dog on every page.
- S4302-7: [calmly] Soon Grandpa's list was done. [playful] Dorothy was not done with her dogs.
- S4302-8: [cheerful] Back at the first page, she told him the whole story in her own words, woof and all.
- S4302-9: [in a slow, rumbly voice, curious] What will you pick next? asked Grandpa. [playful] Dorothy picked his shopping list! [in a slow, rumbly voice, warmly] A list has words to read too, said Grandpa, [calmly] and he read it to her.
- S4302-10: [slowly, warmly] Pick a book you love, and stay with it a little longer. You can tell it in your own words.

### Which pillow? (S4307, book-told-us)

- S4307-1: [warmly] Mom read Olga a little book about animal babies. [calmly] Olga hugged her four soft toys.
- S4307-2: [calmly] After the book, Mom laid two pillows on the rug. [in a soft, clear voice, playful] This one is for babies that hatched from an egg, she said. That one is for babies that drink their mother's milk.
- S4307-3: [curious] Olga turned her toy duckling all around. [slowly] It was yellow and fuzzy, and no egg showed anywhere.
- S4307-4: [in a soft, clear voice, kindly] Looking cannot tell you, said Mom. [pause] [in a soft, clear voice] What did the book tell us about a duckling?
- S4307-5: [thoughtful] Olga thought back. [in a small, chirpy voice, delighted] The book told us it hatched from an egg, she said, and so did the chick! [brightly] Both toys went on the first pillow.
- S4307-6: [calmly] Next came her spotted calf, and Olga did not remember. [in a small, chirpy voice, hopeful] What did the book say about a calf? she asked. Please read that part again!
- S4307-7: [calmly] Mom found the page. [in a soft, clear voice, reading aloud] A calf drinks its mother's milk, she read, and a puppy does too.
- S4307-8: [in a small, chirpy voice, happily] Milk! said Olga. [warmly] She set the calf and the puppy on the other pillow, nose to nose.
- S4307-9: [cheerful] Now every baby had its place, and Olga told Mom about each one.
- S4307-10: [slowly, warmly] A book can teach us. When we listen to its words, we can tell about an animal and sort it into a group.

### Flap, flap (S4312, learn-from-a-book)

- S4312-1: [warmly] At rest time, Valentina was not sleepy. [calmly] Her aunt read her a book about a robin and a little brown bat. [playful] Then Valentina wanted to be the bat.
- S4312-2: [lively] She held her blanket out wide for wings, [a blanket flapping] flap, flap. [calmly] Next she piled up pillows. [in a bright, bouncy voice, proudly] This is my nest for my eggs, she said.
- S4312-3: [calmly] Her aunt opened the book. [pause] [in a smooth, low voice] It told us a robin lays eggs in a nest, she said. [in a smooth, low voice, playful] Are you a robin?
- S4312-4: [in a bright, bouncy voice, firmly] I am the bat! said Valentina. [slowly] Then her wings dropped, and she thought. [in a bright, bouncy voice, surprised] A bat's baby is born and drinks its mother's milk, she said, so no eggs!
- S4312-5: [in a smooth, low voice, warmly] Birds hatch from eggs, said her aunt, so a bat is not a bird. What else is different?
- S4312-6: [in a bright, bouncy voice] A robin has feathers and a bat has fur, said Valentina, soft fur like a dog's.
- S4312-7: [in a smooth, low voice] And a robin looks for worms in the day, said her aunt. [in a bright, bouncy voice, excited] My bat sleeps in the day, said Valentina, and flies at night to catch bugs!
- S4312-8: [playful] It was the middle of the day, so Valentina curled up under her blanket. [in a bright, bouncy voice, whispering] Shh, this bat is sleeping, she whispered.
- S4312-9: [slowly, warmly] A book can tell us about real animals, and how they are the same and different.

### Was there a rocket? (S4317, draw-about-the-story)

- S4317-1: [warmly] Grandma read Kazuo a story about a frog. [in a soft, crinkly voice, reading aloud] The frog hopped up a hill, she read, and at the top it saw the moon.
- S4317-2: [in a soft, crinkly voice, cheerful] Now let's draw about the story, said Grandma. [calmly] She set out paper and fat crayons.
- S4317-3: [lively] Kazuo drew a big red rocket with fire shooting out, [a rocket whooshing] whoosh. [playful] He always drew rockets.
- S4317-4: [calmly] Grandma smiled at it. [pause] [in a soft, crinkly voice, kindly] That is a fine rocket, she said, but was a rocket in our story?
- S4317-5: [playful] Kazuo laughed and shook his head. [in a small, husky voice, giggling] No rocket! he said.
- S4317-6: [in a soft, crinkly voice, curious] What will you draw about the story? asked Grandma. [in a soft, crinkly voice] You can draw who was in it, or the part you liked best.
- S4317-7: [thoughtful] Kazuo liked the end best. [brightly] So he took new paper and drew a green frog, a brown hill and a round yellow moon.
- S4317-8: [warmly] His frog came out wobbly, with a big smile. [in a soft, crinkly voice] Tell me about it, said Grandma.
- S4317-9: [in a small, husky voice, proudly] The frog got to the top, said Kazuo, and it saw the moon!
- S4317-10: [calmly] Grandma held his drawing beside the last page of the book. [in a soft, crinkly voice, warmly] That is just how our story ended, she said.
- S4317-11: [slowly, warmly] After a story, we can draw about it. We can draw who was in it, what happened, or the part we liked best.

### Two orange circles (S4322, draw-and-write-story)

- S4322-1: [warmly] Whitney and Dad read a story about a pig. [calmly] The pig lost her ball in the dark and found it when the sun came up.
- S4322-2: [cheerful] Then Whitney drew the part she liked best. [lively] With her orange crayon she drew the pig, the ball and the sun.
- S4322-3: [calmly] Dad looked at her two big circles. [in a deep, easy voice, curious] Which one is the ball, he asked, and which is the sun?
- S4322-4: [slowly] Whitney looked too. [puzzled] Both circles were round and orange, and even she had to think.
- S4322-5: [pause] [in a deep, easy voice, kindly] We can write about a story too, said Dad. Say ball slowly, and listen for the sound that comes first.
- S4322-6: [in a high, sunny voice, slowly] Ball. Buh! said Whitney. [in a high, sunny voice, delighted] B says buh! [brightly] She wrote the letter B beside the ball.
- S4322-7: [calmly] Next came the sun. [in a high, sunny voice, happily] Sss comes first, and S says sss! she said, [calmly] and she wrote the letter S beside it.
- S4322-8: [in a high, sunny voice, eager] I want a word for the pig too, said Whitney. [warmly] So Dad wrote pig on a card, and she copied it letter by letter.
- S4322-9: [proudly] Now her page had a drawing and writing. [calmly] Whitney pointed along it. [in a high, sunny voice, proudly] Ball, sun, pig! she said.
- S4322-10: [slowly, warmly] After a story, we can draw a part of it, and we can write about it too. A grown-up can help.

### What should we say? (S4327, write-together)

- S4327-1: [warmly] After a firefighter showed Wolfgang's class her big red truck, they all sat on the rug.
- S4327-2: [in a warm, steady voice, cheerful] Let's write her a thank-you note, said his teacher. You say the words, and I will write them. [in a warm, steady voice, curious] What should we say?
- S4327-3: [in a small, sweet voice] Thank you for coming! said one girl, [calmly] and the teacher wrote it down. [playful] Her marker went [a marker squeaking on paper] squeak, squeak.
- S4327-4: [lively] Wolfgang shot his hand up. [in a little, eager voice, excited] I have a new puppy! he said.
- S4327-5: [calmly] His teacher smiled. [pause] [in a warm, steady voice, kindly] That is happy news, she said, and I want to hear it at snack time. But what can we thank the firefighter for?
- S4327-6: [thoughtful] Wolfgang thought about the long hose, and the shiny hat she had let him try on.
- S4327-7: [in a little, eager voice, brightly] Thank you for letting me try your hat! he said. [in a warm, steady voice, pleased] That idea fits our note, said his teacher, [calmly] and she wrote his words down.
- S4327-8: [cheerful] At going-home time, Wolfgang pulled Dad over to the note.
- S4327-9: [in a little, eager voice, proudly] This is our note, said Wolfgang. It says thank you for coming, and thank you for the hat. That part was my idea!
- S4327-10: [slowly, warmly] We can write together. A grown-up writes the words we say, and each of us gives an idea that fits. Then we tell what it means.

### The rainy day book (S4332, our-class-book)

- S4332-1: [warmly] Paloma's class was making a book about rainy days, and every child got one page.
- S4332-2: [in a gentle, sure voice, curious] What do you do on a rainy day? asked her teacher. [in a light, quiet voice, happily] I jump in puddles! said Paloma. [calmly] Her teacher wrote those words on her page, and Paloma drew the picture.
- S4332-3: [calmly] On Friday, the families came to hear the book. [softly] Paloma peeked at her page, with its big blue loops, and her tummy felt fluttery.
- S4332-4: [in a light, quiet voice, worried] My puddles look like scribbles, she whispered. What if nobody knows what they are?
- S4332-5: [pause] [in a gentle, sure voice, kindly] Then you can tell them what it means, said her teacher. It is your page.
- S4332-6: [slowly] When her page came, Paloma stood up. [in a light, quiet voice, bravely] This is me in my yellow boots, she said. These are the puddles, and the words say, I jump in puddles!
- S4332-7: [in a big, jolly voice] Splash! said a grandpa. [in a small, friendly voice] I like your big puddles, said the boy beside her, [warmly] and Paloma smiled.
- S4332-8: [cheerful] After the last page, the class clapped. [calmly] Then they put the book on a shelf in the class library.
- S4332-9: [warmly] That weekend, Paloma borrowed the book from the class library and showed Mom her page again.
- S4332-10: [slowly, warmly] We can make a book together. Then we share it and celebrate it, and we tell what our pages mean.

### Even better (S4337, make-it-better)

- S4337-1: [warmly] Yoshi's class drew a picture of the big, round pumpkin from their garden. [calmly] Under the picture, their teacher wrote the words they said.
- S4337-2: [calmly] The next morning, she hung it up. [in a calm, kind voice, cheerful] Let's look again, she said, and make it better.
- S4337-3: [slowly] Yoshi frowned and stood in front of it with his arms out. [in a small, firm voice, upset] But it is good! he said.
- S4337-4: [pause] [in a calm, kind voice, gently] It is good, said his teacher, and a good thing can get even better. [in a calm, kind voice, curious] What can we add?
- S4337-5: [thoughtful] Yoshi looked at the real pumpkin by the window. [in a small, firm voice, surprised] A stem! he said. Ours needs a stem!
- S4337-6: [warmly] His teacher gave him the green crayon, and he added one. [in a calm, kind voice] What can we take out? she asked.
- S4337-7: [calmly] A girl pointed to a boat beside the pumpkin. [in a tiny, clear voice] No boats in a garden! she said, [calmly] and the teacher taped paper over it.
- S4337-8: [calmly] Last, the teacher read out the words. [in a calm, kind voice, reading aloud] Our pumpkin is red, she read. [in a calm, kind voice, curious] What can we change?
- S4337-9: [in a small, firm voice, eager] It is not red, said Yoshi, it is orange! [calmly] So she crossed out red, and above it she wrote orange.
- S4337-10: [slowly] Yoshi looked from the pumpkin to the picture. [in a small, firm voice, proudly] Now it is even better, he said.
- S4337-11: [slowly, warmly] We look again to make it better. We can add, take out, or change.

### Not one drop (S4342, fix-our-writing)

- S4342-1: [warmly] Zachary's class wrote the steps for watering their plant. [calmly] Their teacher read each step out loud, and Zachary did it with the watering can.
- S4342-2: [in a bright, even voice, reading aloud] Pour water on the dirt, she read. [slowly] Zachary tipped it, and not one drop came out.
- S4342-3: [in a clear, peppy voice, surprised] It is empty! said Zachary. Filling the can has to come first!
- S4342-4: [pause] [in a bright, even voice, pleased] So we change the order, said his teacher. [calmly] She wrote the steps again with that one on top.
- S4342-5: [in a bright, even voice, reading aloud] I like pizza, she read next. [in a small, giggly voice] That is not about our plant, said a boy, so take it out! [calmly] The teacher crossed it out.
- S4342-6: [in a bright, even voice, curious] What can we add? asked the teacher. [in a clear, peppy voice] Put the can back, said Zachary, [calmly] and she wrote that last.
- S4342-7: [in a bright, even voice] Now let's check each sentence, she said. Does it start with a big letter and end with an end mark?
- S4342-8: [in a clear, peppy voice, eager] No dot at the end! said Zachary, [calmly] pointing to the last one. [warmly] So she gave him the marker, and he made a period, one little dot.
- S4342-9: [cheerful] Then Zachary did every step in order. [brightly] This time water came out, and the plant got its drink.
- S4342-10: [slowly, warmly] We can make our writing better. We can add, take out, change the order, and check each big letter and end mark.

### The basket car (S4347, count-to-ten)

- S4347-1: [warmly] The laundry basket was Tariq's race car, and Dad was its engine. [in a deep, jolly voice, playful] Count with me, said Dad, and on ten, off we go!
- S4347-2: [playful] Tariq knew lots of numbers, and he liked to say them his own way. [in a small, bouncy voice, loudly] One, two, five, three, ten! he shouted.
- S4347-3: [slowly] But Dad had only counted to four. [puzzled] Their numbers bumped into each other, and the race car stayed put.
- S4347-4: [in a small, bouncy voice, eager] Go, Dad, go! said Tariq. [in a deep, jolly voice, kindly] Not yet, said Dad, because we did not reach ten together.
- S4347-5: [pause] [in a deep, jolly voice, warmly] We say the numbers in the same order every time, said Dad. That way, we can say them together.
- S4347-6: [calmly] So they began again, slowly, and each number was a word of its own. [slowly, two voices together] One, two, three, four, five, six, seven, eight, nine, ten! they said together.
- S4347-7: [a toy car engine revving] Vroom! [lively] Dad pushed the basket across the rug so fast that Tariq's tummy tickled.
- S4347-8: [cheerful] Next, it was his teddy bear's turn. [calmly] Tariq was the engine now, and he counted all by himself. [in a small, bouncy voice, proudly] One, two, three, four, five, six, seven, eight, nine, ten! said Tariq, [warmly] and off went the bear.
- S4347-9: [slowly, warmly] We say the numbers in the same order every time. We start with one, and each number is a word of its own.

### The wobbly flamingo (S4352, count-to-thirty)

- S4352-1: [warmly] Out in the backyard, Mom stood on one leg like a flamingo. [in a warm, laughing voice, playful] Count as high as you can, she said, and I will stand like this!
- S4352-2: [lively] Odalys counted fast and loud. She zipped past ten, past eleven and twelve, and on through thirteen, fourteen and fifteen.
- S4352-3: [in a quick, clear voice, singing] Sixteen, seventeen, eighteen, nineteen, she sang, [slowly] and then she stopped. [in a quick, clear voice, puzzled] What comes after nineteen? Is it ten-teen? she asked, [playful] and Mom's leg began to wobble.
- S4352-4: [pause] [in a warm, laughing voice, kindly] The numbers keep going, said Mom, in the same order every time. After nineteen comes twenty, and then the numbers you know come back, twenty-one, twenty-two, twenty-three!
- S4352-5: [calmly] Odalys took it from there. [in a quick, clear voice, steadily] Twenty-four, twenty-five, twenty-six, twenty-seven, twenty-eight, twenty-nine, she counted, [slowly] and she stopped again. [in a quick, clear voice, puzzled] Twenty-ten? she asked.
- S4352-6: [playful] Mom hopped and flapped her arms. [in a warm, laughing voice, out of breath] After twenty-nine comes a brand-new word, thirty! she puffed.
- S4352-7: [in a quick, clear voice, delighted] Thirty! shouted Odalys. [cheerful] Down came Mom's foot with a thump in the cool grass.
- S4352-8: [warmly] Then Odalys was the flamingo, and she only wobbled a little. She did her own counting. [in a quick, clear voice, proudly] Eighteen, nineteen, twenty! she said, [calmly] and on she went. [in a quick, clear voice, proudly] Twenty-eight, twenty-nine, thirty! said Odalys.
- S4352-9: [slowly, warmly] The numbers keep going, in the same order every time. After nineteen comes twenty, and after twenty-nine comes thirty.

### A hat for every snowman (S5895, same-number-to-ten)

- S5895-1: [cheerful] Camden and his aunt built little snowmen in a long row beside the path. [playful] Every one of them needed a hat.
- S5895-2: [calmly] His aunt brought out the hats, one little stack in her arms. Camden looked at the long row, and he looked at the little stack.
- S5895-3: [in a small, soft voice, sadly] There are more snowmen than hats, said Camden. Somebody will get a cold head!
- S5895-4: [calmly] Off he ran to the kitchen door to get more. [in a bright, brisk voice] These are all the hats we have, said his aunt. [gently] Camden's lip began to shake.
- S5895-5: [pause] [thoughtful] Camden looked at the snowmen and at the hats once more. [in a small, soft voice, slowly] I can match them one to one, he said, and see who is left out.
- S5895-6: [calmly] Camden gave the first snowman a hat, and the next one, all down the row. [surprised] The last hat went onto the last snowman. Nothing was left over!
- S5895-7: [in a small, soft voice, delighted] It is the same number! said Camden. The row only looked like more, since it was spread out.
- S5895-8: [playful] Five snowmen stood along the path in five warm hats. Camden pulled his own hat down and went in with his aunt for soup.
- S5895-9: [slowly, warmly] Match them one to one. When nothing is left over, it is the same number.

### The growing race (S5900, higher-lower-same)

- S5900-1: [warmly] Constance and Grandpa each had a tulip in a pot. Hers was red and his was yellow, and they were having a growing race.
- S5900-2: [calmly] One morning Constance ran out to look. [puzzled] The top of the yellow tulip was higher than the top of hers. Her tulip was lower!
- S5900-3: [in a light, piping voice, eager] Grow, please grow! said Constance. [calmly] She gave her tulip a drink of water and waited. She waited some more, and nothing changed.
- S5900-4: [pause] [curious] Constance looked from the top of the yellow tulip down to the bottom. Its pot stood up on the porch step, and her own pot stood down on the path.
- S5900-5: [in a light, piping voice, surprised] Yours is up on a step, Grandpa! said Constance. They have to start on the same ground.
- S5900-6: [calmly] Grandpa helped her lift the red tulip up onto the step, right beside his. [delighted] Now the two tops lined up.
- S5900-7: [in a light, piping voice, proudly] They are the same height! said Constance. The step made yours higher, but it did not make your tulip taller.
- S5900-8: [playful] Constance hopped up onto the step herself. [in a slow, rumbly voice, warmly] Now you are higher too, said Grandpa, and just as tall as ever.
- S5900-9: [slowly, warmly] Higher, lower, or the same height. Look at both of them, from the ground up to the top!

### Before they melt (S4357, quick-look)

- S4357-1: [softly] Big, fluffy snowflakes drifted down. [warmly] Blanche held out her red mitten, warm from her pocket, to catch some. [calmly] Mom stood close beside her in the cold yard.
- S4357-2: [warmly] A few landed on her mitten. [in a little, breathy voice, curious] How many do I have? asked Blanche, [calmly] and she pointed to count them.
- S4357-3: [in a little, breathy voice, slowly] One, she began. [softly] But they had melted already, every last flake.
- S4357-4: [calmly] It happened again and again. [slowly] Each time Blanche started to count, her snowflakes turned into tiny wet dots.
- S4357-5: [pause] [in a soft, cozy voice, kindly] Your warm mitten melts them too fast for counting, said Mom. But some groups we can see without counting. Just look, and tell me how many.
- S4357-6: [softly] More snowflakes landed, side by side, and this time Blanche did not point at all. [slowly] She only looked. [in a little, breathy voice, delighted] Two! she said.
- S4357-7: [calmly] Those melted, and more came floating down. [curious] They landed all scattered, down by her thumb and up by her fingertips.
- S4357-8: [in a little, breathy voice, brightly] Three! said Blanche, [playful] as quick as a blink. [in a soft, cozy voice, pleased] You saw them all at once, said Mom.
- S4357-9: [warmly] Blanche caught snowflakes until her nose turned pink, and she never pointed again. [proudly] She looked, and she knew. [calmly] Then Mom took her inside to get warm.
- S4357-10: [slowly, warmly] Some groups we can see without counting. A quick look can tell us how many.

### Into the tunnel (S4362, quick-look-six)

- S4362-1: [warmly] Ignacio's uncle laid a train track in a big loop, with a box for a tunnel. [lively] A little green engine pulled its cars around and around, [a toy train clattering along its track] clickety-clack.
- S4362-2: [in a low, friendly voice, curious] How many cars is it pulling? asked his uncle. [calmly] Ignacio pointed. [in a small, careful voice, slowly] One, two, he counted, [calmly] but the train rolled into the tunnel.
- S4362-3: [thoughtful] Next time, he tried a quick look at the whole train. [in a small, careful voice, puzzled] Is it five, he asked, or seven?
- S4362-4: [pause] [in a low, friendly voice, kindly] That is a lot for a single look, said his uncle. But we can see small groups without counting them. Look for small groups in the train.
- S4362-5: [playful] Clickety-clack, here it came again. [slowly] This time Ignacio saw red cars in front and blue cars behind.
- S4362-6: [in a small, careful voice, brightly] Three red cars and three blue cars! said Ignacio. [in a small, careful voice, slowly] Three and three, he said, that makes six!
- S4362-7: [calmly] His uncle reached out and held the little engine still. [in a low, friendly voice] Count and check, he said.
- S4362-8: [calmly] Ignacio touched each car. [in a small, careful voice, proudly] One, two, three, four, five, six! he counted, [warmly] and he was right.
- S4362-9: [cheerful] Off went the train, back into the tunnel. [proudly] This time Ignacio knew how many cars would come out.
- S4362-10: [slowly, warmly] We can see small groups without counting them. In a bigger group, we look for the small groups inside.

### What his hand said (S4367, show-how-many)

- S4367-1: [warmly] Grandma was flipping pancakes, and the kitchen smelled warm and sweet. [in a warm, crackly voice, cheerful] How many would you like, Nikhil? she called.
- S4367-2: [in a small, sure voice, happily] Three, please! said Nikhil. [calmly] He held up his hand to show her, with every finger spread wide.
- S4367-3: [calmly] Grandma looked at his hand and set down a big plate with a tall stack. [slowly] Nikhil touched each pancake. [in a small, sure voice, slowly] One, two, three, four, five! he counted. [in a small, sure voice, surprised] That is not three! he said.
- S4367-4: [in a warm, crackly voice, playful] Your mouth said three, said Grandma, but your hand showed me five.
- S4367-5: [pause] [in a warm, crackly voice, kindly] We can show a number with fingers, things or drawings, she said. Can you show me three fingers?
- S4367-6: [thoughtful] Nikhil tucked down his thumb and his little finger. [in a small, sure voice, slowly] One, two, three, he counted. [brightly] Now his hand and his mouth said the same number.
- S4367-7: [cheerful] Next he showed three with things. [in a small, sure voice, slowly] One, two, three, he said, [calmly] as he slid pancakes onto his own plate. The rest went back to Grandma.
- S4367-8: [warmly] After breakfast, he showed three with a drawing. [calmly] He drew three round pancakes on a card, and Grandma kept it for tomorrow.
- S4367-9: [proudly] The next morning, Grandma looked at the card and made just three.
- S4367-10: [slowly, warmly] We can show a number with fingers, things or drawings. Each way shows how many.

### How many bubbles now? (S5890, zero-and-five)

- S5890-1: [cheerful] Aubrey dipped her bubble wand and blew. [delighted] Five bubbles floated up over the porch, and Grandma clapped.
- S5890-2: [in a soft, smiling voice] Count them with me, said Grandma. [in a tiny, bright voice, slowly] One, two, three, four, five! said Aubrey.
- S5890-3: [bubbles popping softly] Pop, pop, pop, pop! [calmly] One bubble was left, and it sat on her sleeve, round and shiny. Pop!
- S5890-4: [in a soft, smiling voice] How many bubbles now? asked Grandma. [calmly] Aubrey looked up and down and all around, and she even looked under the porch chair.
- S5890-5: [in a tiny, bright voice, puzzled] One, said Aubrey, and she stopped. [calmly] One was too many, because there was no bubble to point at. She tried two, and that was worse.
- S5890-6: [pause] [curious] Aubrey looked at the wand in her hand. Its ring was round like an egg, with nothing inside it. She poked one finger right through.
- S5890-7: [in a tiny, bright voice, excited] Zero! said Aubrey. Zero means none, so there are zero bubbles on the porch!
- S5890-8: [warmly] Grandma laughed and held out the jar. [cheerful] Aubrey dipped the wand and blew five more. Then she waited, with a big grin, for zero to come back.
- S5890-9: [slowly, warmly] Zero means none. This is how we write zero. 0 is round, like an egg.

### A bucket of leaves (S4372, show-ten)

- S4372-1: [warmly] Grandpa's knee was sore, so he stayed on the porch. [in a slow, gravelly voice, curious] Have my sunflowers opened? he asked, [lively] and he watched Dominique run down the garden to see.
- S4372-2: [brightly] They had! [calmly] Dominique touched each scratchy stem as she counted. [in a clear, piping voice, slowly] One, two, three, four, five, six, seven! she said.
- S4372-3: [calmly] To carry the number back, she held up five fingers on one hand and two on the other.
- S4372-4: [slowly] But the garden gate had swung shut. [puzzled] Dominique needed both hands to open it, and her number slipped away.
- S4372-5: [in a clear, piping voice, puzzled] Was it six, or was it eight? she asked. [pause] [in a slow, gravelly voice, kindly] Hands get busy, said Grandpa. But we can show a number with fingers, things or drawings. This time, try things.
- S4372-6: [cheerful] So Dominique took her little bucket from the porch. [playful] For every sunflower, she dropped a dry, crackly leaf into it.
- S4372-7: [lively] This time her hands opened the gate, and the number rode along in the bucket. [in a clear, piping voice, proudly] Seven leaves, so seven sunflowers! she told Grandpa.
- S4372-8: [warmly] Then Grandpa handed her his pencil, and she drew seven round sunflowers in his garden book. [in a slow, gravelly voice, pleased] Now the number will stay, he said.
- S4372-9: [slowly, warmly] We can show a number with fingers, things or drawings. Things and drawings keep a number when our hands are busy.

### A seat for the bear (S4377, put-together)

- S4377-1: [playful] Evander pushed his little chairs together to make a bus. [in a bright, busy voice, calling] Beep, beep, all aboard! he called.
- S4377-2: [cheerful] His toy rabbit took a seat, and so did his toy duck. [slowly] But there was nowhere for his big brown bear to sit.
- S4377-3: [playful] Evander squeezed the bear in beside the rabbit. [a soft toy plopping onto a rug] Plop! [slowly] The bear slid off onto the rug.
- S4377-4: [in a bright, busy voice, glumly] My bus is not big enough, said Evander. I only have two seats.
- S4377-5: [calmly] Grandpa looked up from his book and pointed to the stool by the door. [pause] [in a low, twinkly voice, kindly] Two small groups can make one bigger group, he said. Put your chairs and that stool together.
- S4377-6: [lively] Evander dragged the stool over and set it behind the chairs. [in a bright, busy voice, thoughtful] Two seats and one seat, he said, [calmly] and he counted them all. [in a bright, busy voice, delighted] One, two, three seats! said Evander.
- S4377-7: [warmly] Now the bear had a seat. [playful] Off drove the bus, bumpity-bump, with everybody on board, beep, beep!
- S4377-8: [calmly] At cleanup time, Evander took his bus apart. [slowly] Two chairs went back to the table, and one stool went back by the door. [in a low, twinkly voice, warmly] Three seats are two and one again, said Grandpa.
- S4377-9: [slowly, warmly] Two small groups can make one bigger group. We can put groups together, and we can take them apart again.

### Caterpillars on the table (S4382, ways-to-make)

- S4382-1: [warmly] Grandma cut a pile of paper circles, each as big as a cookie. [in a gentle, humming voice, cheerful] Let's each make a caterpillar that is six circles long, she said.
- S4382-2: [calmly] Laurel glued five green circles in a row, and then a red circle for the head. [playful] The glue felt cool and sticky.
- S4382-3: [calmly] Her big brother made his caterpillar with three orange circles and three purple circles.
- S4382-4: [slowly] Laurel shook her head. [in a firm, little voice, very sure] That is not six, she said, because six is five and one, like mine!
- S4382-5: [in a husky, big-boy voice, calmly] It looks different, said her brother, but I counted six. [in a gentle, humming voice, curious] How could we find out? asked Grandma.
- S4382-6: [thoughtful] So they laid the two caterpillars side by side, and both ended at the same spot. [calmly] Then Laurel touched her brother's circles and counted. [in a firm, little voice, slowly] One, two, three, four, five, six! she said.
- S4382-7: [pause] [in a gentle, humming voice, warmly] Six can be five and one, said Grandma, or it can be three and three. The same number can be made in different ways.
- S4382-8: [in a firm, little voice, curious] Is there another way? asked Laurel. [calmly] She glued four yellow circles and two blue circles, and she counted them. [in a firm, little voice, delighted] Six again! she said.
- S4382-9: [slowly, warmly] The same number can be made in different ways. Six can be five and one, or three and three, or four and two.

### Boxes on its back (S4387, make-a-shape)

- S4387-1: [warmly] Rashad was making a dinosaur on the rug with big craft sticks, and Nana watched from her chair. [playful] His toy dinosaur stood beside him to show the way.
- S4387-2: [calmly] Two long sticks and two short ones made a rectangle for its body. [brightly] Four sticks, all the same length, made a square for its head.
- S4387-3: [curious] Then came the pointy plates on its back. [slowly] Rashad put four sticks together, and then four more.
- S4387-4: [slowly] He sat back and frowned at them. [in a small, husky voice, puzzled] Those are boxes, said Rashad, and my dinosaur is carrying boxes on its back!
- S4387-5: [pause] [calmly] Nana came and knelt beside him. [in a soft, sing-song voice, kindly] We make a shape by putting its sides together, she said. How many sides does a pointy plate have?
- S4387-6: [thoughtful] Rashad ran a finger up a plate on his toy, down the other side, and along the bottom. [in a small, husky voice, slowly] One, two, three, he counted, only three sides!
- S4387-7: [calmly] So he took one stick away and put three sticks together, end to end. [in a small, husky voice, delighted] A triangle! said Rashad. [cheerful] Soon three pointy triangles lay along its back.
- S4387-8: [warmly] Rashad set his toy beside the dinosaur he had made. [in a small, husky voice, playful] Roar! he said. Now you have a friend with the same pointy back.
- S4387-9: [slowly, warmly] We make a shape by putting its sides together.

### The droopy window (S4392, build-a-shape)

- S4392-1: [warmly] Waverly was building at the coffee table with paper straws, short ones and long ones, and big lumps of play dough. [calmly] Dad watered his plants nearby.
- S4392-2: [calmly] She pushed four straws, all the same length, into four lumps. [in a high, chirpy voice, proudly] A square window! she said.
- S4392-3: [playful] She held it up to peek at Dad, and the window drooped to one side.
- S4392-4: [calmly] Waverly pushed it straight and lifted it, and it drooped again. [in a high, chirpy voice, upset] It keeps breaking! she said.
- S4392-5: [in an easy, rumbly voice, curious] Is anything missing? asked Dad, [calmly] so Waverly counted her straws. [in a high, chirpy voice, slowly] One, two, three, four, she said, and they are all here!
- S4392-6: [pause] [in an easy, rumbly voice, kindly] Nothing broke, said Dad. You picked the same pieces, but now they are put a new way. Four sides the same length make a rhombus. Yours leans.
- S4392-7: [calmly] Waverly laid it flat and pushed one corner. [in a high, chirpy voice, brightly] Square! she said. [calmly] She pushed it back the other way. [in a high, chirpy voice, delighted] Rhombus! said Waverly.
- S4392-8: [cheerful] She picked two long straws and pushed them in for the two sides. [in a high, chirpy voice, proudly] Now it is a rectangle, she said, a door for a giraffe!
- S4392-9: [warmly] Last, she rolled a play dough rope into a circle and pulled it long. [in a high, chirpy voice, delighted] An oval, like an egg! said Waverly.
- S4392-10: [slowly, warmly] The pieces we pick, and how we put them, make the shape.

### A bed for Ginger (S4397, in-on-under)

- S4397-1: [warmly] Dad carried in a big box. [playful] Inside was a soft new bed for Ginger the cat, and Bashir set it on the rug.
- S4397-2: [calmly] Ginger sniffed the bed once and walked away. [lively] She hopped into the empty box and curled up, thump.
- S4397-3: [in a small, bright voice, surprised] She is in the box, said Bashir, not on her bed!
- S4397-4: [thoughtful] Bashir had an idea. [calmly] He put her bed on the little table and patted it.
- S4397-5: [slowly] Ginger came, but she did not hop up. [in a small, bright voice, puzzled] Now she is under the table! said Bashir.
- S4397-6: [pause] [calmly] Dad sat down beside him on the rug and looked at the box, the table and the cat. [in a low, easy voice, curious] Where does Ginger like to be? he asked.
- S4397-7: [slowly] Bashir looked at the empty box. [in a small, bright voice, delighted] In the box! he said.
- S4397-8: [cheerful] He lifted the bed off the table and pushed it down into the box. [a cat purring] [softly] Ginger crept out and climbed in, purr, purr.
- S4397-9: [in a small, bright voice, proudly] She is on her bed, said Bashir, and her bed is in the box!
- S4397-10: [slowly, warmly] In, on and under tell us where things are.

### Next to both (S4402, above-below-between)

- S4402-1: [warmly] It was story time on the big couch. [calmly] Grandma held the book, and Grandpa did all the animal voices. [playful] Daniela came with Owl under her arm, and Scout the dog came too.
- S4402-2: [calmly] Daniela sat down next to Grandma, side by side. [surprised] But now Grandpa was all the way on the other side of Grandma!
- S4402-3: [lively] So she hopped down and sat next to Grandpa. [slowly] Now Grandma and her book were too far away.
- S4402-4: [softly] Daniela frowned. [in a clear, piping voice, upset] I want to sit next to both of you, she said, and there is only one of me!
- S4402-5: [in a deep, rumbly voice, kindly] Is there a spot that is next to Grandma and next to me? asked Grandpa.
- S4402-6: [pause] [thoughtful] Daniela looked at the two of them, sitting close together. [slowly] Then she pointed. [in a clear, piping voice, delighted] Between you! she said.
- S4402-7: [cheerful] Grandma and Grandpa scooted apart, and Daniela wiggled in between them. [warmly] Now she was next to both at once!
- S4402-8: [playful] Grandpa sat Owl on the back of the couch, and Scout flopped down on the rug. [in a clear, piping voice, proudly] Owl is above me, said Daniela, and Scout is below me!
- S4402-9: [warmly] Grandma opened the book, and everybody could see.
- S4402-10: [slowly, warmly] Above, below, next to and between tell us where things are.

### The toy parade (S4407, first-and-last)

- S4407-1: [warmly] Bilal lined up his toys for a parade across the rug. [calmly] Giraffe stood at the front, then came Bear, and little Mouse stood at the end. [in a bright, bouncy voice, proudly] Giraffe is first, said Bilal, and Mouse is last!
- S4407-2: [calmly] Mom knelt down at the front of the line with her camera. [a camera clicking] Click!
- S4407-3: [calmly] She showed Bilal the picture, and he looked and looked. [in a bright, bouncy voice, puzzled] Where is Mouse? he asked.
- S4407-4: [slowly] Bilal crouched down at the front, right where Mom had been. [softly] All he could see was Giraffe. [in a bright, bouncy voice, surprised] Mouse is behind Giraffe! he said.
- S4407-5: [thoughtful] So he went back and stood Mouse up as tall as he could. [slowly] But Mouse was still little, and Giraffe was still tall.
- S4407-6: [pause] [in a soft, smiling voice, curious] Who should go first? asked Mom. [calmly] Bilal looked down at the toy in his hand. [in a bright, bouncy voice, delighted] Mouse! he said.
- S4407-7: [cheerful] He carried Mouse to the front of the line and moved Giraffe to the end. [in a bright, bouncy voice, proudly] Now Mouse is first, said Bilal, and Giraffe is last!
- S4407-8: [lively] Click! went the camera again. [in a bright, bouncy voice, delighted] Look, said Bilal, Mouse is in front, Bear and Giraffe are behind him, and I can see everybody!
- S4407-9: [slowly, warmly] First is at the front of the line, and last is at the end.

### The little table (S4412, copy-the-pattern)

- S4412-1: [warmly] The cousins were coming for lunch! [calmly] Mom set big paper plates in a row down the long table. [slowly] Red, blue, red, blue.
- S4412-2: [calmly] She gave Fabian two red plates and two blue ones for the little table. [in a warm, easy voice, kindly] Make a copy of my row, said Mom.
- S4412-3: [calmly] Fabian set his plates down one at a time. [slowly] Blue, red, blue, red. [in a small, eager voice, proudly] All done! he said.
- S4412-4: [slowly] Then he looked at the long table, and his smile went away. [in a small, eager voice, puzzled] But I took turns with my colors, just like you! said Fabian.
- S4412-5: [pause] [in a warm, easy voice, curious] Where does my row start? asked Mom. [calmly] Fabian went to the long table and touched her first plate. [in a small, eager voice, brightly] Red! said Fabian.
- S4412-6: [calmly] Then he went back and touched his own first plate. [in a small, eager voice, surprised] Mine starts with blue! he said. It has to start with red, like yours!
- S4412-7: [cheerful] So he picked up that blue plate and set it down at the other end. [in a small, eager voice, delighted] Now it goes red, blue, red, blue! said Fabian.
- S4412-8: [calmly] He pointed at the first plate on each table. [in a small, eager voice, proudly] Red and red, he said. My row is a copy now! [warmly] Mom hugged him tight, [a doorbell ringing] and the doorbell rang.
- S4412-9: [slowly, warmly] A copy starts the same way, with the same things in the same order.

### The second row (S4417, copy-a-pattern)

- S4417-1: [warmly] Grandpa was making a quilt for Felicity's bed. [calmly] He laid big soft squares in a row on the rug. [slowly] Yellow, yellow, green, yellow, yellow, green.
- S4417-2: [in a slow, gravelly voice, kindly] I want every row to match, said Grandpa. Can you copy mine for row two?
- S4417-3: [calmly] Felicity took squares from Grandpa's pile and laid her row right under his. [slowly] Yellow, green, green, yellow, green, green.
- S4417-4: [calmly] She sat back to look. [thoughtful] Both rows had yellow and green, and both had two of one color side by side. [curious] So why did her row look different from his?
- S4417-5: [pause] [in a slow, gravelly voice, kindly] Say mine out loud, said Grandpa, and stop when it starts over. [calmly] Felicity touched his squares one by one. [in a quick, sunny voice, slowly] Yellow, yellow, green, she said.
- S4417-6: [thoughtful] Next she touched her own squares the same way. [in a quick, sunny voice, surprised] Yellow, green, green! [in a quick, sunny voice, delighted] Mine says green two times, said Felicity, and yours says yellow two times!
- S4417-7: [calmly] So she checked the square above each of hers. [in a quick, sunny voice, thoughtful] Yellow, not green, she said, [cheerful] and she changed two greens for yellows.
- S4417-8: [calmly] Then she said her row again. [in a quick, sunny voice, slowly] Yellow, yellow, green! [in a quick, sunny voice, delighted] Now mine says the same, said Felicity, [cheerful] and she started row three all by herself.
- S4417-9: [slowly, warmly] Say a pattern out loud, and its copy says the same.

### Tap, tap, lift! (S4422, full-and-empty)

- S4422-1: [warmly] Grandma packed the red bucket with wet sand and turned it over in the sandbox. [slowly] Tap, tap, lift! [cheerful] There stood a sand tower, round and tall and smooth.
- S4422-2: [in a small, husky voice, eagerly] My turn! said Edgar. [calmly] He dropped in one scoop of sand and turned the bucket over. [slowly] Tap, tap, lift! [surprised] But no tower stood there, only a little heap.
- S4422-3: [calmly] Edgar peeked inside the bucket. [in a small, husky voice, surprised] Empty! he said. [in a small, husky voice, puzzled] All my sand came out, so where is my tower?
- S4422-4: [pause] [in a low, smiling voice, kindly] Try again, said Grandma, and look inside before you turn it over. [calmly] Edgar dropped in two scoops and looked.
- S4422-5: [in a low, smiling voice, curious] Is it full? asked Grandma. [in a small, husky voice, brightly] No! said Edgar. The sand is way down at the bottom. It is not full yet!
- S4422-6: [cheerful] So he scooped and patted, scooped and patted, until the sand came right to the top. [in a small, husky voice, proudly] Now it is full! said Edgar. It cannot hold one more scoop!
- S4422-7: [calmly] Grandma helped him turn the heavy bucket over. [slowly] Tap, tap, lift! [warmly] A tower stood there, as tall as the bucket. Edgar looked inside again. [in a small, husky voice, delighted] Empty! he said. My sand is all in my tower!
- S4422-8: [slowly, warmly] Full means it holds all it can, and empty means nothing is in it.

### A lake for Dad (S4427, holds-more)

- S4427-1: [warmly] Dad came in from the garden, hot and dusty. [in a big, tired voice, playfully] I could drink a lake! he said. Pick me the cup that holds more water, Oakley.
- S4427-2: [calmly] Two cups stood on the table, one tall and thin, one short and wide. [in a clear, quick voice, sure of herself] The tall one! said Oakley. It is taller, so it holds more!
- S4427-3: [in a big, tired voice, curious] Are you sure? asked Dad. How could we find out which one holds more? [pause] [thoughtful] Oakley thought hard, and then she knew. [in a clear, quick voice, brightly] We can pour one into the other! she said.
- S4427-4: [calmly] Dad set both cups on a tray and filled the tall one to the top. [slowly] Oakley poured it into the wide cup with two hands. Glug, glug, glug.
- S4427-5: [calmly] Every drop went in, and Oakley looked inside. [in a clear, quick voice, surprised] It is not full yet! she said. There is still room, so the wide cup holds more, and the tall cup holds less!
- S4427-6: [calmly] Then they tried the other way. [slowly] Dad filled the wide cup to the top. Oakley poured it into the tall one, until water spilled over.
- S4427-7: [in a clear, quick voice, delighted] It spilled over! said Oakley. The wide cup holds more! [warmly] Then Dad filled it and drank his lake.
- S4427-8: [slowly, warmly] A taller cup does not always hold more, so pour one into the other to find out.

### Stay, painting, stay! (S4432, heavy-and-light)

- S4432-1: [warmly] Katya laid her painting on the grass to dry, and Dad watched from the back step. [surprised] Whoosh! The wind slid it away, [calmly] and Katya got it back.
- S4432-2: [in a small, sure voice, firmly] Stay here! she said, [calmly] and put a leaf on top. [surprised] The wind blew again. Off went the leaf, and off went the painting!
- S4432-3: [calmly] She got it back again and tried a feather. [surprised] Whoosh! Away it flew. [in a small, sure voice, thoughtful] They are so easy to lift that the wind can lift them! said Katya. They are light!
- S4432-4: [pause] [thoughtful] So she looked for something the wind could not lift. [calmly] By the fence sat a big gray rock. Dad came and stood right beside her. [slowly] Katya put her arms around the rock and pulled hard, but it did not come up.
- S4432-5: [in a small, sure voice, delighted] It is so hard to lift! she said. It is heavy, and that is what I need! Dad, will you help me?
- S4432-6: [calmly] Dad carried the rock over with both arms and set it on a corner of the painting. [slowly] Whoosh! went the wind. [cheerful] The painting stayed.
- S4432-7: [in a small, sure voice, proudly] The leaf is light, and the rock is heavy! said Katya. [warmly] Then she sat by her painting to watch it dry.
- S4432-8: [slowly, warmly] Heavy is hard to lift, and light is easy to lift.

### Who can lift an elephant? (S4437, which-is-heavier)

- S4437-1: [warmly] Conrad had a new balance, with a wide blue pan on each side. [playful] He sat his big fluffy elephant in one pan, and down it went, bump.
- S4437-2: [in a bright, bouncy voice, proudly] My elephant is the heaviest toy in the world! said Conrad. Nothing can lift him!
- S4437-3: [calmly] Mom held out a gray rock from the garden, no bigger than her fist. [in a soft, smiling voice, curious] Could this lift him? she asked. [calmly] Conrad laughed and shook his head at such a little rock. [in a bright, bouncy voice, laughing] It is much too small! he said.
- S4437-4: [calmly] He set the rock in the empty pan anyway. [surprised] Clunk! [slowly] The side with the rock went down, and up, up, up went the elephant.
- S4437-5: [pause] [calmly] Conrad stared at the two pans. [in a bright, bouncy voice, puzzled] But my elephant is so much bigger! he said. [thoughtful] So he lifted them himself, first the elephant and then the rock.
- S4437-6: [calmly] The elephant came up in one hand. [slowly] But the rock took both hands, and he had to hold on tight. [in a bright, bouncy voice, delighted] The rock is heavier! said Conrad. It is small, but it weighs more, and my big elephant weighs less!
- S4437-7: [cheerful] He put them back in their pans. [slowly] Down went the little rock, and the elephant rode up high.
- S4437-8: [slowly, warmly] The bigger thing is not always the heavier one.

### Spoon, hat, cup (S4442, now-next-later)

- S4442-1: [warmly] Grandma was coming today, and Carmen could not wait. [calmly] At breakfast she asked Dad, [in a small, bright voice, eager] Is Grandma here now?
- S4442-2: [in a deep, kind voice, gently] Not yet, said Dad. Now we eat breakfast. Next we go to the park, and Grandma comes later, after lunch.
- S4442-3: [playful] Carmen ate one bite and ran to the window. [disappointed] No Grandma! [slowly] Later felt very far away.
- S4442-4: [pause] [thoughtful] So Carmen made a row on the table to help her think. [calmly] Her spoon went first, for breakfast. Beside it went her sun hat, for the park, and last came Grandma's blue cup.
- S4442-5: [calmly] Carmen touched each one and told Dad, [in a small, bright voice, thoughtful] Breakfast is now, the park is next, and Grandma is later. [in a small, bright voice, proudly] So Grandma is not next! [calmly] Then she ate her breakfast.
- S4442-6: [cheerful] After breakfast, the spoon went into the sink. After the park with Dad, the sun hat went on its hook. [slowly] Then came lunch, and only the blue cup was left.
- S4442-7: [surprised] Ding-dong! [cheerful] Carmen ran to the door with Dad, and there stood Grandma. [in a small, bright voice, delighted] You are here now, said Carmen, [warmly] and she hugged her tight. Then she brought Grandma her blue cup.
- S4442-8: [slowly, warmly] Now is what we do right now, next comes right after, and later is some time from now.

### The sunny spot (S4447, morning-and-afternoon)

- S4447-1: [warmly] Dalton had a little plant in a blue pot. [calmly] A plant needs sunlight, Grandma had told him, so Dalton looked for some.
- S4447-2: [cheerful] In the morning, before lunch, he found a sunny spot on the floor by the kitchen window. [calmly] He set the pot right in it.
- S4447-3: [calmly] After lunch and a rest, Dalton came back to look. [surprised] The sunny spot was gone! [slowly] His little plant sat alone in the shade.
- S4447-4: [pause] Dalton said, [in a light, quick voice, puzzled] Where did the sun go? [calmly] He picked up the pot and walked through the house, looking. [delighted] By the front window, on the other side of the house, a new sunny spot lay on the floor.
- S4447-5: [in a light, quick voice, thoughtful] The sun was on the kitchen side in the morning, before lunch, he told Grandma. [in a light, quick voice, excited] Now it is afternoon, and the sun is on this side!
- S4447-6: [in a low, warm voice, gently] Yes, said Grandma. In the afternoon, the sun is on the other side of the sky, going down. We never look right at it, but a sunny spot shows us which side it is on.
- S4447-7: [cheerful] So the plant got two homes. [warmly] It had a kitchen home for the morning, and after lunch Dalton carried it to its afternoon home.
- S4447-8: [slowly, warmly] Morning comes before lunch, and afternoon comes after lunch.

### A dog or a fish? (S4452, our-class-graph)

- S4452-1: [warmly] Mom had a paintbrush and a plain toy box. [in a soft, smiling voice, curious] Should I paint a dog or a fish on the lid? she asked. Cruz, will you ask everybody?
- S4452-2: [cheerful] Cruz asked Mom and Dad, and then Grandpa. [slowly] But when he ran back, the answers were all mixed up in his head. [puzzled] Was it dog, dog, fish, or fish, fish, dog?
- S4452-3: [pause] [thoughtful] So Cruz got his picture cards, all the same size. [calmly] This time he laid down one card for each person.
- S4452-4: [in a soft, smiling voice, cheerful] I like the dog best, said Mom, [calmly] so one dog card went on the rug. Dad liked the dog too, and his card went beside hers. Grandpa liked the fish, so his fish card started a new row, under the dog row.
- S4452-5: [warmly] Cruz liked the dog best himself, and in the dog row went his own card. [calmly] Both rows started at the edge of the rug.
- S4452-6: Cruz said, [in a quick, bright voice, excited] The dog row is longer! [in a quick, bright voice, proudly] One, two, three in the dog row, and one fish card for Grandpa.
- S4452-7: [cheerful] So Mom painted a big brown dog on the lid. [warmly] In the corner she painted one little fish, for Grandpa.
- S4452-8: [slowly, warmly] One picture for each person, in its row, and the longer row has more.

### Fiona's card (S4457, reading-a-picture-graph)

- S4457-1: [warmly] Fiona came to school late, holding the card she had made at home. [calmly] On it was a bird, the animal she liked best.
- S4457-2: [calmly] The graph was up on the wall. [in a calm, friendly voice, gently] Each friend put one card in a row, said her teacher, for the dog, the pig or the bird. Our new class puppet will be the animal the most friends like best.
- S4457-3: [calmly] Fiona counted the rows. [in a soft, clear voice, thoughtful] The pig row has only one, so it is the shortest, she said. One, two in the dog row, and one, two in the bird row. [in a soft, clear voice, surprised] They are just as long! Which puppet will it be?
- S4457-4: [pause] [slowly] Fiona looked at the card in her hand. [in a soft, clear voice, thoughtful] If I put mine in the bird row, she said slowly, that row gets one more!
- S4457-5: [calmly] She put her bird card at the end of the bird row and counted again. [in a soft, clear voice, excited] One, two, three!
- S4457-6: Fiona said, [in a soft, clear voice, proudly] Now the bird row is the longest! Three is one more than two, so the most friends like the bird best.
- S4457-7: [cheerful] So the new puppet was a bird, with soft blue wings. [warmly] At story time it sat on Fiona's knee.
- S4457-8: [slowly, warmly] The longest row has the most, and the shortest row has the fewest.

### A dot for each ladybug (S4462, adding-to-5)

- S4462-1: [warmly] Dinah and Mom were watering the garden when Dinah saw two ladybugs on a big green leaf.
- S4462-2: [cheerful] She ran for paper and a red crayon, and she drew two red dots, one for each ladybug.
- S4462-3: [slowly] But when she looked up, another ladybug was walking onto the leaf. [in a high, merry voice, puzzled] That is not right, said Dinah, [calmly] frowning at her paper. [in a high, merry voice, surprised] One more ladybug came!
- S4462-4: [pause] [calmly] So she drew one more dot, and then she counted them all. [in a high, merry voice, thoughtful] One, two, three, said Dinah. [in a high, merry voice, proudly] Two and one more make three!
- S4462-5: [surprised] Whirr! [playful] Two more ladybugs landed on the leaf. Dinah laughed out loud and drew two more dots.
- S4462-6: [calmly] She touched each dot as she counted. [in a high, merry voice, delighted] One, two, three, four, five, said Dinah, and three and two more make five!
- S4462-7: [in a high, merry voice, proudly] More came, so now there are more, she told Mom. [calmly] Mom looked at the leaf, and then at the paper. [in a soft, smiling voice, warmly] Five ladybugs and five dots, said Mom. You counted them all.
- S4462-8: [slowly, warmly] When more come, count them all to find how many there are now.

### The kittens next door (S4467, taking-from-5)

- S4467-1: [warmly] Next door, the neighbor had a basket of kittens, all in one soft heap. They were big enough for new homes now. [calmly] Ibrahim counted the heads. [in a clear, sunny voice, excited] One, two, three, four, five!
- S4467-2: [calmly] That day, a family came and took two kittens home.
- S4467-3: [calmly] The next morning, Dad asked, [in a deep, easy voice, curious] How many kittens are next door now? [in a clear, sunny voice, cheerful] Five, said Ibrahim, [playful] and he did not even go and look.
- S4467-4: [pause] [slowly] Then he stopped. [in a clear, sunny voice, surprised] No, wait, said Ibrahim. [in a clear, sunny voice, thoughtful] Some went away, so there are fewer, and I have to count the ones that are still there!
- S4467-5: [calmly] He went to the basket with Dad and counted. [in a clear, sunny voice, thoughtful] One, two, three, said Ibrahim. [in a clear, sunny voice, proudly] Five take away two leaves three!
- S4467-6: [calmly] After lunch, two more kittens went to new homes, and Ibrahim looked again. [in a clear, sunny voice, gently] Three take away two leaves one, he said, the little gray one.
- S4467-7: [warmly] Dad smiled. [in a deep, easy voice, warmly] That one is coming home with us, he said. [slowly] Ibrahim sat down, and he held the little gray kitten very gently in his lap.
- S4467-8: [slowly, warmly] When some go away, count only the ones that are left.

### The biggest goes first! (S4472, balls-blocks-cans-cones)

- S4472-1: [warmly] Trudy wanted to build a tall, tall tower. [calmly] On the rug beside Grandpa sat her big ball, two big blocks, her drum and a party hat.
- S4472-2: [in a bright, busy voice, sure of herself] The biggest goes first! said Trudy. [calmly] So down went the big ball, with a block on top. [playful] Wobble, wobble, bump! [calmly] The block slid off, and the ball rolled away under the table.
- S4472-3: [pause] [calmly] Grandpa rolled it back. [thoughtful] Trudy ran her hands all over the ball, and then over a block. [in a bright, busy voice, surprised] The ball is round all over, she said. But my block has flat sides!
- S4472-4: [slowly] So she set one block on the next, flat side on flat side, and they stayed! [calmly] Then she laid her drum on top, and off it rolled. [in a bright, busy voice, delighted] It rolls on its curved side! said Trudy, [calmly] and she stood it up on its flat end.
- S4472-5: [calmly] Only the party hat was left, and Trudy felt the point at its top. Up it went, and she said, [in a bright, busy voice, delighted] This can be the roof!
- S4472-6: [playful] And the ball? [calmly] Trudy rolled it to Grandpa and said, [in a bright, busy voice, proudly] My ball is for rolling! [warmly] So Grandpa rolled it back.
- S4472-7: [slowly, warmly] A ball rolls every way, and a block stacks. A drum rolls and stacks, and a party hat has a point.

### No peeking, Dad! (S4477, shadow-play)

- S4477-1: [warmly] The room was dark. [calmly] Dad laid a flashlight on the rug, shining at the wall. Lottie sat behind it with her toy cat, duck and bunny.
- S4477-2: [calmly] Dad sat by the wall with his back to her. [in a small, giggly voice, firmly] No peeking, Dad! said Lottie. [calmly] She set one toy in the light, and Dad guessed right away. [in a deep, warm voice, playfully] Is it your bunny? he asked.
- S4477-3: [surprised] It was! [calmly] Lottie tried her cat next, without a sound. [in a deep, warm voice, playfully] Your cat! said Dad, [puzzled] and he never turned around. How did he know?
- S4477-4: [pause] [thoughtful] Lottie looked where Dad was looking. [slowly] On the wall sat a dark shape with pointy ears and a long tail. [calmly] She wiggled her cat, and the dark shape wiggled too.
- S4477-5: [in a small, giggly voice, delighted] It is a shadow! said Lottie. My cat blocks the light, and the shadow has my cat's shape. That is how you know!
- S4477-6: [playful] She set down her duck, and click, off went the flashlight. [in a small, giggly voice, playfully] Now guess! she said. [calmly] Dad looked and looked at the dark wall, but he could not tell.
- S4477-7: [in a small, giggly voice, laughing] No light, no shadow! said Lottie. [calmly] She turned the flashlight back on, and Dad said, [in a deep, warm voice, laughing] Quack!
- S4477-8: [slowly, warmly] A shadow has the shape of the thing that makes it. With no light, there is no shadow.

### Where did the stars go? (S4487, look-up-at-the-sky)

- S4487-1: [warmly] One night Parker sat on the back step with Mom and looked up at the dark sky. [slowly] It was full of stars. [calmly] His little flashlight made a bright spot on the step too.
- S4487-2: [cheerful] In the morning the sun was shining, and the sky was bright. [calmly] Parker ran out to find his stars. [in a soft, steady voice, gently] Never look right at the sun, said Mom, [calmly] so he looked at the rest of the sky.
- S4487-3: [calmly] There was not one star. [in a high, curious voice, puzzled] Where did they go? he asked, [calmly] and Mom asked what he thought.
- S4487-4: [pause] [calmly] Parker did not know. [slowly] He clicked on his flashlight and pointed it at the step, but he could not see its spot. [in a high, curious voice, surprised] It is on, he said, but the sun is so bright that it hides my little light!
- S4487-5: [calmly] Then his eyes went wide. [in a high, curious voice, excited] Is the sun hiding my stars too? he asked. [in a soft, steady voice, warmly] Yes, said Mom. The sun is a star too, and in the day its bright light hides the other stars. They are still up there.
- S4487-6: [slowly] That night the sky grew dark, and out they came. [in a high, curious voice, delighted] You were there all day! [warmly] Parker told his stars.
- S4487-7: [slowly, warmly] In the day, the sun's bright light hides the other stars. They are still up there.

### The giant dinosaur (S4482, where-shadows-fall)

- S4482-1: [warmly] Trevor was putting on a shadow show for Mom. [calmly] A flashlight lay on the floor, shining at the wall, and Mom sat on the sofa to watch.
- S4482-2: [in a big, bold voice, proudly] Here comes the giant dinosaur! said Trevor. [calmly] He set his toy dinosaur by the wall. Its shadow fell on the wall behind it, away from the light. [disappointed] But the shadow was only as big as the toy.
- S4482-3: [in a big, bold voice, grumbling] That is not a giant! said Trevor. I need a bigger dinosaur, but this is my biggest one!
- S4482-4: [pause] [calmly] So Trevor gave up and slid his dinosaur across the floor. [slowly] As it came close to the flashlight, the shadow on the wall grew and grew. Trevor stopped. [thoughtful] He pushed the toy back toward the wall, and the shadow got smaller.
- S4482-5: [in a big, bold voice, delighted] Close to the flashlight, the shadow gets bigger! he said. [calmly] So he set his dinosaur down near the flashlight.
- S4482-6: [in a big, bold voice, playfully] Roar! said Trevor. [slowly] Now a giant dinosaur was on the wall, taller than Mom, [playful] and Mom hid behind a pillow.
- S4482-7: [slowly, warmly] A shadow falls on the side away from the light. Close to the flashlight, a shadow on the wall gets bigger.

### Only a cloud (S4492, sun-moon-clouds-stars)

- S4492-1: [warmly] Natasha had made a house from a big box, out on the grass. [calmly] It had a door, a window and a soft blanket inside.
- S4492-2: [slowly] A big gray cloud slid slowly over the yard, and Mom asked, [in a low, kind voice, curious] Should we carry your house in? [calmly] Natasha laughed and said, [in a clear, merry voice, laughing] It is only a cloud! Clouds are soft and fluffy!
- S4492-3: [surprised] Plop! [calmly] Something cold landed right on the tip of her nose. [playful] Plop, plop! [calmly] More of it landed on the roof of her house.
- S4492-4: [pause] [calmly] Natasha looked up at the gray cloud. [in a clear, merry voice, surprised] Water! she said. It is coming out of the cloud! Is the cloud made of water?
- S4492-5: [in a low, kind voice, warmly] It is, said Mom. A cloud is made of tiny drops of water. When the drops join and get big and heavy, they fall as rain.
- S4492-6: [in a clear, merry voice, excited] Then more drops are coming! said Natasha. Quick, my house! [calmly] She took one side and Mom took the other, and they carried it up onto the porch.
- S4492-7: [slowly] Down came the rain, and the box house stayed dry. [warmly] Natasha sat inside it with Mom beside her and watched the puddles grow. [in a clear, merry voice, proudly] That cloud brought a lot of rain, she said.
- S4492-8: [slowly, warmly] Clouds are made of tiny drops of water, and clouds can bring rain.

### Wait for me, wagon! (S4497, push-and-pull)

- S4497-1: [warmly] Posy was taking her bear for a ride. [calmly] Bear sat in the little red wagon, and Mom watched from the sofa.
- S4497-2: [in a light, chirpy voice, cheerful] Let's go, wagon! said Posy. [calmly] But the wagon stayed right where it was. [in a light, chirpy voice, puzzled] It will not go by itself! she said.
- S4497-3: [calmly] So Posy went behind the wagon and gave it a push. [surprised] Away it rolled! It rolled all the way across the rug, and it left Posy behind.
- S4497-4: [in a light, chirpy voice, calling out] Wait for me, wagon! said Posy. [calmly] She caught up and pushed again, and away it rolled again. [in a light, chirpy voice, thoughtful] When I push you, you go away from me! she said.
- S4497-5: [pause] [thoughtful] Then Posy went around to the front of the wagon, where its long handle lay on the rug. [slowly] She took the handle in her hand and pulled, and the wagon came toward her.
- S4497-6: [in a light, chirpy voice, delighted] A pull brings you to me! said Posy. [calmly] She walked to the window and back, and the wagon rolled along right behind her. [warmly] Bear had a lovely ride, and Mom waved as they went by.
- S4497-7: [slowly, warmly] A push moves a thing away from you. A pull brings it toward you.

### Go to bed, ball! (S4502, start-stop-turn)

- S4502-1: [warmly] It was bedtime for the toys. [calmly] The ball's bed was a little blue mat at the end of the hall, right by the wall.
- S4502-2: [calmly] Anders sat down at the other end, and Grandma sat beside him. [in a clear, steady voice, firmly] Go to bed, ball! he said, [calmly] and he gave it a hard push.
- S4502-3: [calmly] The ball started to roll, fast and far down the hall. [surprised] Bump! [calmly] It hit the wall and bounced back, and Anders stopped it with both hands.
- S4502-4: [in a clear, steady voice, firmly] You need a bigger push! said Anders, [calmly] and he pushed as hard as he could. [surprised] Bump! [playful] This time it rolled right back past him, and Grandma caught it.
- S4502-5: [pause] [thoughtful] Grandma handed the ball back, and Anders sat and thought. [in a clear, steady voice, thoughtful] A hard push sends you far, he said. Too far! You hit the wall, and back you come.
- S4502-6: [calmly] So he gave the ball a gentle push. [slowly] It rolled only a little way and stopped in the middle of the hall.
- S4502-7: [calmly] Anders walked up and gave it one more gentle push. [slowly] The ball rolled slowly onto the blue mat and stayed. [in a clear, steady voice, whispering] Good night, ball, whispered Anders, [softly] and Grandma whispered it too.
- S4502-8: [slowly, warmly] A hard push sends a thing far, and a gentle push sends it only a little way.

### Waiting for the wind (S4507, what-is-the-weather)

- S4507-1: [warmly] Emil had a yellow kite with a long tail, and Papa took him to the park to fly it. [calmly] The sun was shining in a blue sky.
- S4507-2: [in a bright, eager voice, cheerful] Fly, kite! said Emil, [calmly] and he held it up high. [disappointed] But the kite only hung there. [in a deep, easy voice, kindly] A kite needs wind to fly, said Papa, and today not one leaf is moving.
- S4507-3: [slowly] Then gray clouds came and covered the sky. [playful] Plip, plop! [calmly] Rain began to fall, so Papa opened the big umbrella he had brought, and they walked home under it.
- S4507-4: [calmly] Emil sat at the window with his kite on his lap. [in a bright, eager voice, thoughtful] First it was sunny, he said. Then it was cloudy, and now it is rainy. The weather keeps changing!
- S4507-5: [pause] [thoughtful] So he kept watching. [slowly] Soon the rain stopped, and the leaves on the tree began to shake and flap.
- S4507-6: [in a bright, eager voice, delighted] I cannot see the wind, said Emil, but I can see it blow the leaves. The weather changed again, Papa! It is windy now, so my kite can fly!
- S4507-7: [cheerful] Back to the park they went. [surprised] Emil held the kite up, and whoosh! [warmly] The wind lifted it high above the grass, and Papa helped him hold the string.
- S4507-8: [slowly, warmly] The weather can change in one day.

### Mirabel's tree (S4512, day-night-seasons)

- S4512-1: [warmly] The big tree in the park was Mirabel's favorite. [calmly] One cool fall day, its leaves had turned orange and red, and they were falling.
- S4512-2: [in a soft, wondering voice, calling out] Come back, leaves! said Mirabel. [calmly] She held one up to a low branch, but it fluttered down. [in a soft, wondering voice, worried] Is my tree broken, Grandpa? she asked.
- S4512-3: [in a slow, gentle voice, kindly] No, said Grandpa, it is fall. Winter comes here next, and the tree will be bare, with no leaves. [calmly] Mirabel held her red leaf tight all the way home.
- S4512-4: [slowly] The sun went down, and the night came. [warmly] In the morning the sun came up again, and they walked back to the park.
- S4512-5: [pause] [calmly] Mirabel stopped under the tree. [in a soft, wondering voice, thoughtful] Day and night take turns, she said, and the day comes back again and again. [in a soft, wondering voice, hopeful] Grandpa, do the leaves come back too?
- S4512-6: [in a slow, gentle voice, warmly] Not these, said Grandpa, but new leaves will come. The seasons take turns here too. Spring, summer, fall and winter come, and then spring comes again.
- S4512-7: [calmly] So Mirabel waited. [slowly] Winter came with cold days, and the tree stood bare.
- S4512-8: [warmly] Then one spring day, tiny new leaves sat on every branch. [in a soft, wondering voice, delighted] Spring came back! said Mirabel. It is a pattern!
- S4512-9: [slowly, warmly] Day and night take turns, and the seasons come in order, again and again.

### Did my leaf grow? (S4517, tools-help-us-look)

- S4517-1: [warmly] Halima came in from the yard with Mom and a big yellow leaf. [calmly] On the kitchen table sat Mom's three tools.
- S4517-2: [in a small, bright voice, curious] I want to see these tiny lines better, said Halima. [calmly] Mom picked up the magnifying glass. [in a warm, steady voice, gently] We hold it together, she said, because glass can break. [surprised] Through the round glass, the tiny lines looked big!
- S4517-3: [calmly] Halima gasped. [in a small, bright voice, worried] Mom, did my leaf grow? she asked. [calmly] She peeked over the glass with just her eyes, and the lines were tiny again. [in a small, bright voice, relieved] It did not grow, she said. It only looks bigger!
- S4517-4: [pause] [calmly] Next Halima laid her big leaf on one side of the balance scale. Mom set a little wooden block on the other side. [in a small, bright voice, sure of herself] My leaf is bigger, said Halima. It will go down!
- S4517-5: [surprised] But the block's side went down, and the leaf's side went up! [in a small, bright voice, amazed] The little block is heavier, said Halima.
- S4517-6: [in a small, bright voice, curious] How much water does the window plant get? she asked. [calmly] Mom poured the water into the measuring cup, and it came up high. [in a small, bright voice, delighted] That is a lot of water! said Halima.
- S4517-7: [slowly, warmly] A magnifying glass makes a small thing look bigger. A balance scale shows which thing is heavier. A measuring cup shows how much there is.

### Whose snake is longer? (S4522, the-right-science-tool)

- S4522-1: [warmly] Lionel and Grandpa each rolled a play dough snake. [calmly] Lionel made a short, fat one. Grandpa made a thin one, and it lay in a curl.
- S4522-2: [in a quick, bouncy voice, curious] Whose snake is longer? asked Lionel. [calmly] He could not tell just by looking, so he picked his favorite tool. Grandpa held the magnifying glass with him.
- S4522-3: [calmly] Through the glass, both snakes looked bigger. Lionel frowned. [in a quick, bouncy voice, puzzled] This tool does not tell me which is longer, he said.
- S4522-4: [calmly] So he set one snake in each pan of the balance scale, and his fat snake went down. [in a quick, bouncy voice, thoughtful] Mine is heavier, said Lionel, but is it longer?
- S4522-5: [pause] [in a deep, kind voice, gently] What do you want to find out? asked Grandpa. [calmly] Lionel thought about it for a while. [in a quick, bouncy voice, delighted] How long they are, he said, so I need the ruler!
- S4522-6: [calmly] He laid his snake straight along the ruler, with one end at the start. [slowly] Then Grandpa uncurled his thin snake beside it, and it went much farther along.
- S4522-7: [in a quick, bouncy voice, joyful] Yours is longer, Grandpa, and mine is heavier! said Lionel. Each tool told me one thing.
- S4522-8: [slowly, warmly] Each tool answers its own question. First ask what you want to find out, and then pick the tool.

### What is in the bag? (S4527, i-wonder-pk3)

- S4527-1: [warmly] Grandma came home with a big paper bag, folded shut at the top. [calmly] She set it on the kitchen table and smiled at Beckett.
- S4527-2: [calmly] Beckett walked all the way around the table. [in a high, eager voice, curious] The bag is big, he said. [in a soft, merry voice, cheerful] Yes, it is, said Grandma, [calmly] and she sat down beside him.
- S4527-3: [in a high, eager voice, hopeful] The bag smells good, he said. [in a soft, merry voice, playful] Yes, it does! said Grandma. [slowly] Beckett had told her two things, and he still did not know what was in the bag.
- S4527-4: [pause] So this time, Beckett asked a question. [in a high, eager voice, curious] What is in the bag? he said. [in a soft, merry voice, delighted] Warm bread! said Grandma, [calmly] and she opened the bag to show him.
- S4527-5: [calmly] Now Beckett had more questions. [in a high, eager voice, curious] Where did the bread come from? he asked. [in a soft, merry voice, warmly] It came from the bakery by the park, said Grandma, where the baker made it this morning.
- S4527-6: [in a high, eager voice, curious] Who is it for? he asked. [calmly] Grandma laughed. [in a soft, merry voice, kindly] It is for you and me, she said, and for Grandpa too.
- S4527-7: [warmly] She tore off a soft, warm piece for him. [in a high, eager voice, delighted] When I ask, I find out! said Beckett.
- S4527-8: [slowly, warmly] When we want to know, we can ask a grown-up, and find out together. Every real question is a good one.

### By the back step (S4532, ask-about-what-you-see)

- S4532-1: [warmly] Cecily and Dad sat on the back step. [calmly] Cecily looked down, and she saw something small moving by her shoe.
- S4532-2: [calmly] She bent down and looked closely. [in a clear, singsong voice, amazed] Ants are walking in a line! she said. And every ant is carrying a tiny white bit. [in a clear, singsong voice, curious] What are they carrying, Dad?
- S4532-3: [in an easy, low voice, kindly] I do not know yet, said Dad. We can look as long as we like, but we do not touch them. [calmly] So Cecily looked again, all along the line.
- S4532-4: [calmly] At one end lay a piece of her cracker from lunch. [in a clear, singsong voice, delighted] They are carrying my cracker, one crumb at a time! she said. [calmly] Then she had a new question. [in a clear, singsong voice, curious] Where are they taking it? she asked.
- S4532-5: [pause] [calmly] Cecily walked slowly beside the line, all the way to the fence. [slowly] There the ants went down into a little hole in the ground.
- S4532-6: [in an easy, low voice, warmly] That is their home, said Dad. [calmly] Cecily looked, but the hole was too dark to see into. [in a clear, singsong voice, curious] What is it like inside? she asked.
- S4532-7: [in an easy, low voice, gently] We do not know yet, said Dad, and that is fine. [calmly] So Cecily made a plan. [in a clear, singsong voice, cheerful] Let's find a book about ants, she said.
- S4532-8: [slowly, warmly] First, we say what we see, and then we ask a question about it.

### Who took my ice? (S4537, try-it-and-see)

- S4537-1: [warmly] Dad gave Darcy one piece of ice in a little blue bowl. [in a calm, friendly voice, gently] It is for looking, he said, and not for your mouth.
- S4537-2: [calmly] The ice was shiny and cold, and Darcy wanted to keep it. So she set the bowl on the table, and she went to take her nap.
- S4537-3: [surprised] When she woke up, her ice was gone, and there was only water in the bowl! [in a sweet, piping voice, upset] Who took my ice? said Darcy. And who left this water?
- S4537-4: [pause] [in a calm, friendly voice, gently] I did not, said Dad, and nobody else was here. [slowly] Darcy looked at the water for a long time, and then she began to wonder. [in a sweet, piping voice, thoughtful] Dad, did my ice turn into water? she asked.
- S4537-5: [in a calm, friendly voice, cheerful] Let's try it and see, said Dad. [calmly] He put a new piece of ice in the bowl on the table. [in a sweet, piping voice, eager] Put one in the freezer too, said Darcy, [calmly] and Dad did.
- S4537-6: [calmly] After supper, they looked. [surprised] The ice on the table was water again, but the ice in the freezer was still ice!
- S4537-7: [in a sweet, piping voice, delighted] My ice melts in the warm room, said Darcy. Nobody took it! [warmly] Now she knew where to keep her ice.
- S4537-8: [slowly, warmly] We wonder, we try it, and we look!

### No room for Teddy (S4547, babies-grow-up)

- S4547-1: [warmly] Zadie's new puppy, Scamp, was just as big as her teddy bear. [calmly] They sat side by side in one little basket, and there was room to spare.
- S4547-2: [slowly] Weeks and weeks went by. [calmly] One morning Scamp climbed into the basket, and he filled it all up. [surprised] There was no room for Teddy at all!
- S4547-3: [in a quick, bubbly voice, surprised] Mom, the basket got smaller! said Zadie. [in a smooth, friendly voice, curious] Did it? asked Mom. [calmly] Zadie thought of a way to find out.
- S4547-4: [calmly] When Scamp trotted off to his water bowl, she set Teddy in the basket all alone. [slowly] Teddy fit just the way he always had, with room to spare.
- S4547-5: [pause] [in a quick, bubbly voice, thoughtful] The basket is the same size, said Zadie, and Teddy is the same size. [in a quick, bubbly voice, delighted] Scamp, it is you! You got bigger!
- S4547-6: [in a smooth, friendly voice, warmly] He did, said Mom, since a puppy is a living thing, and living things grow. One day Scamp will be a big dog. Teddy is a toy, so he stays the same size.
- S4547-7: [calmly] Zadie stood up as tall as she could. [in a quick, bubbly voice, proudly] I am a living thing too, she said, so I am growing! [in a smooth, friendly voice, warmly] You are, said Mom, [warmly] and she gave her a big hug.
- S4547-8: [slowly, warmly] Living things start small, and they grow bigger.

### Vito's loudest song (S4557, care-for-a-living-thing)

- S4557-1: [warmly] Nana had a gray rabbit named Velvet, with long soft ears. [calmly] Vito loved her, and today he was Nana's helper.
- S4557-2: [cheerful] Vito gave Velvet his best things. [calmly] He set his red truck in her pen, and he sang her his loudest song. [surprised] Velvet hopped into her little house and stayed there.
- S4557-3: [in a husky, sunny voice, disappointed] She does not like my helping, said Vito. [calmly] Nana knelt down beside him. [in a low, cozy voice, kindly] Velvet is not a toy, she said. What does she need?
- S4557-4: [calmly] So Vito took his truck out and looked all around the pen. [thoughtful] Her food bowl was full, but her water bowl was empty. [in a husky, sunny voice, excited] She needs water! he said, [calmly] and Nana helped him fill it with clean water.
- S4557-5: [pause] [warmly] Out came Velvet, and she drank and drank. [slowly] Then she lay down on her soft bed, and her eyes closed. Vito wanted to pet her so much. [in a husky, sunny voice, whispering] But she is asleep, he whispered, so we let her sleep.
- S4557-6: [warmly] When Velvet woke up, she hopped over to him. [in a husky, sunny voice, hopeful] May I pet her now? asked Vito. [in a low, cozy voice, warmly] Yes, said Nana. [slowly] He stroked her back with a soft, gentle hand, and then they washed their hands.
- S4557-7: [slowly, warmly] A pet that lives with us needs our help, and a grown-up helps us each time.

### Plop! Plink! (S4542, guess-then-try)

- S4542-1: [warmly] Dad set a big tub of water on the low table and stayed right beside it. [calmly] Yvette had two spoons, a mug and an apple to wash.
- S4542-2: [calmly] She held up the spoons. [in a bold, bouncy voice, confident] The big one will sink, she said, and the little one will float. [in a warm, rumbly voice, kindly] That is your prediction, said Dad. A guess we make before we try is a prediction.
- S4542-3: [playful] Plop! The big wooden spoon floated on top of the water. Plink! [surprised] The little metal spoon sank to the bottom. [in a bold, bouncy voice, disappointed] I was wrong, said Yvette with a frown.
- S4542-4: [pause] [thoughtful] She looked hard at the two spoons. [in a bold, bouncy voice, slowly] The big one floats, she said, and the little one sinks. [in a bold, bouncy voice, surprised] So big or small does not tell me! I have to try it and see.
- S4542-5: [calmly] Next came the apple, and she thought about it. [in a bold, bouncy voice, confident] It will sink, she said. [surprised] In it went, and up it bobbed to the top! [in a bold, bouncy voice, laughing] Wrong again! laughed Yvette, and now I know an apple floats!
- S4542-6: [calmly] Last came the mug, full of water. [in a bold, bouncy voice, thoughtful] It will sink, said Yvette. [calmly] Down it went, to the bottom, and Dad handed her the towel. [in a warm, rumbly voice, cheerful] Right this time! he said.
- S4542-7: [slowly, warmly] A prediction can be wrong, and that is fine, because now we know.

### Looking for Stripes (S4552, how-living-things-change)

- S4552-1: [warmly] A striped caterpillar lived in a net house on the classroom shelf. [calmly] Winona named him Stripes, and she visited him every morning.
- S4552-2: [calmly] Stripes ate leaf after leaf, and he grew fat. [worried] One morning, Winona could not find him. [slowly] A little green shape hung from the top of the net, as still as a leaf.
- S4552-3: [in a soft, serious voice, worried] Where did Stripes go? she asked. [in a calm, bright voice, kindly] That green shape is a chrysalis, said her teacher. Let's keep watching.
- S4552-4: [slowly] They watched it day after day. [surprised] At last, one morning, the chrysalis was open and empty, and a butterfly sat beside it, opening its orange wings.
- S4552-5: [pause] [calmly] Winona looked at the empty chrysalis, and then at the butterfly. [in a soft, serious voice, delighted] That is Stripes! she said. First he was a caterpillar, then he became a chrysalis, and now he is a butterfly!
- S4552-6: [in a calm, bright voice, warmly] He is, said her teacher, and a butterfly changes a great deal. [in a soft, serious voice, curious] Will he turn back? asked Winona. [in a calm, bright voice, kindly] No, said her teacher. A hen never turns back into a chick, and he will not turn back either.
- S4552-7: [cheerful] Outside, they opened the net house, and up flew the butterfly. [in a soft, serious voice, calling out] Goodbye, Stripes! called Winona. You look so different now!
- S4552-8: [slowly, warmly] Living things change as they live, and the changes come in order.

### Stony will not eat (S4562, what-living-things-need)

- S4562-1: [warmly] On a walk with Mom, Verity found a smooth gray rock, as big as her two hands. [in a sweet, sure voice, delighted] You are my pet, she told it, and your name is Stony.
- S4562-2: [cheerful] At home, she gave Stony a dish of water and a cracker. [calmly] She made him a shelter from a shoebox, with the lid off so that he had air.
- S4562-3: [calmly] In the morning, the dish was still full, and the cracker was still there. [in a sweet, sure voice, worried] Stony will not eat or drink! said Verity. Is he sick, Mom?
- S4562-4: [pause] [surprised] Just then, a little brown bird landed outside the window. [calmly] It drank from a puddle and pecked up a bite to eat. Then it flew to its nest.
- S4562-5: [thoughtful] Verity looked at the bird, and then at Stony. [in a sweet, sure voice, thoughtful] The bird is living, she said, so it needs water, food, air and shelter. [in a sweet, sure voice, surprised] But Stony is not living. He needs nothing at all!
- S4562-6: [in a light, gentle voice, warmly] That is right, said Mom, [warmly] and they both laughed out loud. [calmly] So they carried the dish of water outside for the birds. Stony sat on the shelf and needed nothing.
- S4562-7: [slowly, warmly] Animals and people need water, food, air and shelter. A rock is not living, so it needs no water, no food and no air.

### The last tub (S4567, rocks-soil-sand-water)

- S4567-1: [warmly] Grandpa set a row of tubs on the back step. [in a slow, friendly voice, playful] Close your eyes, Dulcie, he said. What can your hands tell you?
- S4567-2: [calmly] Dulcie shut her eyes and reached into the first tub. Something felt hard, and it was all one piece. [in a light, quick voice, sure of herself] A rock! she said.
- S4567-3: [calmly] The next thing was soft, and it broke into crumbs when she squeezed it. [in a light, quick voice, cheerful] Soil! said Dulcie. [calmly] Then her fingers found lots of tiny, dry grains. [in a light, quick voice, delighted] Sand! she said.
- S4567-4: [calmly] Next, something cool dripped from her fingers, and Dulcie laughed. [in a light, quick voice, joyful] Water! she said. [warmly] Grandpa stayed right beside her.
- S4567-5: [pause] [slowly] But the last tub held a puzzle. It was wet, but it did not drip. It was soft and thick, and it stuck to her hand.
- S4567-6: [calmly] Dulcie frowned. [in a light, quick voice, puzzled] It is wet, but it is not water, she said. It is soft, but it is not crumbly like soil.
- S4567-7: [in a light, quick voice, thoughtful] Is it both? [in a light, quick voice, eager] Grandpa, did you pour water on the soil? she asked. [surprised] Then she opened her eyes, and there was dark brown mud!
- S4567-8: [in a light, quick voice, delighted] Water and soil make mud! said Dulcie, and they went to wash their hands.
- S4567-9: [slowly, warmly] A rock is hard, soil is crumbly, sand is made of tiny grains, and water is wet. Water and soil make mud.

### A wall for the turtle (S4572, what-the-earth-gives-us)

- S4572-1: [warmly] Eudora wanted a wall around her toy turtle. [calmly] She scooped dry sand into a line in the sandbox, but the grains slid back down.
- S4572-2: [in a clear, steady voice, thoughtful] Dry sand is too loose, she said. [calmly] So Mom helped her tip the watering can, and they wet the sand. [cheerful] Now it stuck together, and she patted it into a little wall.
- S4572-3: [slowly] That night, rain drummed on the roof. [calmly] In the morning, Eudora ran out with Mom to look. [surprised] Her wall was gone! Only a low, wet bump of sand was left.
- S4572-4: [in a clear, steady voice, upset] The rain washed it away, said Eudora. [pause] [in a clear, steady voice, thoughtful] What stays strong in the rain? she asked, and she looked all around the yard.
- S4572-5: [calmly] By the fence lay some smooth gray rocks, each one bigger than her hand. [slowly] They were wet from the rain, and they were as hard as ever.
- S4572-6: [in a clear, steady voice, delighted] Rocks! said Eudora. [calmly] She set them in a row around her turtle. Then she poured water over them to test her wall, [surprised] and it did not move.
- S4572-7: [in a clear, steady voice, sure of herself] Wet sand is for sandcastles, said Eudora, and rock is for walls. [warmly] The turtle sat snug inside.
- S4572-8: [slowly, warmly] Rock is hard and strong, so we build walls with it. It stays hard, even in the rain.

### Poor little nest (S4577, care-for-the-outdoors)

- S4577-1: [warmly] At the park, Calder saw a little nest on a low branch. [calmly] It was round and made of twigs, and nobody was in it.
- S4577-2: [in a soft, husky voice, worried] Poor little nest! said Calder. It is all alone. [in a soft, husky voice, eager] I will take it home and keep it safe.
- S4577-3: [calmly] He stretched up on his toes. [in a deep, easy voice, gently] Wait, said his uncle. We look first, and we do not touch. [calmly] So Calder put his hands down, and they stepped back to watch.
- S4577-4: [pause] [surprised] Soon a bird with a twig in its beak flew to the branch. [slowly] It hopped into the nest and tucked the twig in.
- S4577-5: [calmly] Calder's mouth fell open. [in a soft, husky voice, amazed] The nest is not alone, he whispered. It is the bird's home, and it belongs right here in its tree!
- S4577-6: [warmly] Calder still wanted to help. [calmly] The wind had dropped a paper cup on the grass. [in a soft, husky voice, hopeful] May I pick that up? he asked.
- S4577-7: [in a deep, easy voice, kindly] It is only paper, said his uncle, so yes, with me. [cheerful] The cup went into the trash can, and they washed their hands.
- S4577-8: [in a soft, husky voice, joyful] I left your home alone, Calder told the bird, and I cleaned your yard!
- S4577-9: [slowly, warmly] We put trash in the trash can, and we leave the nest in its tree. That is caring for the outdoors!

### Too small for a foot (S4582, use-it-again)

- S4582-1: [warmly] Amos had a favorite sock, the one with green stripes. [calmly] One morning he pulled and pulled, and it would not go past his toes.
- S4582-2: [in a low, cheerful voice, gently] It is too small now, said Dad. You grew! [calmly] Amos hugged the sock. [in a bright, bubbly voice, upset] But I am not done with it, he said.
- S4582-3: [slowly] He turned it over and over. It could not be a sock for his foot anymore. [pause] [surprised] Then he poked his hand inside, and it fit just right!
- S4582-4: [calmly] His fingers wiggled, and the sock opened its mouth. [in a bright, bubbly voice, squeaky and playful] Hello! said Amos in a squeaky voice. [in a bright, bubbly voice, delighted] Dad, it is a puppet!
- S4582-5: [warmly] Dad helped him draw two round eyes with a marker. [calmly] Now the puppet needed a place to sing.
- S4582-6: [thoughtful] Amos looked at the empty box from his new shoes. [calmly] He stood it on its side, and the puppet popped up behind it. [in a bright, bubbly voice, joyful] This box is his stage! he said.
- S4582-7: [calmly] Only the box's crinkly paper was left. Dad checked their town's list, and clean paper was on it. [cheerful] So into the recycling bin it went.
- S4582-8: [warmly] That night, the too-small sock put on a big show.
- S4582-9: [slowly, warmly] When we find a new job for an old thing, we use it again. A sock can become a puppet!

### A tower for Giraffe (S4587, what-can-we-build-with)

- S4587-1: [warmly] Sabine's toy giraffe had a very long neck. [in a light, chirpy voice, eager] I will build you a tower, she told him, and it will be as tall as you!
- S4587-2: [calmly] She rolled three balls of play dough and set one on top of another. [playful] Squish! [disappointed] The soft dough squashed down, and her tower was short and fat.
- S4587-3: [calmly] So she stood a sheet of paper up on its end and let go. [playful] Flop! [calmly] The thin paper bent right over, and Grandpa looked up from his chair.
- S4587-4: [pause] [thoughtful] Sabine frowned at the fat lump and the bent paper. [calmly] Then she knocked on a wooden block. [in a light, chirpy voice, surprised] This one is hard, she said, and it does not bend!
- S4587-5: [cheerful] She set one block on another, up and up, until four blocks stood as tall as Giraffe's nose. [proudly] Her tower did not squish, and it did not flop.
- S4587-6: [in a deep, gentle voice, kindly] Giraffe looks sleepy now, said Grandpa. [thoughtful] Sabine did not pick a block this time. [warmly] She folded her soft blanket into a cozy bed, and she tucked him in.
- S4587-7: [slowly, warmly] Blocks stack up tall, and a blanket makes a cozy bed. We pick the one that can do the job!

### Zip went the paper (S4597, find-a-way-to-fix-it)

- S4597-1: [warmly] Renata had a big sheet of paper, rolled up like a tube. [calmly] She wanted to draw a long, long train on it.
- S4597-2: [calmly] She rolled it out flat on the floor, and she let go. [playful] Zip! The paper rolled right back up. [in a clear, sing-song voice, puzzled] That is a problem, said Renata.
- S4597-3: [calmly] First she held one end flat with her hand. [playful] Zip! The other end rolled up to meet it. [in a clear, sing-song voice, thoughtful] That way did not work, she said, [calmly] and Mom sat down beside her to watch.
- S4597-4: [calmly] Next Renata pulled off one sock and set it on that end, [surprised] and the paper rolled up with the sock inside! [in a clear, sing-song voice, giggling] My sock is too light, she giggled. [slowly] Then she looked all around the room.
- S4597-5: [pause] [calmly] On the low shelf sat her two big picture books, the ones with the hard covers. [in a clear, sing-song voice, delighted] These are heavy, said Renata. [warmly] She put one on each end of the paper, and the paper stayed flat.
- S4597-6: [cheerful] Now she drew her train, all the way from one book to the other.
- S4597-7: [slowly, warmly] When one way does not work, try another way!

### The floppy barn (S4592, tools-to-build-with)

- S4592-1: [warmly] Lowell's toy horse needed a barn. [calmly] So Lowell took his crayon and drew a plan, a barn with a door and a little flag on top.
- S4592-2: [calmly] He set a sheet of paper on its edge for the first wall. [playful] It leaned and it leaned, [surprised] and then it flopped right over on top of the horse!
- S4592-3: [pause] [in a bright, breathy voice, puzzled] Why did it flop? asked Lowell. [calmly] He pinched the paper, and it bent in his fingers. Then he knocked on a cardboard box. [in a bright, breathy voice, delighted] Paper is too thin for a wall, he said, but this is strong!
- S4592-4: [calmly] The box stood up well, but it had no door. [in a bright, breathy voice, curious] Can my scissors cut one? asked Lowell. [in a soft, crinkly voice, kindly] A box is too thick for child scissors, said Grandma, so a grown-up cuts it. [calmly] She cut the door.
- S4592-5: [warmly] The flag was a job for Lowell. [calmly] With Grandma right beside him, he cut a flag out of red paper, snip, snip. [in a bright, breathy voice, proudly] Thin paper is just right for a flag! he said. [calmly] A piece of tape held it on top.
- S4592-6: [playful] Clip, clop! In through the door went the horse.
- S4592-7: [slowly, warmly] We pick what fits the job! When something goes wrong, we ask why, and we try another way.

### The bridge that sagged (S4602, plan-build-test)

- S4602-1: [warmly] Jerome laid a blue scarf on the floor for a river. [calmly] His yellow toy truck had to get across, and that was a problem.
- S4602-2: [calmly] First he made a plan. He drew two blocks with a bridge on top, and Dad cut him a strip of thin cardboard. [cheerful] Next Jerome built the bridge, just like his drawing.
- S4602-3: [slowly] Then came the test. [calmly] He set the truck on the bridge, and the flat strip sagged down in the middle. [disappointed] The truck sat in the dip.
- S4602-4: [in a quiet, husky voice, sadly] I built it wrong, said Jerome, [gently] and his chin wobbled. [in a slow, easy voice, curious] Did you? asked Dad. What did your test tell you?
- S4602-5: [pause] [calmly] Jerome poked the strip, and it bent under one finger. [in a quiet, husky voice, thoughtful] It is too bendy, he said. [surprised] He pinched its long sides up and poked it again. Now it was hard to bend! Dad helped him press the folds.
- S4602-6: [calmly] He had changed one thing, so he tested again. [delighted] He rolled the truck over the river to the other side, and the bridge held.
- S4602-7: [slowly, warmly] When the bridge does not hold, that is not bad. It tells us what to change.

### A cook on the fridge (S4607, people-i-know)

- S4607-1: [warmly] Margo found an old picture on the fridge. [calmly] There she was, much smaller than now, with a tall stack of pancakes.
- S4607-2: [curious] But who was that beside her? [calmly] Somebody stood there in a tall white hat and a big white jacket.
- S4607-3: [in a high, chirpy voice, surprised] Mom, a cook came to our house! said Margo. I do not know him.
- S4607-4: [in a soft, smiling voice, curious] Are you sure? asked Mom. [in a soft, smiling voice, gently] Look at the face and the hair, not at the clothes.
- S4607-5: [pause] [slowly] So Margo looked again, very close. [calmly] Under the tall hat, she saw bright red hair. [warmly] She saw a big red beard, and a smile she knew very well.
- S4607-6: [in a high, chirpy voice, delighted] That is Dad! she shouted. It is Dad in a cook's hat!
- S4607-7: [calmly] Just then, Dad walked in wearing his old green sweater. Margo held the picture up beside him. [cheerful] He had the same hair, the same beard and the same big smile.
- S4607-8: [in a soft, smiling voice, playful] But somebody is not in this picture, said Mom. Who is it? [calmly] Margo looked one more time, and then she laughed out loud. [in a high, chirpy voice, joyful] You, Mom! she said. You took the picture!
- S4607-9: [slowly, warmly] We know people by their faces and by their names. The clothes can be different, and Dad is still Dad!

### A dish for the frog (S4612, things-my-family-does)

- S4612-1: [warmly] Every Friday night was soup night at Julian's house. [cheerful] They ate bean soup in fuzzy slippers, and Grandpa played his harmonica.
- S4612-2: [calmly] One Friday, a little green frog hopped in at the back door. [playful] Hop, hop, hop, right past the table! [warmly] Julian laughed and laughed, and Mama let it back out.
- S4612-3: [calmly] The next Friday, Julian set a dish of water by the back door. [in a small, sweet voice, hopeful] It is for the frog, he said. He comes to soup night.
- S4612-4: [calmly] The soup was warm and good, and Grandpa played. [slowly] Julian watched and watched the door, but no frog hopped in. [sadly] His lip began to shake.
- S4612-5: [pause] [calmly] Grandpa put his harmonica down. [in a deep, crinkly voice, gently] How many times did the frog come? he asked. [in a small, sweet voice, sadly] One time, said Julian.
- S4612-6: [in a deep, crinkly voice, curious] And how many soup nights have we had? asked Grandpa. [calmly] Julian held up his fingers, and soon he ran out of them.
- S4612-7: [in a small, sweet voice, surprised] So many! he said. We do soup night again and again! [in a small, sweet voice, thoughtful] The frog came only one time.
- S4612-8: [cheerful] So Grandpa played, and Julian danced in his fuzzy slippers. [warmly] He left the dish by the door, just in case.
- S4612-9: [slowly, warmly] What a family does again and again is called a tradition. The frog came to supper only one time.

### Two days on one blanket (S4617, alike-and-different-families)

- S4617-1: [warmly] Clara and Hassan spread a blanket in the yard. [in a bright, bubbly voice, eager] We can play big family day! said Clara. [calmly] Her bear and his rabbit sat down to eat.
- S4617-2: [in a bright, bubbly voice, cheerful] First we eat corn cakes, said Clara, and my uncle plays the fiddle. [in a quick, sure voice, firmly] No, said Hassan. First we eat stuffed peppers, and my grandma shakes her tambourine.
- S4617-3: [in a bright, bubbly voice, firmly] We all wear yellow ribbons, said Clara. [in a quick, sure voice, firmly] We wear our new vests, said Hassan, [calmly] and he folded his arms. They frowned. [curious] Whose way was the right way?
- S4617-4: [pause] [calmly] Clara's dad was hanging the wash close by. [in a low, easy voice, curious] Is anything the same on both of your days? he asked.
- S4617-5: [slowly] Clara thought hard. [in a bright, bubbly voice, thoughtful] After we eat, everybody dances, she said.
- S4617-6: [calmly] Hassan's eyes went wide. [in a quick, sure voice, surprised] We dance too! he said. And then my grandpa tells us a story about when he was little. [in a bright, bubbly voice, delighted] So does my nana! said Clara.
- S4617-7: [cheerful] So they set out pretend corn cakes and pretend peppers, side by side. [joyful] Then the bear, the rabbit and the two friends danced until the blanket was a big mess.
- S4617-8: [slowly, warmly] Some things they do are different, and some are the same. Every family's day is a little different, and that is okay.

### Puddles, here I come! (S4622, at-the-store)

- S4622-1: [warmly] Lydia's feet had grown again. [calmly] Her rain boots pinched, so she and Grandma went to the shoe store.
- S4622-2: [calmly] Lydia saw them right away, a pair of shiny red boots. [in a big, bouncy voice, delighted] I choose these! she said, [calmly] and Grandma helped her pull them on.
- S4622-3: [playful] Stomp, stomp, stomp! [calmly] Lydia marched off toward the door in her new boots, singing as she went. [in a big, bouncy voice, joyful] Puddles, here I come!
- S4622-4: [in a warm, slow voice, gently] Wait for me, said Grandma, [calmly] and she took Lydia's hand. [in a warm, slow voice, curious] Whose boots are those? [in a big, bouncy voice, proud] Mine, said Lydia, because I chose them!
- S4622-5: [in a warm, slow voice, gently] You did choose them, said Grandma. What comes next? [pause] [slowly] Lydia looked back at the store helper, who stood by the counter. [in a big, bouncy voice, surprised] Oh! she said. We did not pay!
- S4622-6: [in a warm, slow voice, gently] Until we pay, they still belong to the store, said Grandma. [calmly] So she gave Lydia the money, and Lydia gave it to the store helper. He put her old boots in a bag.
- S4622-7: [in a big, bouncy voice, hopeful] Now are they mine? asked Lydia. [in a warm, slow voice, warmly] Now they are yours, said Grandma. [cheerful] Lydia held Grandma's hand all the way home, and she stomped in every puddle on the sidewalk.
- S4622-8: [slowly, warmly] A customer is a person who buys something! First we choose, next we pay, and last we take it home.

### A very full tent (S4627, what-people-need)

- S4627-1: [warmly] Rain tapped on the window, so Joaquin and Nana put up a tent in the living room. [calmly] Tonight they would camp inside.
- S4627-2: [in a merry, crackly voice, cheerful] Pack what you need, said Nana, [calmly] so Joaquin packed. [playful] In went his robot, his dump truck, his dinosaur and his big bouncy ball, and the tent was full!
- S4627-3: [calmly] Joaquin squeezed in beside the ball. All that packing had made him thirsty, and he looked at his robot. [thoughtful] The robot had no water.
- S4627-4: [pause] [calmly] He pushed the ball out and carried in his water bottle. [playful] Then his tummy rumbled, and the dinosaur was no help. [calmly] Out it went, and Nana passed in a jam sandwich.
- S4627-5: [calmly] The floor felt cold. [warmly] Out went the dump truck, and in came his warm, fuzzy sweater.
- S4627-6: [calmly] Nana peeked in. [in a merry, crackly voice, curious] That is not much, she said. [in a soft, husky voice, proud] It is what I need, said Joaquin. Water, food and clothing!
- S4627-7: [calmly] Nana pointed up, where the rain was tapping on the roof. [in a soft, husky voice, delighted] And shelter! he said.
- S4627-8: [in a merry, crackly voice, curious] What about your robot? asked Nana. [in a soft, husky voice, warmly] He is just for fun, said Joaquin, [calmly] and he hugged the robot. [in a soft, husky voice, cheerful] But fun can come too.
- S4627-9: [slowly, warmly] A need is something we must have to live and grow. A toy is fun, but it is not a need.

### Two things, one bag (S4632, things-we-buy)

- S4632-1: [warmly] The chain on Imani's bike kept slipping off. [calmly] So she and her uncle walked it to the bike shop, and a woman there fixed it. Uncle paid her.
- S4632-2: [calmly] On the way home, they stopped for bananas. [cheerful] Uncle paid for those too, and into a paper bag they went.
- S4632-3: [calmly] Grandpa was waiting on the porch. [in a clear, lively voice, proud] We paid for two things! said Imani. [calmly] She tipped the bag over, and out came the bananas.
- S4632-4: [slowly] Imani shook the bag, and then she looked inside it, all the way to the bottom. [in a clear, lively voice, puzzled] Where is the other thing? she asked. We paid two times!
- S4632-5: [pause] [calmly] Uncle only smiled. [in a low, cheerful voice, curious] What did we pay for at the bike shop? he asked. [calmly] Imani put on her helmet, and she pedaled across the yard. The chain stayed on!
- S4632-6: [in a clear, lively voice, delighted] It is not a thing at all! she called. We paid for the fixing!
- S4632-7: [in a low, cheerful voice, warmly] That is called a service, said Uncle, because it is work someone does for us. [calmly] Grandpa held up a banana. [in a deep, gentle voice, playful] A banana is a good, he said, since we can hold it. Who will use it? [in a clear, lively voice, joyful] Me! said Imani.
- S4632-8: [slowly, warmly] A consumer is a person who uses or buys goods and services. Uncle bought them, and Imani used them!

### Blue hands (S4637, places-at-school)

- S4637-1: [warmly] One morning, Philomena and Mom went to visit a school. [calmly] Philomena had never been inside one, and every place in it was new.
- S4637-2: [cheerful] A teacher set out blue paint, and Philomena painted with her fingers. [surprised] Soon her hands were blue all over!
- S4637-3: [in a tiny, piping voice, worried] I need to wash, she said. But where? [calmly] She did not know this room at all. [in a soft, low voice, gently] What does a place for washing have? asked Mom.
- S4637-4: [in a tiny, piping voice, thoughtful] Soap and water, said Philomena. [calmly] So she held her blue hands up high, and she looked all around.
- S4637-5: [slowly] She saw a place with big blocks, but there was no soap. She saw a place with lots of books, but there was no water.
- S4637-6: [calmly] She saw hooks with little coats on them. No soap, and no water! [pause] [surprised] Then, by the window, she saw a bottle of soap, and a tap for water beside it.
- S4637-7: [in a tiny, piping voice, joyful] The sink! said Philomena. [cheerful] She washed with Mom right beside her, and the blue ran off her hands.
- S4637-8: [calmly] Then Philomena looked back at the room. [in a tiny, piping voice, proud] Blocks, books and hooks, she said. I know where everything is now!
- S4637-9: [slowly, warmly] We wash our hands at the sink. The one with soap and water is the sink!

### By the brown dog (S4642, hills-rivers-and-parks)

- S4642-1: [warmly] Cormac and Dad spread their blanket in the big park. [calmly] Mom was coming to meet them, and soon Dad's phone rang.
- S4642-2: [in a light, laughing voice, cheerful] Where are you? asked Mom. [calmly] Dad held the phone out, and he said, [in a deep, calm voice, kindly] You tell her, Cormac.
- S4642-3: [calmly] Cormac looked around. [in a quick, husky voice, sure of himself] We are by the brown dog! he said. [calmly] But just then, the dog trotted off after a ball. [in a light, laughing voice, playful] I see lots of dogs! said Mom.
- S4642-4: [in a quick, husky voice, eager] We are under the cloud that looks like a fish! said Cormac. [slowly] Then the wind pulled the fish into a long white snake, and it floated away.
- S4642-5: [calmly] Cormac frowned. [in a quick, husky voice, thoughtful] The dog moved, and the cloud moved, he said. I need something that stays!
- S4642-6: [pause] [calmly] He turned all the way around, and then he pointed up over the trees. [in a quick, husky voice, joyful] Mom, look for the tall water tower! he said. It is easy to see, and it stays in one place. Walk toward it!
- S4642-7: [cheerful] Soon Mom came across the grass with her eyes on the tower. [in a light, laughing voice, proud] You picked a good landmark, she said, [warmly] and she hugged him.
- S4642-8: [slowly, warmly] A landmark is something that is easy to see and stays in one place. It helps us know where we are.

### Where is Bun? (S4647, find-it-on-a-map)

- S4647-1: [warmly] Bun the toy rabbit was hiding. [calmly] Grandma had hidden him, and now she handed Romilly a sheet of paper.
- S4647-2: [in a warm, crackly voice, playful] This is a map of our front room, said Grandma. It is a picture of the room from above. The star shows where Bun is.
- S4647-3: [cheerful] Romilly was in too much of a hurry for a map. She dropped it on the rug and peeked under the table. [calmly] She looked along the shelf. [surprised] No Bun!
- S4647-4: [slowly] So she flopped down by the paper and looked again. [in a bright, bouncy voice, thoughtful] This big round shape is the rug, she said. This one has a chair on each side, so it is the table!
- S4647-5: [calmly] But the star sat next to a little gap in the wall, and Romilly stared at it.
- S4647-6: [pause] [in a bright, bouncy voice, thoughtful] An opening in the wall, she said slowly. [calmly] Then she jumped up. [in a bright, bouncy voice, joyful] The door! said Romilly. The star is next to the door!
- S4647-7: [cheerful] She ran to the door and looked next to it. [surprised] Her rain boots stood there, and two long ears poked out of one.
- S4647-8: [in a bright, bouncy voice, delighted] There you are! said Romilly, [warmly] and she hugged him. [in a bright, bouncy voice, eager] Grandma, will you hide him again?
- S4647-9: [slowly, warmly] A map is a picture of a place from above! It shows us where things are.

### Wait for the wind (S4652, our-flags-and-our-promise)

- S4652-1: [warmly] Outside the library, Stellan and Grandpa stopped under two tall poles. [calmly] A flag hung at the top of each one.
- S4652-2: [slowly] There was no wind at all. Both flags hung straight down in soft folds of red, white and blue.
- S4652-3: [in a slow, rumbly voice, playful] Which one is the Texas flag? asked Grandpa. [calmly] Stellan pointed at one pole, and then at the other one.
- S4652-4: [in a clear, eager voice, puzzled] They look just the same, he said. Red, white and blue on this one, and red, white and blue on that one! [in a clear, eager voice, thoughtful] I need them to open up.
- S4652-5: [in a slow, rumbly voice, kindly] Then we will wait for the wind, said Grandpa. [pause] [calmly] So they waited, and at last the leaves began to shake. [surprised] The two flags lifted and opened wide.
- S4652-6: [in a clear, eager voice, joyful] Stars! shouted Stellan. That one has many little stars, and that one has just one big star!
- S4652-7: [in a slow, rumbly voice, kindly] Now you can tell, said Grandpa. Just one star is the Texas flag, for our state. Many stars is the United States flag, for our whole country.
- S4652-8: [calmly] The wind dropped, and the flags hung down again, but Stellan still knew which was which. [in a clear, eager voice, cheerful] Hello, many stars, and hello, one star! he said.
- S4652-9: [slowly, warmly] Many stars, the United States flag. Just one star, the Texas flag!

### One more game (S4657, our-class-votes)

- S4657-1: [warmly] There was time for one more game before supper. [calmly] Itzel wanted hide-and-seek, but her brother and her cousin wanted freeze dance.
- S4657-2: [in a kind, steady voice, cheerful] We can vote, said her aunt, so hands up for freeze dance! [calmly] Two hands went up and came down. [in a kind, steady voice, cheerful] Hands up for hide-and-seek!
- S4657-3: [slowly] Itzel wanted to win so much that she put up both her hands.
- S4657-4: [in a kind, steady voice, puzzled] Two votes for each game, said her aunt. But how can that be, when I see only three children?
- S4657-5: [pause] [calmly] Itzel looked up at her hands. [in a small, sure voice, thoughtful] One, two, she counted, [calmly] and her cheeks went pink.
- S4657-6: [in a small, sure voice, gently] I have two votes, she said, and that is not fair. [calmly] Then she put one hand down.
- S4657-7: [in a loud, cheerful voice, sure of himself] Now hide-and-seek has one vote, said her brother. Two is more than one, so freeze dance won!
- S4657-8: [gently] Itzel's chin wobbled. [in a kind, steady voice, gently] It is all right to be sad, said her aunt, [calmly] and she gave Itzel a squeeze. [in a kind, steady voice, gently] Hide-and-seek can have a turn another day.
- S4657-9: [cheerful] The music started, and everybody danced. [surprised] When it stopped, Itzel froze with one foot in the air, and she laughed. [warmly] The next day, hide-and-seek had its turn.
- S4657-10: [slowly, warmly] One friend, one vote! The one with more votes wins, and the other one can have a turn another day.

### A snake for Grandpa (S4662, paint-clay-and-crayons)

- S4662-1: [warmly] Corbin wanted to make a snake that Grandpa could hold in his hand. [calmly] On the table sat wet paint, a crayon and a lump of clay.
- S4662-2: [cheerful] First Corbin swished the paint with a big brush. [delighted] A long green snake spread out wide across his paper!
- S4662-3: [calmly] He tried to pick it up right away. [gasps] Oh no! [surprised] The snake smeared, and his fingers came up green.
- S4662-4: [in a low, kind voice, gently] Wet paint smears, said Grandpa, [calmly] and he wiped Corbin's fingers. So Corbin picked up the crayon.
- S4662-5: [calmly] His crayon snake was a small, dry line. Corbin touched it with one finger, and it did not smear. [puzzled] But it would not come up off the paper!
- S4662-6: [pause] [slowly] Corbin looked at the lump of clay. [calmly] He squeezed it, and it felt soft. [drawn out] So he rolled it in his hands, and he kept rolling until it grew long, long, long.
- S4662-7: [cheerful] Then he picked his snake up with both hands, and he said, Hold out your hand, Grandpa!
- S4662-8: [calmly] Grandpa held the clay snake, and it kept its shape. [in a low, kind voice, delighted] I can hold this one! he said.
- S4662-9: [slowly, warmly] Paint spreads out wide, clay keeps the shape we press, and a crayon makes a dry line. We pick the one that does what we want!

### Hold still, leaves! (S4667, art-from-many-things)

- S4667-1: [warmly] Ewan had some big leaves and a sheet of paper. [calmly] He laid the leaves down, with no glue, and they made a fish.
- S4667-2: [in a bright, quick voice, excited] Mom has to see this! said Ewan. [calmly] He picked up his paper to carry it to her in the kitchen.
- S4667-3: [surprised] Every leaf slid down, and the fish was gone.
- S4667-4: [gently] Ewan frowned at the leaves on the floor. [calmly] Then he laid them on the paper again. [slowly] This time he moved one leaf up, and he moved one leaf out to the side.
- S4667-5: [in a bright, quick voice, delighted] Look, Dad, now it is a bird! he said. I like the bird better than the fish. [in a bright, quick voice, worried] But how can I carry it to Mom?
- S4667-6: [pause] [calmly] Dad waited. Ewan looked at the loose leaves, and then he looked up at the shelf. [in a bright, quick voice, sure of himself] Glue will hold them! he said.
- S4667-7: [calmly] So Dad handed him the glue, and Ewan glued each leaf down. [slowly] They waited and waited for the glue to dry.
- S4667-8: [cheerful] At last Ewan held his picture up high, and not one leaf slid down. [warmly] He carried his bird all the way to the kitchen.
- S4667-9: [slowly, warmly] What we glue down stays. What we lay down with no glue can move and change.

### Guess my picture (S4672, my-picture-tells)

- S4672-1: [warmly] Isolde pushed her red crayon round and round and round on her paper. [calmly] Then she held her picture up for Papa and her big brother.
- S4672-2: [in a loud, cheerful voice, curious] Is it a ball? asked her brother. [calmly] Isolde shook her head from side to side, and she grinned.
- S4672-3: [in a deep, slow voice, playful] Is it a plate of noodles? asked Papa. [in a small, bright voice, giggling] No, no, no! said Isolde, [calmly] and she laughed.
- S4672-4: [calmly] Her brother guessed the sun, and Papa guessed a nest for a bird. [playful] It was not the sun, and it was not a nest.
- S4672-5: [calmly] Papa rubbed his chin. [in a deep, slow voice, puzzled] We are all out of guesses, he said.
- S4672-6: [pause] [in a small, bright voice, sure of herself] Then ask me! said Isolde. I made it, so I can tell you what it is.
- S4672-7: [curious] What is it? they both asked.
- S4672-8: [in a small, bright voice, joyful] It is me! said Isolde. I spun around and around in the yard today, so my line goes round and round.
- S4672-9: [warmly] Papa looked again, and now he could see her spinning. [cheerful] Her brother spun around on the rug until he sat down, laughing.
- S4672-10: [slowly, warmly] I made my picture, so I tell you what it is!

### Two moons (S4677, make-it-and-tell-it)

- S4677-1: [warmly] Marguerite pressed soft clay with her hands until it was round and flat. [calmly] Beside her, her cousin swished a brush of wet paint across his blue paper.
- S4677-2: [curious] What did you make? asked Marguerite, and her cousin said that it was the moon.
- S4677-3: [calmly] Marguerite frowned. [in a high, firm voice, upset] That is not the moon, she said, because I made the moon, and mine is clay!
- S4677-4: [calmly] Grandma came to look, and she did not pick one. She asked, [in a soft, warm voice, gently] How did you make it, Marguerite?
- S4677-5: [in a high, firm voice, proud] I pressed soft clay with my hands, and I made it round and flat, said Marguerite. [in a soft, warm voice, curious] And why did you choose the moon? asked Grandma. [in a high, firm voice, thoughtful] I saw it from my bed last night, said Marguerite.
- S4677-6: [calmly] Then her cousin had his turn. [in a quiet, steady voice, proud] I used a brush and wet paint, he said. I chose the moon because it shines at night.
- S4677-7: [pause] [slowly] Marguerite looked at his round, white moon for a long time. Then she looked at her own.
- S4677-8: [in a high, firm voice, amazed] We had the same idea, she said, and we made it two ways! [in a high, firm voice, cheerful] Both ways are right.
- S4677-9: [slowly, warmly] Think of an idea, make it, and then tell what it is, how you made it and why you chose it.

### One quick look (S4682, look-at-our-art)

- S4682-1: [warmly] A new picture was up on the wall at school. [calmly] Lorcan's friend had painted it, and she wanted him to see it.
- S4682-2: [calmly] Lorcan took one quick look. [in a quick, bouncy voice, cheerful] I see a big red barn! he said, [calmly] and he turned to go.
- S4682-3: [gently] His friend's smile went away. [in a small, soft voice, sadly] You missed something, she said.
- S4682-4: [pause] [calmly] So Lorcan came back, and this time he looked slowly. [slowly] His eyes started at the barn, and they went slowly, slowly, to the other side.
- S4682-5: [surprised] Way over there sat a little yellow duck! [in a quick, bouncy voice, delighted] I see your duck! said Lorcan, [calmly] and he reached out to pat it.
- S4682-6: [slowly] Then his finger stopped, a little way off. [calmly] The paint looked shiny and wet. [in a quick, bouncy voice, gently] I will point, he said, so I do not smudge your duck.
- S4682-7: [warmly] His friend smiled a great big smile. [in a small, soft voice, proud] That is Puddle, she said, and he is my very own duck.
- S4682-8: [in a quick, bouncy voice, cheerful] Hello, Puddle, said Lorcan. [calmly] The duck covered some of a round blue puddle. [in a quick, bouncy voice, surprised] You are on top, he said, so she painted you last! [calmly] Their teacher came to look slowly, too.
- S4682-9: [slowly, warmly] Look slowly, point near the art, and say what you see. Our friends like it when we look at their art!

### You saw my dots! (S4687, ask-about-the-art)

- S4687-1: [warmly] Setsuko's friend held up his new painting. [calmly] It was a big blue fish, and it had little green dots all along its back.
- S4687-2: [in a clear, light voice, cheerful] I like it, said Setsuko. [gently] Her friend gave a small shrug, and he said that everybody says that.
- S4687-3: [slowly] So Setsuko looked again, without hurrying.
- S4687-4: [in a clear, light voice, warmly] I like the little green dots on its back, she said. [calmly] Her friend's whole face lit up, and he said, [in a soft, husky voice, delighted] You saw my dots!
- S4687-5: [pause] [calmly] Setsuko leaned closer. [amazed] Each dot was so round! [slowly] She looked and looked, but looking could not tell her how he had done it.
- S4687-6: [curious] So she asked him, How did you make the dots?
- S4687-7: [in a soft, husky voice, proud] With my finger! he said. I dipped it in the green paint, and I pressed it down, one dot at a time.
- S4687-8: [calmly] Their teacher set out fresh paper and the green paint. [cheerful] Setsuko dipped one finger, and she pressed a round dot of her own.
- S4687-9: [slowly, warmly] First we look, and we name a thing we like. Then we ask the artist, because looking cannot show us everything!

### The cushion train (S4692, tools-that-help-us-learn)

- S4692-1: [warmly] Mateus lined up every cushion in the house, and he made a long, long train. [calmly] Then Mom said that the cushions had to go back before supper.
- S4692-2: [in a small, husky voice, worried] But Grandma has not seen my train! said Mateus. [calmly] Grandma lived far away.
- S4692-3: [in a calm, warm voice, kindly] What job do you need done? asked Mom. [calmly] Mateus thought hard about it. [in a small, husky voice, thoughtful] I need to keep how my train looks, he said.
- S4692-4: [calmly] He picked up his ruler first. [in a small, husky voice, thoughtful] A ruler shows how long a thing is, he said, but Grandma cannot see cushions on a ruler.
- S4692-5: [calmly] Next he tried his crayon, and he drew the train. It was a good drawing. [sighs] But it had no room for all the cushions, and Mateus sighed.
- S4692-6: [pause] [calmly] Then he pointed up at the shelf. [in a small, husky voice, excited] The camera takes a photo! he said. It has a screen, Mom, so I need you.
- S4692-7: [warmly] Mom sat right beside him, and they held the camera together. [a camera clicking] Click! [delighted] There was the whole train, every cushion of it.
- S4692-8: [calmly] After supper, Mom and Mateus used the tablet together to talk with Grandma. [cheerful] He held up the camera with the photo on it, and Grandma said, [in a bright, crackly voice, joyful] All aboard!
- S4692-9: [slowly, warmly] Think of the job, and then pick the tool!

### The sleepy shaker (S4697, sing-and-shake)

- S4697-1: [warmly] Nilufar set her red shaker on the rug, and she sat down in front of it with Grandpa.
- S4697-2: [in a small, bright voice, eager] Make some music, shaker! she said. [calmly] But the shaker just lay there, and it did not make one sound.
- S4697-3: [in a small, bright voice, puzzled] Maybe it is asleep, said Nilufar. [calmly] So she waited, and Grandpa waited too, and he did not say a word.
- S4697-4: [pause] [calmly] At last Nilufar picked the shaker up to peek at it. [surprised] Rattle, rattle! [calmly] She held it still, and the sound stopped.
- S4697-5: [in a small, bright voice, excited] It was me! she cried. It makes music when I shake it! [calmly] So she shook it up high and down low, rattle, rattle, rattle.
- S4697-6: [calmly] Grandpa turned a big empty box upside down, and Nilufar tapped it with both hands, boom, boom! [cheerful] She opened her mouth wide and sang, la, la, la!
- S4697-7: [calmly] Then Grandpa held one hand up, and that meant stop. [slowly] Nilufar held very still. [quietly] The room was so quiet that she could hear the clock tick.
- S4697-8: [in a soft, gravelly voice, gently] Is the music asleep now? asked Grandpa. [in a small, bright voice, sure of herself] No, said Nilufar, it is waiting for me! [calmly] And she shook her shaker again.
- S4697-9: [slowly, warmly] We shake, we tap and we sing, and that makes the music! When we hold still, the music stops.

### The music paper (S4702, copy-the-beat)

- S4702-1: [cheerful] Mom clapped two times, waited, and then tapped the drum. [calmly] Waleed copied her. Clap, clap, wait, tap.
- S4702-2: [in a quick, bright voice, proud] That one is our best! said Waleed. I want to play it for Dad!
- S4702-3: [worried] But Dad would not be home until supper, so how could Waleed keep it that long?
- S4702-4: [calmly] He got a crayon, and he drew a hand, another hand and a drum in a row.
- S4702-5: [calmly] He put his finger on the left, and he read his row. Clap, clap, tap. [in a quick, bright voice, puzzled] That is not it, he said, because I left out the wait!
- S4702-6: [pause] [curious] But how do you draw no sound at all? [slowly] Waleed looked at his two open hands. [calmly] So he drew a new row, with two open hands before the drum.
- S4702-7: [warmly] At supper Dad came in, and Waleed read his row. [cheerful] Clap, clap, wait, tap! [in a quick, bright voice, eager] Now you copy me, he said.
- S4702-8: [in a deep, jolly voice, cheerful] Clap, clap, tap! went Dad, [calmly] and Waleed giggled. [in a quick, bright voice, delighted] You forgot the wait, Dad! It is quiet, but it has a place, too.
- S4702-9: [calmly] So Dad tried again. [in a deep, jolly voice, careful] Clap, clap, wait, tap! [in a quick, bright voice, happy] Now it is the same, said Waleed.
- S4702-10: [slowly, warmly] Each picture is one sound, or one wait. A copy has them all in the same order, and it keeps the wait, too!

### Quick feet, slow drum (S4707, move-to-the-music)

- S4707-1: [warmly] Grandma had a little drum, and Torsten had quick feet. [in a warm, crinkly voice, cheerful] Let's play match the music, said Grandma.
- S4707-2: [slowly] She tapped her drum slowly. Boom. Boom. [calmly] But Torsten stamped his feet as fast as they could go.
- S4707-3: [in a warm, crinkly voice, gently] Was my drum fast? asked Grandma. [pause] [calmly] Torsten stopped. He did not know, because his feet had been too busy for his ears.
- S4707-4: [in a quick, eager voice, thoughtful] This time I will listen first, he said. [calmly] So he stood still, and Grandma tapped her drum again. [slowly] Boom. Boom.
- S4707-5: [in a quick, eager voice, sure of himself] It is slow! said Torsten. [calmly] He lifted one foot slowly and put it down, and then he lifted the other. Step. Step.
- S4707-6: [calmly] Next the drum went fast. [excited] Boom, boom, boom, boom! Torsten's feet went fast too, step, step, step, step.
- S4707-7: [surprised] All at once the drum stopped, and so did Torsten. [quietly] He stood as still as a statue, with both arms out.
- S4707-8: [in a quick, eager voice, excited] My turn to play! he said. [calmly] He tapped the drum fast, and Grandma waved her arms fast from her chair. Then he stopped, and she froze with her arms up high.
- S4707-9: [slowly, warmly] Listen first! Move fast with fast music and slowly with slow music, and stand still when the music stops.

### Jump with your feet! (S4712, how-the-music-moves)

- S4712-1: [cheerful] Dad played a bouncy tune on his guitar, and Rashida jumped up and down on both feet. [in a clear, sure voice, delighted] This is the way to dance! said Rashida.
- S4712-2: [calmly] Her little brother did not jump. [curious] He sat on the rug, and his two hands hopped up and down in the air.
- S4712-3: [in a clear, sure voice, cross] That is not how you do it, said Rashida, because you have to jump with your feet!
- S4712-4: [calmly] Her brother kept on, and so did Dad. Rashida frowned at those two little hands. [pause] [slowly] Up, down, up, down.
- S4712-5: [in a clear, sure voice, surprised] The music hops up and down, she said slowly, and so do your hands. You are doing it too!
- S4712-6: [calmly] Then Dad played a smooth tune that slid along with no stops. [gently] Rashida slid her feet over the floor, and her brother swooped one arm like a bird.
- S4712-7: [quietly] This time Rashida said nothing at all. [calmly] She swooped one arm too, just to see how it felt.
- S4712-8: [softly] Last came a sleepy tune, slow and soft. [calmly] Rashida laid her cheek on her hands, and when she peeked, so had her brother. [in a clear, sure voice, delighted] Now we did it the same way! she said.
- S4712-9: [slowly, warmly] There is no one right way to dance. Listen for the clues, and then move in your own way!

### The rocket basket (S4717, lets-pretend)

- S4717-1: [calmly] Takoda sat in the big laundry basket on the floor. [excited] Whoosh! In his game, the basket was a rocket, and he was flying to the moon.
- S4717-2: [calmly] Mom came in with an armful of socks. [in a calm, kind voice, friendly] I need my basket, please, she said.
- S4717-3: [in a bright, bold voice, sure of himself] It is not a basket, said Takoda. It is a rocket!
- S4717-4: [calmly] Mom looked at it for a long time. [in a calm, kind voice, curious] Is it a rocket, or is it a basket? she asked.
- S4717-5: [pause] [calmly] Takoda patted the side. [slowly] It felt bumpy, just the way a basket feels, and he thought about that.
- S4717-6: [in a bright, bold voice, thoughtful] It is really a basket, he said at last. In my game, it is a rocket. [in a bright, bold voice, delighted] It is both!
- S4717-7: [in a calm, kind voice, playful] Then may I have it when the rocket lands? asked Mom. [calmly] Takoda brought his rocket down, down, down, bump! He climbed out.
- S4717-8: [in a bright, bold voice, proud] Now it is just a basket, he said, and it was a basket the whole time. [calmly] Mom dropped the socks in.
- S4717-9: [calmly] Then Takoda picked up one sock, and he held it to his ear. [in a bright, bold voice, playful] Ring, ring! It is really a sock, he told Mom, [calmly] and she laughed.
- S4717-10: [slowly, warmly] In our game a basket can be a rocket, and it is still really a basket. That is how we pretend!

### Guess my story (S4722, act-out-our-story)

- S4722-1: [in a light, lively voice, excited] Guess my story! said Ludmila, [calmly] and she hopped across the rug. Her aunt watched from the sofa.
- S4722-2: [in a low, merry voice, curious] Are you a rabbit? asked her aunt. Are you a frog? [in a light, lively voice, amused] No and no, said Ludmila, [calmly] and she stopped hopping.
- S4722-3: [pause] [in a light, lively voice, puzzled] I do not know who I am, she said. My story needs a who! [calmly] She thought hard, and picked a bear.
- S4722-4: [slowly] So Ludmila walked like a bear, slow and heavy. [in a low, merry voice, delighted] You are a bear! said her aunt. But where is this bear?
- S4722-5: [in a light, lively voice, surprised] Oh, said Ludmila, my story needs a where, too. And something has to happen! [calmly] She made up the rest in her head.
- S4722-6: [calmly] The bear stepped into something and sat down, and she scrubbed her arms. [surprised] All at once her hands flew open, and her eyes and her mouth went wide.
- S4722-7: [sadly] She looked all around her, and then her head hung down.
- S4722-8: [in a low, merry voice, excited] I know! said her aunt. A bear was in the bathtub, and her soap slipped away. She was surprised, and then she was sad!
- S4722-9: [calmly] Ludmila clapped. [in a light, lively voice, delighted] You got my whole story, and the bear did not say one word!
- S4722-10: [slowly, warmly] Who is it about? Where is it? What happens? When you have all three, you have a story to act out!

### What does a robin eat? (S4727, look-it-up-together)

- S4727-1: [calmly] Zoltan was drawing the robin he had seen in the yard that morning. [warmly] Now he wanted to draw its supper.
- S4727-2: [curious] But what does a robin eat? [calmly] He looked out the window, and the robin was gone. He could not find out by looking.
- S4727-3: [calmly] So he asked Dad, [in a small, curious voice, hopeful] does a robin eat pizza? [calmly] Dad smiled. [in a warm, easy voice, friendly] I am not sure what a robin eats, he said. Let's look it up!
- S4727-4: [calmly] Dad got his tablet, and Zoltan sat right beside him. Together they found a page with a robin on it.
- S4727-5: [pause] [calmly] The robin sat on a nest with eggs in it. Zoltan shook his head. [in a small, curious voice, thoughtful] That page tells where it keeps its eggs, he said, and that is not my question.
- S4727-6: [calmly] So they looked for another page. [excited] There was the robin again, with a long worm in its beak!
- S4727-7: [calmly] Zoltan pointed, and Dad read the words out loud. [in a warm, easy voice, clear] A robin eats worms.
- S4727-8: [in a small, curious voice, delighted] Worms! said Zoltan. [calmly] He drew a long, wiggly worm beside his robin, and then he looked up. [in a small, curious voice, curious] Dad, where do worms sleep?
- S4727-9: [slowly, warmly] Ask a grown-up, find the page together, and listen while they read. That is how we look it up!

### Over the green snake (S4732, run-jump-climb)

- S4732-1: [warmly] The garden hose lay across the grass like a long green snake. [calmly] Nando wanted to jump right over it, with both feet.
- S4732-2: [calmly] He stood as straight as a stick, and he jumped. [a heavy thump] Thump! [surprised] His feet hit the ground hard, and the bump went right up to his teeth.
- S4732-3: [calmly] Nando jumped back over with his legs straight again. Thump! [gently] That landing was hard too, and he rubbed his knees.
- S4732-4: [calmly] His aunt sat close by on the back step. [in a low, easy voice, kindly] That was a big thump, she said. What could you try?
- S4732-5: [pause] [slowly] Nando looked down at his legs, which had been as stiff as two sticks. [in a big, bouncy voice, curious] What if they were bendy? he said.
- S4732-6: [calmly] So he bent his knees, way down low, to get ready. [cheerful] Then he jumped, and both feet went up in the air!
- S4732-7: [calmly] He landed on both feet, and this time he bent his knees again. [delighted] No thump at all, and his landing was soft!
- S4732-8: [in a big, bouncy voice, joyful] Bendy knees! shouted Nando. I bend them before I jump, and I bend them again when I land!
- S4732-9: [warmly] His aunt clapped, and Nando jumped over the green snake again.
- S4732-10: [slowly, warmly] Bend your knees to jump, and bend your knees again to land. Bent knees make a soft landing.

### The tall, tall robot (S4737, balance-and-hop)

- S4737-1: [warmly] Gwendolyn and Mom were building a robot out of boxes. [calmly] For its body, Gwendolyn stood a long, thin box up on its end.
- S4737-2: [surprised] Over it went! [calmly] She stood it up again, but one little bump of the table tipped it over.
- S4737-3: [in a clear, careful voice, thoughtful] Maybe I let go too fast, she said. [slowly] This time she took her hands away slowly, slowly, [calmly] and it fell anyway.
- S4737-4: [calmly] Gwendolyn stood up to stretch, and she lifted one foot off the floor. [surprised] She wobbled! [calmly] Her foot came down fast, far out to the side.
- S4737-5: [pause] [slowly] Now she did not wobble at all. She looked down at her two feet, wide apart on the rug.
- S4737-6: [in a clear, careful voice, excited] Mom, look! she said. When my feet are wide apart, I do not tip. [in a clear, careful voice, delighted] My robot needs wide feet too!
- S4737-7: [calmly] So she found a wide, flat box, and Mom helped her tape the robot on top of it. [curious] Then she gave her robot a little push.
- S4737-8: [cheerful] It did not tip over. [warmly] She pushed it once more, just to be sure, and the robot stood tall.
- S4737-9: [slowly, warmly] What touches the ground is called the base. A wide base is harder to tip over.

### Grandma's special hello (S4742, move-in-order)

- S4742-1: [warmly] Grandma had a special hello, and today she showed it to Pilar. [calmly] It had two moves, one after the other.
- S4742-2: [calmly] Grandma held her arms out wide, and then she gave herself a big hug. [in a bright, crackly voice, cheerful] Hello, Pilar! she said.
- S4742-3: [in a bright, crackly voice, cheerful] Now we do it together, said Grandma. [calmly] So Pilar gave herself a big hug, and then she held her arms out wide.
- S4742-4: [playful] But Grandma was hugging while Pilar's arms were wide, and they both began to laugh. [in a small, sunny voice, puzzled] It was not the same, said Pilar. Why? I did both moves!
- S4742-5: [pause] [calmly] Grandma did not say what was wrong. [slowly] She did her hello again, and this time Pilar stood still and watched until the very end.
- S4742-6: [in a small, sunny voice, delighted] Wide, and then hug! said Pilar. I did the hug first!
- S4742-7: [calmly] So she held her arms out wide, and then she gave herself a big hug. [cheerful] Now the two of them moved together, wide and then hug.
- S4742-8: [warmly] That evening Dad came home from work. [in a small, sunny voice, cheerful] Watch first, Dad! said Pilar, [calmly] and she showed him the special hello.
- S4742-9: [slowly, warmly] First watch, and then do! We do the same moves in the same order.

### The star stamp (S4747, one-move-then-the-next)

- S4747-1: [warmly] Florian had a new star stamp, a red ink pad and some white paper. [calmly] He wanted a big red star for the door of his room.
- S4747-2: [calmly] He pressed the stamp hard on the paper, and he lifted it up. [surprised] No star! The paper was as white as before.
- S4747-3: [calmly] Florian pressed harder, with both hands. [puzzled] He lifted the stamp, and there was still no star.
- S4747-4: [calmly] Mom looked over from the sofa. [in a soft, steady voice, curious] What does the paper tell you? she asked.
- S4747-5: [pause] [slowly] Florian looked at the white paper, and then he turned the stamp over. [surprised] It was dry! [in a light, eager voice, thoughtful] The ink comes first, he said, and I missed that move!
- S4747-6: [calmly] So he pressed the stamp on the ink pad, and he pressed it on the paper. [gently] But his hand slid when he lifted it, and he got a long red smear.
- S4747-7: [in a light, eager voice, thoughtful] The smear tells me too, said Florian. I have to lift it straight up, and I have to go slowly.
- S4747-8: [calmly] He took a clean sheet. [slowly] Ink, press, and lift slowly. [delighted] This time, a bright red star sat right in the middle!
- S4747-9: [warmly] Florian and Mom taped the star to his door.
- S4747-10: [slowly, warmly] One move gets the next one ready, so we do the moves in order.

### Rumble, rumble (S4752, food-that-helps-me-grow)

- S4752-1: [gently] Jacinta pushed her puzzle away. [calmly] Nothing was fun today, not the puzzle, not the blocks and not even her bear.
- S4752-2: [a low tummy rumble] Rumble, rumble. [curious] What was that? [calmly] Jacinta looked out the window for a big truck, but the street was empty.
- S4752-3: [playful] Rumble, rumble! [calmly] She put both hands on her tummy, and she felt it rumble under them.
- S4752-4: [pause] [in a small, husky voice, surprised] Dad, it is my tummy! she said. It feels empty, and it is telling me something. [in a small, husky voice, sure of herself] I am hungry!
- S4752-5: [calmly] So Dad scrambled an egg and warmed some bread, and Jacinta ate it all up. [warmly] Her tummy grew quiet, and the puzzle was fun again.
- S4752-6: [calmly] After a long while, her legs began to feel wiggly. [playful] They kicked under the table, and they would not hold still.
- S4752-7: [calmly] Jacinta laughed. [in a small, husky voice, delighted] Now my legs are telling me something, she said. They say, let's move!
- S4752-8: [cheerful] Dad put on some music, and the two of them danced all around the kitchen.
- S4752-9: [calmly] Soon Jacinta stopped to catch her breath. [in a small, husky voice, thoughtful] My mouth feels dry, she said. Water, please, Dad!
- S4752-10: [slowly, warmly] Listen to your body, because it tells you what it needs!

### Lazaro's lunch box (S4757, good-food-and-moving)

- S4757-1: [warmly] Lazaro was packing his own lunch for the park. [calmly] He put in some bread and a tub of rice, and he shut the lid.
- S4757-2: [calmly] Grandma peeked inside. [in a warm, creaky voice, kindly] That looks tasty, she said. What big jobs will your lunch do?
- S4757-3: [in a quick, proud voice, sure of himself] Bread gives me energy to run, said Lazaro, and rice gives me energy too. [pause] [calmly] He stopped. [in a quick, proud voice, surprised] That is one big job, not two! he said.
- S4757-4: [calmly] He looked down at the scrape on his knee. [in a quick, proud voice, thoughtful] My lunch has nothing to help my scrape heal, he said.
- S4757-5: [calmly] So he made room for an orange, and Grandma cut it into small pieces for him. Next came an egg for strong muscles and yogurt for strong bones.
- S4757-6: [in a quick, proud voice, delighted] Now my lunch does four big jobs! said Lazaro.
- S4757-7: [warmly] At the park they ate their lunch. [cheerful] Then Lazaro kicked his ball across the grass, and he ran after it again and again.
- S4757-8: [calmly] He stopped and put a hand on his chest. Thump, thump, thump! [in a quick, proud voice, amazed] Grandma, my heart is beating so fast! he said.
- S4757-9: [in a warm, creaky voice, gently] That helps it get strong, said Grandma. [calmly] She handed him his water.
- S4757-10: [slowly, warmly] Different foods do different jobs, so we eat many kinds. A heart is a muscle, and moving helps it get strong.

### They look clean (S4762, clean-and-healthy)

- S4762-1: [a big sneeze] Ah-choo! [calmly] Rasmus sneezed a great big sneeze into a tissue, and then he blew his nose.
- S4762-2: [calmly] He dropped the used tissue in the trash. [cheerful] Now he was ready to help Mom set out the spoons for lunch.
- S4762-3: [in a gentle, bright voice, curious] Did you wash your hands? asked Mom. [calmly] Rasmus held them up and turned them over, front and back.
- S4762-4: [in a small, sure voice, proud] They look clean, he said. I cannot see one spot on them!
- S4762-5: [calmly] Mom smiled. [in a gentle, bright voice, kindly] Germs are too small to see, she said. Where was your sneeze just now?
- S4762-6: [pause] [slowly] Rasmus thought about it. The sneeze had gone into the tissue, and the tissue had been in his hand.
- S4762-7: [in a small, sure voice, surprised] Oh! he said. The germs could ride from the tissue to my hands!
- S4762-8: [calmly] So he rubbed his hands with soap and water, rub, rub, rub, and he dried them. They looked just the same as before.
- S4762-9: [in a small, sure voice, proud] But now they are clean for real, said Rasmus. [warmly] He set out the spoons, one for Mom and one for him.
- S4762-10: [slowly, warmly] Germs are too small to see. So we do every step, even when our hands look clean.

### The sun with a tail (S4767, strong-little-hands)

- S4767-1: [warmly] Ulrika was coloring a big yellow sun for Grandpa, who sat reading beside her. [calmly] Every time she pushed her crayon, the paper slid away across the table.
- S4767-2: [calmly] She pulled it back, and she colored harder. [gently] Away it slid again, and her sun got a long yellow tail.
- S4767-3: [in a high, firm voice, frustrated] Stay there, paper! said Ulrika. [calmly] But the paper did not listen.
- S4767-4: [pause] [slowly] Then Ulrika saw her other hand, which was lying in her lap. [curious] It was not doing one thing!
- S4767-5: [in a high, firm voice, playful] You can help! she told it. [calmly] She put that hand flat on the paper, and she colored with her crayon.
- S4767-6: [calmly] The paper stayed right where it was. [delighted] One hand worked, and the other hand held!
- S4767-7: [calmly] Next she wanted the blue paint, but its big lid was on tight. [surprised] She twisted it, and the whole jar turned round with the lid.
- S4767-8: [in a high, firm voice, sure of herself] I know this one, Grandpa! said Ulrika. [calmly] She held the jar still with one hand, and she twisted with the other. [a soft pop] Pop! [cheerful] Off came the lid.
- S4767-9: [slowly, warmly] One hand works, and the other hand holds. Two hands do two different jobs!

### Before Grandma says it (S4772, healthy-every-day)

- S4772-1: [warmly] Hamza had a plan for today. [calmly] He would wash his hands and brush his teeth before Grandma could remind him, even one time.
- S4772-2: [cheerful] After breakfast he ran off to play. [in a soft, singing voice, kindly] Teeth, Hamza! called Grandma, [calmly] and he saw that he had forgotten already.
- S4772-3: [pause] [calmly] While he brushed, Hamza thought hard. [curious] How did Grandma always know when?
- S4772-4: [in a quick, quiet voice, thoughtful] Maybe she thinks about what just happened, he said to himself, and about what comes next. [in a quick, quiet voice, eager] I can do that too!
- S4772-5: [calmly] Later, Hamza petted Grandma's dog. [in a quick, quiet voice, whispering] What did I just do? he whispered. I petted a dog, so I wash my hands!
- S4772-6: [playful] Grandma opened her mouth to remind him, but he was already at the sink with the soap.
- S4772-7: [calmly] At lunchtime he stopped beside the table. [in a quick, quiet voice, thoughtful] What comes next? he asked himself. [in a quick, quiet voice, sure of himself] A sandwich comes next, so I wash first!
- S4772-8: [warmly] That night Hamza put on his pajamas, and he marched off to find his toothbrush. [proud] Grandma had not reminded him one time since breakfast!
- S4772-9: [slowly, warmly] What did I just do? What will I do next? That tells us when to wash our hands and when to brush our teeth!

### The tooth that got away (S6080, when-feelings-get-loud)

- S6080-1: [excited] At recess, Raquel's loose tooth came out at last. She was so happy that she ran three times around the playground.
- S6080-2: [in a calm, kind voice] Put it in this little box, called Mr. Lark. [calmly] Raquel did not hear one word. Her happy feeling was as loud as a radio turned all the way up.
- S6080-3: [worried] When the bell rang, her hand was empty. [rushed] Raquel ran to the slide, the fence and the sandbox, faster and faster, and she found nothing.
- S6080-4: [pause] [calmly] Raquel stopped by the fence, puffing hard. [in a quick, breathy voice] My feeling is too loud for thinking, she said. I have to turn it down first.
- S6080-5: [slowly] So she breathed in, and then she breathed out long and slow, like cooling a spoon of soup. [calmly] Her hands got soft, and her thinking came back.
- S6080-6: [in a quick, breathy voice, thoughtful] Now I can make a plan, said Raquel. Where did I stop running? [delighted] She walked back to the water fountain, and there on its edge sat one small white tooth.
- S6080-7: [slowly, warmly] A happy feeling can be loud, too. When a feeling is that loud, it covers up your own thinking. Calm down, think of a plan, and then try it.

### What Mitali said (S6085, kind-to-myself)

- S6085-1: [calmly] Mohan sat on the floor with his new sneakers and tried to tie a bow. The loops fell apart again. [in a low, grumbly voice] I am so bad at this, said Mohan.
- S6085-2: [calmly] His little sister, Mitali, was stacking cups beside him. Down fell her tower. [in a tiny, squeaky voice] I am so bad at this, said Mitali.
- S6085-3: [surprised] Mohan stared at her. [in a low, grumbly voice] Do not say that! he said. [calmly] Then his loops fell apart once more, and he said it again himself. So did Mitali.
- S6085-4: [pause] [gently] Mohan heard his own words come out of her small mouth, and they sounded mean. [in a low, grumbly voice, softly] I would never say that to you, said Mohan. [thoughtful] So why did he say it to himself?
- S6085-5: [warmly] He turned to Mitali. [in a low, grumbly voice, kindly] This is hard, and you can try again, he said. [calmly] Then he put a hand on his heart, and he said those kind words to himself, too.
- S6085-6: [calmly] Mohan tried again, and one loop stood up before the bow fell apart. [in a low, grumbly voice, brightly] I got one loop today, said Mohan. [in a tiny, squeaky voice] One loop today! said Mitali, and she stacked three cups.
- S6085-7: [slowly, warmly] Would he say that to a friend? No! Kind words are true words. This is hard, and you can try again.

### Two tummy aches (S6090, happy-stress-hard-stress)

- S6090-1: [calmly] On the night before the plane ride, Nicolo's stomach felt fluttery. [gently] In the other bed, his little brother Piero held his stomach, too.
- S6090-2: [in a quick, knowing voice] Those are butterflies, said Nicolo, and I have them too! [calmly] He showed Piero his trick. Take a slow breath, and think of the first thing you will do.
- S6090-3: [cheerful] Nicolo thought of the window seat, and his butterflies felt almost like fun. [gently] But Piero's stomach still hurt, as it had hurt yesterday.
- S6090-4: [pause] [in a quick, knowing voice, slowly] Is it about the plane? asked Nicolo. [in a very small voice] No, said Piero. I miss our old street, and I miss the swing in the yard.
- S6090-5: [thoughtful] Nicolo's own flutter was about something he wanted, and it would end soon. Piero's was about something sad, and it stayed. [in a quick, knowing voice] That is a different kind, said Nicolo, so we tell Mom.
- S6090-6: [warmly] Mom came and sat on Piero's bed, and she listened to all of it. They looked at a picture of the old street. [softly] Then came the same bedtime story as always.
- S6090-7: [slowly, warmly] Good stress is about something you want to do, and it ends soon. Which kind is it? If it hurts, or if it stays, tell a grown-up.

### The lizard in the boot (S6095, learning-another-way)

- S6095-1: [cheerful] Tiago had a long story about his lizard, and he told it to his new friend Aksel. [calmly] Aksel looked at the window the whole time and rolled a bit of string in his fingers.
- S6095-2: [worried] Aksel was not listening, thought Tiago. [calmly] So Tiago talked louder. Then he moved right in front of the window, and Aksel looked down at the table.
- S6095-3: [calmly] Tiago stopped in the middle of the best part. [gently] He folded his arms, and he did not finish the story.
- S6095-4: [pause] [thoughtful] Then Tiago thought again. He was not sure, and when you are not sure, you can ask. [in a husky, friendly voice] Aksel, were you listening? asked Tiago.
- S6095-5: [in a soft, even voice] Your lizard is named Truffle, said Aksel. She got out on Tuesday, and you found her in your dad's boot. You did not say how she got back.
- S6095-6: [amazed] Tiago's mouth fell open, because Aksel had heard every word. [in a soft, even voice] I hear best when my eyes rest, said Aksel. [warmly] So Tiago told him the ending, and this time they both looked at the window.
- S6095-7: [slowly, warmly] One friend looks at you, and one friend looks away. People listen in different ways. If you are not sure, ask.

### Noodle (S6100, teasing-or-bullying)

- S6100-1: [cheerful] On Monday, Casper slurped a noodle so long that it slapped his nose. [laughs] Zahra called him Noodle, and Casper laughed until he got the hiccups.
- S6100-2: [calmly] So Zahra called him Noodle again on Tuesday, and on Wednesday, and on Thursday in the lunch line. [amused] It was the best joke she had ever made.
- S6100-3: [calmly] On Friday she said it in the hall, and three other children laughed. [cheerful] Casper had laughed on Monday, so it still had to be funny.
- S6100-4: [pause] [gently] Then she saw two faces in the dark glass of the classroom door. One was her own, laughing. [softly] The other was Casper's, and it was not laughing at all.
- S6100-5: [in a quick, warm voice, softly] I am sorry, said Zahra. I did not look at your face. [in a slow, quiet voice] It was funny one time, said Casper. Now I do not like that joke, so please stop.
- S6100-6: [warmly] So Noodle was done. [calmly] At lunch, Casper looked at Zahra's round red lunch box. [in a slow, quiet voice, brightly] You eat out of a tomato, said Casper. [delighted] This time both faces laughed.
- S6100-7: [slowly, warmly] Look at both faces to see if it is fun for both. If it hurts and it keeps going, it is not a joke.

### Diamonds in the grass (S6105, stay-back-and-tell)

- S6105-1: [cheerful] Sven was the best helper on the soccer field. [calmly] Every Saturday he carried the cones and lined up the water bottles for Coach Yoon.
- S6105-2: [curious] This Saturday, something sparkled in the grass by the goal, like diamonds. The field had been clean last week. [calmly] Sven stood still and looked hard. It was broken glass, where the little kids would play.
- S6105-3: [calmly] A good helper picks things up, thought Sven, and he held out his hand.
- S6105-4: [pause] [gently] His hand stopped in the air. [in a clear, careful voice] Glass can cut, said Sven. I do not pick it up, not even to help!
- S6105-5: [calmly] So what was a helper to do? Sven kept his hands off the glass, and he moved away, five big steps. [in a clear, careful voice, calling] Coach Yoon! called Sven. There is glass by the goal!
- S6105-6: [warmly] Coach Yoon came with thick gloves, a broom and a dustpan, and soon the grass was clean. [in a big, cheerful voice] You helped the most by not touching, said Coach Yoon.
- S6105-7: [slowly, warmly] A place can change, so look again each time. If a thing could hurt somebody, keep your hands off it, move away, and tell a grown-up.

### Two white bags (S6110, which-medicine)

- S6110-1: [calmly] Maxine had a sore ear, and Grandpa had dry eyes. [cheerful] The pharmacist asked for each name, and she gave them two white paper bags.
- S6110-2: [calmly] At home, the two bags sat side by side on the counter. [worried] They looked just the same, and Grandpa could not find his glasses.
- S6110-3: [in a rumbly, cheerful voice] Easy, said Grandpa. The big bottle is for the big person, and the small bottle is for you. [calmly] He took one bottle out of each bag.
- S6110-4: [pause] [thoughtful] Maxine kept her hands behind her back and looked hard. [in a small, sure voice] Wait, she said. A doctor picks a prescription for one person, so the label has that person's name on it!
- S6110-5: [surprised] Maxine could read her own name anywhere, and there it was on the big bottle! [amused] The small one was for Grandpa's eyes, and his glasses were on his head.
- S6110-6: [in a rumbly, cheerful voice] Good thing you looked, said Grandpa. [calmly] He put on his glasses and read how much to give her. Then he gave Maxine her medicine and put both bottles up high.
- S6110-7: [slowly, warmly] Medicine that a doctor picks for one person is called a prescription. The label tells whose it is, and a grown-up gives it to you.

### As big as a bus (S6115, is-it-an-ad)

- S6115-1: [cheerful] At the street fair, Moira had three dollars in her pocket. [excited] A big sign showed a boy inside a bubble, and it promised bubbles as big as a bus!
- S6115-2: [in a bright, bouncy voice] I want that bubble soap, said Moira. It is on a big sign, so it must be true. [calmly] She pulled Dad to the table.
- S6115-3: [calmly] A man at the table dipped a wand in a tray. [curious] His bubbles were round and shiny, and each was about as big as a melon.
- S6115-4: [pause] [thoughtful] Moira let go of Dad's hand. [in a bright, bouncy voice, slowly] Who made that sign? she asked. The people who sell the soap did. It wants me to buy some, so it is an ad!
- S6115-5: [in a bright, bouncy voice] And do the bubbles get as big as a bus? asked Moira. [in a deep, easy voice] Let us look, said Dad. [amused] They watched ten more, and none was bigger than a melon.
- S6115-6: [warmly] Part of the ad was true, since the bubbles were big and shiny. [delighted] Moira liked melon bubbles, so she and Dad chose one small bottle.
- S6115-7: [slowly, warmly] Some things in an ad are true, and some are not. When you know that it is an ad, you and your grown-up can choose for yourselves.

### Wait for me, ball! (S4777, playground-rules)

- S4777-1: [cheerful] Emrys kicked his big red ball at the playground. [calmly] It rolled, and it rolled, right past the swing.
- S4777-2: [calmly] A big girl was on that swing, and she went back and forth, up high and down low.
- S4777-3: [in a small, breathy voice, worried] My ball! cried Emrys, [calmly] and off he went after it. Grandma came along right beside him.
- S4777-4: [calmly] Then he saw a shadow on the ground. [surprised] Swish, swish! [calmly] The swing's shadow went back and forth across his way.
- S4777-5: [pause] [slowly] Emrys stopped, far back, and he looked at the swing. [in a small, breathy voice, surprised] It is still moving, he said, and the way is not clear!
- S4777-6: [in a small, breathy voice, eager] Wait for me, ball! he called. [gently] Waiting was hard, and his toes wiggled in his shoes.
- S4777-7: [calmly] Soon the big girl let her swing slow down. [slowly] Slower, slower, stop! [calmly] She got off, and she walked away.
- S4777-8: [warmly] Now the way was clear. [cheerful] Emrys walked by the swing, and he picked up his ball.
- S4777-9: [in a small, breathy voice, proud] I looked first, Grandma! he said. And I waited until the swing stopped. [warmly] Grandma gave him a big hug.
- S4777-10: [slowly, warmly] Look first! We stay back from a moving swing, and we wait until the way is clear.

### Grandma's train (S4782, safe-all-over-school)

- S4782-1: [warmly] Calliope and Grandpa came to meet Grandma's train, and Calliope had never been to a train station before.
- S4782-2: [in a high, clear voice, excited] I want to see it come! she said. [calmly] She held Grandpa's hand, and they walked toward the tracks.
- S4782-3: [calmly] Then her toes came to a long yellow line, but nobody had told her the rule for this place.
- S4782-4: [pause] [slowly] So Calliope stopped. [in a high, clear voice, curious] What could go wrong here? she asked herself.
- S4782-5: [calmly] She remembered the bus line at school. [in a high, clear voice, thoughtful] A bus is big, she thought, and it comes close. [in a high, clear voice, amazed] A train is even bigger!
- S4782-6: [in a high, clear voice, thoughtful] Over the line, I could be too close to the train, she said. [in a high, clear voice, sure of herself] So I wait behind the line, and I hold your hand.
- S4782-7: [warmly] Grandpa squeezed her hand. [a train rushing past] Whoosh! [excited] The train rushed in, and its wind tugged at her red coat.
- S4782-8: [calmly] They waited until the train stopped. [joyful] Then the doors slid open, and there was Grandma!
- S4782-9: [calmly] On the way out, the three of them came to some stairs. [in a high, clear voice, curious] What could go wrong here? asked Calliope. [in a high, clear voice, sure of herself] My foot could slip! [calmly] So she held the rail.
- S4782-10: [slowly, warmly] Every rule has a reason. In a new place, stop and think about what could go wrong. Then you can find the rule!

### Pots on the porch (S4787, eleven-to-twenty)

- S4787-1: [warmly] Gwen and her dad were going to plant sunflowers, one seed in each little pot. [calmly] Gwen spread the pots all over the porch. [in a bright, quick voice, curious] How many do we have? she asked.
- S4787-2: [calmly] Gwen started to count. [in a bright, quick voice, counting] One, two, three, four, five, six, seven. [puzzled] Then she stopped. Which pots had she counted? She started again, and she lost her place again.
- S4787-3: [pause] [curious] Then Gwen saw the carrying tray. It had two rows of five holes, and each hole held one pot. [calmly] She set the pots in, one by one. [in a bright, quick voice, counting slowly] One, two, three, four, five, six, seven, eight, nine, ten!
- S4787-4: [calmly] The tray was full, and some loose pots still sat on the porch. [in a bright, quick voice, sure of herself] A full tray is ten, said Gwen, so I do not have to count it again.
- S4787-5: [calmly] Gwen patted the tray and said ten, and then she touched each loose pot. [in a bright, quick voice, counting] Eleven, twelve, thirteen, fourteen! [in a bright, quick voice, proud] Ten and four make fourteen, she said.
- S4787-6: [warmly] Dad wrote the number on the seed packet, a one and then a four. [calmly] Gwen pointed at the one. [in a bright, quick voice, proud] That one is my full tray, she said.
- S4787-7: [slowly, warmly] Make a ten first, and then count on. A full ten is always ten, so do not count it again.

### Before I get to zero (S4792, to-twenty-and-back)

- S4792-1: [calmly] Blocks covered the whole rug, and supper was nearly ready. [in a warm, teasing voice] Can you put them all in the box before I get to zero? asked Mom. [calmly] She started at twenty.
- S4792-2: [in a warm, teasing voice, counting] Twenty, nineteen, eighteen, counted Mom. [calmly] Darius scooped up blocks with both hands. [in a warm, teasing voice, counting on] Seventeen, sixteen, fifteen, fourteen, twelve, she went on.
- S4792-3: [pause] [in a small, sure voice, loudly] Stop! said Darius, and he held one block up in the air. [in a small, sure voice, delighted] You skipped a number, and I know which one!
- S4792-4: [in a small, sure voice, thoughtful] Fourteen is ten and four, he said, so take one away, and ten and three are left. Thirteen comes next, and then twelve!
- S4792-5: [warmly] Mom laughed. [in a warm, teasing voice] Then you had better do the counting, she said. [calmly] So Darius did. [in a small, sure voice, counting] Thirteen, twelve, eleven, ten, and the blocks flew into the box.
- S4792-6: [in a small, sure voice, counting] Nine, eight, seven, six, five, four, three, two, one, he counted. [calmly] He dropped in the very last block. [in a small, sure voice, joyful] Zero! he shouted, and the rug was clear.
- S4792-7: [slowly, warmly] Each number back is one less. Past ten, the ten stays where it is.

### Rolls for the long table (S4797, ways-to-make-k)

- S4797-1: [warmly] Grandma baked seven rolls for supper, and the long table needed two plates of them, one at each end. [calmly] Each plate had to have some, and Alba got to choose how many.
- S4797-2: [calmly] Alba tried five rolls and two. Next came three and four, and then six and one. [puzzled] Had she tried five and two already? She could not remember, and she could not tell if any way was left.
- S4797-3: [pause] [in a soft, slow voice] Go in order, said Grandma, and move just one roll at a time.
- S4797-4: [calmly] So Alba started with six and one. She moved one roll across, and that made five and two. One more made four and three. [in a light, happy voice, surprised] Still seven! she said. No roll came, and no roll went away.
- S4797-5: [calmly] She kept going, one roll at a time, to three and four, two and five, one and six. [in a light, happy voice, proud] That is every way with rolls on both plates, said Alba, and I missed none!
- S4797-6: [calmly] Alba chose four and three. [playful] Then her little brother reached up, took a roll and ate it, and that was a whole new number.
- S4797-7: [slowly, warmly] Move one at a time, and the number in all stays the same. Go in order, and you find every way.

### Ready or not (S4802, count-to-100)

- S4802-1: [warmly] It was Malachi's turn to seek. [calmly] He pressed his face to the big tree in his aunt's yard, and his cousins ran to hide. [in high, far-off voices] Count to one hundred! they called.
- S4802-2: [calmly] Malachi counted fast, and he got all the way to [in a clear, bouncy voice, counting] twenty-seven, twenty-eight, twenty-nine. [calmly] Then he stopped. [in a clear, bouncy voice, puzzled] Twenty-ten? That did not sound right, and he did not know what came next.
- S4802-3: [pause] [calmly] His aunt looked up from her porch chair. [in a low, easy voice] After a nine comes a new ten, she said. You know your tens.
- S4802-4: [calmly] Malachi did know his tens. [in a clear, bouncy voice, thoughtful] Ten, twenty, thirty, he said, so thirty comes after twenty! [calmly] He said thirty, and then the little count started again, [in a clear, bouncy voice, counting] thirty-one, thirty-two, thirty-three.
- S4802-5: [calmly] At thirty-nine he did not stop at all. [in a clear, bouncy voice, sure of himself] Forty! [calmly] At forty-nine he shouted fifty, and a giggle came from behind the shed.
- S4802-6: [in a clear, bouncy voice, joyful] Ninety-eight, ninety-nine, one hundred! Ready or not, here I come! called Malachi. [calmly] He spun away from the tree, and he already knew where to look first.
- S4802-7: [slowly, warmly] From twenty on, every ten starts the same little count again. After a nine, say the next ten.

### The tall jug (S4807, heavier-and-holds-more)

- S4807-1: [calmly] The tomato plants were drooping, and the tap was far away across the yard. Anselm wanted to carry the most water in one trip. [warmly] He picked the tall blue jug, and Grandpa took the short wide pot.
- S4807-2: [in a quick, bright voice, sure of himself] Mine holds more, said Anselm, because it is taller. [warmly] Grandpa smiled. [in a slow, gravelly voice] Let us find out, he said.
- S4807-3: [calmly] At the tap, Anselm filled his jug right to the top. [water pouring] Then he poured it all into the pot, slowly, and he waited for the water to spill over.
- S4807-4: [pause] [surprised] It did not spill. [slowly] The water came up only a little past the middle, and there was still room in the pot.
- S4807-5: [calmly] Anselm looked from the jug to the pot. [in a quick, bright voice, amazed] My jug is taller, he said, but your pot has more room inside. Your pot holds more!
- S4807-6: [calmly] So they filled the pot to the top, and it was heavy. [warmly] Grandpa took one handle and Anselm took the other, and they carried it across the yard together. The tomato plants got a long drink.
- S4807-7: [slowly, warmly] Taller does not always hold more. Pouring tells which holds more.

### By the circle! (S5840, shapes-in-the-room)

- S5840-1: [playful] Dexter hid his toy dinosaur for his cousin Ayana to find. [in a small, bouncy voice, proudly] It is by the circle! he said.
- S5840-2: [lively] Ayana ran to the round clock above the bed, and no dinosaur was there. She looked all around the round rug. No dinosaur!
- S5840-3: [in a light, quick voice, puzzled] Which circle? asked Ayana. [in a small, bouncy voice] The circle, said Dexter, and he said it again, a little louder. [calmly] That did not help at all.
- S5840-4: [pause] [thoughtful] Dexter looked slowly around his room. A clock, a rug and a mirror were all circles. His clue fit every one of them!
- S5840-5: [in a small, bouncy voice, excited] I have to say which one I mean, said Dexter. It is below the circle that is next to the door!
- S5840-6: [cheerful] Ayana looked at the door. The round mirror hung next to it, and a little shelf sat below the mirror. [delighted] There stood the dinosaur, with a big green grin.
- S5840-7: [playful] After that, Ayana got a turn to hide the dinosaur, and Dexter covered his eyes. [in a light, quick voice] It is by the square! she said. [in a small, bouncy voice] Which square? asked Dexter.
- S5840-8: [slowly, warmly] Place words say which one you mean. Above means higher up, and below means lower down.

### Grandpa's wet socks (S5845, shapes-make-shapes)

- S5845-1: [warmly] After the picnic, Grandpa lay down for a nap on the square blanket. [playful] His head fit, and his tummy fit, but his feet stuck out in the wet grass.
- S5845-2: [in a deep, sleepy voice] My socks are getting wet, said Grandpa. [calmly] Amalia ran to the basket and pulled out the other square blanket.
- S5845-3: [cheerful] Grandpa got up, and Amalia spread it right on top of the first one. [puzzled] Now he lay down on two blankets, and his feet stuck out as much as ever. Two squares in a stack had made the same old square.
- S5845-4: [pause] [thoughtful] Amalia looked at the side of the blanket, down by his knees. It was just as long as a side of the other blanket.
- S5845-5: [in a small, sunny voice, excited] Up again, Grandpa! said Amalia. [calmly] She slid the top blanket down, until one whole side lay along a whole side of the other. Nothing stuck out.
- S5845-6: [in a small, sunny voice, proudly] Two squares make a long rectangle, she said. [warmly] Grandpa lay down once more, and he fit from his hat to his heels. Not one toe was in the grass.
- S5845-7: [playful] Then the family dog lay down on the long rectangle too, right across Grandpa's feet.
- S5845-8: [slowly, warmly] Shapes can join to make a new shape. Two squares, side to side, make a long rectangle.

### A mitten has one thumb (S5850, quick-to-5)

- S5850-1: [cheerful] Bao and Grandma were hunting for pine cones in the snowy yard. Bao found two, and Grandma found three. [in a small, husky voice, proudly] Two and three make five, said Bao.
- S5850-2: [calmly] Grandma set the basket on the bench, and they went to look for more. [surprised] Bao saw a squirrel hop up beside it. It ran off with a pine cone, and it came back for one more!
- S5850-3: [playful] Grandma held the basket behind her back. [in a soft, merry voice] No peeking, she said. How many are left?
- S5850-4: [calmly] Bao held up his hands to count on his fingers. But his fingers were all inside his mittens, and a mitten shows only a thumb. [in a small, husky voice, puzzled] One, he said. One again.
- S5850-5: [pause] [thoughtful] Bao let his hands drop and thought about what he knew. [in a small, husky voice, slowly] Two and three make five, he said. So if I take the two away, three are left!
- S5850-6: [warmly] Grandma brought the basket around, and there lay three pine cones. [proudly] Bao had not counted a single one.
- S5850-7: [playful] The squirrel watched from the fence, nibbling. [in a small, husky voice, cheerful] Five minus three is two, Bao told it. You owe us two!
- S5850-8: [slowly, warmly] One fact can help you with another. Two and three make five.

### Not older than Dad (S5855, trace-11-to-20)

- S5855-1: [cheerful] Chiara's big brother Teodor was turning fourteen, and Chiara was painting the sign for his door.
- S5855-2: [in a small, firm voice, slowly] Fourteen, she said to herself. [calmly] She heard the four first. So she dipped her brush and painted a 4, and then a 1.
- S5855-3: [playful] Teodor looked at the sign and laughed. [in an easy, older voice] That says forty-one! he said. I am not older than Dad!
- S5855-4: [puzzled] Chiara said the number again, and the four still came first. Her ears were no help at all.
- S5855-5: [pause] [curious] Last year's sign still hung inside his door, and it said thirteen. Chiara looked at it for a long time, and she saw a 1 first, and then a 3.
- S5855-6: [in a small, firm voice, excited] Thirteen is one ten and three more, said Chiara. Fourteen is one ten and four more! The 1 is for the ten, so it goes first.
- S5855-7: [calmly] Chiara turned the paper over and painted a 1, and then a 4. [in an easy, older voice, warmly] Next year you can paint me a fifteen, said Teodor. [in a small, firm voice] With a 1 first! said Chiara.
- S5855-8: [slowly, warmly] Now listen to fourteen. You hear the four first, but the 1 for the ten goes first.

### The letter that turned around (S4812, big-and-small-more)

- S4812-1: [calmly] Phineas turned his cup around on the table. Its handle faced the other way, and it was still a cup. He turned his shoe around, and it was still a shoe.
- S4812-2: [curious] Then he picked up the small b he had cut out of red paper. It had a tall line, and then a circle. He turned it over to face the other way.
- S4812-3: [warmly] What a nice small d, said Grandma. [calmly] Phineas frowned. [in a bright, quick voice, upset] It is not a d, he said. I made a b!
- S4812-4: [puzzled] He turned the paper letter back, and it was b. He turned it over again, and it was d. One piece of paper had two names. How could that be?
- S4812-5: [pause] [slowly] Phineas put his finger on the tall line. When the line came first, the letter was b, and when the circle came first, it was d. [delighted] The line told him!
- S4812-6: [proud] So he glued his b onto the lid of his bug box, with the tall line first. Now it could not turn around and change its name.
- S4812-7: [slowly, warmly] A cup is still a cup when it faces the other way. Letters are not like that. Where the line goes tells you which one it is.

### Two hooks (S4817, letter-sounds-more)

- S4817-1: [calmly] It was the first cold day, and the hall had a new row of hooks. Each hook had one letter above it. [warmly] Find the first letter of your name, said the teacher.
- S4817-2: [calmly] Calla said her name slowly, and it started with cuh. Her cousin Kelvin said his name, and it started with cuh too. [excited] They ran for the same hook.
- S4817-3: [calmly] The hook had a C above it. [in a bright, quick voice, sure of herself] C says cuh, said Calla, so this hook is mine. [in a bright, quick voice, upset] But my name starts with cuh too! said Kelvin.
- S4817-4: [pause] [curious] Then Kelvin looked down at his lunch bag, and his name was on it. Its first letter was a tall line with two slants. It was not a C at all. It was a K.
- S4817-5: [calmly] He looked down the row, and there was a hook with a K above it. [in a bright, quick voice, surprised] They look different, he said, and they say the same sound!
- S4817-6: [warmly] Calla hung her coat under the C, and Kelvin hung his coat under the K. Then they said both names again, just to hear the cuh.
- S4817-7: [slowly, warmly] C and K do not look the same, but they say the same sound. Your ears find the sound, and your eyes find the letter.

### The buzz hunt (S4822, letter-sounds-last)

- S4822-1: [calmly] Marit pulled up the zipper on her coat, and it went zzz. [in a low, warm voice] Put a hand on your throat, said her dad, and say zzz. [delighted] She did, and her throat buzzed like a bee.
- S4822-2: [in a low, warm voice] Now say sss, said Dad. [calmly] Marit hissed like a snake, but her throat did not buzz at all. [surprised] It was only air.
- S4822-3: [excited] Marit wanted more buzzes. Out the window she saw a van, and she said vvv. Her throat buzzed! [calmly] Then she said fff, like the start of fan, and the buzz was gone.
- S4822-4: [calmly] At bedtime Dad read a book about a fox. Marit kept a hand on her throat, and she waited for the letter X to start a word.
- S4822-5: [pause] [puzzled] No word started with it. [slowly] Then Dad said fox slowly, and Marit heard it at the very end, cuh-sss. [delighted] X had been there the whole time, waiting at the end!
- S4822-6: [softly] Marit fell asleep with one hand on her throat. [in a small, sleepy voice] Zzz, she said, [softly] and it buzzed one last time.
- S4822-7: [slowly, warmly] V and Z both buzz. Most letters like to start a word, and X likes to end one.

### Hot cocoa (S4827, vowel-sounds-k)

- S4827-1: [warmly] Ozan and his aunt had a cocoa stand at the winter fair. The sign needed one more word, and Ozan got to paint it. [cheerfully] Hot, said his aunt. Hot cocoa.
- S4827-2: [calmly] Ozan painted an H, and at the end he painted a T. The middle was empty, and it needed a vowel. [curious] Which one went there?
- S4827-3: [thoughtful] He tried an A in his head, and that made hat. [in a bright, quick voice, laughing] Hat cocoa! Nobody wants to drink a hat, he said.
- S4827-4: [playful] He tried a U, and that made hut. Hut cocoa sounded like cocoa for a very small house.
- S4827-5: [pause] [slowly] So Ozan said hot very slowly, and he listened to the middle. It was the sound at the start of octopus. [proud] He painted a big round O.
- S4827-6: [warmly] His aunt poured the first cup for a man with cold hands. It is hot, just like the sign says, the man told them. [calmly] Ozan looked at his O and grinned.
- S4827-7: [slowly, warmly] Change the vowel, and you change the word! The vowel in the middle makes the word.

### Boat, house (S4832, take-a-beat-away)

- S4832-1: [warmly] Grandpa kept his rowboat in a little shed by the lake. [in a low, gentle voice] This is my boathouse, he said. [slowly] Yoko said the word slowly, to feel its beats. Boat, house. It had two beats, just like doghouse.
- S4832-2: [curious] Then something big came floating by. It had windows, a door and a flowerpot, and a family waved from its porch. [in a bright, quick voice, curious] What is that? asked Yoko.
- S4832-3: [in a low, gentle voice] A houseboat, said Grandpa, [calmly] and Yoko blinked. [pause] [surprised] House, boat. Those were the same two beats! Somebody had put them the other way around.
- S4832-4: [in a bright, quick voice, thoughtful] So a boathouse is a house for boats, she said, and a houseboat is a boat you can live on. [calmly] Grandpa nodded.
- S4832-5: [playful] Yoko played with beats all afternoon. She took boat away from boathouse, and house was left. She changed boat to bird, and she made birdhouse.
- S4832-6: [softly] That night the sunlight was gone, and the lake turned silver. Yoko changed one more beat. [in a bright, quick voice, whispering] Moonlight, she whispered.
- S4832-7: [slowly, warmly] You can take a beat away from a word. You can change a beat, too. Order matters.

### One change (S4837, trace-small-tall)

- S4837-1: [calmly] Six small cards on the letter wall were still empty. Miss Fox gave Liesl a lump of clay. [warmly] Roll some ropes, she said, and make me a small n.
- S4837-2: [calmly] Liesl made a short line with one hump. Then her elbow bumped the line, and the clay stretched up tall. [in a bright, quick voice, upset] Oh no, she said.
- S4837-3: [pause] [surprised] But it was not a mess, because now it was a tall line with one hump. [delighted] That is small h, said Liesl, and one little change had made a whole new letter!
- S4837-4: [curious] What else could change? She made a new n and gave it one more hump, and there was m. She made another n and stopped its hump early, and there was r.
- S4837-5: [playful] She rolled a tall line and gave it two slants for k. Two small v shapes, side by side, made w. Then she made a little Z, and that was small z.
- S4837-6: [proud] Miss Fox handed her six cards. Liesl drew h, k, m, r, w and z, and she pinned them up. Now every card was full.
- S4837-7: [slowly, warmly] Most of these small letters are a letter you know with one change. You can trace every letter now, big and small.

### Fog at the pond (S4842, four-sound-words)

- S4842-1: [calmly] A wooden sign stood beside the path, and Alaric wanted to read it all by himself. He said the sounds of the first word. [slowly] Fff, the octopus sound, guh. [in a bright, quick voice] Fog!
- S4842-2: [puzzled] Fog? Alaric looked around. The sun was bright, and the sky was blue. There was no fog anywhere, so why would a sign say fog?
- S4842-3: [calmly] His mom knew, but she did not tell him. [in a soft, kind voice] Read it once more, she said, and give every letter a turn.
- S4842-4: [pause] [slowly] Alaric put his finger under the first letter. Fff. He slid it along, and there was a letter he had skipped. [surprised] Rrr! It stood right beside the f.
- S4842-5: [slowly] Fff, rrr, the octopus sound, guh. [in a bright, quick voice, delighted] Frog! [calmly] And just then something green went plop into the pond.
- S4842-6: [playful] Alaric read the sign to every duck they passed. [in a bright, quick voice, proud] Frog pond, he told them. [warmly] One little letter had turned the fog into a frog.
- S4842-7: [slowly, warmly] Two letters stand side by side, and each one keeps its own sound. So slow down, and say the sound of every letter.

### One letter at a time (S4847, change-a-letter)

- S4847-1: [calmly] Three letter cards lay on the rug, c, a and t. [in a bright, quick voice] Cat, read Goldie. [calmly] Her brother Imre took away the c and put down an h. [in a lower, teasing voice] Your turn to read, he said.
- S4847-2: [slowly] Goldie started to sound out the whole word. Then she stopped, [surprised] because only the first letter was new! The rest still said at. [in a bright, quick voice, proud] Hat, she said.
- S4847-3: [calmly] Now it was her turn to change one. She swapped the h for a b. [in a lower, teasing voice] Bat, read Imre. [calmly] He changed the last letter, and bat turned into bag.
- S4847-4: [pause] [curious] Goldie looked hard at the middle. She pulled out the a, and she pushed in a u. [excited] Bug! they both shouted.
- S4847-5: [playful] Imre changed the g to an s, and the bug turned into a bus. Then Goldie took the b away, and nothing else. [in a bright, quick voice, delighted] Us, she read. That is you and me!
- S4847-6: [warmly] They had made seven words, and they had moved only one card each time. Cat, hat, bat, bag, bug, bus, us.
- S4847-7: [slowly, warmly] Change just one letter, and a word turns into a new word! You don't have to start over.

### The book with no name (S4852, parts-of-a-book)

- S4852-1: [warmly] Thora and Vidal made a book about a lost mitten. Thora wrote the words, and Vidal drew the pictures. [proud] Then they put it on the class shelf for everyone to read.
- S4852-2: [calmly] At story time the teacher held it up. [warmly] What a nice book, he said. Who made it? [calmly] He looked at the front, and it had a picture of a mitten and nothing else.
- S4852-3: [puzzled] He opened it, and the story began on the very first page. This book has no name, he said, and I cannot tell who made it.
- S4852-4: [pause] [excited] Thora and Vidal looked at each other. They knew what was missing! [calmly] They carried the book back to their table.
- S4852-5: [calmly] On the front cover Thora wrote the title, The Lost Mitten. Then they put in a new page, right inside the cover. [proud] This was the title page. It had the title again, and two names under it.
- S4852-6: [in a bright, quick voice, proud] Thora is the author, Vidal told the class, because she wrote the words. [in a bright, quick voice, proud] And Vidal is the illustrator, said Thora, because he made the pictures.
- S4852-7: [slowly, warmly] A book tells you about itself before its story starts. The title is the book's name.

### The word on every page (S4857, words-by-sight)

- S4857-1: [warmly] Grandpa's old picture book smelled like dust and apples. Sigrid opened it on his lap. [in a small voice] So many words! She did not know where to start.
- S4857-2: [gently] Start small, said Grandpa, and he pointed at one little word, t, h, e. That word says the. [curious] Can you find it again?
- S4857-3: [excited] Sigrid hunted down the page, and there it was, beside the hen. There it was again, by the barn! [calmly] Once it began with a big T, and it was still the.
- S4857-4: [pause] [puzzled] Then her finger stopped on a word that looked nearly right. Is this one? she asked. [gently] That says they, said Grandpa, and it only looks a little like it. Look at every letter.
- S4857-5: [calmly] She turned the page, and the next, and the next. [delighted] Every page had one! Soon she did not hunt at all. She saw the word, and she knew it.
- S4857-6: [warmly] That night Grandpa read the story aloud. Each time he came to that word, he stopped, and Sigrid read it for him. [proud] The hen, the barn, and at the very last, the end!
- S4857-7: [slowly, warmly] Some little words are in almost every book. When you know them the moment you see them, reading gets easy!

### The note on the door (S4862, spell-a-word)

- S4862-1: [excited] Keanu had big news for his sister, and she was still at school. [calmly] So he got some paper and a pencil. He would write her a note!
- S4862-2: [slowly] He said the first word slowly. Cat. Then he wrote a letter for each sound, c, a, t. [pleased] That one was easy.
- S4862-3: [curious] The next word was the hard one. Was. Keanu heard zzz at the end of it, so he wrote the letter z.
- S4862-4: [pause] [calmly] Then he wrote in, and after that he wrote bed. [slowly] Buh, the elephant sound, duh, so b, e, d. [proud] Three sounds, three letters!
- S4862-5: [warmly] His sister came home and found the note on her door. [in a bright, quick voice] Cat was in bed, she read, and she could read every word! [excited] Then she ran to look.
- S4862-6: [laughing] There was the cat, asleep on her pillow. [gently] Then she showed Keanu one small thing. You hear zzz at the end of was, but we write the letter s. [calmly] Keanu fixed it with his pencil.
- S4862-7: [slowly, warmly] When you spell, you take your pencil and turn sounds into letters! Some words have a part to know by heart.

### Where is the moon? (S4867, picture-dictionary)

- S4867-1: [proud] Fenella made a picture dictionary out of folded paper. Each page had one letter at the top, and the pages went in ABC order.
- S4867-2: [calmly] Her friend Osric wanted to see the moon she drew. He found the sun on the S page. [in a bright, quick voice] The moon goes with the sun, he said, so it must be right here.
- S4867-3: [surprised] But beside the sun was a sock! [puzzled] Osric looked all over the page, and he found a sock, a sun and a star. No moon at all.
- S4867-4: [pause] [gently] Say the word, said Fenella, and ask which letter it starts with. [slowly] Moon, said Osric. Mmm. [excited] It starts with the letter m!
- S4867-5: [calmly] M comes before S, so Osric turned back, past R, past P, past N. [delighted] There was the M page, and there was the moon, with a map and a cup of milk.
- S4867-6: [warmly] Beside the moon were its letters, m, o, o, n. Now I can spell it too, said Osric. [playful] And he drew a mouse for the M page.
- S4867-7: [slowly, warmly] To find a word, ask which letter it starts with. Things that go together can be on pages far apart.

### The note in the slipper (S5905, my-first-book)

- S5905-1: [softly] Dimitra woke up before anybody else did. [curious] Something scratchy was in her slipper, and it was a note from Grandma.
- S5905-2: [calmly] Grandma hid a surprise every Saturday, and she always left a note. Today the note had a big smiling sun at the top, with three little words under it.
- S5905-3: [eager] Dimitra looked at the sun and ran to the sunny window. [disappointed] Nothing was on the sill, and nothing was on the sunny kitchen chair either.
- S5905-4: [quietly] The whole house was asleep, so nobody could read the note for her. [in a small, clear voice] What do I want to find out? whispered Dimitra. Where it is! And the sun does not know.
- S5905-5: [pause] [carefully] So she put her finger under the first little word, and she read every word by herself. [in a small, clear voice] In the mug, read Dimitra. [delighted] Grandpa's big blue mug sat on the bench by the door, and inside it sat a blueberry muffin.
- S5905-6: [warmly] At breakfast, Grandma asked how she had found it so fast. [in a small, clear voice] The sun only said good morning, said Dimitra. I got it from the words!
- S5905-7: [slowly, warmly] The picture did not show where to look. You got it from the words.

### Half a book (S5910, my-second-book)

- S5910-1: [warmly] Every night, Enrique read one little book to his sister Elsa. [calmly] Tonight the book was about a goat who had a new red kite.
- S5910-2: [sleepy] Enrique was tired, so he made a plan. He would read half of it now and save the other half for tomorrow.
- S5910-3: [in a slow, sleepy voice] The wind took the kite, read Enrique, and it got stuck in a tree. [calmly] Then he shut the book and turned off the lamp.
- S5910-4: [in a tiny, squeaky voice] Is the kite still in the tree? asked Elsa. [amused] She asked it four more times. [uneasy] Enrique pulled the pillow over his ears, but now he was wondering too. How could a goat get a kite down?
- S5910-5: [pause] [in a slow, sleepy voice, surprised] I picked the worst place to stop! said Enrique. Something just went wrong. Now we have to know how it ends!
- S5910-6: [cheerful] Enrique turned the lamp back on and read to the very last page. The goat's tall friend, a giraffe, lifted the kite down with her teeth. [softly] Elsa was asleep before he closed the book, and soon Enrique was too.
- S5910-7: [slowly, warmly] In some books, something goes wrong. You keep reading, because you want to know how it will end!

### The parrot who traded a word (S4872, words-in-what-we-say)

- S4872-1: [warmly] Lavinia's grandma had a green parrot. It said back everything it heard, [playful] but it always got one word wrong.
- S4872-2: [in a bright, quick voice] The cat sleeps, said Lavinia. [in a squawky voice] The hat sleeps, said the parrot, and Lavinia giggled. [curious] Which word did it trade? Cat had come out, and hat had gone in, and nothing else had changed.
- S4872-3: [calmly] She tried a longer one, a butterfly landed. [in a squawky voice] A butterfly danced! said the parrot. [slowly] Lavinia held up a finger for each word, a, butterfly, danced.
- S4872-4: [pause] [puzzled] Only three fingers, when butterfly felt so long? But, ter, fly. [gently] It has three beats, said Grandma, but it is one word, the name of one thing.
- S4872-5: [calmly] So Lavinia said her longest sentence yet, nice and slowly. My kitten naps in the box. [in a squawky voice] My kitten naps in the sock! said the parrot.
- S4872-6: [delighted] Only the last word had changed, and every other word stayed where it was. [playful] Six words, said Lavinia, and one silly bird.
- S4872-7: [slowly, warmly] A word can be long and still be just one word. Count the words, and not the beats.

### Look in the box (S4877, little-word-at-the-end)

- S4877-1: [calmly] Zebedee could not find his toy ox. [in a soft, kind voice] Look in the box, said Mom, [slowly] and Zebedee stopped. Box, he said slowly. Buh, ox. [excited] My ox is in the word box!
- S4877-2: [warmly] The ox was in the real box too, under a ball. [curious] Zebedee held the ball and listened hard. Buh, all. Ball had a little word at the end, too.
- S4877-3: [playful] Now he could not stop. He rolled the ball to the wall. Wuh, all, wall! Then he stood up as tall as he could. Tuh, all, tall!
- S4877-4: [pause] [calmly] He set his toy goat in a toy boat. [slowly] Guh, oat. Buh, oat. [delighted] The same little word was in both of them.
- S4877-5: [calmly] Then Mom gave him a riddle. [in a soft, kind voice] I start like ball, and I end like fox. What am I? [excited] Zebedee thought about it, buh, ox, and he shouted, a box!
- S4877-6: [softly] He set the ox back in the box, and he whispered to it. [in a whisper] You were hiding in there all along.
- S4877-7: [slowly, warmly] Here is a secret. Lots of words have a little word at the end.

### Go! (S4882, wait-for-the-last-sound)

- S4882-1: [warmly] Grandma had a game for the yard. [in a low, warm voice] I will say the sounds of a word, she said. You run and touch the thing. [slowly] Ready? Guh, oh.
- S4882-2: [in a small, eager voice] Go! shouted Ephraim, and off he ran, all the way to the fence. [puzzled] He stood there and wondered what he was to touch. [laughing] Grandma was laughing.
- S4882-3: [in a low, warm voice, laughing] You ran off too soon, she called. But wait, here comes one more sound. [slowly] Guh, oh, tuh. [in a bright, quick voice, surprised] Goat! cried Ephraim. [calmly] The wooden goat sat on the step, right beside her.
- S4882-4: [pause] [calmly] He ran back, touched it and asked for one more. [in a low, warm voice, slowly] Mmm, ooh, said Grandma. [quietly] Ephraim wanted to say moo, but he held on tight and waited.
- S4882-5: [in a low, warm voice, slowly] Nnn, said Grandma. [in a bright, quick voice, delighted] Moon! said Ephraim. [calmly] There it was, pale in the afternoon sky. [playful] He pointed up at it, since nobody can touch the moon.
- S4882-6: [in a low, warm voice] Last one, said Grandma. [slowly] Rrr, oh. [calmly] Ephraim did not move a toe until he heard puh. [excited] Rope! He grabbed the jump rope, and he won.
- S4882-7: [slowly, warmly] So hold on to every sound until the last one comes. The last sound tells you which one.

### The mixed-up treasure hunt (S4887, words-with-a-job)

- S4887-1: [playful] Grandpa hid a treasure, and he told Rosalind how to find it. But he told it all mixed up!
- S4887-2: [in a low, playful voice, slowly] Before you look below the bench, he said, hop to the kitchen door. After you look below the bench, tiptoe to the tree.
- S4887-3: [excited] Rosalind ran straight to the tree. [puzzled] Nothing was there! She came back with her hands on her hips. Grandpa only smiled.
- S4887-4: [pause] [curious] So she thought about his words. Before and after tell what comes when. [slowly] First the door, next the bench, and the tree last.
- S4887-5: [calmly] She hopped to the kitchen door, and a spoon hung on the knob. Below the bench sat a jar of honey. [in a whisper] She took them both and tiptoed to the tree.
- S4887-6: [delighted] There sat Grandpa now, with warm bread on a plate. The treasure was a picnic! [warmly] It was sweet, and it was very sticky.
- S4887-7: [slowly, warmly] Every word has a job. Some words tell what comes when, like first, next and last.

### Bring me something light (S5875, one-word-two-meanings)

- S5875-1: [cheerful] Aziza and her aunt were packing the car for a camping trip. The bags made a tall pile in the back.
- S5875-2: [in a warm, low voice] Aziza, bring me something light for the top of the pile, said her aunt.
- S5875-3: [calmly] Aziza heard the word light, and off she ran. [proudly] She came back with the big camping lantern, which took both arms to carry.
- S5875-4: [surprised] Her aunt set it on top, and the whole pile leaned over. [in a warm, low voice, gently] Not that kind, said her aunt. [calmly] So Aziza brought the lamp from beside her bed, and that was worse.
- S5875-5: [pause] [thoughtful] Aziza stopped and said the whole sentence over in her head. Something light for the top of the pile.
- S5875-6: [in a small, breathy voice, excited] Top is a clue! said Aziza. Nothing heavy can go up there, so you mean light like a feather! [calmly] She ran inside and came back with her pillow.
- S5875-7: [warmly] That night, when it was dark in the tent, her aunt opened a book. [in a warm, low voice] I need a light to read by, she said. [playful] Aziza looked from the pillow to the lantern. [in a small, breathy voice] Read is a clue, she said, and she switched the lantern on.
- S5875-8: [slowly, warmly] One word can mean two things! So listen to the rest of the sentence.

### Do not un anything (S5880, undo-and-redo)

- S5880-1: [playful] Alfonso pulled the lace of his shoe, and the bow came open. Untied! He had a new favorite word part. It was un, and it turned a word around.
- S5880-2: [lively] Next he unzipped his jacket, and he unpacked his whole bag onto the floor.
- S5880-3: [calmly] In the hall he found a basket of folded towels. [cheerful] He unfolded one, and one more, until every towel lay spread out flat.
- S5880-4: [calmly] Mom stood in the doorway with her eyebrows up. [in a small, cheeky voice] Un-unfold! said Alfonso to the towels. [in a calm, amused voice] I do not think that is a word, said Mom.
- S5880-5: [pause] [thoughtful] Alfonso needed a part that said again. He thought of his block tower, which had fallen down, and how he had rebuilt it.
- S5880-6: [in a small, cheeky voice, excited] Re! said Alfonso. Re says again! [calmly] So he refolded the towels, with Mom on the big ones. He repacked his bag and retied his shoe. [playful] Well, Mom helped with the bow.
- S5880-7: [warmly] At bedtime, Mom folded his blanket over him, and Alfonso reached for it with a grin. [in a calm, amused voice] Do not un anything, said Mom, until morning.
- S5880-8: [slowly, warmly] Un turned the word around. Re says again.

### Too soft, too hard (S4892, test-a-push)

- S4892-1: [warmly] Bertram and Kalinda sat on the kitchen floor, far apart. [in a bright, quick voice] Roll it right to me, said Kalinda. [calmly] Bertram gave the ball a gentle push.
- S4892-2: [disappointed] It stopped halfway. Too soft! [excited] He fetched it and pushed again, as hard as he could. The ball shot past Kalinda and bumped the door.
- S4892-3: [puzzled] Bertram frowned. One push was too gentle, and one was too hard. [curious] But Kalinda was pointing at the floor. Look where it stopped each time, she said.
- S4892-4: [pause] [slowly] Close for the gentle push, and far for the hard one. So Bertram tried a push in between. [delighted] The ball rolled, and slowed, and stopped at her knees.
- S4892-5: [playful] Now me, said Kalinda, and she scooted onto the rug. [in a bright, quick voice] Not fair! said Bertram. Change the floor and the push, and we can't tell which one did it.
- S4892-6: [calmly] So she came back to the bare floor, and she pushed in between. The ball stopped at Bertram's toes. [warmly] They rolled it back and forth until supper.
- S4892-7: [slowly, warmly] Where a thing stops tells us how hard it was pushed.

### Who moved the lion? (S4897, make-some-shade)

- S4897-1: [warmly] It was a hot morning. Isidore put a blanket over two chairs in the yard and set his toy lion under it. [pleased] Mom felt the ground there and said it was nice and cool.
- S4897-2: [calmly] Isidore felt it too. The blanket blocked the light of the sun, so the lion sat in the shade. He went in for lunch.
- S4897-3: [surprised] After lunch he came back, and the lion was in the bright sun! Its mane was warm. [in a bright, quick voice, puzzled] Who moved my lion? he asked, [calmly] but nobody had touched it.
- S4897-4: [pause] [curious] Then he saw the shade. It was still there, but it lay on the grass beside the chairs now. [slowly] The shade had moved, and the lion had not.
- S4897-5: [gently] Mom knew why. The sun was in a new part of the sky, so the shade fell in a new place.
- S4897-6: [calmly] Isidore could move the chairs, or he could move the lion. He picked up the lion and set it down in the shade. [delighted] Cool again!
- S4897-7: [slowly, warmly] Shade does not stay in one spot all day. Shade is a spot where something blocks the light of the sun.

### The frog on the sidewalk (S4902, a-place-to-live)

- S4902-1: [calmly] Quintus and his dad found a little frog on the hot sidewalk. [softly] It sat very still, and its skin looked dull and dry.
- S4902-2: [in a bright, quick voice] It needs a home, said Quintus, and it can live in my shoe box! [warmly] He would give it a blanket.
- S4902-3: [gently] Dad shook his head. What does a frog need? he asked, and Quintus counted on his fingers. [slowly] Air, water, food, space and shelter.
- S4902-4: [pause] [slowly] The box had air. But it had no water, and a frog has to keep its skin wet. [sadly] It had no food for a frog and no room to hop.
- S4902-5: [curious] Where was a place with all five? Quintus thought of the pond at the end of the street. [calmly] Dad scooped the frog up gently on a big wet leaf, and they walked there together.
- S4902-6: [softly] At the edge of the pond, the frog sat for one blink. [delighted] Then, plop! It was gone under the lily pads, wet all over, and home.
- S4902-7: [slowly, warmly] A home has to give an animal what it needs. A home needs all five: air, water, food, space and shelter.

### The path under the water (S4907, who-changed-this-place)

- S4907-1: [warmly] Alasdair and his grandma walked to the stream every week. [surprised] Today the path stopped, and it went right under the water!
- S4907-2: [in a bright, quick voice] It was the rain, said Alasdair, since rain makes puddles. [calmly] But Grandma looked around. It had not rained all week, and the grass was dry.
- S4907-3: [curious] Then who did it? They walked along the bank and looked for a clue. [excited] Alasdair found a stump with tooth marks all around it.
- S4907-4: [pause] [calmly] A little way on, a pile of sticks and mud lay across the stream. Water stood deep behind it. [surprised] A dam! And somebody with teeth had built it.
- S4907-5: [in a whisper] A beaver, whispered Grandma. It cuts down trees with its teeth. Behind its dam the water gets deep, and that makes a safe place for it.
- S4907-6: [softly] They stayed back and watched. Something brown slid across the water with a stick. [warmly] Alasdair grinned. They would need a new path, and he did not mind at all.
- S4907-7: [slowly, warmly] How can we be sure who was here? We look for a clue.

### The picnic plan (S4912, get-ready-for-weather)

- S4912-1: [warmly] Tomorrow was picnic day. Dorothea had packed the basket herself. [calmly] Then Dad looked at the forecast, and it showed a thunderstorm for tomorrow.
- S4912-2: [sadly] Dorothea's chin shook. [in a small, sad voice] But the sky is sunny, she said. [in a low, warm voice] It is sunny now, said Dad, but a forecast tells us what is coming.
- S4912-3: [calmly] So they made a plan. If the day stayed dry, they would eat in the yard. If they heard thunder, they would go inside right away. [proud] Dorothea found the flashlight, just in case.
- S4912-4: [pause] [warmly] The next day they spread the blanket on the grass. They had just opened the basket when the sky rumbled, far off. [surprised] Thunder!
- S4912-5: [excited] In they ran, basket and all. Rain drummed on the roof, and then the lights went out. [delighted] Dorothea clicked on the flashlight. They ate their picnic on the rug, in a circle of light.
- S4912-6: [calmly] When the thunder stopped, Dorothea wanted to go back out. [in a low, warm voice] Not yet, said Dad. [calmly] They waited thirty minutes after the last thunder. [warmly] Then the yard was theirs again.
- S4912-7: [slowly, warmly] A forecast tells us what weather is coming, so we can get ready for it.

### The part with no name (S4917, find-the-plant-parts)

- S4917-1: [warmly] Estela and her grandpa played a game in the garden. He pointed at a part, and she named it.
- S4917-2: [proud] She named the roots of a weed, with soil all over them. The pumpkin stem lay on the ground like a rope, and she named that too. [delighted] Leaves and flowers were easy!
- S4917-3: [curious] Then Grandpa pointed at the bean plant. Something long and green hung there, thin as a finger. [in a small, bright voice] Is it a leaf? asked Estela. [puzzled] But it was not flat.
- S4917-4: [thoughtful] It grew where a flower had been. But a fruit had to be round and sweet, Estela was sure, and this looked like a stem.
- S4917-5: [pause] [gently] Grandpa did not tell her. He cut a ripe tomato open with his garden knife. [in a low, kind voice] What makes this one a fruit? he asked.
- S4917-6: [in a small, bright voice] The seeds are inside, said Estela. [curious] Then she turned back to the long, thin, green thing. Could it have seeds too?
- S4917-7: [excited] Grandpa split it open with his thumbs, and five beans sat in a row. [in a small, bright voice] Seeds! said Estela, so it is a fruit!
- S4917-8: [slowly, warmly] The pod on a bean plant is a fruit! It is not sweet, and it is not round. But the seeds are inside, so it is a fruit.

### The elephant on the floor (S4922, what-is-that-part-for)

- S4922-1: [playful] Eamon was finger painting, and both his hands were green to the wrists. [in a low, warm voice] Green hands touch the paper and nothing else, said Dad.
- S4922-2: [a soft thump] Then his toy elephant slid off the table and landed on the floor. [worried] Eamon wanted it back beside him. But how could he pick it up?
- S4922-3: [calmly] He tried his elbows first. He squeezed the elephant between them, and it slipped out and fell again. [frustrated] Picking things up was a job for hands, and his were busy being green.
- S4922-4: [pause] [curious] Eamon looked down at the elephant and its long gray trunk. [in a small, sure voice] An elephant has no hands at all, he said. It grabs with its trunk.
- S4922-5: [thoughtful] He had no trunk. [in a small, sure voice] A crab has claws, he said slowly, and an owl grabs with its feet. [surprised] Feet! Eamon had two of those, and they were not green.
- S4922-6: [excited] He sat down on the floor and wiggled one foot out of its slipper. His toes closed around the elephant's ear and lifted it up to his chair. [delighted] Dad clapped, and Eamon hooted like an owl.
- S4922-7: [slowly, warmly] An elephant grabs with its trunk, and an owl grabs with its feet. They look nothing alike, but both are for grabbing.

### The little one in the pumpkin patch (S4927, a-plant-diary)

- S4927-1: [warmly] Chandra kept a diary of her pumpkin patch, and she drew a new page each time something changed. [proud] So far she had three. Seed, seedling and plant!
- S4927-2: [curious] One morning a new seedling stood between the pumpkins. Nobody had planted it. [in a small, bright voice] It is in the pumpkin patch, said Chandra, so it must be a late pumpkin.
- S4927-3: [calmly] She started a second diary, just for the little one. Days went by, and it grew. [puzzled] Its leaves had many little points, and a pumpkin leaf was wide and round.
- S4927-4: [in a soft, easy voice] Maybe it is only a small pumpkin plant, said Mom. [calmly] Soon it opened yellow flowers, and so did the pumpkins.
- S4927-5: [pause] [thoughtful] Chandra laid the two diaries side by side. [in a small, bright voice] A young plant is always small, she said, so size cannot tell me. But these leaves are a different kind. This is no pumpkin!
- S4927-6: [excited] She kept drawing. The flowers fell, and little green balls grew in their place. One day they turned red. [delighted] Tomatoes! A tomato seed had landed there, and Mom guessed that a bird had dropped it.
- S4927-7: [slowly, warmly] A seed grows into the kind of plant it came from, no matter where it lands.

### The green marker (S4932, how-germs-travel)

- S4932-1: [gently] Eluned had a cold. [a small cough] She coughed into her hand, and then she picked up the green marker and drew a frog.
- S4932-2: [calmly] Damaris wanted the green marker next. It lay on the table, and it looked as clean as new. [curious] But Damaris had seen that cough.
- S4932-3: [thoughtful] She followed the path in her head. The cough went into the hand, and the hand held the marker. Next the marker would be in her own hand, and after that she might rub her eye.
- S4932-4: [worried] Eluned saw her stop, and her face fell. [in a small, sad voice] Is it my fault? she asked. [in a kind, clear voice] No, said Damaris, because everybody gets sick sometimes.
- S4932-5: [pause] [in a kind, clear voice] But germs do not skip a step, said Damaris, so we can stop them at one. [excited] She ran for the tissue box and set it down by Eluned.
- S4932-6: [calmly] The next cough went into a tissue, and the tissue went into the trash. Eluned washed her hands with soap. [delighted] Damaris drew a green frog of her own, and then she washed her hands too.
- S4932-7: [slowly, warmly] A marker can look clean, and germs can still ride from hand to hand. A tissue stops the germs, and so does washing your hands with soap.

### The sitting day (S4937, moving-every-day)

- S4937-1: [rain on a window] Rain ran down the window, and the park was one big puddle. [grumpy] Dunstan flopped onto the couch. [in a small, quick voice] No running today, he said, so this is a sitting day.
- S4937-2: [in a warm, easy voice] Your body will miss its moving, said Grandma. [in a small, quick voice] But I run for a whole hour at the park, said Dunstan. There is no room for an hour in here!
- S4937-3: [calmly] Out on the wet step, a little frog went hop, hop, hop. [playful] That gave Dunstan a silly idea, and he hopped like a frog down the hall and back.
- S4937-4: [pause] [surprised] Dunstan stopped with a hand on his chest. His heart was beating fast, and he felt warm. [in a small, quick voice] That felt just like the park, he said. That was moving!
- S4937-5: [excited] It was only a little piece, but he could make more. He danced while Grandma warmed the soup. After lunch he stretched up tall, and he hopped the hall again.
- S4937-6: [warmly] At bedtime Dunstan counted his pieces on his fingers. [in a small, quick voice] I did not do it all at once, he told Grandma. I did it in pieces!
- S4937-7: [slowly, warmly] You do not have to do it all at once! Little pieces add up. A rainy day does not have to be a sitting day.

### The boy who could not hum (S4942, george-washington)

- S4942-1: [playfully] Mortimer hummed all day long. He hummed at breakfast, and he hummed at the library, right beside his grandma.
- S4942-2: [calmly] Grandma opened a book. [in a soft, crisp voice] A boy long ago copied 110 rules about good manners, she said, all by hand. Here is one of them. Do not hum or drum your fingers near others.
- S4942-3: [calmly] Mortimer stopped humming. [in a small, husky voice, grumpy] That boy sounds like no fun, he said. I think he grew up to be nobody at all.
- S4942-4: [calmly] Grandma turned the page. There rode a general on a horse in the snow, and after him stood a president. [in a soft, crisp voice] George Washington, she read.
- S4942-5: [pause] [curious] Mortimer looked at the general's face for a long time. Then he looked at the quarter Grandma had set on the table for the copy machine.
- S4942-6: [in a small, husky voice, surprised] It is the same face! he said. The boy with the rules did grow up. Next he was a general, and last he was the president!
- S4942-7: [warmly] Grandma put the quarter back in her pocket. Mortimer hummed all the way home, out on the sidewalk, where it bothered no one.
- S4942-8: [slowly, warmly] George Washington was a boy who worked hard. First he was a general, and then he helped the states join into one country, and he was their president.

### Whose bed was it? (S4947, columbus-crosses-the-ocean)

- S4947-1: [a hammock creaking gently] Khadija swung in the low hammock between two trees, and her uncle sat on the grass beside her.
- S4947-2: [in a small, clear voice, curious] Who thought of a bed that swings? she asked. I think it was the sailors on the three ships, since sailors need beds.
- S4947-3: [in a deep, easy voice] Tell me the trip, said her uncle. [in a small, clear voice, steadily] First three ships left Spain, said Khadija. Next they sailed across the Atlantic Ocean for more than a month, and last they reached an island.
- S4947-4: [in a deep, easy voice, gently] And who stood on the beach? asked her uncle. [pause] [calmly] Khadija stopped swinging.
- S4947-5: [in a small, clear voice, surprised] The Taíno people! she said. They already lived there, and hammock is a word of their own. So I think the bed was theirs first!
- S4947-6: [calmly] She thought about a child on that beach, watching three ships come in. [in a small, clear voice, softly] Later it was very hard for them, she said, and many lost their homes.
- S4947-7: [in a deep, easy voice, warmly] We tell that part of the story too, said her uncle. [calmly] Khadija patted the hammock and swung again, slowly.
- S4947-8: [slowly, warmly] The Taíno people already lived there. They had homes, farms and words of their own.

### Just like Renzo's (S5820, homes-from-the-land)

- S5820-1: [warmly] At her cousin Renzo's house, Blanca had played in a den of pine branches. It was green and thick, and it smelled like a forest.
- S5820-2: [calmly] Back home, Blanca wanted one just like it. [curious] She walked all around the yard with Dad and found a fence, some sand and two palm trees.
- S5820-3: [cheerful] So Blanca hung Dad's beach towels over the fence for walls. [a gust of wind] Whoosh! The wind pulled every towel down, and one landed on her head.
- S5820-4: [calmly] Blanca sat down hard on something dry and crackly. [surprised] It was a palm leaf, brown and stiff and as long as Dad. A whole pile lay under the trees.
- S5820-5: [pause] [in a small, quick voice, thoughtful] The Haudenosaunee had no beach towels, said Blanca. They covered their longhouses with tree bark, since it was near. [in a small, quick voice, excited] What is near here? Palm leaves!
- S5820-6: [warmly] Dad helped her lean the big leaves against the fence, one by one. [proudly] Soon she had a den that the wind could not take, and it smelled like the beach.
- S5820-7: [cheerful] When Renzo came to visit, he crawled right into the den. [in a husky little voice, delighted] I want one just like it! he said.
- S5820-8: [slowly, warmly] Long ago there were no big stores for wood and nails. People built homes from what was near, too.

### Too much squash (S5825, hunted-and-traded)

- S5825-1: [cheerful] Arturo and Grandpa still had ten fat squash in their garden bed. [playful] They had eaten squash soup all week, and Arturo wanted corn.
- S5825-2: [calmly] Next door, Mr. Tanaka grew corn as tall as a door. Arturo held up a squash. [in a small, eager voice] Will you trade some corn for it? he asked.
- S5825-3: [in a slow, friendly voice] No, thank you, said Mr. Tanaka. I have squash of my own. [calmly] So Arturo held up two squash, and after that he held up three. Mr. Tanaka only laughed.
- S5825-4: [pause] [thoughtful] Arturo put the squash down and thought. [in a small, eager voice, curious] What do you need? he asked.
- S5825-5: [in a slow, friendly voice] Beans, said Mr. Tanaka, because the rabbits ate every one of mine. [calmly] But Arturo had no beans at all.
- S5825-6: [curious] Across the path, Mrs. Benita was picking green beans, and she had no squash at all. [excited] Grandpa walked Arturo over. Arturo gave her a squash and got a bag of beans. Then Mr. Tanaka got the beans, and Arturo carried home four ears of corn!
- S5825-7: [warmly] That night, Arturo ate his corn down to the cob. [playful] Nine squash still sat in the garden, ready for nine more trades.
- S5825-8: [slowly, warmly] What if you have ten squash and no corn? Trade! To trade is to give something and get something in return.

### Where did the land come from? (S5830, stories-first-peoples-tell)

- S5830-1: [warmly] At bedtime, Camille had a story for her little brother Asher. It was a very old Cherokee story, and her teacher had told it that day.
- S5830-2: [in a small, clear voice, proudly] First there was water everywhere, said Camille, with no land at all. Last, a great buzzard flew low, and his wings made the mountains. The end!
- S5830-3: [in a tiny, sleepy voice, puzzled] But where did the land come from? asked Asher. [calmly] Camille opened her mouth, and nothing came out. The middle of the story was gone.
- S5830-4: [curious] Camille looked in three books from the shelf, and it was in none of them. Nobody had read her this story. Her teacher had told it out loud.
- S5830-5: [pause] [thoughtful] So Camille told it out loud again, slowly, from the start. [in a small, clear voice, slowly] First there was water everywhere. Next. [calmly] Her hand dived down under the blanket, all by itself.
- S5830-6: [in a small, clear voice, delighted] The beetle! said Camille. Next, a little water beetle dived down, down, down and came up with some soft mud. The mud grew and grew, and it became the land!
- S5830-7: [warmly] Asher told the whole story to his toy rabbit, two times. [playful] He did not skip the beetle once.
- S5830-8: [slowly, warmly] Some stories are very, very old. The old told the young, and the young remembered.

### The boy by the coat hooks (S6010, a-shipwreck-in-texas)

- S6010-1: [calmly] On a cold morning, a new boy named Karim came to Sabina's class. [gently] He stood by the coat hooks, and he did not know one person there.
- S6010-2: [cheerful] Sabina walked right up to him. [in a clear, friendly voice] Hello, she said. Do you want to see our fish? [calmly] Karim looked down at his shoes.
- S6010-3: [calmly] So Sabina said it again, slower and louder. [gently] Their teacher, Ms. Sorrel, said that Karim did not know these words yet.
- S6010-4: [curious] At snack time, Karim rubbed his cold arms. His hands were empty, and Sabina had no words to give him.
- S6010-5: [pause] [in a clear, friendly voice, slowly] Cabeza de Vaca did not know one person here, said Sabina. The Karankawa people brought him fish. They made a fire, too!
- S6010-6: [warmly] The classroom had no fire, but the reading corner had a soft blanket. Sabina brought it to Karim, and Ms. Sorrel gave him a plate of apple slices.
- S6010-7: [gently] Karim pulled the blanket around him and ate every slice. [softly] He said one small word that Sabina did not know, and she knew what it meant. [delighted] Then he pointed at the fish tank.
- S6010-8: [slowly, warmly] A fire can help you when you are cold, and food can help you when you are hungry. Kind help needs no words at all.

### Nine name tags (S6015, looking-for-gold)

- S6015-1: [excited] Everybody on Orlando's street had the same big news. Mrs. Vance's dog had nine puppies! [cheerful] Orlando heard it from the twins next door and from his sister, Malak.
- S6015-2: [calmly] So Orlando cut nine paper name tags, one for each puppy, and he colored every one.
- S6015-3: [curious] Then he asked Malak what the puppies looked like. [in a quick, sure voice] I did not see them, said Malak. The twins told me. [calmly] The twins had only heard it from the mail carrier.
- S6015-4: [pause] [in a small, husky voice, slowly] Nobody saw them, said Orlando. We only heard about it, like Coronado and the cities of gold. [in a small, husky voice, firmly] I want to see for myself!
- S6015-5: [calmly] So Orlando and Dad walked to Mrs. Vance's gate with the nine tags. There lay the mother dog in her basket. [surprised] Beside her slept three puppies, and not nine!
- S6015-6: [amused] Orlando looked at the tags in his hand, and he started to laugh. [warmly] Each puppy got one. Mrs. Vance kept the rest for her tomato plants.
- S6015-7: [calmly] Nobody touched the puppies, since they were so new. [delighted] But Orlando had seen them with his own eyes.
- S6015-8: [slowly, warmly] Coronado never saw cities of gold. He only heard about it. When you want to know what is true, go and see.

### Visitors do not unpack (S6020, the-pilgrims-sail)

- S6020-1: [calmly] The moving truck drove away, and Mathilde stood in a house she had never seen before. [gently] Her new room was only a floor, four walls and one box.
- S6020-2: [calmly] Mathilde sat down on her box and kept her coat and her shoes on. [in a small, firm voice] Visitors do not unpack, said Mathilde. We will go home soon.
- S6020-3: [gently] Dad sat down beside her on the bare floor. Mathilde only held on to her sleeves.
- S6020-4: [curious] Out in the hall, Mom was hanging coats on a row of new hooks. Mathilde's little brother was putting spoons in a drawer. [calmly] Everybody had a job but Mathilde.
- S6020-5: [pause] [in a small, firm voice, slowly] The Pilgrims crossed a whole ocean, said Mathilde, and then they built homes. Everybody had a job. [in a small, firm voice, surprised] They did not go back, because they came to stay!
- S6020-6: [warmly] So Mathilde took off her shoes and gave herself a job. [cheerful] Out of her box came her pillow, her blue lamp and her stuffed rabbit with one ear.
- S6020-7: [calmly] Last of all, she hung her coat on the lowest hook in the hall. [softly] The house had one room with a rabbit in it now.
- S6020-8: [slowly, warmly] Now the Pilgrims built homes, and everybody had a job. This was not a visit. They came to stay.

### Arms like noodles (S6025, help-in-a-new-place)

- S6025-1: [cheerful] Naima could swing higher than anybody in the park. Her grandpa watched from the bench. [calmly] A new boy named Kwesi sat on the next swing, and his swing hung still.
- S6025-2: [warmly] So Naima got behind him and pushed. Up he went! [in a soft, shy voice] Again, said Kwesi. [amused] Naima pushed and pushed, until her arms felt like noodles.
- S6025-3: [calmly] The next day, Kwesi sat on the swing and waited for her. [gently] Naima never got to swing, and Kwesi still could not go one inch by himself.
- S6025-4: [pause] [in a bright, bold voice, slowly] Squanto showed the Pilgrims how to plant corn, said Naima. Then they could do it by themselves. [in a bright, bold voice] I only pushed, so now I will show you how!
- S6025-5: [calmly] Naima sat on her own swing. [in a bright, bold voice] First, lean back and put your legs out, she said. Next, lean in and tuck your legs under.
- S6025-6: [gently] Kwesi leaned back, and then he leaned in. His swing moved a little. [excited] He did it again and again, and soon his shoes were up by the sky.
- S6025-7: [warmly] On Friday, a smaller girl came and sat on a swing that hung still. [in a soft, shy voice] First, lean back, said Kwesi.
- S6025-8: [slowly, warmly] Showing how is what Squanto did. It is one kind of help, and it can be handed on.

### Two knocks, or three? (S6030, rules-written-down)

- S6030-1: [cheerful] Zoya and Josiah built a fort from two chairs and a bedsheet. [in a quick, bossy voice] Here is the rule, said Zoya. Knock two times, and I let you in.
- S6030-2: [calmly] After lunch, Josiah knocked two times, and the sheet stayed shut. [in a quick, bossy voice] The rule is three knocks, said Zoya from inside. [in a slow, puzzled voice] You said two! said Josiah.
- S6030-3: [calmly] Zoya was sure that she had said three. Josiah was sure that he had heard two. [gently] They had only said it, so there was nothing to look at.
- S6030-4: [pause] [in a quick, bossy voice, slowly] A rule can be written down, too, said Zoya. [calmly] She found a marker and a paper, and she made two fat marks, one for each knock.
- S6030-5: [warmly] They taped the paper to the front chair, where both of them could look at it.
- S6030-6: [calmly] The next morning, Zoya came back with toast in both hands and bumped the chair once. [amused] Josiah poked one finger out of the fort and pointed at the paper.
- S6030-7: [calmly] The paper still said two. [laughs] So the girl who had made the rule put down her toast and knocked two times.
- S6030-8: [slowly, warmly] A rule that is only said is soon gone. Write it down. The next day, it still says the same thing!

### The girl in the green dress (S6035, look-at-his-portrait)

- S6035-1: [calmly] A painting of a girl in a green dress hung in Grandma's hall. [in a small, eager voice] Who is she? asked Tristan. [in a warm, sleepy voice] That is my mother, Lou, when she was seven, said Grandma.
- S6035-2: [curious] Tristan wanted to know all about Lou. [calmly] But Grandma had dozed off in her chair, and there was nobody to tell him a thing.
- S6035-3: [gently] Tristan stood before the portrait, and the painted girl just looked back at him.
- S6035-4: [pause] [surprised] Then he saw something down by her feet. [in a small, eager voice] A dog! said Tristan. A dog tells you about a pet. Nobody told me, and I can see it!
- S6035-5: [excited] Tristan looked again, from the top of the picture down to the bottom. [in a small, eager voice] She has a guitar, he said, so she liked music. And that flower tells about a garden!
- S6035-6: [warmly] When Grandma woke up, Tristan told her three things about Lou. He showed where he saw each one. [in a warm, sleepy voice] Every one is true, said Grandma, and the dog was called Gherkin.
- S6035-7: [in a small, eager voice] How did Lou's voice sound? asked Tristan. [gently] The portrait could not answer that. [softly] So Grandma hummed him a song that Lou used to sing.
- S6035-8: [slowly, warmly] A picture can tell you things, if you look. When you say what you know, show where you saw it.

### Seven ducks, or five? (S6040, betsy-ross-and-the-flag)

- S6040-1: [warmly] Grandma had a story that she told every summer. When she was small, a line of ducks followed her all the way to school.
- S6040-2: [in a bright, sure voice] There were seven ducks, said Reina. [in a loud, sure voice] Five! said her cousin Jonty. [calmly] Each had heard the story a hundred times, and each was sure.
- S6040-3: [calmly] They asked Grandma, and she laughed. [in a soft, crackly voice] It was so long ago, she said. I tell it my way, and my mother told it her way.
- S6040-4: [curious] Reina looked for a paper that told about that day. There was no letter and no old newspaper. [gently] Nobody had written the ducks down.
- S6040-5: [pause] [in a bright, sure voice, slowly] So our family told it, said Reina, and that is all. But how do we know? [in a bright, sure voice] Maybe we can see it somewhere, and count!
- S6040-6: [calmly] Grandma went to her sewing box and took out a crayon drawing with soft brown corners. [in a soft, crackly voice] I drew that the very same week, she said.
- S6040-7: [calmly] Reina and Jonty put a finger on each duck. [in a bright, sure voice, slowly, counting] One, two, three, four, five, six! they counted. [laughs] Both cousins were wrong, and they laughed so hard that Grandma laughed too.
- S6040-8: [slowly, warmly] A family can keep a story by telling it, again and again. So ask, how do we know? Sometimes you can see it, and count.

### Stand up, Grandpa! (S6045, songs-we-stand-for)

- S6045-1: [cheerful] Padma and Grandpa had seats high up at the ball game. [calmly] Grandpa's knee was stiff, so he had climbed the steps with his cane.
- S6045-2: [calmly] All at once, the people around them stood up. [a band beginning to play] A song began, and it was the national anthem!
- S6045-3: [calmly] Padma jumped up and found the flag, far across the field. [worried] But Grandpa was still sitting down. [in a light, quick voice, whispering] Stand up, Grandpa! whispered Padma.
- S6045-4: [calmly] She took his elbow in both hands, and she pulled as hard as she could. [gently] Grandpa tried. His knee would not let him, and Padma could not lift a whole grandpa.
- S6045-5: [pause] [thoughtful] Then Padma remembered. [in a light, quick voice, whispering] We stand if we are able, she said softly. You can look at the flag, and listen.
- S6045-6: [warmly] So Grandpa sat up tall in his seat. He turned to the flag and put his right hand over his heart. [calmly] Padma stood beside him and did the same.
- S6045-7: [softly] They listened quietly until the last note. [in a deep, gentle voice] Thank you, said Grandpa, and he patted her hand. [cheerful] Then the game began, and they both cheered as loud as they liked.
- S6045-8: [slowly, warmly] We stand if we are able. If a hand can't go up, that is fine too. Look at the flag, and listen.

### The shelf with the bell (S6050, a-priest-on-the-road)

- S6050-1: [cheerful] Serafina went to play at her friend Dilip's house for the first time. [curious] In the front room she saw a low shelf with flowers and a small brass bell.
- S6050-2: [in a quick, sunny voice] We have a special place, too, said Serafina. Ours is a church, and we sing! [calmly] For a long time she told him about the songs and her Sunday shoes.
- S6050-3: [gently] Dilip had been smiling when she came in. Now he looked down at the rug, and he said nothing at all.
- S6050-4: [calmly] Serafina stopped talking. She had only wanted to share a good thing.
- S6050-5: [pause] [thoughtful] Then she looked at the shelf again, and the flowers on it were fresh. [in a quick, sunny voice, softly] You have a way of your own, said Serafina. It was here long before I came.
- S6050-6: [in a quick, sunny voice] Will you tell me about it? asked Serafina. [in a soft, careful voice] We ring the bell, said Dilip, and we say thank you. My grandmother brings the flowers.
- S6050-7: [calmly] Serafina listened to all of it. [in a soft, careful voice] Now tell me about your singing, said Dilip, [delighted] and this time it was her turn.
- S6050-8: [slowly, warmly] Long ago, Father Massanet had his religion, and the Caddo people had theirs. Both prayed, and both had a special place to pray.

### The runaway yarn (S6055, they-saw-a-need)

- S6055-1: [warmly] Grandma was knitting a long red scarf. [amused] Every time she pulled the yarn, the ball jumped off her lap and rolled under the couch.
- S6055-2: [calmly] Mavis crawled under and got it. One minute later it rolled away again, and the cat ran after it.
- S6055-3: [cheerful] So Mavis held the ball in her two hands, and that worked. [calmly] But soon her arms got tired, and she could not sit there until bedtime.
- S6055-4: [pause] [thoughtful] Mavis put the ball down and looked at it. [in a small, busy voice] When Ben Franklin saw a problem, he asked a question, said Mavis. What would help?
- S6055-5: [curious] She walked around the kitchen and looked at everything. A bowl was too open. A jar was too tall. [excited] Then she saw the teapot with the chipped lid.
- S6055-6: [delighted] Mavis put the ball inside and set the lid on, with the yarn in the chip. [calmly] Grandma knitted, and the yarn came out smooth and slow. [amused] The cat sat and stared at the teapot.
- S6055-7: [in a dry, cheerful voice] You thought up a new thing, said Grandma. That makes you an inventor! [warmly] Mavis drew her yarn pot, to show how it worked.
- S6055-8: [slowly, warmly] When Ben saw a problem, he asked, what would help? A person who thinks up a new thing is an inventor.

### Too far to hear (S6060, a-wagon-that-cooks)

- S6060-1: [cheerful] On Saturday, Minh's whole family raked leaves at the far end of Grandpa's long field. [calmly] Minh and Grandma stayed in the kitchen and made a tall stack of sandwiches.
- S6060-2: [in a high, eager voice, calling] Lunch! called Minh from the porch. [calmly] Nobody looked up, because they were too far away to hear him.
- S6060-3: [calmly] So Minh carried one sandwich all the way across the field to Dad. [amused] When he got back, the others were still hungry, and his legs were tired.
- S6060-4: [in a soft, laughing voice] Shall we call them all in? asked Grandma. [calmly] But then the leaves would have to wait, and the wind was coming.
- S6060-5: [pause] [in a high, eager voice, slowly] The cowboys could not come to the kitchen, said Minh. So the kitchen went to them, on wheels! [excited] He ran to get his red wagon.
- S6060-6: [cheerful] Into the wagon went the sandwiches and a big jug of water. What else should come along? [calmly] Minh added cups, a blanket to sit on and a clean bandage for Dad's sore thumb.
- S6060-7: [a wagon rattling over grass] Grandma walked beside him as the wagon bumped across the field. [delighted] Everybody cheered. [in a soft, laughing voice] Here comes the cook, said Grandma.
- S6060-8: [slowly, warmly] Charles Goodnight built the first chuck wagon, so food could come along. He saw what the cowboys needed, and so he made it.

### One French word (S6065, she-flew)

- S6065-1: [warmly] Shanti wanted to learn how to make bread, more than anything. [calmly] She asked Dad first, but Dad was busy fixing the sink.
- S6065-2: [calmly] So she asked her big sister, Lalita. [in a bored, flat voice] No, said Lalita. You are too little, and flour gets everywhere. [gently] Shanti sat down on the back step.
- S6065-3: [curious] A warm smell came over the fence, and it was bread! [calmly] Madame Babette next door baked every morning. But Madame Babette spoke French, and Shanti did not.
- S6065-4: [sadly] Shanti put her chin on her knees, since she could not ask without the words.
- S6065-5: [pause] [in a bright, steady voice, slowly] Bessie Coleman learned the words she needed, said Shanti. One door was shut, so she looked for another. [in a bright, steady voice] And I know one French word already!
- S6065-6: [calmly] Dad dried his hands and walked next door with her, and Shanti knocked on the green door. [in a bright, steady voice] Bonjour! said Shanti. [in a round, merry voice] Bonjour! said Madame Babette, and she held out an apron.
- S6065-7: [warmly] Shanti pushed and folded the dough with both hands, and Madame Babette worked the hot oven. [delighted] That evening Shanti carried home a round loaf, and she taught Lalita to say bonjour.
- S6065-8: [slowly, warmly] One door was shut, so she looked for another. Ask another teacher, or learn the words you need.

### Three children, one hose (S6070, women-who-served)

- S6070-1: [cheerful] Pretzel was a very big dog, and he was very muddy. [calmly] Aunt Sidonie set out a tub, some soap, a hose and a towel. [in a low, easy voice] He is all yours, she said.
- S6070-2: [excited] Natalia grabbed the hose. Her cousin Fitz grabbed it too, and so did little Pim. [amused] Three children held one hose, and nobody held the dog.
- S6070-3: [water spraying] So Pretzel walked away, and the hose sprayed the fence, the porch and Aunt Sidonie's chair. [calmly] Then all three scrubbed his tail, while his muddy head stayed muddy.
- S6070-4: [in a clear, ringing voice] Stop! said Natalia. [thoughtful] Everybody was working hard, and still the job was not getting done.
- S6070-5: [pause] [in a clear, ringing voice, slowly] Nobody knows who does what, said Natalia. We need somebody to lead, like Colonel Hobby! [in a clear, ringing voice] I will lead.
- S6070-6: [in a clear, ringing voice] Fitz, you hold his collar, she said. Pim, you scrub. I will rinse, and Aunt Sidonie has the towel. [calmly] Each one did a part.
- S6070-7: [delighted] Soon Pretzel was clean from his nose to his tail. [a big dog shaking off water] Then he shook, and everybody got a bath. [cheerful] They all washed their hands.
- S6070-8: [slowly, warmly] Colonel Hobby did not do it all alone. Her part was to lead. Each of the other women did a part, too, and that is how a big job gets done.

### The biggest place there is (S4952, find-texas-on-the-globe)

- S4952-1: [a car humming along] Garrett and his mom drove all day long. They passed cows, towns and more cows, and at supper time they were still in Texas.
- S4952-2: [in a small, loud voice, sure of himself] Texas is the biggest place there is! Garrett told his grandpa that night. We drove all day and never got out of it.
- S4952-3: [calmly] Grandpa set a globe on the table and said nothing. Garrett spun it slowly and looked for the biggest piece of land, to find Texas.
- S4952-4: [curious] Garrett tried the wide one first. [in a dry, twinkly voice] That is Africa, said Grandpa, a whole continent. [calmly] So he tried the next big one. [in a dry, twinkly voice] That is North America, said Grandpa, the continent where we live.
- S4952-5: [in a small, loud voice, puzzled] Then where is Texas? asked Garrett. [calmly] He looked near the bottom of our country, right by the water. [pause] He put one fingertip down, and Texas was gone under it.
- S4952-6: [in a small, loud voice, surprised] It is just one piece! he said. Look how much more there is, all around it!
- S4952-7: [in a dry, twinkly voice, amused] It is still a long drive, said Grandpa. [warmly] Garrett kept his fingertip on Texas a little longer, and he yawned.
- S4952-8: [slowly, warmly] Texas is just one piece of North America. A continent is much bigger than that.

### The blue bench (S4957, community-city-state-country)

- S4957-1: [calmly] Hyacinth and her mom moved to a tall building in the city of San Antonio. Twelve families lived there, and nobody said hello on the stairs.
- S4957-2: [in a small, careful voice, puzzled] We all live in one place, Hyacinth told her mom, so this must be a community. [quietly] But it did not feel like one.
- S4957-3: [calmly] In the yard behind the building stood one old bench with a broken seat, and nobody ever sat on it.
- S4957-4: [sandpaper scratching on wood] On Saturday, Hyacinth and Mom carried out sandpaper and a can of blue paint. Hyacinth sanded, and Mom mended the seat. [pause] [curious] A door opened, and then another.
- S4957-5: [warmly] A man brought a brush. Two sisters brought a rag and a pail, and a grandpa brought lemonade for everyone. By noon the bench was blue, and Hyacinth knew four new names.
- S4957-6: [in a small, careful voice, delighted] Now it is a community! she said. Living in one place was not enough. We had to work together, too!
- S4957-7: [calmly] That night she said where she lived, from small to big. [in a small, careful voice, proudly] I live in the city of San Antonio, in the state of Texas, in the United States.
- S4957-8: [slowly, warmly] A community is a group of people who live and work together.

### The line that went for a walk (S4962, lines-shapes-and-colors)

- S4962-1: [a crayon scratching on paper] Ingeborg drew a yard for the toy sheep. Her crayon took a long, curved walk around the big paper and stopped.
- S4962-2: [playfully] Her little brother walked the sheep along the line. [a sheep bleating] Baa! Out it went, right off the paper.
- S4962-3: [in a small, firm voice, sure of herself] The sheep is hungry, said Ingeborg. [calmly] She drew a big yellow pile of hay in the yard, and it took a long time.
- S4962-4: [a sheep bleating] Baa! The sheep walked out again. [calmly] Ingeborg frowned and put her finger on the line, and she followed it around the curve.
- S4962-5: [pause] [surprised] Her finger slid off the end. [in a small, firm voice, surprised] There is a gap! she said. My line went for a walk and never came home.
- S4962-6: [calmly] She set her crayon on the end and drew the line back to its start. [in a small, firm voice, proudly] Now the line closes, she said, so it makes a shape!
- S4962-7: [delighted] Her brother tried again and again. The sheep bumped along the inside of the line, and it stayed in the yard.
- S4962-8: [slowly, warmly] Leave a gap, and the sheep walks right out. The line closes, and it makes a shape.

### Do it again, Pepito! (S5860, choose-and-place)

- S5860-1: [cheerful] Cleo cut a circle and a triangle out of orange paper. She put the triangle at the side of the circle, for a tail. It was a fish!
- S5860-2: [calmly] Nothing was glued down yet. She went to find the glue, and her cat Pepito jumped up on the table.
- S5860-3: [a soft thump] Thump went his paws. [surprised] The triangle slid away, and the fish had no tail at all.
- S5860-4: [gently] Cleo wanted to cry. She pushed the triangle back to the side, and Pepito's tail swept it away again.
- S5860-5: [pause] [curious] This time the triangle stopped under the circle, with its point down. Cleo looked again. [in a small, bright voice, surprised] An ice cream cone! she said.
- S5860-6: [delighted] Cleo moved the triangle to the top, and now it was a head in a party hat. It was the same two pieces, and a brand new picture every time!
- S5860-7: [in a small, bright voice, playful] Do it again, Pepito! said Cleo. [calmly] Pepito only yawned, so Cleo moved the triangle herself.
- S5860-8: [slowly, warmly] There is no wrong place for a piece of paper. Move it, look again, and stop when you like it.

### Monsters in the car wash (S5865, my-art-tells)

- S5865-1: [cheerful] Mom drove the car through the car wash, and Deepa and her brother Ashwin rode in the back. At home, each of them made a picture of it.
- S5865-2: [calmly] Ashwin drew a smiling car under rainbows of soap. Deepa drew a dark page with huge blue monsters, and their long arms slapped the windows.
- S5865-3: [in a quick, loud voice] That is wrong, said Ashwin. There were no monsters, only brushes. [gently] Deepa looked at her page, and her face felt hot.
- S5865-4: [calmly] Deepa picked up a yellow crayon to put in a rainbow, like his. [thoughtful] But her hand would not start, because a rainbow was not how it had been for her.
- S5865-5: [pause] [in a small, steady voice] I was there too, said Deepa. The brushes looked like monsters to me, and it was dark and loud. My picture shows how it felt.
- S5865-6: [calmly] Ashwin looked at the monsters for a long while before he spoke again. [in a quick, loud voice, curious] Tell me about yours, he said. Which one was the scariest?
- S5865-7: [in a small, steady voice, playful] The one on your side, said Deepa. [warmly] Mom hung both pictures on the door, one car wash seen two ways.
- S5865-8: [slowly, warmly] A picture is about the one who made it. It was one car wash, seen two ways, and both of them are right.

### Bump on the word little (S5870, move-to-the-beat)

- S5870-1: [lively] Candela led a parade around the yard. Her cousins Lucho and Inka marched behind her, and Grandpa beat his big drum. [a big drum beating slowly] Boom, boom, boom, boom.
- S5870-2: [cheerful] Hop, hop, little frog! they sang. [surprised] On the word little, Candela's feet went quick-quick. Lucho bumped into her back, and Inka bumped into Lucho.
- S5870-3: [in a high, giggly voice] Sing it slower, said Lucho. [calmly] So they sang it as slow as a snail. On the word little, six feet went quick-quick, and down they all sat in a heap.
- S5870-4: [pause] [thoughtful] Candela lay in the grass and listened. Boom, boom, boom, boom. The big drum had not gone quick-quick at all.
- S5870-5: [in a small, strong voice, excited] The words got busy, said Candela, but the beat did not! My feet can step with the drum, and my hands can clap the words.
- S5870-6: [lively] So they stepped on every boom and clapped the song. Hop, hop, little frog! [delighted] Six hands went quick-quick on little, and six feet marched on. Nobody bumped.
- S5870-7: [playful] They paraded twice around the yard and once around Grandpa, who never missed a beat.
- S5870-8: [slowly, warmly] Feet can step the beat while hands clap the words. The words changed, and the beat did not.

### A story on the train (S4967, who-and-where-k)

- S4967-1: [warmly] The train rocked along, and Olympia leaned on her uncle. [in a deep, slow voice] Here is a story, said Uncle. A fox trotted past a garden gate.
- S4967-2: [in a deep, slow voice] By the gate, a snail was climbing a bean pole. She slid back down. She climbed again, and again, and again.
- S4967-3: [calmly] Uncle stopped there. [in a deep, slow voice] Who is it mostly about? he asked. [in a quick, sure voice] The fox, said Olympia. He came first, and he is bigger.
- S4967-4: [pause] [curious] But Olympia frowned. She held up one finger for the fox, since he only trotted past.
- S4967-5: [slowly] Then she counted for the snail, one finger for each thing the snail did. Climbing, sliding, climbing, climbing, climbing. [surprised] Her whole hand was up!
- S4967-6: [in a quick, sure voice] It is mostly about the snail, said Olympia. The fox came first, but only for a moment, and the snail never gives up. [warmly] Uncle grinned, and the train hummed on.
- S4967-7: [slowly, warmly] The one it is mostly about is the main character. What she does tells you what she is like.

### The chain that would not hang (S4972, trouble-and-fix-k)

- S4972-1: [warmly] Grandma was coming at noon, and Tadeo had made a paper chain for her birthday. [proud] Dad taped it high across the hall while Tadeo held the other end.
- S4972-2: [surprised] Down it came, with a soft swish. [in a small, firm voice] That is the trouble, said Tadeo. My chain fell down.
- S4972-3: [calmly] So they used more tape, with a strip on every single loop. [sadly] The chain hung for one breath, and then it slid to the floor again.
- S4972-4: [in a low, easy voice] More tape was a try, said Dad. [in a small, firm voice] A try that did not work yet, said Tadeo, and he sat down beside the chain to think.
- S4972-5: [pause] [curious] From the floor, he could see into the kitchen. The long table was bare, with nothing on it but Grandma's plate.
- S4972-6: [in a small, firm voice] It does not have to hang, said Tadeo. [delighted] He laid the chain down the middle of the table, like a bright paper road. [warmly] Grandma clapped when she saw it.
- S4972-7: [slowly, warmly] A try is an idea that did not work yet. A fix can be something new!

### Three parts of a morning (S4977, find-the-proof)

- S4977-1: [warmly] Ngozi sat on the front step of her uncle's bike shop. [in a clear, quick voice] The mail carrier is careful, said Ngozi. [in a rumbly, kind voice] How do you know? asked Uncle.
- S4977-2: [calmly] Ngozi thought about the morning, and she told it in three parts. The mail carrier wore a blue cap. She waved at the shop. She stopped at the curb, and looked, and listened first.
- S4977-3: [in a rumbly, kind voice] Which part shows that she is careful? asked Uncle. [in a clear, quick voice] The blue cap, said Ngozi, because I saw it first.
- S4977-4: [pause] [curious] Then Ngozi frowned. [in a clear, quick voice] Anybody can put on a blue cap, she said. [slowly] She went back over her three parts, one at a time, and tapped the step for each.
- S4977-5: [in a clear, quick voice] It is the last part! said Ngozi. She stopped, and looked, and listened first, so that part is the proof.
- S4977-6: [in a rumbly, kind voice] And the cap? asked Uncle. [in a clear, quick voice] The cap is true, said Ngozi, but it does not show that she is careful. [warmly] Just then the mail carrier came back up the street and stopped at the curb, and Ngozi grinned.
- S4977-7: [slowly, warmly] How do we know? We go back to the part that shows it. That part is the proof.

### A page for Nehal (S4982, a-true-book)

- S4982-1: [warmly] Folasade was making a true page about her bicycle for her little cousin. [calmly] On the garage floor, she drew the bicycle big, right in the middle of the paper.
- S4982-2: [calmly] Mom helped her write three words at the bottom, and they said wheel, seat and bell. [proud] Folasade held the page up for her cousin Nehal.
- S4982-3: [in a tiny, puzzled voice] Which one is the bell? asked Nehal. [calmly] He put his finger on the seat.
- S4982-4: [calmly] So Folasade read the three words out loud, with her finger under each one. [in a bright, steady voice] Bell, she said. [sadly] Nehal looked hard at the word, and his finger went back to the seat.
- S4982-5: [pause] [curious] Folasade looked from the word at the bottom to the bell at the top. They were far apart, and nothing joined them. [in a bright, steady voice] The word needs a way to get there, she said.
- S4982-6: [delighted] She drew a line from each word to its own part. Then she read one word to Nehal, and his finger followed its line up to the bell in the drawing. [in a tiny, puzzled voice] Ding! said Nehal.
- S4982-7: [slowly, warmly] A label names one part, and it has a line.

### The sign on the stoop (S4987, why-they-wrote-it)

- S4987-1: [warmly] Winthrop's baby sister napped by the open front window. [calmly] Out on the stoop, two big kids bounced a ball, thump, thump, thump.
- S4987-2: [calmly] So Winthrop made a sign, and Dad helped him with the letters. It said, Please be quiet. Winthrop taped it to the rail of the stoop, where nobody could miss it.
- S4987-3: [sadly] The big kids read the sign and shrugged, and the ball went thump again. [calmly] Winthrop moved his sign closer to the ball, and nothing changed.
- S4987-4: [pause] [curious] He sat on the top step and read his sign the way a big kid would. Please be quiet, but why? [in a soft, sure voice] My sign never tells them why, said Winthrop.
- S4987-5: [in a soft, sure voice] One more line, Dad! he said. [calmly] Together they wrote, My baby sister is sleeping by this window. [warmly] Winthrop drew her under the words.
- S4987-6: [gently] The big kids read it. They looked up at the window, and then they whispered. They took the ball to the far end of the yard. [delighted] One of them tiptoed back past the stoop and gave Winthrop a thumbs up.
- S4987-7: [slowly, warmly] An author who asks you to do something should tell you why. That is the reason.

### The card with two sides (S4992, put-it-together)

- S4992-1: [warmly] Grandpa had hidden a birthday surprise in his greenhouse. [calmly] He gave Masaru a card with words on one side and a little drawing on the other.
- S4992-2: [in a creaky, merry voice] The words say, Look under the pot by the door, read Grandpa. [excited] Masaru ran to the front door and lifted the pot beside it. [surprised] Nothing!
- S4992-3: [calmly] The greenhouse had a back door too, with four pots in a row on the ground. Masaru tipped every one of them, and all he found was four damp circles.
- S4992-4: [sadly] The words were no help now. He turned the card over and looked at the drawing, which showed a pot with stripes. [in a low, careful voice] Stripes cannot tell me where, said Masaru.
- S4992-5: [pause] [curious] He held the card flat and peeked at one side, and then at the other. [in a low, careful voice] The words tell me where, he said, and the picture tells me which. I have to put the two parts together!
- S4992-6: [excited] By the door, and striped. On a low shelf beside the back door sat one small pot with stripes. [delighted] Under it lay a new red trowel with a ribbon on it.
- S4992-7: [slowly, warmly] Each part tells you something different. Now put two parts together.

### Too much dog (S4997, rhyme-and-beat)

- S4997-1: [warmly] Dad and Grandma turned the long rope in the driveway, and Rhiannon jumped. She had made up her own rhyme for it. [in a bouncy, bright voice] A frog on a log is calling a dog!
- S4997-2: [calmly] Her feet came down on frog and log, and then on calling and dog. [happily] The rope sailed under every one.
- S4997-3: [in a slow, teasing voice] Make the dog bigger, called her cousin Kjell from the grass. [in a bouncy, bright voice] So Rhiannon sang, is calling a big brown wet muddy dog!
- S4997-4: [surprised] Her feet did not know when to land. The rope caught her ankles, and she sat down on the driveway with a bump.
- S4997-5: [pause] [curious] Rhiannon tapped the new line on her knees, one tap for each strong beat. Calling, big, brown, wet, muddy, dog. [in a bouncy, bright voice] Six taps, she said, and my first line has only two!
- S4997-6: [in a bouncy, bright voice] The rope does not count my words, said Rhiannon. It counts my strong beats. [delighted] She took words out until two taps were left, and then she jumped her rhyme ten times over.
- S4997-7: [slowly, warmly] So we do not count the words. We count the strong beats.

### Two boats on a rainy day (S5002, picture-in-your-mind)

- S5002-1: [warmly] Rain drummed on the porch roof, and Solveig and her brother Oswald swung in the hammock. [in a soft, crackly voice] Once there was a tall boat with a striped sail on calm water, said Grandma.
- S5002-2: [calmly] Then Grandma went in to answer the telephone. [happily] Solveig and Oswald each drew the boat on a paper of their own.
- S5002-3: [surprised] The two boats did not match. Solveig's sail had red stripes, and Oswald's sail had green ones. [in a loud, flat voice] Yours is wrong, said Oswald.
- S5002-4: [in a light, quick voice] No, yours is, said Solveig. [calmly] They would ask Grandma which sail was right, just as soon as she came back.
- S5002-5: [pause] [curious] But Solveig said Grandma's words again, very slowly. Tall, striped, calm. She touched each drawing three times, once for every word.
- S5002-6: [in a light, quick voice] Both boats are tall, she said. Both sails have stripes, and both have calm water. Grandma never said a color, so my mind picked red and yours picked green.
- S5002-7: [warmly] Oswald looked at the two papers for a long time. [in a loud, flat voice] Then nobody is wrong, he said. [delighted] They taped both boats to the porch wall, side by side.
- S5002-8: [slowly, warmly] The author's words painted it. Nobody showed you, so your mind drew it!

### Just a walk (S5007, what-the-story-teaches)

- S5007-1: [warmly] At bedtime, Dad told the old story of Hare and Tortoise. Fast Hare took a nap, and slow Tortoise got there first. [in a gruff little voice] That story is just a walk, said Bogdan.
- S5007-2: [calmly] The next day, Grandpa took him bowling. The bowling shoes had long white laces, and Bogdan wanted to tie them all by himself.
- S5007-3: [sadly] He made a loop, and it fell open. He pulled hard, and he got a knot instead of a bow. [in a gruff little voice] I give up, said Bogdan. You do it, Grandpa.
- S5007-4: [in a slow, easy voice] I can do that, said Grandpa, and he reached down. [pause] [curious] But Bogdan pulled his foot back. He was thinking of somebody slow, who went on, step by step by step.
- S5007-5: [in a gruff little voice] Wait, said Bogdan. I am Tortoise! [slowly] He crossed the laces, and made one loop, and went around it, and pushed the lace through. [delighted] It was a floppy bow, and it was all his own.
- S5007-6: [in a gruff little voice] That story was not just a walk, he told Grandpa. It teaches me to keep trying. [warmly] Then they went to pick out a big green bowling ball together.
- S5007-7: [slowly, warmly] What does this story teach? Keep trying. It is for someone who wants to give up.

### A cat or a goat (S5012, tales-long-told)

- S5012-1: [warmly] On the big quilt, Grandma told the old tale of the turnip. [in a soft, sing-song voice] They pulled, one by one, said Grandma, and last of all came a little cat.
- S5012-2: [calmly] After supper, Uncle told the tale too. [in a booming, jolly voice] They pulled, one by one, said Uncle, and last of all came a goat.
- S5012-3: [in a small, serious voice] That is wrong, said Vasilisa. It was a cat. [calmly] Uncle and Grandma only smiled at her, so she went to find the book and settle it.
- S5012-4: [sadly] There was no turnip book on any shelf in the house. [in a soft, sing-song voice] It is a folktale, said Grandma. Long ago, people told it out loud, and my own grandma told it to me.
- S5012-5: [pause] [curious] Vasilisa sat very still on the quilt. A cat, and then a goat. But one part had been just the same both times.
- S5012-6: [in a small, serious voice] One by one, they all pulled, she said. That part comes back again and again, so I can tell it too! [delighted] She knelt up on the quilt, and in her telling, last of all came her baby brother.
- S5012-7: [slowly, warmly] Long ago, people told it out loud. The same thing comes back again and again, and that makes it easy to tell.

### Which boy was it? (S5017, who-says-it)

- S5017-1: [warmly] At the market, Yohannes lost his red cap. A flower seller found it under her table and gave it back. [happily] It was the best thing that happened all day.
- S5017-2: [calmly] On the bench by the bread stall, Mom called Grandpa and held out the telephone. Yohannes wanted to tell it like a real storybook.
- S5017-3: [in a big, grand voice] A boy lost his cap, said Yohannes. He looked everywhere, and a kind lady found it.
- S5017-4: [in a far, crackly voice] What a story, said Grandpa. Which boy was it, and do I know him?
- S5017-5: [in a big, grand voice] He is a boy with a red cap, said Yohannes, and his mom was there. [in a far, crackly voice] Lots of boys have caps, said Grandpa. Who is he?
- S5017-6: [pause] [curious] Yohannes looked down at the red cap in his own two hands. [in a big, grand voice] Storybooks say he and his, said Yohannes slowly, but this one happened to me.
- S5017-7: [in a big, grand voice] Grandpa, I lost my cap, he said. I looked everywhere! [in a far, crackly voice] Oh, it was you! said Grandpa, and he laughed for a long time.
- S5017-8: [slowly, warmly] The word I means me. Say I and my, and you are telling about you. A storyteller says he and his.

### Bear and the umbrella (S5022, before-during-after-k)

- S5022-1: [warmly] The bookmobile parked by the playground every Thursday. [excited] Zephyr picked a book with a bear on its cover, and the bear held a big umbrella.
- S5022-2: [in a bright, bold voice] I guess it will rain on Bear, said Zephyr. [calmly] He and Grandma sat down on the bookmobile step, and she opened the book.
- S5022-3: [in a soft, even voice] The sun shone all day long, read Grandma, and Bear carried his umbrella down to the river.
- S5022-4: [sadly] No rain at all! Zephyr's guess was wrong, and his ears went hot. [in a bright, bold voice] I am not guessing any more, he said.
- S5022-5: [pause] [curious] Grandma waited with her thumb on the page. Zephyr peeked at the picture. Bear had turned the umbrella upside down beside the water.
- S5022-6: [in a bright, bold voice] Wait, I can change my guess, said Zephyr. I guess Bear will ride in it, like a boat! [calmly] Grandma turned the page. [delighted] There sat Bear in his umbrella, floating down the river.
- S5022-7: [slowly, warmly] So what about our guess? Change it! That is good thinking, and not a mistake.

### A mouse and a giant (S5027, same-story-or-not)

- S5027-1: [warmly] Inside the blanket tent, Peregrine and his cousin Guillermo traded stories by flashlight. [in a breathy, eager voice] Mine has a mouse, said Peregrine, and her little boat broke in the middle of a puddle.
- S5027-2: [in a loud, jolly voice] Mine has a giant, said Guillermo, and the wheel broke off his cart on top of a mountain.
- S5027-3: [calmly] Peregrine thought the two stories were as different as stories could be. [in a breathy, eager voice] A mouse is tiny and a giant is huge, he said, and a puddle is not a mountain.
- S5027-4: [in a loud, jolly voice] Then nothing is the same, said Guillermo. [calmly] They lay on their backs and looked up at the blanket roof.
- S5027-5: [pause] [curious] Peregrine went through both stories again in his head. A boat, and then a cart. He sat up so fast that the whole tent shook.
- S5027-6: [in a breathy, eager voice] Something broke in both! he said. The boat broke, and the wheel broke, so it is the same kind of trouble.
- S5027-7: [in a loud, jolly voice] And my zipper broke today, said Guillermo. [delighted] That made three, and one of them was real.
- S5027-8: [slowly, warmly] Two stories can have the same kind of trouble. Something broke in both.

### The big washer (S5037, who-and-does)

- S5037-1: [warmly] At the laundromat, Dad folded towels at the long table. [calmly] Hildegard sat on the floor by the big washer and watched their socks go around.
- S5037-2: [surprised] Then she saw something that Dad could not see from the table, and she ran to him. [in a high, hurried voice] The big washer! said Hildegard.
- S5037-3: [in a calm, sleepy voice] Yes, it is a very big washer, said Dad, and he folded another towel.
- S5037-4: [in a high, hurried voice] The big washer with our socks in it! said Hildegard. [calmly] Dad nodded and smiled, and he reached for the next towel.
- S5037-5: [pause] [curious] Hildegard stopped with her mouth still open. She had said a lot about who it was, and she had never said what it did.
- S5037-6: [in a high, hurried voice] The big washer leaks! she said. [surprised] Dad dropped the towel. A puddle was creeping across the floor toward the sock basket.
- S5037-7: [warmly] Dad told the helper at the desk, who came with a mop. [in a calm, sleepy voice] Next time, just say leaks, said Dad. [in a high, hurried voice] No, said Hildegard. It needs both parts.
- S5037-8: [slowly, warmly] A sentence has two parts, a part that says who and a part that says what they do.

### A whale for Grandma (S5042, little-words-big-jobs)

- S5042-1: [warmly] Jarvis had drawn a whale for Grandma, who lived far away. [proud] At the post office, Mom let him hand the big envelope over the counter all by himself.
- S5042-2: [in a kind, even voice] Tell the clerk who it is for, said Mom. [in a clear, careful voice] It is from Grandma, said Jarvis.
- S5042-3: [surprised] The clerk smiled and slid the envelope right back across the counter to him. [calmly] Jarvis thought it must be upside down, so he turned it around and pushed it over again. Back it came.
- S5042-4: [pause] [curious] Jarvis put one finger on the envelope and thought about its trip. It would start here, with him. It would end far away, at Grandma's door.
- S5042-5: [in a clear, careful voice] From means it is going away from somebody, he said. It is going away from me! So it is from me, and it goes to Grandma.
- S5042-6: [delighted] This time the clerk stamped the envelope with a thump and dropped it into the mail bin. [in a kind, even voice] One little word, said Mom. [in a clear, careful voice] And a whole new trip, said Jarvis.
- S5042-7: [slowly, warmly] Change one little word, and the whole picture is different. From means it is going away.

### Do you sell huts? (S5047, check-my-sentence)

- S5047-1: [warmly] At the craft fair in the town hall, Zipporah had a table of her own. She sold paper hats, and she had written the sign all by herself.
- S5047-2: [calmly] She meant it to say, My hat shop. [in a slow, friendly voice] My hut shop? read Uncle. Do you sell little huts here?
- S5047-3: [in a quick, peppery voice] It says hat, said Zipporah, and she said so to every person who stopped. [sadly] By lunch she was tired of saying it, and she slumped down at her table.
- S5047-4: [calmly] So she read her sign again, the way a writer does. The start had its big letter, and the end had its period. [in a quick, peppery voice] Nothing is wrong with it, said Zipporah.
- S5047-5: [pause] [curious] Last, she checked the sounds. She said hat as slowly as she could, and touched one letter on the sign for each sound. [surprised] The apple sound in the middle had no letter at all!
- S5047-6: [in a quick, peppery voice] My word is missing a letter, she said, and she squeezed it in. [in a slow, friendly voice] My hat shop, read Uncle. One hat, please! [warmly] Zipporah was glad that he had asked about the huts.
- S5047-7: [slowly, warmly] Last, check the sounds. Finding a mistake just means you looked!

### A whole, whole lot (S5052, what-i-liked)

- S5052-1: [warmly] The puppet show in the park was over, and Yevgenia and her big sister Orsolya walked back across the grass with Grandpa.
- S5052-2: [in a tall, sure voice] I liked the song at the end, said Orsolya. [in a small, hot voice] I liked the dragon, said Yevgenia, and the dragon was the best of all.
- S5052-3: [in a tall, sure voice] Why? asked Orsolya. [in a small, hot voice] Because I liked him a whole lot, said Yevgenia.
- S5052-4: [in a tall, sure voice] That only tells how much, said Orsolya. [sadly] Yevgenia said it again, with a whole, whole lot. Her sister just shrugged.
- S5052-5: [pause] [curious] Yevgenia shut her eyes and saw the show again. The rain came down on the little stage. The dragon held out his wing, right over the mouse.
- S5052-6: [in a small, hot voice] I liked the dragon, because he kept the mouse dry, said Yevgenia. He did it with his enormous wing!
- S5052-7: [in a tall, sure voice] That is a real reason, said Orsolya. I still like the song best. [warmly] Grandpa said that both of them were right, and that nobody had to trade.
- S5052-8: [slowly, warmly] Now say why. That reason comes from the story, so it is a good one.

### Nothing ever happens to me (S5057, plan-my-story)

- S5057-1: [warmly] At the campground, everybody would tell a true story after supper. [in a thin, careful voice] Nothing ever happens to me, said Thibault.
- S5057-2: [in a brisk, cheery voice] What about your boot? asked Aunt. [calmly] That morning, his boot had stuck fast in the mud by the trail.
- S5057-3: [calmly] Thibault tried telling it to the picnic table first. [in a thin, careful voice] My boot popped out, he began. No, first I hopped, and no, wait, first it got stuck! [sadly] It came out all mixed up, with the end in front.
- S5057-4: [pause] [curious] He picked up a stick and looked at the smooth dirt beside the picnic table. Then he drew three boxes in a row.
- S5057-5: [slowly] In the first box he drew a boot in the mud. In the middle box he drew himself, hopping on one foot. In the last box he drew the boot popping out, and his big smile.
- S5057-6: [warmly] After supper, Thibault pointed to each box in turn. [in a thin, careful voice] My boot got stuck. I hopped and pulled. It popped out, and I felt so proud!
- S5057-7: [delighted] Everybody clapped for the boot. [in a brisk, cheery voice] And you said nothing ever happens to you, said Aunt.
- S5057-8: [slowly, warmly] Draw the beginning, the middle and the end of something that happened to you, and then tell your story. Little things make good stories, too.

### The fox on the paper (S5062, add-a-little-more)

- S5062-1: [warmly] Ayodele sat in the waiting chair at her uncle's barbershop with a drawing on her knees. [in a proud, ringing voice] I saw a fox, she said.
- S5062-2: [in a smooth, low voice] A fox! said Uncle, snipping away at a customer's hair. Where was it?
- S5062-3: [in a proud, ringing voice] I saw a fox, and I saw it, said Ayodele, a little longer and a little louder. [calmly] Uncle only waited, with his comb in the air.
- S5062-4: [pause] [curious] Ayodele looked down at her paper. There was a fox on it, and nothing else. Her words were longer now. Nothing in them was new.
- S5062-5: [in a proud, ringing voice] Your question tells me what to add, said Ayodele. [calmly] She drew a row of trash cans beside the fox. [in a proud, ringing voice] I saw a fox by the trash cans, she said.
- S5062-6: [in a smooth, low voice] When was it? asked Uncle. [delighted] Ayodele drew a moon. [in a proud, ringing voice] Mom and I saw a fox by the trash cans at night, from our window!
- S5062-7: [warmly] Uncle whistled, because now he could see the whole thing in his mind.
- S5062-8: [slowly, warmly] A question tells you what to add. Now your drawing and your words answer your friend.

### Just what you say (S5067, teach-the-steps)

- S5067-1: [warmly] In Grandpa's kitchen, Eleni was the teacher today. [in a merry, rumbling voice] Tell me the steps for a cheese sandwich, said Grandpa, and I will do just what you say.
- S5067-2: [in a crisp, bossy voice] Put the cheese on the bread, said Eleni. [calmly] Grandpa set a slice of cheese on top of the bread bag, which was still tied shut.
- S5067-3: [in a crisp, bossy voice] No! Put the cheese on the bread, said Eleni, and she threw up her hands. [calmly] Grandpa patted the cheese down on the bag and waited.
- S5067-4: [pause] [curious] Eleni looked at the bag for a long moment. The bread was still inside it. Her step could not work, because nothing had got the bread ready.
- S5067-5: [in a crisp, bossy voice] I left out the steps that come before, she said. First, open the bag, and next, take out two slices. Then put the cheese on one, and last, put the other slice on top.
- S5067-6: [delighted] Grandpa did every step in order, and this time it worked just fine. [in a merry, rumbling voice] A very good sandwich, said Grandpa. [warmly] He cut it from corner to corner, and they shared it.
- S5067-7: [slowly, warmly] Each step gets things ready for the next one. When the steps are in order, it works just fine.

### How a crab holds on (S5072, find-out-and-show)

- S5072-1: [warmly] On the beach, Gudrun and her cousin Lisbet could not agree about crabs. [in a sharp, sure voice] A crab holds its food with its mouth, said Lisbet. [in a low, stubborn voice] With its legs, said Gudrun.
- S5072-2: [calmly] Lisbet said she was older, so she was right. Gudrun said she had seen more crabs, and nobody had won.
- S5072-3: [pause] [curious] Gudrun flopped down on the sand. [in a low, stubborn voice] We keep telling, she said, and we never asked. How does a crab hold its food?
- S5072-4: [calmly] So they looked. Aunt opened her book about the seashore, and the page showed a crab with a bit of food in its two claws.
- S5072-5: [in a low, stubborn voice] That is one answer, said Gudrun, and I want to see it too. [gently] Aunt walked them to a tide pool, where they crouched and watched without touching. A small crab picked up a scrap with its two claws.
- S5072-6: [in a sharp, sure voice] Two answers, and they match! said Lisbet. [calmly] Gudrun made a note in the sand, a tiny drawing of a claw, so they would not forget.
- S5072-7: [delighted] At supper they showed the family without a word. They held up their hands and pinched their bread like two crabs.
- S5072-8: [slowly, warmly] Ask, look, make a note, and show. One answer is good, and two answers that match are even better.

### Three cubes and a clunk (S5137, stacking-solids)

- S5137-1: [warmly] Silas watched his big sister Mina finish a step of cubes, just right for a toy frog. He wanted one too.
- S5137-2: [calmly] He looked at her step from the front and counted. He could see two cubes down low and one up high. [pleased] Three cubes!
- S5137-3: [calmly] So Silas took three cubes from the bin. He set two side by side on the rug and held the third one up high.
- S5137-4: [calmly] Then he let go. [a wooden block landing on a rug] Clunk! [surprised] The cube dropped onto the rug, and the toy frog fell over. Silas tried again, a little higher, and down it came.
- S5137-5: [pause] [curious] He frowned at the step Mina had made. Her high cube was not falling, and nobody was holding it up.
- S5137-6: [in a small, sure voice] A cube cannot float, said Silas. So one more cube is hiding under it! [delighted] He lifted her top cube, and there was the hidden one, snug and square.
- S5137-7: [cheerful] Silas slid a fourth cube under. This time his high cube stayed, and the frog hopped all the way up.
- S5137-8: [slowly, warmly] A cube cannot float, so one more cube is hiding under it. Count each pile from the bottom up, and you will never miss one.

### Twelve o'clock again (S5162, hours-and-half-hours)

- S5162-1: [warmly] Lunch was at 12 o'clock. Odette was hungry already, and on the kitchen clock the long hand pointed up at the 12.
- S5162-2: [in a bright, hungry voice] It is 12 o'clock, said Odette, and she sat down. [in a deep, calm voice] Not yet, said Papa, and he went on peeling carrots.
- S5162-3: [calmly] Odette waited and waited. The long hand went all the way around and came back to the 12. [in a bright, hungry voice] Now it is 12 o'clock, she said, and she picked up her spoon.
- S5162-4: [gently] Papa shook his head. [puzzled] Odette put down the spoon and glared at the clock. How could it be 12 o'clock twice and still not lunch?
- S5162-5: [pause] [curious] Then she saw the short hand at the 11. The first time it had been at the 10, so it had moved just one number.
- S5162-6: [in a bright, hungry voice] The long hand is at the 12 for every o'clock, said Odette. The short hand tells the hour! So it is 11 o'clock, and I have one more hour.
- S5162-7: [calmly] She watched the short hand creep to the 12. [delighted] When both hands pointed straight up, Papa set down two bowls of soup.
- S5162-8: [slowly, warmly] The long hand is at the 12 for every o'clock. The short hand tells the hour.

### The other fish (S5167, bar-graphs-1)

- S5167-1: [warmly] The class made a bar graph of the pets they liked best. The dog bar was the longest. Down at the end sat a short little bar for fish.
- S5167-2: [calmly] Felix had picked fish. He found the fish bar, looked where it stopped, and read the number. It stopped at the 2.
- S5167-3: [surprised] Two! [eager] So one more child liked fish best, and Felix wanted to know who. He had so much to say about fish.
- S5167-4: [calmly] He stared at the fish bar from far away, and then with his nose nearly on the paper.
- S5167-5: [pause] [thoughtful] The bar had no name and no face. It was two steps tall, and that was all it would say.
- S5167-6: [in a quick, eager voice] The bars show only how many, said Felix. They do not show who! [calmly] So he turned and asked the whole class who else had picked fish.
- S5167-7: [gently] A hand went up at the back. It was Wren, the new girl, who had not said a word all week. [delighted] She had plenty to say about fish.
- S5167-8: [slowly, warmly] The bars show only how many children gave each answer, not how old, how big or who. To find out who, you have to ask.

### One fourth, please (S5142, more-shares-smaller)

- S5142-1: [warmly] Grandma flipped two pancakes the same size, and she cut one in halves and one in fourths. Maribel was as hungry as a bear.
- S5142-2: [in a soft, merry voice] Do you want one half or one fourth? asked Grandma. [thoughtful] Maribel thought hard, because she wanted the biggest part there was.
- S5142-3: [in a bold, hungry voice] One fourth, please, said Maribel. Four is more than two! [calmly] Her brother Teo took one half and smiled a very wide smile.
- S5142-4: [calmly] Then the plates came. Teo's part hung over the edge of his plate. [surprised] Maribel's part looked like a little wedge that had lost its pancake.
- S5142-5: [pause] [curious] That could not be right. Maribel thought back to the two pancakes. His had been cut in two parts, and hers had been cut in four.
- S5142-6: [in a bold, hungry voice] Oh, said Maribel. The four tells how many parts the pancake has. More parts means smaller parts! [calmly] Teo nodded with his mouth full.
- S5142-7: [cheerful] The next morning Grandma asked again, one half or one fourth. Maribel folded her arms and grinned. [in a bold, hungry voice] One whole, please, she said.
- S5142-8: [slowly, warmly] The four tells how many parts the pancake has. More parts means smaller parts.

### Nine what? (S5147, measuring-length)

- S5147-1: [warmly] Hana's toy giraffe needed a scarf, and Grandpa was the best knitter she knew. First she had to measure that long, long neck.
- S5147-2: [calmly] She laid cubes along it, end to end. The first cube started at the giraffe's chin, and every cube touched the next. [pleased] Nine cubes!
- S5147-3: [calmly] On the phone, Hana told Grandpa the scarf should be nine long. [in a slow, twinkling voice] Nine, said Grandpa. I will start tonight.
- S5147-4: [cheerful] A week later the red scarf came. [surprised] Hana wound it around the giraffe, and around, and around. The giraffe was gone, and there was still scarf left over.
- S5147-5: [pause] [curious] Hana unwound it and laid her cubes along the scarf. Soon the cube box was empty, and most of the scarf had no cubes at all.
- S5147-6: [delighted] Then she laughed out loud. [in a light, careful voice] I said nine, she told the giraffe, and I never said nine what! Nine cubes, or nine shoes?
- S5147-7: [calmly] She called Grandpa back. [in a light, careful voice] The neck is nine cubes long, said Hana. [warmly] Grandpa laughed, because he had counted nine knitting needles. The giraffe kept the long scarf anyway and shared it.
- S5147-8: [slowly, warmly] Say the number and the unit. Nine is not enough, but nine cubes long is.

### The longest bean (S5152, reading-a-ruler)

- S5152-1: [warmly] Nolan and his cousin Lupe picked green beans with Grandma. Whoever found the longest bean would ring the supper bell.
- S5152-2: [calmly] Lupe laid her bean on the ruler, right at the zero line, and it ended at the 5. [in a cool, even voice] Five inches, said Lupe.
- S5152-3: [cheerful] Nolan plopped his bean down fast, and it ended at the 6! [in a loud, happy voice] Six inches, said Nolan, and he reached for the bell.
- S5152-4: [in a cool, even voice] Wait, said Lupe. [calmly] She held her bean up next to his, and hers was longer. Nolan could see it plainly, and his ears went pink.
- S5152-5: [pause] [puzzled] How could a six be shorter than a five? Nolan put his bean back on the ruler, just as before, and looked at its other end.
- S5152-6: [in a loud, happy voice] It starts at the 2, said Nolan, not at the zero line! [calmly] He counted the spaces under his bean. [slowly] One, two, three, four.
- S5152-7: [calmly] He slid the bean back to the zero line, and now the ruler told the truth. Four inches. [warmly] Nolan handed Lupe the bell, and she rang it for both of them.
- S5152-8: [slowly, warmly] Start at the zero line. Then the number on the ruler tells how many inches long it is.

### Stiff as a scarecrow (S5157, order-by-length)

- S5157-1: [warmly] At the yard sale next door, Carmen found a little blue bench. [curious] Would it fit under her bedroom window? The window was at home, and the bench was here.
- S5157-2: [calmly] She held her arms as wide as the bench and walked home beside Mom, stiff as a scarecrow.
- S5157-3: [calmly] On the stairs her nose itched, and Carmen scratched it. [dismayed] When she put her arms back up, she had no idea how wide they had been.
- S5157-4: [pause] [thoughtful] Arms change. Carmen needed something that would stay the same all the way. In her pocket was a long piece of string.
- S5157-5: [calmly] Back at the sale with Mom, she held the string along the bench. The bench stopped first. At home, the wall under her window went past the end of the string.
- S5157-6: [in a clear, busy voice] The bench is shorter than the string, said Carmen, and the string is shorter than the wall. So the bench is shorter than the wall!
- S5157-7: [delighted] Mom carried the bench home, and it slid in under the window. The bench and the wall had never met before.
- S5157-8: [slowly, warmly] Use the same string for both. Then you can tell which is longer, even when they never meet.

### The giraffe that got wet twice (S5287, problem-and-fix)

- S5287-1: [cheerful] Emeka wanted his toy giraffe to sail across the washtub and stay dry. [calmly] Aunt filled the tub in the yard and sat down beside it.
- S5287-2: [curious] First, he stood the giraffe on a thin paper plate. The plate went soft, and in went the giraffe. [gently] Aunt fished it out by its neck.
- S5287-3: [cheerful] Next, he tried a sponge. It floated, so Emeka stood the giraffe on top. [surprised] Over went the sponge, and the giraffe got wet again.
- S5287-4: [in a quick, eager voice] No good at all, said Emeka. [calmly] He wanted to throw the sponge over the fence. [pause] [curious] But he looked at the soggy plate for a long time.
- S5287-5: [in a quick, eager voice] Wait, said Emeka. The plate showed me that paper goes soft. The sponge showed me that a tall giraffe tips over. So I need something hard, and the giraffe has to lie down.
- S5287-6: [calmly] He laid the giraffe flat on a plastic lid and gave it a push. [delighted] It sailed all the way across on its back, like somebody at the beach. Aunt cheered.
- S5287-7: [slowly, warmly] Was that try no good at all? No! It showed you something. A good next try uses what you found out.

### A shoe beside the peas (S5292, why-they-did-it)

- S5292-1: [curious] Fumiko saw Grandma put one sneaker in the freezer, right beside the peas. [calmly] Grandma shut the door and went away humming.
- S5292-2: [in a clear, careful voice] Grandma forgot where shoes go, Fumiko told her brother Yusuke. [calmly] So Fumiko took the cold sneaker out and set it by the front door.
- S5292-3: [surprised] After lunch, the sneaker was back beside the peas. Yusuke grinned. [in a small, bouncy voice] She is hiding it for a game, he said, and we have to find the other one!
- S5292-4: [pause] [curious] Fumiko held the freezer door and thought about it. Forgetting fit. A game fit, too, and she could not tell which one was right.
- S5292-5: [in a clear, careful voice] There could be two reasons, said Fumiko, and a shoe in the freezer fits them both. We have to wait for a clue.
- S5292-6: [calmly] Before supper, Grandma took the sneaker out and turned it over in her hands. [surprised] Gum! A pink blob was stuck to the bottom, and one tap of a spoon popped it off. [in a clear, careful voice] There is the clue, said Fumiko. You froze it because of the gum! [in a soft, crinkly voice] Cold gum lets go, said Grandma.
- S5292-7: [slowly, warmly] There could be two reasons. What somebody did fits them both, so we wait for a clue.

### The book that did it wrong (S5297, guess-check-change)

- S5297-1: [warmly] The clothes went around and around at the laundromat. Dad read to Cornelius from a book in the basket. It was called Bear Bakes a Cake.
- S5297-2: [in a loud, sure voice] I know what happens, said Cornelius. Bear bakes a cake and eats it all up. [calmly] Dad turned the page. It said, Bear had no eggs.
- S5297-3: [in a loud, sure voice] He bakes it anyway, said Cornelius, and he folded his arms. [calmly] The next page said, Bear went out the door with a basket.
- S5297-4: [puzzled] Cornelius frowned at the book. It was doing the whole story wrong! His guess was gone, and he did not want a new one.
- S5297-5: [pause] [curious] Cornelius looked at the cover for a while. [in a loud, sure voice] The cake still fits, he said slowly, because it is in the name. And the page said a basket.
- S5297-6: [in a loud, sure voice] So I keep the cake, and I use the basket, said Cornelius. Bear is going out to get eggs for it! [delighted] Dad turned the page, and there was Bear, knocking on Hen's door.
- S5297-7: [slowly, warmly] What is a better guess now? We kept what still fits, and we used what the page said.

### Only one story at bedtime (S5327, what-it-teaches)

- S5327-1: [warmly] One story at bedtime was the rule. Tonight Aurelio could hear Grandpa's story again, or his big sister Thisbe's, and he had to pick.
- S5327-2: [calmly] Grandpa's story had a slow old truck that lost every race. [cheerful] Then a bus got stuck in the mud, and only the truck could pull it out.
- S5327-3: [calmly] Thisbe's story had a crooked little tree that nobody wanted to draw. [cheerful] But its low, bent branch made the best seat in the whole park.
- S5327-4: [puzzled] Aurelio tried to pick the better one. A truck and a tree were nothing alike, so how could he tell? He pulled the blanket over his head.
- S5327-5: [pause] [curious] Under the blanket, he went on thinking. The truck story had no tree, and the tree story had no truck. But the truck was good at pulling, and the tree was good for sitting.
- S5327-6: [delighted] Out of the blanket he popped. [in a bright, sleepy voice] They teach the very same thing, said Aurelio. Everybody is good at something! So it is one lesson, and one lesson counts as one story. [warmly] Grandpa laughed, and Aurelio got both.
- S5327-7: [slowly, warmly] Two stories can look nothing alike. So what do they both teach? The very same thing!

### No seahorses in it (S5367, parts-that-help-you-find)

- S5367-1: [calmly] Sylvester said the big sea book had no seahorses in it. He had turned pages for a long time and found only sharks and shells.
- S5367-2: [cheerful] His little sister Birgitta pulled the book onto her lap. She turned pages as fast as he had. [calmly] Crabs and whales went by, and more sharks.
- S5367-3: [pause] [curious] Her arms got tired, so she shut the book and opened it at the very front. One page there had no pictures, only a list.
- S5367-4: [curious] Birgitta read down the list. Crabs, sharks, shells, and there it was, seahorses! [calmly] Beside each word stood a number, and the number for seahorses was forty.
- S5367-5: [in a light, steady voice] I think the number is the page, said Birgitta. [calmly] She looked at the bottom of the pages until she came to forty. [delighted] A yellow seahorse looked back at her.
- S5367-6: [surprised] Sylvester stared at the book. [in a gruff, older voice] How did you get there so fast? he asked. [in a light, steady voice] It is all at the front, said Birgitta. The list tells where every part starts.
- S5367-7: [slowly, warmly] Near the front is the contents page. It lists the parts of the book, and beside each part is a number. That number is the page where the part starts.

### A note from Aunt (S5382, naming-words)

- S5382-1: [warmly] Aunt had a sore throat and was saving her voice, so she wrote Quillon little notes all day. [curious] The new one said, Please give ivy a drink.
- S5382-2: [cheerful] That was easy. Ivy was his little cousin, and she was two. Quillon filled her cup with the lid and held it out to her.
- S5382-3: [calmly] Ivy pushed the cup away, because she had milk already. He tried again with a silly face. [gently] She laughed at the face and pushed the cup away again.
- S5382-4: [pause] [curious] Quillon went back to the note, with the cup still in his hand. He read it slowly this time. The word ivy began with a small letter.
- S5382-5: [in a slow, thinking voice] My cousin's name gets a capital, said Quillon, because it is her own name. This ivy starts small. So it is not Ivy at all!
- S5382-6: [calmly] He looked around the room. On the windowsill sat the ivy plant, and its leaves hung down like wet socks. [delighted] Quillon poured the water into its pot. Aunt clapped her hands without a sound.
- S5382-7: [slowly, warmly] It is the same word, and only the child's own name gets a capital.

### Too late for Biscuit (S5387, doing-words)

- S5387-1: [warmly] Grandpa lived across the yard, and he put his head in at the kitchen door. [in a low, easy voice] I washed the dog, said Grandpa. [playfully] But Zipporah was already deep in the cupboard, hunting for the big sponge.
- S5387-2: [excited] Washing Biscuit was the best job in the world. Zipporah found the sponge at last, pulled on her rain boots and ran across the grass.
- S5387-3: [puzzled] But Biscuit sat on the step with Grandpa, dry and fluffy, smelling of soap. The tub was upside down, and a sponge had nothing left to do.
- S5387-4: [pause] [curious] Zipporah squeezed her dry sponge and thought. One word of Grandpa's came back to her, and that word had an ending on it.
- S5387-5: [in a high, firm voice] You said washed, Grandpa, said Zipporah. Washed means it is over. If you want my help, say, I will wash the dog. Will means it has not happened yet.
- S5387-6: [surprised] Just then, Biscuit rolled in the mud by the fence. [in a high, firm voice] Now you will wash the dog, said Zipporah, and I am right on time! [warmly] They scrubbed him together, and then washed their own hands.
- S5387-7: [slowly, warmly] Verbs tell when, too. Washed means it is over. When you hear will, it has not happened yet.

### Bring me the big one (S5392, telling-more-words)

- S5392-1: [warmly] Xanthe could not move. Grandma was halfway through a braid, and Grandma always said a braid needs a still head. [calmly] But braids take a long time, and Xanthe wanted her book.
- S5392-2: [in a sweet, bossy voice] Uriah, bring me the big book, called Xanthe. [calmly] Her little brother ran to the shelf and came back with a big book about trucks. That one was his.
- S5392-3: [in a sweet, bossy voice] The big one, said Xanthe, a little louder. [calmly] This time, Uriah brought a big book about a moose. [gently] Grandma's hands shook, because she was trying not to laugh.
- S5392-4: [pause] [curious] Xanthe shut her eyes and saw the shelf in her mind, with three books on it, and every one was big. [in a sweet, bossy voice] Big is no help at all, said Xanthe.
- S5392-5: [curious] What did her book have that the others did not? It had jam on it, from Sunday breakfast! [in a sweet, bossy voice] Bring the sticky book, said Xanthe. Sticky fits no other book, so sticky is enough.
- S5392-6: [delighted] Uriah carried the book back between two fingers, far from his shirt. It was the right one. [warmly] Grandma tied the braid and went to find a washcloth.
- S5392-7: [slowly, warmly] Pick the one word that fits no other. Then one word is enough.

### Three books and a gray cat (S5302, read-with-a-question)

- S5302-1: [curious] Every morning, a gray cat sat on the fence across the street. [calmly] Ottoline had one question. What was his name?
- S5302-2: [cheerful] She kept that question in mind, as if it were in her pocket. [calmly] On Saturday, she and Dad came home with three fat books about cats.
- S5302-3: [in a deep, easy voice] Cats sleep most of the day, read Dad. Whiskers help a cat feel its way in the dark, he read next.
- S5302-4: [in a clear, eager voice] Did those pages answer my question? asked Ottoline. No, and no again! [calmly] The third book was all about kittens. [crossly] She shut it with a thump.
- S5302-5: [pause] [curious] Ottoline looked out at the fence, and at the house behind it. [in a clear, eager voice] Wait, she said. No book knows this one cat. But somebody over there feeds him, and that somebody knows!
- S5302-6: [calmly] Dad held her hand across the street, and Ottoline knocked. [in a creaky, kind voice] His name is Waffles, said old Mr. Finch. [delighted] So she told him how long a cat sleeps and what whiskers are for. [in a creaky, kind voice] Well, said Mr. Finch, I only knew his name!
- S5302-7: [slowly, warmly] An open question is a good thing to have. Take it to somebody who knows, or let it pick your next book for you.

### The night the wind burped (S5307, see-it-in-your-mind)

- S5307-1: [calmly] The lights went out at Grandma's house with a click. [softly] Haruto and his cousin Ulla sat on the sofa in the dark.
- S5307-2: [in a small, breathy voice] The wind is howling at the window, whispered Ulla, and the stairs are creaking. [calmly] She pulled the blanket up to her nose.
- S5307-3: [in a bright, steady voice] There is nothing to be scared of, said Haruto. [calmly] It did not help one bit, and Ulla only held on to his sleeve.
- S5307-4: [curious] Then Haruto sniffed, and something smelled like butter. [calmly] From the kitchen, where Grandma stood at the stove with her flashlight, came a pop, pop, pop.
- S5307-5: [pause] [in a bright, steady voice] Listen, said Haruto. The wind is humming a soft song at the window. Rain is tapping on the roof, popcorn is popping, and we are under one big, warm blanket.
- S5307-6: [in a small, breathy voice] But it is the same wind, said Ulla. [in a bright, steady voice] Same wind, same window, said Haruto, and I only traded the words. [in a small, breathy voice] Then the wind burped at the window, said Ulla. [delighted] They were still laughing when Grandma came in with the bowl.
- S5307-7: [slowly, warmly] Same wind, same window. A writer can pick words for your ears and your nose. Words can give you a feeling, too.

### Which page for the penguin? (S5312, which-kind-of)

- S5312-1: [cheerful] Esperanza had a sticker book with a page for birds and a page for fish. [calmly] At the zoo, she got a sticker for each animal she met.
- S5312-2: [curious] The last sticker was a penguin. [delighted] Behind the glass, a real one dove into the pool and shot through the water. [calmly] Mom held Esperanza up to see.
- S5312-3: [in a loud, sure voice] That goes on the fish page, said her big brother Evander. It swims, and it cannot fly. [slowly] Esperanza frowned, because it did not look like a fish.
- S5312-4: [pause] [in a quick, bright voice] Wait, said Esperanza. A duck swims, and a duck is still a bird! So swimming does not tell me its group. Mom, what does a bird have? [in a soft, smiling voice] Feathers, said Mom, and that penguin is covered in them.
- S5312-5: [in a quick, bright voice] First comes the group, said Esperanza, and a penguin is a bird. Then comes what makes it different. It is a bird that swims and does not fly! [calmly] She pressed the sticker onto the bird page.
- S5312-6: [in a loud, sure voice] Now do me, said Evander. [calmly] Esperanza looked him up and down. [in a quick, bright voice] You are a brother, she said, who snores like a walrus.
- S5312-7: [slowly, warmly] First the group, and then what makes it different. You need both parts.

### Rain, yelled Barnaby (S5317, nearly-the-same-words)

- S5317-1: [calmly] Grandpa hung the wash on the line, and Barnaby was the lookout. [in a slow, gravelly voice] If it rains, said Grandpa, call me.
- S5317-2: [curious] A few drops landed on Barnaby's nose. [in a clear, ringing voice] Rain! he yelled. [calmly] Grandpa ran out and pulled down every shirt and sock. [gently] The drops stopped, so he hung them all up again.
- S5317-3: [calmly] After lunch, the sky went dark, and water came down in buckets. [in a clear, ringing voice] Rain! yelled Barnaby. [calmly] This time, Grandpa finished his tea first, and the wash got soaked.
- S5317-4: [pause] [softly] Barnaby looked at the dripping socks. [in a clear, ringing voice] I said the same word both times, he said, and it was not the same rain!
- S5317-5: [in a clear, ringing voice] The first one was a drizzle, said Barnaby, a little rain. The next one was a downpour, a whole lot of rain! Those words are like steps, Grandpa!
- S5317-6: [calmly] The next day, drops fell again, and Barnaby held out his hand. [in a clear, ringing voice] Drizzle! he called. [calmly] Grandpa stayed in his chair. [cheerful] Later Barnaby called downpour, and Grandpa saved every sock but one.
- S5317-7: [slowly, warmly] Drizzle is a little rain, and a downpour is a whole lot of rain. Lots of words can stand on steps like these.

### The fox in the new den (S5322, books-remind-me)

- S5322-1: [gently] Delphine's cousin Udo was sleeping over for the first time. [calmly] He sat on his mat and hugged his knees.
- S5322-2: [warmly] Dad read them a story. [calmly] A little fox had to sleep in a new den, and he turned around and around.
- S5322-3: [in a light, lively voice] The fox has a green blanket, said Delphine, and so do I! [calmly] It was true, and it was fun to find. But the fox still turned around, and nobody knew why.
- S5322-4: [pause] [slowly] Delphine thought about something bigger. [in a light, lively voice] My first night at Grandma's, she said, nothing smelled right. I only fell asleep when I got my own pillow.
- S5322-5: [in a light, lively voice] So I can guess, said Delphine. He wants one thing from home! [curious] Then she looked at Udo, who was new here too. [in a light, lively voice] Udo, she asked, is your own pillow in your bag?
- S5322-6: [calmly] Udo nodded. Dad dug the pillow out of the bag, and Udo hugged it and lay down. [in a sleepy little voice] Read the end, he said with a yawn. [warmly] But he was asleep before the fox was.
- S5322-7: [slowly, warmly] When a story makes you think of something else, that is a link. A link about the big thing that happened can help you guess how somebody feels.

### That is not how it goes (S5332, once-upon-a-time)

- S5332-1: [calmly] Grandma told the old tale at supper. [in a warm, crackly voice] Then the wolf huffed and puffed at the pigs, she said, and down came the straw house!
- S5332-2: [in a booming, jolly voice] Fox, said Uncle. A fox blew down a house of leaves, and they were ducks, not pigs! [calmly] Grandma put down her spoon. [in a warm, crackly voice] That is not how it goes, she said.
- S5332-3: [curious] Nehal looked from one to the other. [calmly] Somebody had to be wrong, and Grandma never forgot a tale.
- S5332-4: [in a small, clear voice] Tell me the end, said Nehal. [in a warm, crackly voice] The brick house stands, said Grandma. [in a booming, jolly voice] And the stone house stands, said Uncle.
- S5332-5: [pause] [in a small, clear voice] Wait, said Nehal. In both of them, somebody blows the weak houses down, and the strong house stands. That is the big part! It is the same tale in new clothes.
- S5332-6: [in a small, clear voice] So I can tell it too, said Nehal. Once upon a time, an elephant with a cold sneezed at three mice. Achoo! Down came the paper house! [delighted] That is not how it goes, said Grandma and Uncle together, and everybody laughed.
- S5332-7: [slowly, warmly] The wolf can be a fox, and the pigs can be ducks. Those are small parts. Somebody blows the weak houses down. That is a big part.

### The snail with two sides (S5337, who-tells-it)

- S5337-1: [cheerful] Imogen had made a clay snail, and it sat drying on the windowsill. [calmly] She turned around for one second. [surprised] Snap!
- S5337-2: [calmly] Her cousin Leopold stood there with the snail in one hand and its shell in the other. [in a crisp little voice] You broke it! said Imogen, and she was furious.
- S5337-3: [calmly] She ran to tell Dad. [in a crisp little voice] I saw it myself, she said, so I know what happened. Leopold broke my snail!
- S5337-4: [pause] [softly] But Leopold held the two pieces very gently, and his eyes were wet. [in a crisp little voice] I told my side, said Imogen slowly. I do not know your side. What was it like for you?
- S5337-5: [in a low, wobbly voice] The cat jumped up, said Leopold, and her tail was pushing your snail to the edge. I grabbed it to save it, and I squeezed too hard. I felt so bad.
- S5337-6: [calmly] Imogen had not known that until he told her. [in a crisp little voice] That part was inside you, she said, and I could not see in there. [warmly] They glued the shell back on with Dad. [playfully] The cat told nobody her side at all.
- S5337-7: [slowly, warmly] A good friend asks, what was it like for you? Then you know the whole story, and not just half.

### The moon under the couch (S5342, plays)

- S5342-1: [cheerful] Oswald and his little sister Nefeli had a play ready for Grandma. [calmly] It was about two bears at night, so a paper moon was taped to the bookcase.
- S5342-2: [calmly] Oswald pulled the blanket curtain open. [surprised] Down came the moon! It rolled far under the couch, where no arm could reach it.
- S5342-3: [worried] Now the stage looked like any sunny afternoon. [curious] Oswald stood a round cracker on the bookcase for a new moon. [amused] It rolled off, and Nefeli the bear ate it.
- S5342-4: [in a tiny, growly voice] Just tell Grandma it is night, whispered Nefeli. [calmly] Oswald shook his head. [pause] [curious] He thought about what night was like at their house.
- S5342-5: [in a quick, bright voice] I know, said Oswald. We can show it! [calmly] He gave a huge yawn and rubbed his eyes. [softly] Next he tiptoed across the rug. Nefeli lay down and snored a bear's snore.
- S5342-6: [in a soft, crackly voice] Oh my, it is the middle of the night, said Grandma. [warmly] Oswald grinned under his bear ears, because nobody had told her so. [amused] The moon turned up at bedtime, stuck to the bottom of Grandma's slipper.
- S5342-7: [slowly, warmly] In most plays, nobody tells you the story. So the actors show it, and now everybody can see it.

### Wiggle, wiggle (S5347, poems)

- S5347-1: [cheerful] Solveig had a loose tooth, and she wanted a poem about it. [calmly] Her first line was ready. [in a light, singing voice] Wiggle, wiggle, goes my tooth.
- S5347-2: [in a big, sure voice] A poem has to rhyme, said her brother Tobiah at the breakfast table. [calmly] So Solveig hunted for a rhyme for tooth. [amused] She found booth, but nobody keeps a tooth in a booth.
- S5347-3: [sadly] Her poem sat there with one line, like a sandwich with one slice of bread.
- S5347-4: [pause] [curious] Solveig said her line again to her spoon, just to hear it. It felt good to have it back. [in a light, singing voice] It does not have to rhyme, she said. My line can come back!
- S5347-5: [in a light, singing voice] Wiggle, wiggle, goes my tooth, sang Solveig, loud enough for the whole kitchen. I cannot bite my toast. Wiggle, wiggle, goes my tooth. [calmly] By the last line, Tobiah was saying it too.
- S5347-6: [calmly] On Thursday, Dad cut a pear into thin slices for her. At the second bite, out it came. [in a light, singing voice] Wiggle, wiggle, went my tooth, said Solveig, holding it up. One new word, and the wiggling is over!
- S5347-7: [slowly, warmly] A line that comes back is like a friend at the door. It can come back a little bit new.

### The loudest one in the house (S5352, it-wants-you-to)

- S5352-1: [calmly] Mom had taped a sign to the bedroom door. [in a clear, careful voice] Please be quiet, read Guillermo. The baby is sleeping. [sadly] He looked down at his new harmonica and sighed.
- S5352-2: [calmly] All afternoon, the family did what the sign asked. Dad tiptoed in his socks. [amused] His sister Rosemary whispered so softly that nobody could tell what she wanted.
- S5352-3: [curious] Guillermo tried to play the harmonica very, very quietly. [sadly] It made a tiny wheeze, like a sleepy mouse, and that was no fun at all.
- S5352-4: [surprised] Then a bang came from behind the door. Bang, bang, and a happy squeal! [pause] [curious] Guillermo read the sign one more time, all the way to its reason.
- S5352-5: [in a clear, careful voice] The sign asks us to be quiet, he said, because the baby is sleeping. But she is not sleeping now. She is the loudest one in the house, so the reason ran out!
- S5352-6: [in a soft, laughing voice] So it did, said Mom, and she lifted the baby out of her crib. [calmly] Down came the sign. [delighted] Guillermo played as loudly as he liked, and the baby banged her rattle along.
- S5352-7: [slowly, warmly] Here is something funny about reasons. They can run out! So ask, is the reason still true?

### A card for the green hat (S5357, what-its-mostly-about)

- S5357-1: [cheerful] Folasade was making a birthday card for Grandpa. [in a warm, steady voice] Grandpa can fix anything, she said, and she wrote that big idea across the top.
- S5357-2: [calmly] The card had room for three more lines, and Folasade had four true things. He fixed her bike. He fixed the gate. He fixed the clock, and he had a green hat.
- S5357-3: [curious] So she wrote very small. [worried] The last line still ran off the card and onto the table.
- S5357-4: [in a loud, older voice] Leave out the clock, said her sister Olympia. The hat is the best one! [calmly] Folasade loved that hat, too. [pause] [curious] But she looked up at her top line again.
- S5357-5: [in a warm, steady voice] They are all true, said Folasade. But which ones help show that Grandpa can fix anything? The bike does, and so do the gate and the clock. The hat does not help show it.
- S5357-6: [calmly] So the hat came off the card. [delighted] Folasade made a smaller card just for it. [warmly] Grandpa read them both out loud and tipped his green hat to her.
- S5357-7: [slowly, warmly] Do not ask, is it true? Ask, does it help show the big idea? A good detail can wait for some other page.

### This is a rock (S5362, labels-and-captions)

- S5362-1: [calmly] Masaru taped his drawing to the fridge, where the family's best pictures went. He stuck a caption under it and read it out loud. [in a slow, careful voice] This is a rock.
- S5362-2: [calmly] Dad walked by with the laundry. [in a deep, friendly voice] Nice rock, he said, and he kept on walking. [calmly] Aunt Kimiko did not even slow down.
- S5362-3: [determined] So Masaru drew the rock again, much bigger, in gray and brown and purple. [in a deep, friendly voice] Nice big rock, said Dad, and off he went with the socks.
- S5362-4: [curious] Masaru took the real rock down from the windowsill. [pause] [softly] Holding it, he could feel the wind on top of Bell Hill again.
- S5362-5: [in a slow, careful voice] They can see that it is a rock, said Masaru. They cannot see where it came from, and my picture cannot tell them. So the caption has to!
- S5362-6: [calmly] Masaru wrote a new one and read it out. [in a slow, careful voice] I found this rock on top of Bell Hill with Grandma, and it rode home in my hood. [delighted] Dad stopped and put the laundry down. Aunt Kimiko came back to hear about the hill.
- S5362-7: [slowly, warmly] You could look at that picture all day, and it would not tell you. A good caption tells you something new.

### After the boot (S5372, in-order-or-all-about)

- S5372-1: [cheerful] On his birthday, Rigoberto found a note from Grandma on his pillow. [in a quick, bouncy voice] Open the box under the bed, he read, after you look in the boot.
- S5372-2: [calmly] He heard about the box first, so he went to the box first. [excited] It was long and flat. A little lock hung on its front.
- S5372-3: [determined] Rigoberto pulled on the lid, and after that he shook the whole box. Something slid around inside. [sadly] The lock did not care one bit.
- S5372-4: [pause] [curious] He sat down on the rug and read the note once more, slowly. One little word jumped out at him.
- S5372-5: [in a quick, bouncy voice] After! said Rigoberto. I heard about the box first, but the boot came first. That little word was telling me when.
- S5372-6: [calmly] His rain boot stood by the door, and a small key lay down in its toe. [delighted] The lock opened with a click, and inside were a red kite and one more note. [in a quick, bouncy voice] Before you fly it, come and hug me, he read. [warmly] So Rigoberto hugged Grandma first.
- S5372-7: [slowly, warmly] Some little words are tricky. After and before tell you what came first, even when you hear it last.

### A worm made of paper (S5377, two-books-one-topic)

- S5377-1: [calmly] Yevgenia wanted to draw a real robin, close up. [sadly] She had watched the yard all morning, and not one robin had come.
- S5377-2: [curious] So she drew a fat pink worm, cut it out, and left it on the grass. [amused] No robin was fooled. The wind picked the worm up and carried it over the fence.
- S5377-3: [calmly] Her brother Valentin had a book about worms, and she had one about birds. [pause] [curious] Yevgenia opened both books on the rug and put a finger on each.
- S5377-4: [in a soft, serious voice] A robin eats worms, she read from her book. [calmly] Next she read from his. [in a soft, serious voice] Worms come up when the ground is wet.
- S5377-5: [in a soft, serious voice] So robins will come when the ground is wet! said Yevgenia. Neither book says that. I worked it out.
- S5377-6: [calmly] That night it rained, and in the morning she was at the window before breakfast. [delighted] A robin hopped across the wet grass and pulled up a worm. Yevgenia drew as fast as she could.
- S5377-7: [slowly, warmly] Put two books together, and you can know something new. Neither book said that. You worked it out.

### Who is the frog? (S5920, words-and-pictures-1)

- S5920-1: [cheerful] Leonie was making a book for her baby cousin. Each page had a box for a picture and one short line for words.
- S5920-2: [calmly] On page one, a bear walked to the pond at night, in the rain, under a red umbrella. [worried] But Leonie's letters were big, and the line was short.
- S5920-3: [determined] So she wrote as small as she could. [disappointed] By the word pond, her letters were climbing over each other like ants. Her brother Jacques could not read one.
- S5920-4: [sadly] Leonie rubbed it all out and wrote only six words. A bear walked to the pond. It fit, and the best parts were gone.
- S5920-5: [pause] [curious] Then she looked at the empty box. [in a quick, bright voice] I do not have to write the rest, said Leonie. The picture can tell it! [delighted] So she drew a moon, gray drops of rain and a big red umbrella. On top she put a frog, just because.
- S5920-6: [warmly] Jacques read the six words and looked at the picture for a long time. [in a slow, deep voice] Who is the frog? he asked. [in a quick, bright voice] The words do not know, said Leonie. Only the picture does.
- S5920-7: [slowly, warmly] A story can have two tellers, the words and the picture.

### A day for a ghost crab (S5925, read-it-all-1)

- S5925-1: [cheerful] Keira and Grandma were at the beach for one whole day. Keira wanted to see a ghost crab more than anything in the world.
- S5925-2: [calmly] Her beach book had a true page about it. [in a light, quick voice] A ghost crab lives on the beach, read Keira. [excited] That was all she needed! She dropped the book and ran, and Grandma hurried after her.
- S5925-3: [determined] All morning they looked by the rocks, and after lunch they looked along the sand. [disappointed] Keira found shells, a feather and no crab at all.
- S5925-4: [in a light, quick voice, grumpy] This book is wrong, said Keira, and she flopped down. [in a soft, crinkly voice] Is it? asked Grandma. How did the page end?
- S5925-5: [pause] [calmly] Keira did not know, so she put her finger on the last line she remembered and read on. [surprised] The last line said that the crab came out at night to get its food. [in a light, quick voice] The answer was on the page all day, said Keira, and I stopped too soon!
- S5925-6: [softly] That night they sat still on the sand, with Grandma's flashlight. [delighted] Something small and quick ran past Keira's toes.
- S5925-7: [slowly, warmly] Read every page right to the end. Put your finger on the last line you remember, and start again from there.

### A guest for a week (S5452, ask-to-know-more)

- S5452-1: [cheerful] Mom had news. [in a calm, smiling voice] A guest is coming on Friday, she began. [calmly] Tarun did not wait for the rest of it. He ran off to get ready.
- S5452-2: [excited] It had to be Grandpa! Tarun set out the checkers on the rug, and he put a fat pillow on the couch.
- S5452-3: [in a calm, smiling voice] I was not done, said Mom from the doorway. [calmly] Tarun stopped and listened, all the way to the end this time. [in a calm, smiling voice] A guest is coming on Friday, for one week, and will stay in your room.
- S5452-4: [pause] [curious] Tarun sorted it out on his fingers. [in a quick, husky voice] On Friday tells when, he said. A week tells how long, and my room tells where.
- S5452-5: [in a quick, husky voice] But you never said who, Tarun told her, so that part is still missing. Who is coming? [in a calm, smiling voice] Captain is, said Mom. Aunt Hildegard is going on a trip, and Captain is her goldfish.
- S5452-6: [amused] Tarun looked at the checkers and laughed. [warmly] On Friday, he put the pillow away and moved a chair beside the fish tank. He played both sides of the board, and Captain watched every move.
- S5452-7: [slowly, warmly] First, listen all the way to the end. Then ask for the part that is still missing.

### Twice as sour (S5457, give-the-steps)

- S5457-1: [cheerful] Ngozi's cousin Chukwu called on the phone. [in a small, far-off voice] I want to make your lemonade, he said, and Dad is here to help. [calmly] He could not see her kitchen, so her words would have to do.
- S5457-2: [in a bright, bossy voice] Fill a cup with water, said Ngozi. Ask your dad to cut a lemon, squeeze in half of it, and stir.
- S5457-3: [calmly] Chukwu did every step and took a sip. [in a small, far-off voice] Ow, it bites! he said. [amused] Ngozi could hear his whole face fold up.
- S5457-4: [calmly] So Ngozi said the very same steps again, only louder. Chukwu did them all again in the very same cup. [amused] Now it was twice as sour.
- S5457-5: [pause] [curious] Ngozi put the phone down on her knee and thought about that word, sour. [in a bright, bossy voice] What went wrong tells me what was missing, she said. I left out the sugar!
- S5457-6: [in a bright, bossy voice] Put in two big spoons of sugar, and stir again, said Ngozi. [calmly] There was a long, slow slurp. [warmly] She could not see Chukwu smile, but she could hear it.
- S5457-7: [slowly, warmly] What went wrong tells you what was missing. Saying it louder will not help.

### The fox with a bell (S5462, add-to-the-talk)

- S5462-1: [calmly] At the big cousins' table, the talk never stopped. Theodora was the smallest one there, and she wanted to be in it.
- S5462-2: [in a loud, proud voice] I saw a fox by the fence this morning, said her cousin Sergio. [in a thin, clear voice] I can hop on one foot, said Theodora. [calmly] Nobody picked that up, and the talk rolled on about the fox.
- S5462-3: [curious] So she tried to stay closer. [in a thin, clear voice] You saw a fox, she said. [in a loud, proud voice] Yes, I did, said Sergio, and he waited for the rest of it. [sadly] But nothing new had come out of her mouth.
- S5462-4: [pause] [curious] Theodora thought about foxes. She had seen one in a book at Grandma's house, with a tail like a big brush.
- S5462-5: [in a thin, clear voice] A fox has a big, bushy tail, said Theodora. Did yours? [in a loud, proud voice] No, said Sergio slowly. It had a thin tail, and a little bell on its neck.
- S5462-6: [delighted] The whole table roared. Sergio's fox was the cat from next door! [warmly] After that, everybody had something to add. When supper was over, Theodora showed them all her hop.
- S5462-7: [slowly, warmly] News with no hook can wait. Save it for later! Use the last idea, add something new, and the talk will grow.

### Hi, you (S5467, meet-and-tell)

- S5467-1: [calmly] Penelope's cousin Wallace had come to stay, and her friend Orsolya had come over to play. [worried] Now the two of them stood in the yard and looked at their shoes.
- S5467-2: [in a bright, busy voice] This is my cousin, said Penelope. [in a tiny, shy voice] Hi, you, said Orsolya, because she had no name to say. [calmly] After that, nobody said anything.
- S5467-3: [in a bright, busy voice] This is Wallace, said Penelope. He is my cousin, and he likes trains. [calmly] Orsolya nodded politely. She did not know one thing about trains, so the yard went quiet again.
- S5467-4: [pause] [curious] Penelope thought hard about each of them. Wallace liked trains and pickles. Orsolya liked kites and pickles.
- S5467-5: [in a bright, busy voice] You both like pickles! said Penelope, hopping up and down on the grass. [in a tiny, shy voice] The bumpy kind? asked Orsolya. [in a slow, sleepy voice] The bumpy kind are the best, said Wallace.
- S5467-6: [amused] And off they went. They talked about pickles until lunch, and through lunch, and after it. [warmly] Penelope could hardly get a word in. Luckily, she liked pickles, too.
- S5467-7: [slowly, warmly] Say the name, and how you know your friend. Now give them something to talk about. What do they both like?

### Three hens in the beans (S5397, when-and-where-words)

- S5397-1: [warmly] One morning, Kwame was helping Grandpa with the three hens. [in a deep, slow voice] Let the hens out after you shut the garden gate, called Grandpa from the pump.
- S5397-2: [cheerful] Kwame heard hens first, so he did the hens first. [calmly] He opened their little door. [surprised] All three hens hopped out and walked straight through the open gate, into the beans.
- S5397-3: [calmly] Kwame flapped his arms and ran after them, round and round the bean poles. [gently] Grandpa had to shake the corn can before they would trot home.
- S5397-4: [pause] [curious] Kwame said Grandpa's words over again, slowly. [in a small, bright voice] The word after turned it around, said Kwame. You said the hens first, but the gate comes first!
- S5397-5: [calmly] Grandpa nodded, shut the gate himself, and picked two pears from the low branch. [in a deep, slow voice] Eat your pear, said Grandpa, after you wash your hands.
- S5397-6: [amused] Kwame heard pear first. [calmly] But this time he did not go by what he heard. [delighted] He ran to the pump, scrubbed both hands with soap, and took the biggest bite of his life.
- S5397-7: [slowly, warmly] Do not go by what you heard. A word like after can turn it all around.

### Pie for the winner (S5402, words-for-names)

- S5402-1: [warmly] Hadley's two grandpas played checkers on the porch every Sunday. [in a warm, round voice] The first piece of pie goes to the winner, called Grandma from the kitchen.
- S5402-2: [calmly] Grandma could not see the porch, so Hadley was her eyes. [in a quick, bright voice] He won! shouted Hadley at last.
- S5402-3: [amused] Grandpa Joe held out his plate. [in a creaky, teasing voice] She said he, and that is me, said Grandpa Joe. [in a low, rumbly voice] I am a he as well, said Grandpa Walt, and he held out his plate too.
- S5402-4: [in a quick, bright voice] He won, said Hadley again, louder, and she pointed at him. [calmly] But a pointing finger cannot go through a kitchen wall. [in a warm, round voice] Who won? called Grandma.
- S5402-5: [pause] [curious] Hadley looked from one grandpa to the other. [in a quick, bright voice] He fits Grandpa Joe, and he fits Grandpa Walt, said Hadley. Nobody can tell who I mean, so I will say the name. Grandpa Walt won!
- S5402-6: [calmly] Grandma carried the first piece out to Grandpa Walt. Grandpa Joe looked so sad that she fetched a second. [in a quick, bright voice] Now I can say they, said Hadley, because they both have pie!
- S5402-7: [slowly, warmly] A short word like he only works when we know who. If it fits two people, we cannot tell. So say the name again.

### The card on the handlebars (S5407, fix-the-sentence)

- S5407-1: [warmly] Florentino's old bike was going in the yard sale. [calmly] He wrote its card himself, and it was meant to say, Who wants a bike?
- S5407-2: [calmly] He checked the card and found a mistake right away. The first letter was small. [pleased] He made it a capital, tied the card to the handlebars, and felt finished.
- S5407-3: [calmly] His neighbor Mr. Abara read just what was there, and bike came out rhyming with sick. [in a deep, friendly voice] I do not need one of those, said Mr. Abara.
- S5407-4: [surprised] Bike had lost its quiet E! [calmly] Florentino squeezed the letter in and felt finished all over again.
- S5407-5: [pause] [curious] This time he kept his pen. [in a soft, careful voice] I keep finding one mistake and stopping, said Florentino. I will go back to the start and read the whole line.
- S5407-6: [calmly] The capital was right, and so was every word, but nothing stood at the end. [in a soft, careful voice] It asks, said Florentino, and somebody could answer it. [calmly] He drew a question mark.
- S5407-7: [in a deep, friendly voice] Who wants a bike? read Mr. Abara. I do! My grandson is just the right size.
- S5407-8: [slowly, warmly] So when you find one mistake, do not stop. Fix it, go back to the start, and read the whole line again.

### Two words in a pocket (S5412, from-idea-to-plan)

- S5412-1: [calmly] Leontyne had to write a true story and could not think of one. [in a small, husky voice] Nothing ever happens to me, said Leontyne.
- S5412-2: [calmly] So she tried a big idea, all last winter. She wrote, It was cold. [sadly] After that, a hundred things pushed at her pencil, and none came out.
- S5412-3: [warmly] Dad was sorting winter coats, and he held up her old blue one. [curious] In its pocket was a scrap in her own wobbly writing. Sled, mailbox.
- S5412-4: [pause] [amazed] The whole day came back! Her sled had slipped away down the walk without her and bumped the mailbox. All its snow had landed on Dad's hat.
- S5412-5: [in a small, husky voice] I planned that story and never wrote it, said Leontyne. It is just one time, and something happens. It is the right size!
- S5412-6: [calmly] A plan did not need whole sentences yet. She wrote sled for the beginning, mailbox for the middle, and snowy hat for the end.
- S5412-7: [amused] Then she wrote two more words on a scrap. Coat, pocket. [warmly] She tucked it into this year's coat, for next winter.
- S5412-8: [slowly, warmly] Pick one small time. It is just one time, and something happens. A word or two can bring the whole day back.

### Otto wants soup (S5417, say-more)

- S5417-1: [warmly] Jemima wrote a story on the back steps, one line long. I made soup. [calmly] She read it to Uncle and to her cousin Otto, who was three.
- S5417-2: [in a slow, easy voice] A fine story, and all done, said Uncle. [in a tiny, loud voice] Can I have some? asked Otto, who did not think it was done at all.
- S5417-3: [calmly] So Jemima wrote a longer one for him. I made very, very good soup. [amused] That told Otto nothing new, and he ran inside for a spoon.
- S5417-4: [pause] [curious] Jemima looked at the spoon, and then at her line. [in a clear, quick voice] Otto is my reader, said Jemima, and he still wants to know something. I never told him the surprise, or why.
- S5417-5: [calmly] She wrote it again with two small joining words. [in a clear, quick voice] I made soup, read Jemima, but nobody can eat it, because it is made of mud.
- S5417-6: [calmly] Otto looked into the bucket by the steps, and brown soup looked back at him. [in a tiny, loud voice] Can I stir it? asked Otto.
- S5417-7: [warmly] He stirred until Uncle called them to wash up for lunch, which was real soup.
- S5417-8: [slowly, warmly] Add what a reader wants to know. The word but gets us ready for a surprise. The word because tells why.

### Feet in the hammock (S5422, my-true-story)

- S5422-1: [warmly] Catalina wrote a true story about the big dog at the corner gate. [calmly] She read it to her brother Mateo, who lay in the hammock. [in a low, steady voice] A dog barked at me, read Catalina. I was scared.
- S5422-2: [in a lazy, slow voice] Mm, said Mateo. [calmly] His eyes were shut, and one foot hung down and swung.
- S5422-3: [calmly] Catalina made the word bigger. [in a low, steady voice] I was very, very scared, read Catalina. [calmly] The foot kept on swinging.
- S5422-4: [pause] [curious] She thought about that morning at the gate, and what her body had done. [in a low, steady voice] I will not tell him the word, said Catalina. I will show him.
- S5422-5: [calmly] She crossed out one line and wrote three. [in a low, steady voice] The dog barked like thunder, read Catalina. I jumped behind Mom and held her coat so tight that my fingers hurt. My knees shook.
- S5422-6: [surprised] The foot stopped. Mateo pulled both feet up into the hammock, and his eyes came open. [in a lazy, slow voice] Is that dog gone? asked Mateo.
- S5422-7: [warmly] Catalina grinned and read him the end. [in a low, steady voice] Then the dog wagged its tail, and Mom said it was only saying hello.
- S5422-8: [slowly, warmly] Here is a trick that writers love. Show what your body did, and you never have to say the word.

### Behind the couch (S5427, teach-somebody)

- S5427-1: [warmly] Dunstan was going to Grandma's, so he wrote his sister Opal a page, How to Feed the Fish. [calmly] He would not be there to help, so he hid behind the couch to test it.
- S5427-2: [in a cool, sure voice] Open the jar, read Opal. Pour in the food. [calmly] She held the whole jar over the fish tank, and there she stopped.
- S5427-3: [in a cool, sure voice] How much food? asked Opal. [calmly] The empty room did not answer, and behind the couch Dunstan bit his sleeve to keep quiet.
- S5427-4: [calmly] Opal shrugged and began to tip the jar. [in a loud, squeaky voice] Stop! yelled Dunstan, and he popped up like toast. Only a pinch!
- S5427-5: [pause] [thoughtful] He looked at his page. [in a loud, squeaky voice] I know how much by heart, so I forgot to write it, said Dunstan. I will be at Grandma's, and the page has to say it all.
- S5427-6: [calmly] He changed the step. Pour in one pinch of food. Then he hid again and never made a sound.
- S5427-7: [in a cool, sure voice] It works, said Opal, and the fish got one pinch. You can come out now, because I can see your feet.
- S5427-8: [slowly, warmly] You will not be there to help, so the page has to say it all.

### While the dryer turned (S5432, what-i-think)

- S5432-1: [warmly] The laundromat had a shelf of books, and Mom said there was time for one. [in a quick, sunny voice] Take Bear Bakes a Cake, said Khadija to her cousin Wren. I think it is a funny book!
- S5432-2: [in a slow, careful voice] Why is it funny? asked Wren. [in a quick, sunny voice] Because it rains on his cake, said Khadija, and the bear cries.
- S5432-3: [calmly] Wren slid the book back onto the shelf. [in a slow, careful voice] That is a sad book, said Wren, and I do not want a sad one.
- S5432-4: [pause] [curious] Khadija frowned. [in a quick, sunny voice] Crying is a reason for sad, said Khadija. My reason has to fit my word. So what made me laugh?
- S5432-5: [in a quick, sunny voice] I think it is a funny book, said Khadija, because the bear sits on his own cake. So read it if you want to laugh!
- S5432-6: [calmly] Wren read it while the dryer hummed, and she laughed at the cake. Then she shut the book. [in a slow, careful voice] I still think it is a sad book, said Wren, because he cries.
- S5432-7: [amused] Khadija opened her mouth and shut it again over the open book. Wren's reason fit Wren's word.
- S5432-8: [slowly, warmly] Your reason has to fit your word. What you think belongs to you, and a friend can think something else.

### Whoever you are (S5437, thank-you-letter)

- S5437-1: [warmly] Mr. Bell had fixed the wheel on Edwina's wagon. She wrote him a thank-you letter and slid it under his door.
- S5437-2: [surprised] The next morning, her letter was pinned to Mr. Bell's gate for the whole street to see. [amused] He had added one line. You are welcome, whoever you are!
- S5437-3: [in a high, quick voice] But he knows me, said Edwina, because he fixed my wagon! [in a soft, even voice] He fixed three wagons this week, said Mom.
- S5437-4: [pause] [curious] So Edwina read her letter the way Mr. Bell had, one part at a time. [calmly] The date sat at the top. Dear Mr. Bell said hello, and the middle said thank you for my wheel.
- S5437-5: [calmly] Next came Love, and after Love came nothing. [in a high, quick voice] The name tells who the letter is from, said Edwina, and I left it out. He had to ask!
- S5437-6: [calmly] She wrote Edwina under Love in her biggest letters, and Mom walked her back to his door.
- S5437-7: [delighted] On Saturday, a letter came for her, with all five parts. [warmly] It ended, Your friend, Mr. Bell, the one who fixes wagons.
- S5437-8: [slowly, warmly] A letter has five parts, and each part has a job. Leave one out, and somebody has to ask.

### The bottoms of Pepper's feet (S5442, ask-and-look)

- S5442-1: [curious] Gwilym had a question that would not leave him alone. What color were the bottoms of Pepper's feet? [calmly] Pepper was his gray cat, and she was asleep on the windowsill.
- S5442-2: [calmly] He lifted down the big book of cats. It showed pink feet, black feet and spotted feet, and not one cat in it was Pepper.
- S5442-3: [calmly] So Dad called Grandma, who knew everything. [in a crackly, kind voice] I never looked, dear, said Grandma, and I only know that she sits on my knitting.
- S5442-4: [pause] [thoughtful] Gwilym sat down under the windowsill. [in a soft, whispery voice] My question is about one cat, said Gwilym, and she is right here. I do not have to read or ask. I can look!
- S5442-5: [calmly] Dad said not to wake her. So Gwilym waited through one snore, two yawns and a long twitch of her tail.
- S5442-6: [delighted] At last Pepper stretched out all four feet. They were pink underneath, and one had a black spot shaped like a bean.
- S5442-7: [calmly] Gwilym wrote one short note. Pink, with one bean. [in a soft, whispery voice] Now Grandma can ask me, said Gwilym.
- S5442-8: [slowly, warmly] If it is right here, look. If it happened to somebody you know, ask. If it is far away or long ago, read.

### What the pond said (S5447, tell-what-you-found)

- S5447-1: [warmly] At the campfire, everybody had to tell one true thing. [calmly] Lucienne had copied hers from her frog book, word for word.
- S5447-2: [calmly] But it was dark all around Dad's fire, and she could not read her own page. She would have to say it out loud, in her own words.
- S5447-3: [in a bright, clear voice] A frog needs to stay nice and dry, said Lucienne. [calmly] The words were new, and they were all hers. Her cousin Anatole nodded.
- S5447-4: [a frog croaking far away] [curious] Down the hill, something went croak, and then came a splash.
- S5447-5: [pause] [surprised] Lucienne sat up straight. [in a bright, clear voice] Wait, said Lucienne. Those were my own words, but they are not still true. The frogs are down in the wet!
- S5447-6: [in a bright, clear voice] It is not good for a frog to dry out, said Lucienne. [in a husky, eager voice] So where should we look for one? asked Anatole. [in a bright, clear voice] By the pond! said Lucienne.
- S5447-7: [warmly] In the morning, Dad walked them down to the pond. Two green frogs sat in the mud at the edge, wet and shining.
- S5447-8: [slowly, warmly] When you tell what you found, check two things. Are they my own words? Is it still true? When both are a yes, you are ready.

### Round! said Tavi (S5472, two-ways-to-sort)

- S5472-1: [warmly] Aunt Paz spread two blankets on the grass. Red toys went on the striped one, and round toys went on the green one.
- S5472-2: [calmly] Adelina set a red block on the stripes and a round yellow plate on the green. [pleased] This job was easy. [curious] Then she picked up the red ball.
- S5472-3: [calmly] It was red, so she put it on the stripes. Her little brother Tavi carried it to the green blanket. [in a tiny, stubborn voice] Round! said Tavi.
- S5472-4: [amused] Adelina carried it back, and Tavi carried it over again. The ball crossed the grass six times.
- S5472-5: [in a clear, busy voice] We need two red balls, said Adelina. [calmly] But there was only the one. It sat in her hands, looking red and looking round.
- S5472-6: [pause] [in a clear, busy voice] Wait, said Adelina, why choose red or round? It is both at once! So it needs a place that is both.
- S5472-7: [delighted] She pulled a corner of the green blanket over a corner of the striped one. Tavi set the ball where they crossed and sat down to guard it.
- S5472-8: [slowly, warmly] A thing can be red and round at the same time. It is both at once! So it goes in the middle, where the two groups cross.

### The wagon with ears (S5477, parts-make-a-whole)

- S5477-1: [warmly] Aldo's wagon came home from the paint shop in a big box. It was shiny and green, and it was all in parts.
- S5477-2: [in a sure, bouncy voice] I know where everything goes, said Aldo. You hold the wrench, Grandpa, and I will be the boss.
- S5477-3: [calmly] So Aldo pointed, and Grandpa fastened each part where he was told. The wheels went high up on the sides, because they looked fancy there.
- S5477-4: [pleased] Aldo counted. One box, four wheels and one handle were there, and no part was left over. [calmly] He took the handle and pulled.
- S5477-5: [surprised] Nothing rolled. The wagon scraped along on its belly, and its four wheels hung in the air like ears.
- S5477-6: [pause] [curious] Aldo walked all around it. [in a sure, bouncy voice] No part is missing, he said, but the wheels are in the wrong place! They cannot roll up there, because wheels roll on the ground.
- S5477-7: [cheerful] Grandpa moved the wheels down, under the wagon. Aldo pulled once more to test it. This time it rolled, and the cat took the first ride.
- S5477-8: [slowly, warmly] Each part has a job. In the wrong place, a part cannot do its job. So put every part in its place, and then test it.

### How to un-toast toast (S5482, can-it-change-back)

- S5482-1: [warmly] Amias wanted soft bread for his sandwich. But Dad had popped the last slice into the toaster, and out it came, brown and crisp.
- S5482-2: [calmly] Amias was not worried. That morning the butter had gone soft in the sun, and the fridge had made it hard again.
- S5482-3: [pleased] So he slid the toast into the fridge on a plate. If cold could undo the butter, he thought, cold could undo the toast.
- S5482-4: [calmly] He waited through one song on the radio, and then he poked the toast. [surprised] It was cold, and it was still brown.
- S5482-5: [in a small, serious voice] Maybe it needs longer, said Amias, and he waited through two more songs. [calmly] The toast was colder now, and just as brown.
- S5482-6: [pause] [curious] Amias held the toast next to the butter. [in a small, serious voice] The fridge changed the butter back, he said, but it only made the toast cold. Toast is changed for good!
- S5482-7: [in a small, serious voice] So I will change my plan, said Amias. [cheerful] Dad spread the butter, and Amias ate a cold toast sandwich. It crunched.
- S5482-8: [slowly, warmly] Make it cold, and look. Butter gets hard again, so its change can be undone. Cold toast is still brown, so bread that was toasted is changed for good.

### The ball and the tomatoes (S5487, speed-up-slow-down-turn)

- S5487-1: [warmly] Grandpa's yard sloped down to his tomato plants. At the top, Aurora's big brother Ramon let go of the giant blue ball.
- S5487-2: [in a loud, laughing voice] Stop it, Aurora! called Ramon. [calmly] The ball came rolling down the grass, faster and faster. It was nearly as tall as she was.
- S5487-3: [calmly] Aurora held out both hands. [amused] The ball squeezed past her and rolled on, and Grandpa caught it one step from the tomatoes.
- S5487-4: [calmly] Ramon rolled it again. This time Aurora pushed hard against it. The ball slowed down a little, and still it rolled on by.
- S5487-5: [pause] [in a small, puffing voice] I cannot stop it, said Aurora. It is too big. [curious] She had pushed from the front two times. What about the side?
- S5487-6: [calmly] On the third roll she stood beside its path. She gave the ball one quick push from the side, and it turned!
- S5487-7: [delighted] It rolled off a new way, past the tomatoes and into the soft hedge. [in a small, puffing voice] I did not stop it, said Aurora. I turned it! [warmly] Grandpa clapped his muddy gloves.
- S5487-8: [slowly, warmly] A push against a ball slows it down or stops it. What about a push from the side? From the side, it turns the ball.

### The sock that told a fib (S5492, say-it-then-test-it)

- S5492-1: [warmly] Azul and her brother Alonzo were building a bowling game with paper cups. But where would the toy truck stop after the ramp?
- S5492-2: [calmly] Each of them laid down a sock for a guess. Alonzo put his by the door. [in a quick, sure voice] A truck is heavy, said Azul, so it will stop soon. [calmly] Her sock went by the chair.
- S5492-3: [calmly] They rolled the truck three times, and Alonzo taped each stop. All three marks were far past the chair, beside his sock.
- S5492-4: [gently] Alonzo ran to get the cups. Azul's face felt hot, and she slid her sock along until it lay by the marks.
- S5492-5: [pause] [softly] Now her guess looked right, but it did not feel right. The sock lay there, telling a fib.
- S5492-6: [calmly] Azul carried it back to the chair. [in a quick, sure voice] I guessed wrong, she told Alonzo, and look what I found out! This truck goes farther than I thought.
- S5492-7: [in a slow, friendly voice] So the cups go by the marks, said Alonzo, and the truck knocked down every one. [cheerful] Azul's sock watched from the chair.
- S5492-8: [slowly, warmly] A guess stays where you put it, and the marks stay. The marks show what really happened. A wrong guess is not bad.

### Good night, bee (S5497, sound-shakes)

- S5497-1: [curious] Something in Grandma's kitchen was buzzing. [a low buzzing] Bzzz, it went, and then it stopped, and Rodrigo put down his spoon to listen.
- S5497-2: [in a husky, careful voice] It is a bee, he said. [calmly] He and Grandma looked behind the curtain and under the table. They opened the window, so the bee could fly home.
- S5497-3: [calmly] No bee flew out. Bzzz, went the kitchen again, just as the washing machine began to spin.
- S5497-4: [pause] [calmly] Rodrigo stood very still. [in a husky, careful voice] Every sound comes from something shaking, he said. So I will not look for a bee. I will look for a shake!
- S5497-5: [calmly] He laid his hand on the cupboard door, and the buzz went on. He touched the jar of wooden spoons, and still it buzzed.
- S5497-6: [curious] Then he saw the lid of the soup pot on the low shelf, and it was trembling. He pressed one finger on it, and the kitchen went quiet. [surprised] He lifted his finger. [a low buzzing] Bzzz!
- S5497-7: [warmly] Grandma tucked a dish towel under the lid, and nothing buzzed at all. [in a husky, careful voice] Good night, bee, said Rodrigo, and he shut the window.
- S5497-8: [slowly, warmly] Every sound comes from something shaking. Find what is shaking and stop it, and the sound stops too.

### Come here, Rui! (S5502, messages-far-away)

- S5502-1: [warmly] At dusk, Beatriz sat in the tent at the end of Grandma's yard. Her cousin Rui sat on the porch with Grandma, too far away to hear.
- S5502-2: [calmly] Beatriz pointed her flashlight at the porch steps and flashed one time, [pleased] to say come here.
- S5502-3: [puzzled] Rui flashed one time back, and he stayed right where he was.
- S5502-4: [calmly] So Beatriz flashed two times, for hurry up. [surprised] Rui flashed two times back, and then he got up and went inside!
- S5502-5: [calmly] Beatriz marched across the yard to ask why he had gone in. [in a slow, sleepy voice] You said good night, said Rui. One flash is hello, and two flashes are good night.
- S5502-6: [pause] [amused] Then Beatriz laughed. [in a high, laughing voice] We each had a code, she said, but not the same one. A flash means nothing until we both know it!
- S5502-7: [cheerful] So they agreed on one code. One flash was come here, two were wait, and three were time to eat. [warmly] That night the porch light blinked three times, and both cousins ran.
- S5502-8: [slowly, warmly] A flash means nothing until both of you know the code. So a good plan is to agree first, try it close by, and then try it across the field.

### Poor tree (S5507, the-four-seasons)

- S5507-1: [warmly] Benno's family moved into the yellow house in winter. A tree stood by the front door, and it had not one leaf.
- S5507-2: [in a gentle, breathy voice] Poor tree, said Benno. It is dead. [gently] He gave it a drink from his cup and tied his scarf around its trunk.
- S5507-3: [calmly] He visited it every week. Its twigs had little bumps, and Benno thought its leaves had broken off there.
- S5507-4: [calmly] The days grew warmer. One morning Benno stopped on the step. [curious] The bumps had turned fat and green at their tips.
- S5507-5: [pause] [calmly] He visited every day after that. One by one the bumps split open, and out of each came a tiny folded leaf.
- S5507-6: [in a gentle, breathy voice] Dad, they were buds, shouted Benno, and the leaves were inside all winter! My tree was not dead. It was only bare, because it was winter!
- S5507-7: [calmly] In fall the tree turned orange and let go of its leaves. [in a tiny, sad voice] Poor tree, said his little sister Pia. [in a gentle, breathy voice] Do not worry, said Benno. Look at the bumps.
- S5507-8: [slowly, warmly] In winter the tree is bare. Is it dead? No! See the little bumps on its twigs? In spring, its buds will open, and the year goes around, like a wheel.

### The plate that flew (S5512, weather-and-my-day)

- S5512-1: [cheerful] Brisa woke up, and the sun was shining right on her pillow. A picnic day! She did not look out the window once.
- S5512-2: [calmly] She packed sandwiches, paper plates and napkins. Grandpa carried the basket, and they walked to the field beside the library.
- S5512-3: [calmly] Brisa set the first plate on the grass. [surprised] It lifted off, sailed away like a bird and landed in a bush.
- S5512-4: [amused] She laid a napkin on her knee, and it flew up and stuck to Grandpa's beard. Something was wrong with this sunny day.
- S5512-5: [pause] [curious] Then Brisa saw the flag on the library's pole, flying straight out and snapping.
- S5512-6: [in a bright, breathless voice] The sun only told me one thing, said Brisa. The sky is clear, but the flag says windy. I picked by the sun alone, Grandpa!
- S5512-7: [cheerful] So they picked up the plates and ate on a bench by the library wall. [delighted] Then they went home for the kite, and the same wind carried it high.
- S5512-8: [slowly, warmly] One word is not enough! Look at the sky, and look at the flag too. A day can be clear and windy, so never pick by the sun alone.

### Hooray, it fell! (S5517, people-who-do-science)

- S5517-1: [warmly] Bjorn built a tower of paper cups to hold the flag at the block party. He was proud of it.
- S5517-2: [in a calm, kind voice] Let us test it, said Aunt Signe, and she set a fan on the table. [calmly] Bjorn was not worried.
- S5517-3: [calmly] She turned on the fan. The tower leaned, wobbled and fell all over the rug.
- S5517-4: [gently] Bjorn's chin shook. He built the tower again, just the same, and he had a new plan. [in a small, firm voice] If nobody tests it, said Bjorn, it will not fall. No fan this time!
- S5517-5: [pause] [calmly] Then he looked out the window at the street, where the party would be. The trees were waving. The wind out there had no switch.
- S5517-6: [in a small, firm voice] Turn the fan back on, said Bjorn. I want it to fall in here, where I can fix it. An engineer builds something, and then tests it!
- S5517-7: [amused] The tower fell three more times. Each time Bjorn shouted hooray and built it another way. [delighted] The fifth tower had pebbles in its cups and tape down its sides. It stood up to the fan, and to the wind in the street.
- S5517-8: [slowly, warmly] An engineer builds something, and then tests it. When a guess is wrong, an engineer tries again.

### Red means clay (S5522, a-closer-look-at-soil)

- S5522-1: [warmly] Blessing wanted clay to roll into a rope and coil into a bowl. Auntie's clay had been red, so Blessing took her pail and looked for red.
- S5522-2: [calmly] She filled the pail with red soil by the back fence. [in a light, singing voice] Red means clay, she sang. [amused] On the way back, gray mud by the garden tap stuck to her boots.
- S5522-3: [calmly] At the garden table she wet a handful and rolled it between her hands. It felt gritty, like sugar, and the rope fell apart.
- S5522-4: [calmly] More water did not help. A bit of old leaf stuck to her thumb.
- S5522-5: [pause] [curious] Blessing scraped the gray mud off one boot to throw it away, and it would not go. It held on to her fingers, smooth and sticky.
- S5522-6: [calmly] She rolled it, just to see, and it made a long rope. [in a light, singing voice] So this is the clay, said Blessing. It is gray, and the red fooled me!
- S5522-7: [cheerful] She made a very small bowl from the mud off her own boots. Then she washed her hands and ran to show Auntie.
- S5522-8: [slowly, warmly] Color can fool you! Clay can be red, and clay can be gray. So look at its bits, and feel it.

### Who muddied the path? (S5527, water-moves-the-land)

- S5527-1: [warmly] Sweeping the garden path was Bruna's job. She swept it clean on Monday, and on Tuesday morning it was covered with mud again.
- S5527-2: [calmly] Bruna looked hard at her brother Caio. But his boots were clean, and they had stood by the door all night.
- S5527-3: [amused] Next she looked at Sooty the dog, and Sooty wagged. His paws were clean too.
- S5527-4: [calmly] Bruna swept the path again. That night it rained hard, and in the morning the mud was back. Nobody had walked there at all.
- S5527-5: [pause] [curious] She bent down low. Thin little tracks ran through the mud. They came down the slope from Grandma's new flower bed, where the ground was bare.
- S5527-6: [in a quick, bright voice] Nobody walked it here, said Bruna. The rain did it! The water picked up the soil, carried it downhill and set it down on my path.
- S5527-7: [warmly] Bruna said sorry to Caio, and to Sooty too. [in a low, easy voice] Roots hold the soil, said Grandma. [cheerful] So they planted flowers all over the bare bed.
- S5527-8: [slowly, warmly] Water runs downhill, and it carries the loose bits along with it. Picked up, carried, set down in a new place!

### Shoes off in the fort (S5690, the-boston-tea-party)

- S5690-1: [cheerful] Rocio's three big cousins built a blanket fort in Abuela's front room. Then they voted on a rule. [in a loud, sure voice] Shoes off in the fort! called her cousin Nacho.
- S5690-2: [amused] Rocio loved bare feet, and she took her shoes off everywhere, even at the dentist. [calmly] But today she sat outside the fort with both shoes on and her arms crossed.
- S5690-3: [calmly] Nacho poked his head out. [in a loud, sure voice] But you like this rule, said Nacho, and we saved you the best pillow!
- S5690-4: [gently] It was a very good pillow. Rocio still felt as prickly as a cactus, and she could not say why.
- S5690-5: [pause] [thoughtful] She looked down at her shoes for a long time. [in a small, firm voice] I do like the rule, said Rocio. But you three voted, and nobody asked me. I had no say!
- S5690-6: [calmly] The cousins looked at each other. [in a loud, sure voice] We should have asked, said Nacho, and next time you go first.
- S5690-7: [delighted] Rocio's shoes were off before he finished, and she got the best pillow. [amused] Next time came soon. [in a loud, sure voice] Snacks in the fort? asked Nacho, [amused] and three heads turned to Rocio.
- S5690-8: [slowly, warmly] Long ago, the colonists had to pay a tax, but nobody asked them. They said that was not fair. Today, we talk about it, and we vote.

### Nobody wanted Samuel Prescott (S5695, the-midnight-ride)

- S5695-1: [cheerful] Seamus's class was acting out the midnight ride in the gym. Everybody wanted to be Paul Revere. [glum] Seamus got Samuel Prescott, and he had never heard of him.
- S5695-2: [in a husky little voice] Nobody knows this rider, Seamus told his teacher, Ms. Okafor. Does the play need him? [calmly] Ms. Okafor only smiled and handed him a broom horse.
- S5695-3: [excited] The play began. Paul Revere and William Dawes galloped off on their brooms. [surprised] Then two soldiers stepped out and held up their hands.
- S5695-4: [calmly] Paul Revere had to stop. William Dawes got away, but his broom horse slid away under the bleachers.
- S5695-5: [pause] [curious] Seamus looked around the gym. Nobody else was riding! [in a husky little voice] If I stop too, said Seamus, the message stops right here!
- S5695-6: [excited] So he galloped as fast as a broom can go. He jumped the paper stones and knocked three times on the gym door. [three knocks on a door] [delighted] All of Concord lit its paper candles.
- S5695-7: [in a kind, clear voice] Who got the message there? asked Ms. Okafor, and the whole class pointed at Seamus. [in a husky little voice] So that is why they sent more than one, said Seamus.
- S5695-8: [slowly, warmly] Why send two riders? If one is stopped, the other can still get there!

### Waiting on the porch (S5700, jefferson-writes-it-down)

- S5700-1: [warmly] On the Fourth of July, Aunt Rosetta read the famous words out loud. [in a rich, ringing voice] Life, Liberty, and the Pursuit of Happiness! [calmly] Balthazar liked the last part best.
- S5700-2: [in a slow, happy voice] It says I get happiness, said Balthazar. [amused] So he sat on the porch step with an empty plate and waited for some.
- S5700-3: [calmly] A beetle walked by. The mail came, and it was only a bill for Aunt Rosetta. [glum] No happiness came.
- S5700-4: [pause] [thoughtful] Balthazar said the famous words again, slowly. [in a slow, happy voice] It does not say I get it, said Balthazar. It says pursuit! Pursuit means trying to get something, so I have to go and look.
- S5700-5: [amused] So he tried the harmonica, and the dog left the room. Jumping rope was worse. He got tangled like a fly in a web.
- S5700-6: [gently] Then Aunt Rosetta handed him a trowel, and they dug potatoes together. [delighted] Balthazar dug until supper with dirt up to both elbows, humming the whole time.
- S5700-7: [warmly] He washed up and held out his plate at last. [in a slow, happy voice] I found mine, said Balthazar. It was under the dirt!
- S5700-8: [slowly, warmly] Pursuit means trying to get something. So the Pursuit of Happiness is trying to find what makes you happy.

### Pepita's news (S5705, independence-hall)

- S5705-1: [excited] Salma and her dad found one small brown egg in the hen house. It was Pepita's first egg ever. Big news!
- S5705-2: [calmly] Salma washed her hands and wrote the news on a paper. Then she ran to tell the family, one at a time.
- S5705-3: [amused] Her uncle was on the telephone. Her little brothers were under the porch being lions, and Grandpa was asleep in his chair. [glum] One at a time would take all day.
- S5705-4: [calmly] So she stuck the paper on the kitchen door. The lions could not read yet, and Grandpa could not find his glasses. Nobody said a word.
- S5705-5: [pause] [curious] Then Salma saw the old supper bell by the back steps. [in a quick, bright voice] I need everybody in one place, said Salma, and I need my own voice!
- S5705-6: [a bell clanging] [excited] Clang, clang! The whole family came running. [proud] Salma held up her paper and read it out loud. Pepita laid her first egg!
- S5705-7: [delighted] Everybody cheered at once, and Grandpa was the loudest. [warmly] He had not needed his glasses.
- S5705-8: [slowly, warmly] Why read it out loud? Some people could not read. But when you read it out loud, a whole crowd can hear it at once.

### A line for Grandma's song (S5710, america-the-beautiful)

- S5710-1: [warmly] Tara's aunt was making a song for Grandma's birthday. Everybody in the family had to bring one line about home. [glum] Tara had nothing.
- S5710-2: [in a soft, serious voice] The famous song has mountains and shining seas, said Tara. We have a parking lot and a water tower.
- S5710-3: [calmly] So she borrowed a line and wrote, purple mountains by our door. Her brother Wes looked out the window. [in a teasing voice] Where? asked Wes.
- S5710-4: [calmly] Tara went to the window to show him, and there were no mountains at all. [surprised] But the sun was going down, and the old water tower had turned as pink as a peach.
- S5710-5: [pause] [curious] Six blackbirds sat along the wire like notes of music. [in a soft, serious voice] I do not have to borrow, said Tara. I can look at my own place and say what I see!
- S5710-6: [calmly] She crossed out the mountains. Under them she wrote, pink tower, birds on the wire.
- S5710-7: [delighted] At the party, the whole family sang her line. Grandma asked to hear it again, and then one more time after that.
- S5710-8: [slowly, warmly] You can do what Katharine did! Look at a place, and say what you see.

### Hungry again (S5715, the-comanche)

- S5715-1: [cheerful] Roland set his toy bison on the green rug to eat the grass. Beside them he built a camp of wooden blocks, with one tall house.
- S5715-2: [in a tiny, bossy voice] The bison ate all the grass, said his little sister June. They are going to the kitchen! [amused] And she walked the whole herd away.
- S5715-3: [calmly] Roland wanted his camp near its herd. So he lifted the block house on a tray, and it fell to pieces in the hall.
- S5715-4: [glum] He built it again by the kitchen door. [in a tiny, bossy voice] Hungry again, said June, and off went the bison to the porch.
- S5715-5: [pause] [thoughtful] Roland looked at his pile of blocks and thought about his lesson. [in a quick, eager voice] The Comanche moved when the bison moved, said Roland. I need a home that can come along!
- S5715-6: [calmly] He made a tipi out of paper and three straws. Then he rolled up the cover, picked up the poles, and walked to the porch.
- S5715-7: [in a tiny, bossy voice] Hungry again, said June, and she marched the herd under the table. [delighted] Roland got there first, with his home under one arm.
- S5715-8: [slowly, warmly] So when the bison moved, the Comanche moved too! How can a home come along? Make it a tipi!

### The dinosaur in the flower bed (S5720, the-bluebonnet-legend)

- S5720-1: [warmly] At bedtime, Anselma told her brother Tito the legend of the bluebonnet. He loved the doll with blue feathers best.
- S5720-2: [surprised] The next morning, she found Tito in the yard with a spoon. He was burying his blue dinosaur in the flower bed, up to its nose.
- S5720-3: [in a small, sure voice] I am giving it up, said Tito, so blue flowers will come. [in a firm, kind voice] Flowers do not grow that way, said Anselma. [calmly] She dug it out.
- S5720-4: [sadly] Tito's chin began to shake. [in a small, sure voice] But you told me so, said Tito, and now you say it was a fib!
- S5720-5: [pause] [thoughtful] Anselma sat down in the dirt. [in a firm, kind voice] It is no fib, said Anselma slowly. It is a legend, and nobody can check a legend. But here is a fact that we can check!
- S5720-6: [calmly] Grandma brought out a packet of bluebonnet seeds, and the three of them planted every one. The blue dinosaur stood guard.
- S5720-7: [delighted] In spring, the flower bed turned blue from end to end. [in a small, sure voice] My dinosaur did a good job, said Tito, and nobody argued.
- S5720-8: [slowly, warmly] The legend says so, and nobody can check it. Here is a fact we can check. A bluebonnet grows from a seed.

### A side for the taco (S5725, life-at-a-mission)

- S5725-1: [cheerful] At supper, Rhea made up a sorting game. Food from the Americas went left. Food that came on ships from Spain went on the right of her plate.
- S5725-2: [in a slow, deep voice] Corn, beans and squash grew here first, said Grandpa Joe, so they went left. Wheat and cows came on the ships, and the bread went right.
- S5725-3: [curious] Then Rhea picked up her taco. The tortilla was corn, so that part had to go left. The meat inside was beef, so it went right.
- S5725-4: [amused] She tried to pull the two apart, and beef slid down her wrist. The tortilla tore. The taco did not want a side.
- S5725-5: [pause] [thoughtful] Rhea held the torn taco over the very middle of her plate. [in a clear, quick voice] It does not go on a side, said Rhea. It is from both. It is a blend!
- S5725-6: [warmly] Grandpa Joe laughed so hard that he put down his fork.
- S5725-7: [delighted] Rhea made a new spot in the middle for blends. By the end of supper, it was the fullest part of the plate.
- S5725-8: [slowly, warmly] Corn and beef in one pot make a blended stew, from both! When two ways mix like that, it is called blending.

### Grandpa's depot (S5730, a-mission-becomes-the-alamo)

- S5730-1: [cheerful] On Saturday, Grandpa said they were going down to the depot. Apolline knew that a depot was a train station, and she loved trains.
- S5730-2: [puzzled] But Grandpa walked her straight to the town library, and there were no trains anywhere. [in a high, quick voice] This is not a depot, said Apolline. It is the library!
- S5730-3: [calmly] Grandpa only winked. So Apolline asked the woman at the desk where the depot was. [amused] The woman winked too and went on stamping books.
- S5730-4: [curious] Apolline looked around for herself. The books came back through a small window with brass bars. One long bench ran down the wall, and the clock was as big as a wagon wheel.
- S5730-5: [pause] [surprised] Outside the back window, two old rails lay shining in the grass. [in a high, quick voice] Trains stopped here once! said Apolline. It was a depot first, and the name stayed on.
- S5730-6: [warmly] Grandpa nodded. He had bought his first ticket at that little window when he was seven.
- S5730-7: [delighted] Apolline pushed her books through the brass bars, one by one. She pretended that each one was a ticket to somewhere far away.
- S5730-8: [slowly, warmly] One place can have many jobs. A name can tell a story.

### Three cookies (S5735, stephen-f-austin)

- S5735-1: [cheerful] Svea was new on the street. On Monday, Dad sat on the front step while she played. Her red ball rolled under Mrs. Robles's gate and stopped beside the roses.
- S5735-2: [in a clear, careful voice] May I please get my ball? asked Svea. [warmly] Mrs. Robles smiled at them both, answered in Spanish, and handed Svea a cookie over the gate.
- S5735-3: [amused] A cookie was nice, but it was not a ball. So Svea asked again, louder and slower, pointing with both hands. This time she got two cookies.
- S5735-4: [pause] [thoughtful] Svea ate them beside Dad and thought it over. [in a clear, careful voice] Louder is not working, said Svea to herself. She hears me fine. I need her words, not mine!
- S5735-5: [calmly] That night, she and Dad found the Spanish words for ball and please. Svea said them to her pillow until she fell asleep.
- S5735-6: [proud] On Tuesday, with Dad beside her, she asked a third time, in Mrs. Robles's own words. [delighted] Mrs. Robles clapped. Then she opened the gate wide.
- S5735-7: [warmly] Svea got her ball back at last. She got a third cookie too, and this one came with a hug.
- S5735-8: [slowly, warmly] Stephen F. Austin had to ask the leaders of Mexico. The leaders spoke Spanish. So what did he do? He learned Spanish!

### Front door only (S5740, texas-says-it-is-free)

- S5740-1: [cheerful] A little brown bird built a nest in the wreath on the back door. Only Bernadette had seen it.
- S5740-2: [calmly] Every time the door banged, the bird flew off in a fright. So Bernadette taped up a sign. Front door only, it said.
- S5740-3: [in a loud, lazy voice] Says who? asked her brother Max, and he banged right through. [calmly] Dad thought it was a game and came in backward with the groceries.
- S5740-4: [amused] So she made a second sign. Front door only, it said, and I mean it, signed Bernadette. [in a loud, lazy voice] You are not the boss, said Max. [a door banging] Bang!
- S5740-5: [pause] [thoughtful] Bernadette watched the little bird flutter back to its nest. [in a quiet, steady voice] They do not know what I know, said Bernadette. My sign says what I want, and it never says why!
- S5740-6: [calmly] She wrote one more line. Because a bird has a nest in the wreath.
- S5740-7: [delighted] After that, nobody touched the back door for three whole weeks. Max walked the long way around, and Dad even whispered when he passed it.
- S5740-8: [slowly, warmly] A good declaration says what you want, and it says why. If you say why, other people can understand you.

### Stuck in the sweater (S5745, travis-at-the-alamo)

- S5745-1: [proudly] Safiya did everything by herself. She tied her own shoes and never asked for help.
- S5745-2: [amused] One cold morning, she pulled on the sweater Grandma had knitted. Her head went in. It would not come out, and her arms stuck straight up like two chimneys.
- S5745-3: [calmly] She wiggled, and she hopped, and she bumped right into the laundry basket. The sweater held on. [glum] Asking for help felt like giving up.
- S5745-4: [pause] [thoughtful] Safiya stood still inside the dark blue wool. [in a small, muffled voice] Asking is not giving up, said Safiya. It is one more thing to try, and I know just what to tell them!
- S5745-5: [in a small, muffled voice] I am upstairs in my room! called Safiya. I am stuck in my sweater, and I need somebody to pull!
- S5745-6: [footsteps running up stairs] [calmly] Her big brother Hisham ran up the stairs. He pulled once, and out popped Safiya, with braids like a dandelion.
- S5745-7: [delighted] The next day, a shout came from outside. [in a loud, cheerful voice] I am on the back porch! called Hisham. My foot is stuck in my boot, and I need a pull! [warmly] Safiya came running.
- S5745-8: [slowly, warmly] A good message for help tells where you are, what is wrong and what you need. Asking for help is not giving up. It can be very brave.

### Four boots by the door (S6120, this-that-these-those)

- S6120-1: [rain drumming on a roof] [cheerful] Rain drummed on the roof. Makena sat on the bottom stair with one sock on. Four boots stood by the door, way down the hall.
- S6120-2: [in a clear, bossy voice] Bring me those boots, please! she called. [calmly] Her little brother Jomo trotted off. [amused] He came back with two big green boots, and both were Dad's.
- S6120-3: [in a clear, bossy voice] Not those boots, said Makena. Those boots! [calmly] She pointed so hard that her arm shook. [amused] Jomo looked along her finger, and he brought her the umbrella.
- S6120-4: [pause] [calmly] Makena hopped down the hall on her sock foot, thump, thump, thump. She put one hand on each small red boot. [in a clear, bossy voice, delighted] These boots! said Makena. From far away I can only point, but up close I can touch them!
- S6120-5: [calmly] By now, Jomo sat on the bottom stair. He pointed down the hall at her. [in a small, high voice] Those boots? he asked.
- S6120-6: [warmly] Makena laughed. [in a clear, bossy voice, delighted] They are these boots to me and those boots to you, said Makena. They are the same boots, and we are both right!
- S6120-7: [slowly, warmly] These is for more than one, and near. Those is for more than one, and far. When you move, the word can change.

### A bump in the blue book (S6125, he-runs-we-run)

- S6125-1: [cheerful] Grandpa's rowboat had a little blue book. Every day, somebody wrote one line in it.
- S6125-2: [calmly] Rahel read the old lines, and every one started the same way. [slowly] Grandpa rows on Monday, said one. Grandpa rows on Tuesday, said the next. [glum] Grandpa always rowed, and Rahel sat in the back in her life vest and watched the ducks.
- S6125-3: [delighted] But on Wednesday, Grandpa handed her an oar. [oars splashing in water] They pulled together, splash, splash, all the way to the lily pads. [calmly] Then Rahel got the pencil.
- S6125-4: [carefully] She wrote, We rows on Wednesday. [puzzled] She read it out loud, and it bumped like a boat on a rock. She read it louder, and it still bumped!
- S6125-5: [pause] [thoughtful] Rahel tapped the pencil on her chin. [in a quick, bright voice, slowly] Grandpa is just one, so he rows, said Rahel. But we are two. [in a quick, bright voice, delighted] We row, and that s has to come right off!
- S6125-6: [calmly] She rubbed it out. [in a slow, rumbly voice] Where did that s go? asked Grandpa. [in a quick, bright voice] I am saving it, said Rahel. Tomorrow I will write, Grandpa naps on Thursday.
- S6125-7: [slowly, warmly] He, she and it want that s. I, you, we and they go without it.

### The snail and the juice cups (S6130, a-few-more-little-words)

- S6130-1: [gently] Lerato found a snail on the garden path. It was small and slow, and the path was hot.
- S6130-2: [in a sweet, eager voice] I will carry you to the shade, said Lerato. [calmly] She ran inside to her big brother Dayo, who was stacking the yellow paper cups for juice. [in a sweet, eager voice] A cup of juice, please! she said.
- S6130-3: [calmly] Dayo gave her a cup of juice, full to the top. There was no room in it for a snail. [amused] So Lerato drank the juice.
- S6130-4: [in a sweet, eager voice] A cup of juice, please! she said again. [amused] Here came one more full cup. Lerato drank that one, too, and her tummy sloshed.
- S6130-5: [pause] [thoughtful] Lerato sat down on the back step, as full as a jug. [in a sweet, eager voice, slowly] Of tells what is in it, said Lerato, and I do not want juice in it. [in a sweet, eager voice, delighted] I want a cup for my snail!
- S6130-6: [warmly] Dayo laughed and gave her an empty cup. Out ran Lerato. In went the snail, and it rode to the shade. [in a sweet, eager voice, giggling] Now it is a cup of snail! said Lerato, and she went in to wash her hands.
- S6130-7: [slowly, warmly] Of tells what is in it. For tells who gets something. One little word can change the cup!

### Water the spout (S6135, three-at-the-start)

- S6135-1: [cheerful] A note was stuck on the fridge door. It was for Leander, and it was from Grandma. She had gone to the shop, and Dad was out in the yard.
- S6135-2: [quickly] He read it fast, on his way to the yard. Please water the spout, it said. [puzzled] The spout? [calmly] Well, Grandma always knew best about growing things, so off he went.
- S6135-3: [amused] Leander found the teapot, and he poured a whole cup of water over its spout. He waited. [water dripping onto a floor] The spout did not grow one bit, and the table got wet.
- S6135-4: [pause] [thoughtful] He went back to the note and put his finger under the word. [in a light, husky voice, slowly] Sss, puh, rrr, said Leander, as slowly as a snail. [in a light, husky voice, delighted] I skipped a sound, and it says sprout!
- S6135-5: [gently] On the windowsill sat a paper cup of soil. One tiny green sprout bent over in it, as thirsty as could be.
- S6135-6: [warmly] Leander gave it a little water. Then he took a pencil and wrote back on the note. [in a light, husky voice] I did. The teapot got some, too.
- S6135-7: [slowly, warmly] Some words start with three letters in a row. Say every sound, or the word changes.

### The pile behind the barn (S6140, care-for-the-land-k)

- S6140-1: [cheerful] In the fall, Efua raked old leaves into a pile behind Nana's barn. Nana added manure. [amused] Phew!
- S6140-2: [in a small, firm voice, puzzled] Why do we keep a pile of trash? asked Efua. [calmly] Nana only smiled. [in a low, kind voice] Keep it a little wet, she said, and help me turn it over.
- S6140-3: [calmly] So Efua did. She sprinkled it, and they turned it with the big fork. [glum] It still looked like trash, and it still smelled.
- S6140-4: [surprised] In spring, she went to turn it again. The leaves were gone! Had the wind blown them away? She dug in with her glove to look.
- S6140-5: [pause] [curious] The pile was dark and crumbly now, and it smelled like the woods. [in a small, firm voice, delighted] Nobody took the leaves, said Efua. They changed, and this is compost!
- S6140-6: [warmly] They spread it on the bean field, and it fed the soil. Efua washed her hands with soap and water. By summer, the beans were taller than her boots.
- S6140-7: [slowly, warmly] Compost is old leaves turned dark and crumbly. It feeds the soil, so old leaves help new plants grow.

### The barn on the map (S6145, a-map-of-long-ago)

- S6145-1: [cheerful] Kaito found a map in the kitchen drawer. It showed his own town, with a tiny picture of a barn beside the brook.
- S6145-2: [excited] A barn! Kaito and his aunt put on their shoes and went straight out to see it. They followed the map down the street, step by step.
- S6145-3: [puzzled] But where the barn should be, there was a bus stop. Where the field should be, there was a shoe shop. [in a bright, sure voice, crossly] This map is all wrong! said Kaito.
- S6145-4: [pause] [water trickling over stones] [curious] Then he heard water. There was the brook, right where the map put it. Behind it stood the hill, just as high as ever.
- S6145-5: [thoughtful] Kaito looked at the top of the map, at the words he had skipped. His aunt read them out for him. [in a soft, even voice, slowly] Our town long ago, they said.
- S6145-6: [in a bright, sure voice, delighted] It is not wrong, said Kaito, and he hugged the map. [in a bright, sure voice, delighted] It is old! The barn is gone, but the brook and the hill are still here.
- S6145-7: [slowly, warmly] A title tells what the whole map shows. And a map can show a place the way it was long ago.

### The glitter (S1226, washing-hands)

- S1226-1: [water running] Mia had gold glitter on both hands from art class. She rinsed them with water, and some of the glitter stayed.
- S1226-2: [puzzled] Rinsing was not enough, because the glitter hid between her fingers and under her nails.
- S1226-3: [scrubbing, counting] So she used soap and counted to twenty. She scrubbed her palms, the backs of her hands, between the fingers and under the nails. [pleased] Then it was gone.
- S1226-4: [gently] Germs are like glitter, said the school nurse, who was washing her hands at the next sink. You cannot see them, but they hide in the same kinds of places.
- S1226-5: [steady] Mia washed before lunch and after the bathroom, with soap, a count to twenty and a rinse.
- S1226-6: [humming a tune] Some days she sang a song as long as a count to twenty. When the song was done, her hands were clean.
- S1226-7: [slowly, warmly] Wash with soap before eating and after the bathroom. Count to twenty.

### The fence of teeth (S1229, brushing-teeth)

- S1229-1: [quick brushing] Leo brushed fast, front teeth only, and he was done in ten seconds. Then he ran off to play.
- S1229-2: His dentist looked in his mouth. [playful, mock-serious] The back pickets are unpainted, she said, on every side.
- S1229-3: [explaining] Teeth are like a fence, she said, and every picket needs paint on three sides. The front is by the lips, and the back is by the tongue. The third side is where we chew.
- S1229-4: [explaining] It takes two minutes, she said, about as long as one song. [slowly, counting] Front, back and chewing side, said Leo.
- S1229-5: [a timer ticking] Leo set a timer, and two minutes felt long. But he brushed every tooth on all three sides, the front, the back and the chewing side.
- S1229-6: He did it morning and night, two times a day. When his dentist looked again, [proud] every picket was painted.
- S1229-7: [slowly, warmly] Brush two times a day for two minutes. Brush the fronts, the backs and the chewing sides of every tooth.

### The phone and the boy (S1232, sleep-k)

- S1232-1: [a quiet night] Dad's phone charged all night on the kitchen counter, plugged in and quiet. Upstairs, Sam stayed up, playing, then reading, then just looking at the ceiling.
- S1232-2: In the morning the phone was at a hundred. Sam was at about fifty, and grumpy, [yawning] and he yawned all through breakfast.
- S1232-3: [gently] Kids need ten to twelve hours of sleep to fill up, and Sam had gotten six. His battery was low.
- S1232-4: That night Sam went to bed earlier, with the same quiet steps in the same order. [softly] A bath, a book, and lights out.
- S1232-5: He slept ten hours, and in the morning he bounced out of bed. [energetic] A hundred percent!
- S1232-6: [warmly] The phone charges every night, and so does a boy. After that, Sam plugged himself in on time.
- S1232-7: [slowly, warmly] Ten to twelve hours of sleep. The same quiet routine each night.

### The rainbow plate (S1235, my-plate)

- S1235-1: [playful] Ana's plate was all one color, beige. Bread, crackers and more bread, and she ate it all.
- S1235-2: Her tummy was full. [gently] But a plate of one color is missing a lot, said Mom, and she had an idea for supper.
- S1235-3: That night they made a new plate, with red tomatoes, orange carrots, green peas and purple plums. [delighted] It was a rainbow.
- S1235-4: [steady] Bread and chicken went on too, and a glass of water sat beside the plate. [gently] One food group is still missing, said Mom. [curious] Ana looked hard at her plate. [in a small, bright voice] Nothing here is dairy, she said, and she fetched the yogurt.
- S1235-5: [crunching] Ana ate the rainbow, crunch and pop and sweet. Every color brought something her body could use.
- S1235-6: Every day after that, Ana looked at her plate to see if there was a rainbow. If there was not, [playful] she asked for one.
- S1235-7: [slowly, warmly] Eat a lot of vegetables and fruits, and pick many colors. Drink water every day.

### The clock in the song (S1250, the-steady-beat)

- S1250-1: [a clock ticking] Tick, tick, tick. The clock on the wall kept time, and Mia tapped along on her knees. Then the music teacher played a song and told her to keep tapping.
- S1250-2: [confused] The song had lots of notes, fast ones and slow ones. Mia did not know where to tap.
- S1250-3: [gently] Listen under the notes, said the teacher. There is a pulse down there, even, like the clock.
- S1250-4: Mia listened, and there it was. [steady tapping] Tap, tap, tap, steady, under it all. The beat.
- S1250-5: [delighted] She found it and tapped it. The notes danced on top while the beat stayed steady underneath.
- S1250-6: The song had a clock inside it. [a radio playing, tapping along] Mia tapped the beat to the radio all the way home.
- S1250-7: [slowly, warmly] The beat is the even pulse under a song, like a clock.

### Bird high, cow low (S1253, high-and-low)

- S1253-1: [a bird tweeting, a cow mooing] The bird sang, tweet, and the cow mooed, moo. Kai said they were the same sound, but his sister said one was high and one was low.
- S1253-2: [puzzled] What did high and low mean for a sound? A sound was not up or down, and Kai did not get it.
- S1253-3: [piano notes climbing] Inside, on the piano, Kai walked his fingers to the right. The notes climbed higher and higher, toward the bird.
- S1253-4: [piano notes sinking] Then he walked his fingers to the left, and the notes sank lower and lower, toward the cow.
- S1253-5: [understanding] High and low is pitch. The bird was high and the cow was low, and Kai could hear it now.
- S1253-6: He played a bird way up on the right, and then a cow way down on the left. [laughing] His sister laughed.
- S1253-7: [slowly, warmly] High and low is pitch. On a piano, right is higher.

### The drum and the lullaby (S1256, loud-and-soft)

- S1256-1: Ana stood on the sidewalk with her mom. The parade drum was so loud that Ana covered her ears. [a loud parade drum] Boom! Boom! [very softly] That night her mom sang a lullaby so soft that Ana could barely hear it.
- S1256-2: [curious] Why not sing loud too? Ana asked. Mom smiled and said that loud and soft are for different jobs.
- S1256-3: [bold] The drum had to reach the whole street, everyone at once, so it was loud.
- S1256-4: [softly] The lullaby had to reach one sleepy girl, just Ana, so it was soft.
- S1256-5: [explaining] A song can grow louder or fade away, and that is called dynamics. Loud, soft, and all the steps between.
- S1256-6: [whispering] Ana sang to her doll, soft as a whisper. [a pot lid banging] Then she marched with a pot lid, loud as a drum. Both were right.
- S1256-7: [slowly, warmly] Loud and soft is dynamics. A song can grow louder or fade.

### The race song at bedtime (S5615, fast-and-slow)

- S5615-1: [gently] The baby would not sleep. Mom rocked her and rocked her, and her eyes stayed as round as two moons. [in a quick, sunny voice] Let me try, said Anwar.
- S5615-2: [calmly] Mom laid her on a blanket on the rug. [cheerfully] Anwar hummed the best song he knew, the fast one from the big race at school. [surprised] The baby kicked both feet, as if she were running it herself.
- S5615-3: [in a quick, sunny voice] It must be too loud, said Anwar. [softly] So he hummed the race song again, as softly as he could. The baby kicked just as fast.
- S5615-4: [thoughtful] Anwar watched her little feet go quick, quick, quick, right on his beat. [pause] [in a quick, sunny voice] Soft is not slow, said Anwar. My song is still allegro, so her feet want to run!
- S5615-5: [calmly] So he kept the same tune and let its beat go like the steps of a turtle. [in a quick, sunny voice] This one is largo, whispered Anwar, and he hummed on.
- S5615-6: [softly] The little feet slowed down. One kick came, and after a long wait, half a kick. The baby yawned, and her eyes closed. [in a low, kind voice] Hum it for me next, whispered Mom.
- S5615-7: [slowly, warmly] A song for a race wants allegro, and a song for rocking a baby wants largo. The song needs what it needs.

### Not our knock (S5620, read-a-rhythm)

- S5620-1: [cheerfully] The doorbell was broken, so Neela made up a family knock. Knock, quick quick, hush, knock. [calmly] She drew it on a card for her big brother, Sunil, with a mark for every sound.
- S5620-2: [knocking on a wooden door] After school, somebody knocked. Knock, quick quick, knock. [in a warm, crackly voice] That is not our knock, called Grandma, and she stayed in her chair.
- S5620-3: [in a deep, grumpy voice] It is only me, called Sunil. I knocked just what the card says! [calmly] He knocked it again, harder, and it was still wrong.
- S5620-4: [thoughtful] Neela knocked the real one softly on the table. Knock, quick quick, and her hand waited in the air for one beat. [pause] [in a clear, quick voice] My hand waits there, said Neela, and I never drew the wait!
- S5620-5: [calmly] Neela let Sunil in and took back the card. [in a clear, quick voice] This squiggle means no sound for one beat, said Neela, and she drew it in.
- S5620-6: [cheerfully] Sunil went back out and tried again. Knock, quick quick, hush, knock. [in a warm, crackly voice] Now that is our knock, said Grandma, and she opened the door with a bow.
- S5620-7: [slowly, warmly] A quarter rest means no sound for one beat. Your hands stay still, and the beat goes on in your head.

### A box and two spoons (S5625, make-a-rhythm)

- S5625-1: [warmly] Cousin Josette was going to sing for Grandpa after supper, and she was shy. [cheerfully] Marcel found a big box and two wooden spoons to be her drum.
- S5625-2: [softly] Josette began to sing in a small voice. [lively] Marcel played something new on every line, a rumble, a gallop and a great big crash.
- S5625-3: [gently] Josette stopped in the middle, because she could not tell where the song was. [in a husky, eager voice] I will make it fancier, said Marcel. [calmly] That only made her stop sooner.
- S5625-4: [thoughtful] Marcel set the spoons down. Every time he changed the drum, Josette had to stop and listen for it. [pause] [in a husky, eager voice] You need a drum that you know already, said Marcel.
- S5625-5: [calmly] So he picked one short pattern. Tap, quick quick, tap, and a rest. [in a husky, eager voice] I will play this over and over, said Marcel, and it will never change.
- S5625-6: [warmly] After supper, Josette sang her whole song on top of that little pattern and never stopped once. [amused] By the last line, Grandpa was tapping it too, with his fork on his plate.
- S5625-7: [slowly, warmly] Take a short pattern and play it over and over. That is called an ostinato, and it can go along under a song.

### Whose call is that? (S5630, three-note-tunes)

- S5630-1: [cheerfully] Domino the dog was at the far end of Grandma's long yard, nose deep in a bush. Dad called her name in his singing way, and she came at a run.
- S5630-2: [in a bright, bold voice] My turn, said Kalani. [calmly] She waited until Domino had wandered off again and shouted the name, all on one note. Domino lifted one ear and went on sniffing.
- S5630-3: [loudly] Kalani shouted louder. [amused] A bird flew out of the bush, and Domino did not even turn around.
- S5630-4: [thoughtful] So Kalani listened hard while Dad called again. His call started high and went lower. [pause] [in a bright, bold voice] Your call is a tune, said Kalani. It goes so, mi!
- S5630-5: [calmly] Kalani sang the name just that way, so, mi. Domino came racing up the yard and ran straight past her to Dad. [in a deep, easy voice] She thinks that tune is mine, said Dad, and he laughed.
- S5630-6: [in a bright, bold voice] I need a tune of my own, said Kalani, so I will put la in the middle. So, la, mi! [delighted] Domino stopped between the two of them, looked at each one, and trotted over to Kalani.
- S5630-7: [slowly, warmly] So, mi and la. Three notes are plenty for a tune!

### The song nobody could catch (S5635, same-part-new-part)

- S5635-1: [cheerfully] Luna made up a walking song on the way home from the bus stop. She held Grandma's hand and sang a new part at every tree.
- S5635-2: [in a warm, slow voice] Let me sing too, said Grandma. [calmly] She tried the mailbox part, but Luna was already singing about a snail.
- S5635-3: [in a high, lively voice] I will give you more parts, said Luna. [amused] She sang about a puddle, a fence and a yellow truck. Grandma hummed and gave up.
- S5635-4: [calmly] At the corner, Luna ran out of new things. So she sang her first part again, the one about her shoes. [surprised] Grandma sang every word of it, right on the beat.
- S5635-5: [pause] [in a high, lively voice] You could sing that one because it came back, said Luna, and you knew it already!
- S5635-6: [cheerfully] So Luna made a plan for the last block. She sang the shoe part, a new part about a cat, and the shoe part again. [in a high, lively voice] My song went out, and it came home, said Luna. [warmly] Grandma sang along both times, and so did a man watering his roses.
- S5635-7: [slowly, warmly] Why does a song come back to a part? You know it already, so you can sing along. And a new part is a surprise!

### Guess who is on the phone (S5640, voices-young-and-grown)

- S5640-1: [cheerfully] Odell called Grandma's house, with Dad beside him on the couch. Somebody said hello in a high, light voice.
- S5640-2: [in a slow, sure voice] I know who you are, said Odell. A high voice is a child, so you are my cousin Chayo! [amused] The voice laughed and told him to guess again.
- S5640-3: [calmly] Odell asked the voice to sing, and it sang a bit of a song, way up high. [in a slow, sure voice] Now I am sure that you are Chayo, said Odell. [calmly] The voice said that he was wrong again.
- S5640-4: [calmly] Next the voice said that it had just driven home from work, and that its feet hurt. [pause] [in a slow, sure voice] Chayo cannot drive, said Odell. A grown-up can have a high voice too. You are Aunt Senna!
- S5640-5: [warmly] Odell was right at last. Soon a new voice came on the phone, low and rumbly.
- S5640-6: [thoughtful] Odell did not guess this time. He asked what the voice had done that day. It said that its first tooth had fallen out at lunch. [in a slow, sure voice] That is a real clue, said Odell. [delighted] Hello, Chayo!
- S5640-7: [slowly, warmly] You can't be sure, because a grown-up can sing high too. Listen to what the voice tells you.

### The shiny shelf (S5645, instrument-families)

- S5645-1: [cheerfully] Uncle Tavo played in a band, and his music room was a mess. Lilia sorted it. [proudly] She put the trumpet, the flute and the saxophone on one shelf, because all three were shiny metal.
- S5645-2: [calmly] The clarinet was black wood. It sat alone on the shelf below. [in a small, firm voice] Metal goes with metal, said Lilia, and wood goes with wood.
- S5645-3: [calmly] Uncle Tavo picked up the trumpet, pressed his lips together and made them buzz. [softly] Next he lifted the flute, and Lilia watched his mouth closely.
- S5645-4: [surprised] There was no buzz at all. He only blew across a little hole. [in a deep, friendly voice] The saxophone has a reed that shakes, said Uncle Tavo, the same as my clarinet.
- S5645-5: [pause] [in a small, firm voice] So the flute is no sister of the trumpet, said Lilia. It is not what they are made of. It is how the sound is made!
- S5645-6: [cheerfully] Lilia moved the flute and the saxophone down beside the clarinet. Then she blew across the top of her water bottle, and it went hoo. [amused] The bottle went on that shelf too.
- S5645-7: [slowly, warmly] The family comes from how the sound is made, and not from what the thing is made of.

### The tarp that only wiggled (S5650, songs-people-share)

- S5650-1: [cheerfully] The whole family raked leaves onto a big blue tarp. [calmly] Now the heap had to go to the gate, and it was as heavy as a sleeping cow.
- S5650-2: [calmly] Dad took one corner and Grandma another, and Manuela and her brother Memo took the last two. Each of them pulled at a different time, so the tarp only wiggled.
- S5650-3: [in a deep, cheerful voice] Pull harder, said Dad. [amused] They all pulled harder, each in a different moment, and the tarp wiggled harder. The cat climbed up on the leaves to watch.
- S5650-4: [thoughtful] Manuela let go and looked at Grandma, who had hummed all morning. Her rake had kept time with her song. [pause] [in a clear, strong voice] We need a pulling song, said Manuela, so we all pull at the same time!
- S5650-5: [calmly] Manuela made one up on the spot. [in a clear, strong voice] Leaves to the gate, hey! sang Manuela. Leaves to the gate, hey!
- S5650-6: [delighted] Everybody leaned back and pulled hard on every hey. The tarp slid over the grass like a sled, with the cat riding on top like a queen. [in a deep, cheerful voice] Sing that again next week, said Dad.
- S5650-7: [slowly, warmly] Some songs are for work. One sings, and everybody pulls at the same time.

### It was nice (S5655, listen-and-answer)

- S5655-1: [calmly] Nasser's big sister, Rima, had a cello and a concert on Friday. She played her piece while Nasser built a tower of blocks. [in a quick, light voice] How was that? asked Rima.
- S5655-2: [in a soft, slow voice] It was nice, said Nasser, and he put a red block on top. [calmly] Rima played it again in a new way and asked again. Nasser said that it was nice.
- S5655-3: [amused] Rima lifted her bow, and before she played one note, Nasser said it a third time. [in a quick, light voice] I have not even started, said Rima. Nice is kind, but it tells me nothing!
- S5655-4: [calmly] Nasser's ears went hot. He left his blocks, sat on the rug and shut his eyes. [softly] This time he let the music in.
- S5655-5: [pause] [in a soft, slow voice] It got louder at the end, said Nasser. It got slower too, like somebody walking up a hill.
- S5655-6: [surprised] Rima stared at him. [in a quick, light voice] I wanted the end to be softer, said Rima. [warmly] She played it once more, and Nasser said that this time it got softer. Now she knew what to fix.
- S5655-7: [slowly, warmly] After the song, you can tell the player what you heard. Say that it got softer, or slower, or louder. Now the player knows that you really listened.

### The quiet tablet (S2702, tell-and-show)

- S2702-1: [curious] Nia got a tablet for her birthday, and it sat on the table doing nothing. The screen was dark and quiet, and she waited for it to start.
- S2702-2: [a big brother, helpful] It cannot start on its own, said her brother Sam. You have to tell it something first.
- S2702-3: So Nia tapped the screen with one finger. [a soft chime, a little tune] A picture of a cat lit up, and a small song played from the speaker. [a big brother, helpful] Your tap went in, said Sam, so the screen is an input.
- S2702-4: [a big brother, helpful] Then the picture and the song came out, he said, so now the screen is an output. The speaker is one too. [drum beats] Nia tapped a drum picture next, and the tablet played a drum. She tapped it again and again [giggles] and laughed every time.
- S2702-5: [keys clicking] Then Sam showed her the keyboard, and she typed her name one letter at a time. Each letter she pressed showed up on the screen, big and blue.
- S2702-6: [slowly, warmly] A tablet does not know what you want until you tell it. Something goes in, and something comes out.

### Shoes before socks (S2707, first-next-then-last)

- S2707-1: [hurried] Leo was in a hurry to get to the park. He grabbed his shoes and pushed his feet in, and then he reached for his socks.
- S2707-2: The socks would not go on over the shoes. He pulled and pulled, [a rip] and one sock ripped. [grumpy] Leo sat down on the floor and frowned.
- S2707-3: His dad came in and looked at the shoes. [gently, amused] You did the steps, he said, but not in order. Socks first, then shoes.
- S2707-4: Leo took the shoes off and started again. [brisk, counting steps] First socks. Next shoes. Then his coat, and last, out the door. It took one minute.
- S2707-5: [birds in a park] At the park he made a sandwich with his dad. First bread, next jam, then close it, last a bite. [pleased] It tasted better in order too.
- S2707-6: [slowly, warmly] Steps in order have a name. They are called an algorithm. Socks come first, because the sock goes on under the shoe.

### Clap four times (S2712, do-it-again)

- S2712-1: Miss Ada wrote a dance for the class robot on the board. [clapping] Clap. Clap. Clap. Clap. Turn. She wrote it in big letters, and it filled the whole board.
- S2712-2: Priya raised her hand. [eager] There is a pattern, she said. Clap comes four times, and then one turn.
- S2712-3: [a board being wiped] Miss Ada smiled and wiped the board clean. She wrote two short lines instead, clap four times and then turn. A loop, she said, does the same step again and again.
- S2712-4: [a robot whirring, four claps] The robot read the two lines and clapped four times. It turned, [children cheering] and the class cheered, because the dance was exactly the same.
- S2712-5: [excited] Then the class wrote a bigger dance with loops. Jump three times, spin two times and clap four times. It fit on one small card.
- S2712-6: [slowly, warmly] A pattern tells you what comes next. A loop says do it again, and says how many times.

### The secret word (S2717, safe-online-k)

- S2717-1: [proud] Omar got his very first account on the class computer, with a password all his own. It was a secret word, and it opened his page.
- S2717-2: A boy named Ben asked what the word was. [hesitant] Omar started to say it, and then he stopped. Only the grown-up who takes care of him and his teacher may know it.
- S2717-3: [friendly] It is a secret, Omar said. Ben shrugged, and they went to play instead.
- S2717-4: [a game chiming] Later a game asked Omar to type his address to win a prize. He knew that his address was private, so he stopped and told his teacher. [warmly] She said he did exactly the right thing.
- S2717-5: [a school bell ringing] When the bell rang, Omar logged off, so the next person could not get into his page. He felt like the keeper of a small key.
- S2717-6: [slowly, warmly] Keep your password secret. Keep private things private. Be kind, and tell a grown-up.

### One coin, two wants (S2770, wants-needs-and-choices)

- S2770-1: [a busy school fair] Rosa had one shiny coin for the school fair. She walked past the balloons, and then past the sparkly rings, and stopped.
- S2770-2: She wanted a balloon. She wanted a ring too. [torn] But the coin could buy only one thing.
- S2770-3: [gently] Her big brother Luis knelt down beside her. You have to choose, he said. When you pick one, you let the other go.
- S2770-4: Rosa held the coin for a long time. [decided] Then she chose the ring, because a balloon can pop and a ring can stay. She gave the coin to the man and slid the ring on her finger.
- S2770-5: At the gate she saw the balloons again, [wistful] and she felt a little sad. Luis said that was normal. Giving something up is part of choosing.
- S2770-6: [slowly, warmly] Needs come first, and wants wait. One coin, two wants. You pick one and let the other go.

### The dog walk (S2775, earning-income)

- S2775-1: [hopeful] Kofi wanted a kite, and kites cost coins. [a dog barking happily] Miss Ito next door had a dog named Pepper who needed a walk every day.
- S2775-2: [eager] My mom and I will walk Pepper, Kofi said. Miss Ito said yes, and she said the job had rules. Be on time, hold the leash tight, and bring Pepper home dry.
- S2775-3: Every day Kofi and his mom came at four. [a leash tugging] Every day Pepper pulled, and Kofi held on. [coins clinking] At the end of the week Miss Ito gave him five coins. That was income, money he had earned.
- S2775-4: On Sunday his aunt came to visit and gave him two coins in a card. Kofi put them in the jar too. [gently] But those were a gift, his aunt said. You did not work for them.
- S2775-5: [proud] By the end of the month the jar held enough for the kite. Kofi knew which coins he had earned and which had been given. Both bought the kite, but only one had been work. That night he set the table, and nobody paid him, though it was work, his mom said.
- S2775-6: [slowly, warmly] Money you earn by working is called income. A gift is given to you, and you do no work for it.

### Two coins a week (S2780, spending-and-saving)

- S2780-1: [longing] Amara wanted a red scooter. It cost more coins than she had ever seen in one place. So her mother gave her a jar and a plan.
- S2780-2: Every week Amara earned three coins for setting the table. [coins dropping into a jar] Two coins went in the jar, and one coin was hers to spend.
- S2780-3: The jar filled slowly. [slowly, counting] Two, then four, then six, then eight. Amara taped a picture of the scooter on the front, and the picture got closer every week.
- S2780-4: One day she took three coins out to buy a birthday card for her friend. [thoughtful] The jar went down, and then it went up again.
- S2780-5: By the end of the summer the jar was full. Amara spent it on the scooter. [a scooter rolling, joyful] She buckled on her helmet and rode it up and down the sidewalk until the sun went down.
- S2780-6: [slowly, warmly] Spending means using money now. Saving means keeping money for later.

### The sticker market (S2785, trading-and-markets)

- S2785-1: [classroom buzz] On Friday the class had a trading day. Diego brought stickers, Lena brought seashells, and Sam brought tiny toy cars.
- S2785-2: A trade is a swap, Miss Ray said. You give something to get something in return. [pleased] Diego gave Lena two stickers and got one striped seashell.
- S2785-3: Then Sam wanted a sticker, but Diego did not want a car. [stuck] They had nothing to swap. [explaining] That is why people use money, Miss Ray said. Everyone takes money.
- S2785-4: [a shop bell] After lunch the class went to the school store. A store is a market, said Miss Ray, a place where people buy and sell. A pencil cost two coins, and a jump rope cost four. Diego had three coins in his pocket.
- S2785-5: He could buy the pencil and have one coin left, but he could not buy the jump rope yet. Not enough coins means save more, or choose something else. [content] Diego chose the pencil and kept saving.
- S2785-6: [slowly, warmly] A trade is a swap. A market is any place where people buy and sell. The price is the coins it takes.

### The orange that was not there (S2886, colors-patterns-and-balance)

- S2886-1: [disappointed] Nia wanted to paint a pumpkin, and there was no orange paint in the whole box. There was red, yellow and blue, and that was all.
- S2886-2: [calm, a little mysterious] Her art teacher did not look worried at all. He put a dab of red on the plate, and a dab of yellow beside it. Then he handed Nia the brush.
- S2886-3: [a brush swishing] Nia mixed them, round and round. The red and the yellow turned into orange, bright as a real pumpkin. [laughing] She laughed out loud. Two colors had made a third one.
- S2886-4: [excited] After that she could not stop. Blue and yellow made green for the stem. Red and blue made purple for the sky at night. Every mix was a small surprise.
- S2886-5: [playful] Beside the pumpkin she painted a red and yellow sun, warm as fire. Next she looked at her purple sky and her green stem. These are the cool ones, she said, like deep water and shade.
- S2886-6: [slowly, warmly] Painters start with red, yellow and blue. Mix two primary colors, and something new happens.

### The boat on the library wall (S2891, what-a-picture-says)

- S2891-1: [footsteps in a quiet hall] The class walked to the library to see the big picture on the wall. It showed a boat on a wide blue river, with a red sun going down.
- S2891-2: [curious] What does it show? asked Miss Lopez. A boat, said Omar, and Ana added the river, and Kofi added the red sun. All of them were right.
- S2891-3: How does it make you feel? she asked next. [calm] Omar said calm, because the water was so smooth and still. [softly] Ana said sad, because the boat was alone out there. Both of you are right, said Miss Lopez, and a picture can be two things at once.
- S2891-4: [wonder] On the walk back, Kofi began to see art all around him. On a cup in the coffee shop window. On a street sign with a painted bird. On a quilt hung over a fence.
- S2891-5: [warmly] People make art to show what they love, Miss Lopez said, and to make plain things beautiful. A cup does not need a bird on it. Someone wanted one there.
- S2891-6: [slowly, warmly] A picture has two questions for you. What does it show? How does it make me feel?

### The drum and the heartbeat (S2896, beat-and-sound)

- S2896-1: Ben put his hand on his chest the way the music teacher showed him. [a steady heartbeat] Thump. Thump. Thump. While he sat still, it kept the same steady pace.
- S2896-2: That is a steady beat, said the teacher. Music has one too. [a drum tapping a steady beat] She tapped a drum, tap, tap, tap, tap. [marching feet] The class marched around the rug in time.
- S2896-3: Then she asked Ben to clap his name. [clapping, quick, quick, slow] Ben-ja-min, three claps, short, short, long. That was rhythm, a pattern of long and short sounds. Ana's name had two claps, and Kofi's had two.
- S2896-4: [a flute, high and soft] The teacher played a bird song on the flute, high and soft. [a big drum, low and loud] Then she hit the big drum, low and loud. Fast and slow, loud and soft, high and low, she said. Listen for each one.
- S2896-5: [silence] When the song stopped, nobody moved. The quiet was part of the music too. [softly] Ben could still feel the beat in his chest, going on and on.
- S2896-6: [slowly, warmly] A steady beat keeps going the same, like a clock. Rhythm is the pattern of long and short sounds in a song.

### Five voices (S2901, voices-and-instruments)

- S2901-1: [playful] On Friday the music room had a game. Say hello five ways, said the teacher. Everyone said hello in a speaking voice first, all together.
- S2901-2: [singing] They sang it long, up and down. [whispering] After that they whispered it, so soft it was almost silence. [calling out] They called it too, as if across a big yard. Last, the teacher said, now say it with your inner voice.
- S2901-3: [silence, then warmly] Nobody made a sound. Every child said hello inside their own head, and every child smiled. Five voices, the teacher said, and you have them all.
- S2901-4: After the game she played sounds, and the class guessed with their eyes closed. [a guitar, a flute, a drum] A guitar has strings you pluck, and a flute sounds when you blow. A drum sounds when you hit it. Three families of instruments, and each one had its own sound.
- S2901-5: On Monday the children stood up in the big hall and sang their spring songs for the grown-ups. The grown-ups sat quietly, listened to every song, [applause] and clapped at the end. That, said the teacher, is what a good audience does.
- S2901-6: [slowly, warmly] You have five voices. Instruments come in families. When someone plays for you, be a good audience.

### What a fine lollipop (S5930, look-and-find)

- S5930-1: [calmly] Marius was drawing the big tree in the yard for his grandpa. [amused] His tree came out as a green ball on a brown stick.
- S5930-2: [in a deep, jolly voice] What a fine lollipop! said Grandpa. [calmly] Marius did not laugh. He drew it again, bigger and greener, and it was only a bigger lollipop.
- S5930-3: [grumpy] Marius pushed the paper away. [softly] One dry leaf had blown in under the door. He picked it up and held it to the lamp. [pause] [curious] Thin lines ran out from its middle, and each one split into smaller lines. Those split again.
- S5930-4: [calmly] Marius looked out the window. It was winter, so the real tree had no leaves, and he could see every branch. [in a small, eager voice] They split the same way! said Marius. One line turns into more lines.
- S5930-5: [determined] This time he used no green at all. He drew one thick line going up, and he split it in two. He split those lines again and again, to the edge of the page.
- S5930-6: [in a deep, jolly voice] Now that is our tree, said Grandpa, and he taped it to the wall. [in a small, eager voice] I only copied the leaf, said Marius.
- S5930-7: [slowly, warmly] Art is made of lines, and here they are on a leaf!

### What else is there? (S5935, make-a-design)

- S5935-1: [cheerful] The party was at four o'clock, and the long paper for the table was still plain. [calmly] Estelle had a sun stamp and a moon stamp for its border. Her cousin Kamil took the far end of the paper to help.
- S5935-2: [in a clear, quick voice] Just make yours like mine, said Estelle. [calmly] Kamil looked hard at her end, and then he stamped and stamped. [dismayed] Moon, moon, sun, moon, sun, sun, sun.
- S5935-3: [in a clear, quick voice] That is not like mine! said Estelle. [in a low, slow voice] It has suns and moons, said Kamil, so what else is there?
- S5935-4: [pause] [thoughtful] Estelle looked at her own end. She had never told him what else there was. [in a clear, quick voice, slowly] Mine has a rule, she said, and it is two suns, then one moon. Say it out loud while you stamp.
- S5935-5: [cheerful] They turned the paper over. Estelle stamped the first half, and Kamil went on from there. Sun, sun, moon, they sang, all the way down. [surprised] At the very end, one empty place was left.
- S5935-6: [in a low, slow voice] Two suns, then a hole, said Kamil. The moon goes there! [warmly] He pressed it down just as the doorbell rang.
- S5935-7: [slowly, warmly] Every border has a rule, and you can say it out loud.

### No art at our house (S5940, art-everywhere)

- S5940-1: [calmly] The art club had one job for the weekend. Find a piece of art at home.
- S5940-2: [determined] Georgina walked through every room and looked at every wall. [disappointed] She found a clock, a calendar and a hook for keys. Not one painting hung anywhere.
- S5940-3: [in a small, serious voice, sadly] We have no art, she told her dad at supper. [calmly] She reached for the bread, and her hand stopped in the air.
- S5940-4: [pause] [curious] The bread sat in a round basket. Somebody had coiled grass around and around and sewn it with tiny, even stitches. [in a small, serious voice, slowly] Somebody made this pretty on purpose, said Georgina. And it carries our bread! [in a big, easy voice] My grandmother made it, said Dad.
- S5940-5: [excited] After supper, Georgina looked again, and she looked lower than the walls this time. Her quilt was all squares and triangles. A clay jar with painted lines held the wooden spoons.
- S5940-6: [in a small, serious voice] We have lots of art, said Georgina. It is not on the walls, because it is busy working! [warmly] She drew the basket with the bread still in it.
- S5940-7: [slowly, warmly] A lot of art has a job. A basket is to carry things, and a quilt is to cover somebody in bed.

### The bus with square wheels (S5945, my-art-show)

- S5945-1: [cheerful] Grandma had hung a string in the hall with three clothespins on it. [in a soft, singing voice] It is your wall, Livia, she said. Pick three.
- S5945-2: [calmly] Livia opened her portfolio, the fat folder where she kept her art. She pulled out her three best pictures, a rocket, a cake and a tiger, and up they went.
- S5945-3: [in a low, flat voice] What is your wall about? asked her brother Gaspar. [uneasy] Livia frowned. A rocket, a cake and a tiger were about nothing at all.
- S5945-4: [pause] [thoughtful] So she spread the whole folder across the floor. Near the bottom was a bus with square wheels. Beside it lay a lumpy suitcase and a face with curly gray hair.
- S5945-5: [in a high, sure voice, excited] These go together! said Livia. Here are the bus, the suitcase and you, Grandma. It is the day you came to stay!
- S5945-6: [in a low, flat voice] The wheels are square, said Gaspar. [in a high, sure voice] I know, said Livia. I made that bus when I was five. [calmly] She hung all three anyway. [tender] Grandma looked at that wall for a long time, and then she wiped her glasses.
- S5945-7: [slowly, warmly] No picture has to be the best one. Pick the ones that share an idea.

### The stick (S3050, i-wonder)

- S3050-1: Noor found a stick at the park. [playful, a stick swishing] It was long and smooth and made a fine sword. [a big brother, sure of himself] Her brother Sami said a stick is not a toy. Toys come from a store.
- S3050-2: [curious] Noor asked him what he meant by toy. Sami thought hard and said a toy is a thing you play with. Noor held up the stick and said she was playing with it right now.
- S3050-3: [thoughtful] That is a wondering question, said their dad. Why the sky is blue is a finding question. You can look it up. What a toy is, you have to think about.
- S3050-4: Sami tried again. A toy is a thing you play with that came from a store, he said. [triumphant] But what about the box, said Noor. They played in a box all summer. Nobody bought it as a toy.
- S3050-5: [laughing] Sami laughed. But what about was a good test. Every time he said what a toy was, Noor found a hole. Long ago, their dad said, a man named Socrates asked questions all day. His student Plato wrote them down.
- S3050-6: [slowly, warmly] A finding question has an answer you can find. A wondering question you think about. And a stick can be a sword either way.

### The blue shirt reason (S3056, because-k)

- S3056-1: Omar wanted to go outside, and he said so at circle time. Why should we go out? asked Miss Ruth. [proud, a little silly] Because my shirt is blue, said Omar.
- S3056-2: [a class laughing] Everyone laughed, and Omar laughed too, because his shirt really was blue. But that was not a reason, since it was not about going outside at all.
- S3056-3: Try again, said Miss Ruth. Omar thought. [brightly] Because the sun is out, he said, and we can run. That is a reason, she said. It is about going outside, and it is true.
- S3056-4: [gently] Then Lila said we should all go out because she wanted to. Miss Ruth smiled and said that this was only a wish. It did not tell the others why they should go too. A reason has to be about the thing.
- S3056-5: Omar had one more reason, and he said it would not rain. [curious] How do you know? asked Miss Ruth. Omar did not know, so the whole class walked to the window and looked out at the day. [delighted] The sky was clear and blue, like a shirt.
- S3056-6: [slowly, warmly] A reason has to be about the thing, and it has to be true. When you do not know, go and look.

### A fish or a rabbit? (S3062, my-turn-your-turn)

- S3062-1: [warm] The class had a talking stick painted with stars. Whoever held the stick could talk, and everyone else listened, with their brains on the words.
- S3062-2: The question that day was what pet to get. Ben held the stick and said a fish, because a fish is quiet. [blurting out] Ava said a rabbit before the stick got to her, [softly] and Ben looked sad.
- S3062-3: Miss Ruth asked Ava to say Ben's idea back first. You think we should get a fish, because a fish is quiet, said Ava. [pleased] Yes, said Ben, that is it. Then Ava got the stick and said a rabbit is soft to hold.
- S3062-4: [thoughtful] Ben did not agree, but he did not say Ava was silly. He said he did not agree, because a rabbit can be shy. Ava thought about that. It was a good reason.
- S3062-5: When the stick came around again, Ava said she had changed her mind. A fish was better for a class, she said, and nobody said she lost. [warmly] Miss Ruth said it was brave, and the class got a fish.
- S3062-6: [slowly, warmly] One voice at a time. Say it back before you answer. And if a friend has a better reason, you can change your mind.

### Four cookies, two kids (S3068, fair-shares)

- S3068-1: Mia and her cousin Leo had four cookies on one plate. [cheeky] Leo took three, [indignant] and Mia said that was not fair, because two each is fair.
- S3068-2: Their grandma agreed. Equal shares, she said, the same for everyone. Leo gave one cookie back. [munching slowly] Then he ate his two very slowly, to make them last.
- S3068-3: [a thump and an ouch] Later Leo fell off the swing and hurt his knee. Grandma had one ice pack, and she gave it to Leo. [gently] Mia did not say that was unfair. Leo needed it, and she did not. That is fair too, by need.
- S3068-4: [a swing creaking] On the swing they took turns. Every turn was the same size, ten pushes each. Would you like it if it were you? asked Grandma. That is the test.
- S3068-5: At snack time there was one little cake left. Grandma gave Mia a butter knife, kept her own hand close, and said the cutter picks last. [carefully] Mia cut the cake with great care into two even pieces. [playful] Leo picked first, and it did not matter which piece he took.
- S3068-6: [slowly, warmly] Equal shares are fair. More for the one who needs it is fair too. And when you cut the cake, the cutter picks last.

### Five reporters (S3146, my-brain-and-senses)

- S3146-1: [warm, a grandma telling a secret] Leo's grandma said his brain was the boss of him. It had five reporters, she said. They tell the boss the news.
- S3146-2: Leo tried them. His nose reported cookies in the oven. [a doorbell ringing] His ears reported the doorbell. His eyes reported his uncle at the door with a big box.
- S3146-3: [a puppy yipping] Inside the box was a puppy. Leo's skin felt its soft fur, and his tongue tasted a cookie at the same time. Five reporters, all at once, said Grandma, [delighted] and the boss was very happy.
- S3146-4: [a puppy whining softly] That night the puppy whined in the dark, and Leo saw a shape by the door. [whispering, a little scared] A monster, said his brain. Still scared, Leo called Grandma. [relieved] She turned on the light, and it was the puppy's bed. The eyes reported a shape, she said. The brain guessed wrong.
- S3146-5: [yawning] Leo yawned. A tired brain guesses wrong more, said Grandma, and it gets grumpy too. A boy your age needs about ten to twelve hours of sleep. [softly] She tucked him in with the puppy nearby, and the boss went to sleep.
- S3146-6: [slowly, warmly] The senses tell, and the brain decides what the news means. In the dark, the brain can guess wrong. Sleep helps the boss get it right.

### A piece at a time (S3152, remember-it)

- S3152-1: [frustrated] Mina could not remember her phone number. Ten numbers is a lot. Her dad said the brain holds only a few new things at a time, so they made a goal. By Friday, she would know it.
- S3152-2: First, said Dad, look and listen. [a TV clicking off] He turned off the TV. If your eyes are on the TV, the number does not go in.
- S3152-3: [slowly, clearly] Then he broke the number into three small pieces and said the first piece slowly. Mina said it out loud, because saying it helps it stay.
- S3152-4: [steady, day by day] On Monday she learned the first piece. On Tuesday she said it again and learned the second. On Wednesday she added the third. A little every day, said Dad.
- S3152-5: [a little worried] On Thursday she forgot the middle piece, and Dad said that was normal. [reassuring] Forgetting just means say it again, so she said it three more times. Next she said it with her eyes closed, to be sure.
- S3152-6: [a phone ringing] On Friday Mina said all ten numbers to her grandma on the phone. Look and listen, say it again, a little every day. [proud] Her brain had kept it, and her goal was done.
- S3152-7: [slowly, warmly] A little every day helps. Forgetting just means say it again.

### The name of the feeling (S3158, my-feelings)

- S3158-1: Sam built a block tower as tall as his chest. [blocks crashing] His baby sister knocked it down. [upset] Sam felt hot all over and did not know what to do.
- S3158-2: His teacher, Miss Bell, had said every feeling has a name. Sam looked for the name and found it. [firmly] I am angry, he said out loud.
- S3158-3: Saying it made the feeling a little smaller. Then he did what Miss Bell had shown the class, [a slow breath in and out] breathing in slow and breathing out slow. Five times he did it, [calmer] and his hands stopped being tight.
- S3158-4: The feeling said the tower was ruined for good. [gently] But a feeling is not a fact. The blocks were fine. They were just on the floor.
- S3158-5: Sam told his dad about the hot feeling and the slow breaths. Dad said that was smart, not weak. Then they built the tower again, [a baby giggling] and this time the baby helped.
- S3158-6: [slowly, warmly] Every feeling has a name. Say the name, breathe slow, and then decide what to do.

### Hello, my name is (S3164, making-friends)

- S3164-1: [playground noise] Ana was new at school and did not know one name. [shy] At recess she stood by the fence and watched. Then she thought of what her mom had said.
- S3164-2: Say hello and your name, then ask what they like and ask to play. [brave] Ana walked up to a boy with a red ball and said her name. The boy, Kai, liked soccer, and asked if she wanted to play.
- S3164-3: They played all week. On Friday, another boy told Ana to skip the lunch line with him. That is mean to the kids waiting, [firm] so Ana said no. A good friend helps you be kind.
- S3164-4: On Monday Ana and Kai both wanted the ball, [two kids arguing] and they yelled. [calm] Then Ana used words. I felt sad when you grabbed the ball, and I want a turn. Kai listened. He gave her the ball.
- S3164-5: [warm] A girl named Rosa needed more time to find her words, and Kai waited for her every time. Everyone is different, said the teacher, and everyone gets respect. Kai, Ana decided, was a good friend.
- S3164-6: [slowly, warmly] Say hello and your name. Be kind, tell the truth, and take turns. When you fight, say what you feel and what you want.

### Get your coat (S3242, my-listening-body)

- S3242-1: [dreamy] Milo was thinking about lunch. His teacher said, get your coat and line up. [dreamy, sing-song] His ears heard her, but his brain was on lunch, and he got his hat.
- S3242-2: Miss Ruiz smiled and asked where his coat was. Milo did not know what she had said. So he asked her. [politely] Can you say it again, please?
- S3242-3: Miss Ruiz said it again, get your coat and line up. [focused] This time Milo turned toward her, and his brain stayed on the words. He got his coat.
- S3242-4: At recess Miss Ruiz asked, where did you play? On the slide, said Milo, and that answer fit, because it told a place. [laughing] Miss Ruiz laughed.
- S3242-5: That afternoon Miss Ruiz said, the blue hat is on a chair. Milo said it back, the blue hat is on a chair, and every part was just what he had heard. [slowly, warmly] His brain had been listening the whole time.
- S3242-6: [slowly, warmly] Listening is more than hearing. If you do not understand, ask.

### Cup, water, table (S3247, first-then-do)

- S3247-1: [snack time chatter] It was snack time, and Miss Ruiz gave Lena three steps. First, get a cup, and then fill it with water. Last, put it on the table where you sit.
- S3247-2: Lena said the steps back to her, [slowly] cup, water, table. Miss Ruiz nodded. The steps were in Lena's head now, in order.
- S3247-3: [water pouring] Lena got a cup and filled it with water. She carried it to the table and set it down. First things first, and last things last. [pleased] Nothing spilled.
- S3247-4: [confident] Then it was Lena's turn to give directions. She told Ben two steps. Before you roll the ball to me, get it. Now you say it, Ben.
- S3247-5: [mixed up, playful] Ben said, roll the ball and then get it. Lena fixed it for him. You heard roll first, she said, but before means the other step comes first. Get it first, and then roll it. [slowly, warmly] Ben said it right, [a ball rolling] and the ball rolled all the way to Lena.

### This is my dog (S3252, my-clear-voice)

- S3252-1: It was Theo's turn to tell. He held up his drawing of his dog [very quietly] and said, this is my dog. [gently] Nobody in the back could hear him.
- S3252-2: Miss Ruiz said, talk to the friend at the back. Theo looked at Priya in the back row and said it again, louder. [loud and clear] This is my dog.
- S3252-3: [clear, steady] Theo told the three parts. This is my dog. He is brown and he likes to dig. I like him because he is funny. Everyone could hear.
- S3252-4: [slowly, clearly] He talked slowly and said each word as clearly as he could. He said dig with its last sound, so nobody heard dip. Which dog is he? asked Priya. The brown one with one white ear, said Theo, and with both details she could pick him out.
- S3252-5: [warm] Theo held his drawing up for the digging part. Then he put it down and turned to his friends. [slowly, warmly] They were the ones he was talking to.
- S3252-6: [slowly, warmly] Talk to the friend at the back of the room, so that everyone can hear. And talk a little slower.

### The hand that waited (S3257, my-turn-and-kind-words)

- S3257-1: Ava wanted the red truck, but Ben had it. [a toy snatched, a child crying] Ava grabbed it, and Ben cried. Ava did not get the truck.
- S3257-2: Miss Ruiz sat with them and said, say it in words, Ava. Ava tried. [politely] I want a turn with the truck, please. Ben said, okay, when I am done.
- S3257-3: [a quiet circle] At circle time, one person talked at a time. In Ava's class, a hand up asks for a turn, so Ava put her hand up and waited. Two friends went first. Then Ava hooked her words on to what her friend had just said, and everyone listened.
- S3257-4: A new boy came to class after lunch, and Ava walked over to him. [friendly] Hello, my name is Ava. The new boy said, my name is Sam. Now they knew each other.
- S3257-5: At the end of the day, Ben brought Ava the red truck. [grateful] Thank you, Ava said. [slowly, warmly] Asking in words had worked better than grabbing.
- S3257-6: [slowly, warmly] Listen to what your friend just said, and hook your words on to it. Say what you need, and people can help.

### Lunch from the garden (S3334, plants-we-eat-k)

- S3334-1: [birds in a garden] Rosa helped her grandpa pick lunch from the garden. [a carrot popping out of the soil] First she pulled a carrot out of the dirt. It was orange and long, because a carrot is a root that grows under the ground.
- S3334-2: [leaves rustling] Next they picked lettuce. Grandpa said lettuce is leaves. Rosa tore off the big green leaves and left the small ones to grow.
- S3334-3: [curious] The broccoli looked like a tiny green tree. Grandpa showed her the bumps on top. Each bump was a flower bud that had not opened yet.
- S3334-4: Rosa picked a red tomato, and Grandpa cut it in half. [amazed] Inside were lots of little seeds. A tomato is a fruit, he said, and each seed could grow a new tomato plant.
- S3334-5: They made a big salad with a root, leaves, flower buds and a fruit. Rosa ate every bit of it. [happy] Then she asked Grandpa for one more root, please, an orange one.
- S3334-6: [slowly, warmly] A plant has roots, a stem, leaves, flower buds, fruits and seeds, and we eat every one of those parts.

### Every single row (S3339, seed-to-plant-k)

- S3339-1: [warmly] Edwina loved to help on her aunt's farm, and watering was the best job of all. [proud] So she filled the can and watered every single row.
- S3339-2: [gently] Her aunt stopped her at the beans. [in a low, kind voice] Look down first, she said. [calmly] The soil there was dark and wet already, and the beans did not need a drink.
- S3339-3: [puzzled] But a job was a job! How could Edwina know what each row needed? [in a low, kind voice] Walk along the row and look, said her aunt. The row will show you.
- S3339-4: [pause] [curious] So Edwina walked along the corn and looked. The soil was dry and cracked. [in a small, bright voice] This row needs water, she said, and she poured.
- S3339-5: [calmly] The carrots had weeds all around them, so she and her aunt pulled the weeds out. Then she came to the lettuce. [surprised] Something had left bites in the leaves, and little footprints too.
- S3339-6: [in a small, bright voice] A rabbit! said Edwina. This row does not need water at all. It needs a fence! [delighted] Her aunt laughed, and they put one up together before supper.
- S3339-7: [slowly, warmly] A farmer walks along the row and looks. Which job does this row need?

### The red barn (S3344, farm-animals-k)

- S3344-1: [a sheep bleating] Maya wore her red wool mittens to the farm with the big red barn. Grandpa walked beside her. [curious] By the gate stood a sheep, and its wool was as thick as a cloud.
- S3344-2: [in a small, bright voice] My mittens started with you, Maya told the sheep. [thoughtful] The sheep gave wool, the hen gave eggs, and the cow gave milk. What did anybody give them?
- S3344-3: [calmly] Maya had an apple slice in her pocket, and she held it out. [in a calm, friendly voice] Wait, said the farmer. Snacks stay put away near the animals, and we always ask first.
- S3344-4: [sadly] Maya put the apple away. She had only wanted to give something back. [pause] [curious] Then she saw the empty water trough, and the dirty straw in the pen.
- S3344-5: [in a small, bright voice] May I help you give them those? she asked. [warmly] So the farmer filled the trough while Maya held the hose, and together they spread clean straw.
- S3344-6: [gently] Then Maya asked to touch the sheep, and the farmer said yes. The wool was soft and deep. [water running] After that Maya washed her hands with soap and water right away.
- S3344-7: [slowly, warmly] Each one gives something, and the farmer gives care back every single day.

### Up with the sun (S3349, a-day-on-the-farm-k)

- S3349-1: [a rooster crowing at dawn] Sam's mom was a farmer, and her day started before the sun came up. One morning Sam got up with her, because he wanted to know where the milk went. First she fed the cows and filled their water.
- S3349-2: [thoughtful] Then she looked at the sky. Rain today, she said, so the corn will get a drink, and I will not need the hose.
- S3349-3: [a truck rumbling up] At noon, a big truck came for the milk. It goes to a dairy, said Mom, and then to the store. Sam watched until the truck was gone.
- S3349-4: [a quiet evening, crickets] In the evening, Sam saw a deer at the edge of the woods. Nobody feeds the deer, his mom said. It finds its own food, but our cows count on us.
- S3349-5: At the store that week, Sam found milk from his mom's farm. [proud] He pointed at the carton and grinned, because he knew just where it had come from.
- S3349-6: [slowly, warmly] A farmer's day starts early, because farm animals count on people. The weather picks the rest of the jobs.

### Twenty dinosaurs (S3426, earning-money-k)

- S3426-1: [playfully] Nia loved dinosaurs. She drew twenty of them, set them on a little table by the sidewalk, and waited beside her dad.
- S3426-2: [calmly] Neighbors walked by, and they smiled at the dinosaurs. Nobody stopped, and nobody bought one.
- S3426-3: [in a small, sunny voice, sure of herself] They cannot see them lying flat, said Nia. [calmly] She stood every dinosaur up against a box, and still nobody bought a thing.
- S3426-4: [curious] Nia watched the next neighbor closely. He was fanning his face with his hat, and the woman behind him fanned hers with a letter.
- S3426-5: [pause] [in a small, sunny voice, surprised] They do not want what I like, said Nia. They want something for a hot day, and I should have asked them first!
- S3426-6: [calmly] So she asked every neighbor who passed. [in a small, sunny voice, brightly] What would you buy today? [calmly] Four of them said a fan, and one said a dinosaur.
- S3426-7: [paper folding] Nia folded her paper into fans, with a dinosaur on each one. [delighted] By noon there was a line, and the stand had earned twelve coins.
- S3426-8: [slowly, warmly] A stand earns money only when somebody buys. So ask your neighbors what they want.

### One coin a fan (S3431, wants-and-needs-k)

- S3431-1: [cheerfully] The next Saturday, Leo ran the fan stand with his dad beside him. Paper and tape for one fan cost two coins.
- S3431-2: [in a small, breathy voice, eager] I want everybody to buy, said Leo. [calmly] So he made the price one coin, and soon there was a long line.
- S3431-3: [coins clinking in a jar] At noon, Leo counted the jar. He had sold six fans, and there were six coins. [worried] But the paper and tape had cost twelve!
- S3431-4: [calmly] So Leo sold even faster, and the jar got no better. [pause] [curious] Then he laid two coins beside one fan, and one coin beside those.
- S3431-5: [in a small, breathy voice, surprised] Two coins go out, and one comes in, he said. Every fan loses a coin! The price has to be more than the cost.
- S3431-6: [calmly] Leo made the price three coins. Fewer neighbors came, but each fan left one coin over.
- S3431-7: [in a small, breathy voice, proudly] That is profit, said Leo, the money left after the cost is paid. [delighted] He shook the jar, and it sounded good.
- S3431-8: [slowly, warmly] The cost comes first. A price that is more than the cost leaves a profit.

### The bare table (S3436, save-spend-share-k)

- S3436-1: [cheerfully] When the fan stand closed, Maya had nine coins. She and her mom walked to the shop, and Maya spent every one on stickers.
- S3436-2: [calmly] The next Saturday, Maya set up the stand. There was no paper and no tape, and there were no coins to buy any.
- S3436-3: [sighs] A neighbor stopped and looked at the bare table. Maya held up a sticker, but nobody could fan a hot face with a sticker.
- S3436-4: [calmly] Her friend Nia brought the last of the old paper, and by noon the stand had nine coins again. [pause] This time Maya set out three jars before she did anything else.
- S3436-5: [in a small, low voice, firmly] Tomorrow comes first, she said. [coins dropping into a jar] Four coins went in the stand jar, for paper and tape.
- S3436-6: [calmly] Three coins went in her own jar for fun. The last two went in the helping jar, for the dogs at the animal shelter.
- S3436-7: [warmly] On the walk home, a mail carrier wiped his hot forehead. Maya gave him the last fan for free. [in a small, low voice, brightly] Money is not the only thing to share, she said.
- S3436-8: [slowly, warmly] Saving means keeping money for later. Money is not the only thing to share.

### The bookmark shop (S3441, borrow-and-make-k)

- S3441-1: [careful] Ben borrowed his friend Sam's blue marker to make a sign for his bookmark shop. He used it with care and put the cap back on each time.
- S3441-2: [pleased] The next day, Ben gave the marker back, just as good as new. That is how to borrow well. If he had lost it or broken it, he would have told Sam, said sorry, and helped make it right.
- S3441-3: Ben was a producer, because he made the bookmarks himself. Each one took paper that cost two dollars and a ribbon that cost one dollar. [slowly, adding] So each bookmark cost three dollars to make. He sold each one for four dollars, and one dollar was left over.
- S3441-4: [a shop bell] His neighbors were the consumers. They bought the bookmarks and used them in their books.
- S3441-5: Then Sam asked to borrow Ben's new scissors. [thoughtful] Ben thought about it first. Sam took good care of his things, [warm] so Ben said yes. Sam asked for some ribbon too, and Ben gave him a piece to keep, since ribbon that is cut and tied cannot be given back.
- S3441-6: [slowly, warmly] When you borrow well, you give it back on time and in good shape.

