# Postal Doves: Episode 2

## 1. Episode number and date
Episode 2, 11 December 2026.

## 2. Title
**One Whole Roll of Tape**

## 3. Place and animation style
- Places: his small flat in the harbour city at night (his side) and her verandah in the tea town on a rainy afternoon (her side). Both are invented; neither is a real address. These are the same two cities as Episode 1 but new locations inside them (a flat and a verandah, not an office, a pier or a sunset hill).
- Style: paper cut-out stop-motion. Every shape is a hand-cut piece of coloured paper with wobbly edges and a small drop shadow, the motion steps at 12 drawings a second like real stop-motion, and the scene changes are a sheet of paper sliding across. Made in code with a new paper cut-out kit (`papercut.js`).
- Format: vertical 9:16, 1080x1920, 30 fps, 82 seconds. No 16:9 copy.
- Theme: (e) gentle funny, with (d) small kindnesses. Based on Story Bank idea #27, "The Worst Wrapped Gift", with the Postal Dove added as the carrier and her two-roll reply added as the ending.
- Postal Dove: the turning point (16 to 32 s). The dove carries a tiny parcel, here the over-wrapped gift ball, on a string. The dove is the same fixed series design as Episode 1 (`dove()` in `common.js`), drawn on top of the paper style.
- Choices I made myself, as the prompt allows: the gift inside is a folded red paper heart and a card that says "Worth it."; the unwrapping takes "four minutes"; her reply is wrapped with two rolls; the dove gets a cup of her tea as a thank-you. "Worth it." is a written prop in the story, not a caption.

## 4. The story in 3 sentences
The Boy wraps a tiny gift for the Girl, and because the Postal Dove has to carry it across the sea, he keeps adding paper and tape until it is a ball bigger than his head. The dove stares at it, struggles to lift it, needs a rest on a passing ship's mast, and finally drops it with a thump on her rainy verandah table, exhausted, so she laughs and shares her tea with it. Four minutes and a mountain of paper later she finds a small paper heart and a card that says "Worth it.", and her reply, to the dove's horror, uses two rolls.

## 5. Scene-by-scene prompts
1. **Hook (0–6 s).** Paper cut-out, his small flat at night: navy striped wallpaper, a window with a cut-paper harbour and moon, a teal desk lamp. The Boy (navy coat, red scarf, short black hair) sits at a wooden desk pulling a long strip off a tape roll. On the desk sits a huge ball of mismatched wrapping paper covered in tape. A strip of tape is stuck on his own nose.
2. **How it got that way (6–16 s).** Same shot. A tiny pink box on the desk grows layer by layer into the big ball while his arms wrap in a blur and the tape roll spins. He finishes and pats it proudly, laughing.
3. **Turning point: the Postal Dove (16–32 s).** The window swings open; a white dove lands on the sill and stares at the ball, a white "?" pops up above it. It grabs the string, strains (sweat drop), wobbles and finally lifts the ball out of the window. Paper wipe. Over cut-paper night waves the dove flies with the ball hanging below; a red ship passes and the dove rests on the mast top; the sky turns to dawn and then to grey rain as green tea hills scroll in.
4. **Arrival (32–42 s).** Her verandah in the rain: teal tin roof, wooden posts, rows of tea bushes, a clock on the post, a table with a teapot and a cup. The Girl (mustard kameez, teal dupatta, long dark hair) sits with her tea. The ball drops onto the table with a thump; the cup and teapot jump. The dove flops on its side, sweating. She gasps, then laughs, then pushes a cup of tea to the dove; a little heart appears.
5. **Unwrapping (42–58 s).** She peels and peels. Paper scraps fly off and pile up on the floor until the pile reaches her shoulders; tape sticks in her hair; the clock hand spins; the ball shrinks to nothing. The dove pops out of the paper pile.
6. **The note (58–68 s).** Close-up of her upper body. She holds a small kraft box; a folded red paper heart rises from it, then a card unfolds: "Worth it." in handwriting. She blushes, closes her eyes and holds it to her chest; small paper hearts float up.
7. **Her reply (68–82 s).** Back on the verandah: she holds up TWO tape rolls, grinning. The dove's eyes pop ("!") and it tiptoes behind the teapot. Paper wipe: on the table now sits an even bigger reply ball and two empty tape cores; the dove peeks out from behind the teapot with a "?". Closing line, hold to the end.

## 6. On-screen text, in order
| Time | Text (line breaks as shown) |
|---|---|
| 0.1–5.9 s | He used / a whole roll of tape. |
| 12.1–15.8 s | Just to be safe. |
| 18.6–22.8 s | The dove / had questions. |
| 52.8–57.6 s | Four minutes later. |
| 61.6–64.5 s | ("Worth it." written on the card, a prop in the picture) |
| 69.4–73.6 s | Her reply / used two rolls. |
| 74.9–82 s | A new love story, / every day. |

All captions are burned in, white Baloo Da 2 ExtraBold with a dark navy edge, 2 to 4 words per line, no em dashes. No dialogue, no narrator. The library's reading-time check (`core/render/readcheck.mjs`) passed for every caption and for the card.

## 7. Music prompt (as made)
Playful original instrumental, 82 seconds, F major, 120 bpm. Pizzicato violins and cellos, clarinet, bassoon, flute, xylophone, glockenspiel, vibraphone, woodblock, ukulele, upright piano, bowed strings, tuba, harp. A bouncy "oom-pah" with a busy little clarinet "tape tune" for the wrapping, a xylophone fanfare when he pats the ball; a two-note xylophone question for the dove, the bassoon straining as it lifts, the tune on flute and strings for the flight; ukulele in the rain, a low pizzicato thump and a glockenspiel giggle on the verandah; the tape tune going round and round faster during the unwrapping; harp and strings for the note; a cheeky fanfare, woodblock "!", tiptoe pizzicato and a big bassoon-and-tuba "bwomp" for the reply; a warm F major chord to close. No vocals, no lyrics, no existing song: melody and chords written for this episode.

Sound effects, all synthesised for this episode from noise and sine waves: night room hum, tape screeches, paper rustles, pats, a window creak, dove wing flaps, a ship horn, rain on a tin roof, a thump, cup clinks, a racing clock tick, a pop, paper wipes.

## 8. Asset log
| Asset | Source | Licence / status |
|---|---|---|
| All pictures: characters, flat, window, desk, gift ball, tape, sea, ship, verandah, tea hills, rain, paper scraps, card | `ep02.js` and `papercut.js` | original, created for this episode |
| Paper cut-out kit `papercut.js` (cut shapes, paper puppets, tape, gift ball) | written for this episode | original, created for this episode |
| The Boy and the Girl designs | series designs, no real person's face or likeness | original, created for this series |
| The Postal Dove design (`dove()` in `common.js`) | fixed series design | original, created for this series |
| Paper texture `paper.jpg` | generated by `paper.py` from random noise | original, created for this series |
| Drawing engine `engine.js` (a tool; it does not appear on screen) | Lemo-Opuscar library, MIT licence; its LICENSE says films made with it belong to the maker, commercial use included | tool under MIT, output is original |
| Music: melody, chords, arrangement | `mix.py` | original, created for this episode |
| Upright piano, pizzicato violins and cellos, violins, violas, cellos, clarinet, bassoon, flute, tuba samples | VS Chamber Orchestra: Community Edition (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Xylophone, glockenspiel, vibraphone, woodblock, harp samples | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Ukulele samples | FreePats project | CC0 1.0 (a CC0 1.0 Universal LICENSE.txt ships with the samples) |
| Sound effects | `mix.py` | original, created for this episode |
| Caption font: Baloo Da 2 ExtraBold | Google Fonts | SIL Open Font License 1.1, allowed by the series prompt |
| Card handwriting font: Caveat SemiBold | Google Fonts | SIL Open Font License 1.1, allowed by the series prompt |
| Voices | none | none used |

**Sample licence note.** The CC0 status of the Versilian samples comes from the licence table inside the Lemo-Opuscar sampler; I have not opened the upstream Versilian licence pages myself. The font files are not stored in this repository; download "Baloo Da 2" (weight 800) and "Caveat" (weight 600) from Google Fonts to rebuild.

## Files
- `out/ep02-whole-roll-9x16.mp4`: final video, H.264 + AAC 256k, 82 s, about -14 LUFS, true peak -1.9 dBFS
- `common.js` (shared cast), `papercut.js` (paper cut-out kit), `ep02.js`, `engine.js`, `index.html`, `paper.py`, `mix.py`, `master.py`
