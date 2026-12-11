# Postal Doves: Episode 4

## 1. Episode number and date
Episode 4, 11 December 2026.

## 2. Title
**The Practice Interviewer**

## 3. Place and animation style
- Places: an office corridor and an interview room in a busy capital city (her side), his desk in the harbour city and her desk in the tea town (seen through a video call). All invented; none is a real address or company.
- Style: pencil sketch on lined notebook paper. Wobbly graphite lines that redraw 8 times a second like hand-drawn animation, colour-pencil fills a little off the line, red rubber stamps, index cards in handwriting, and a video call drawn as boxes on the page. Made in code with a new kit (`sketch.js`).
- Format: vertical 9:16, 1080x1920, 30 fps, 82 seconds. No 16:9 copy.
- Theme: (f) helping each other succeed (new theme added 2026-12-11). Story Bank 2, seed #29.
- Postal Dove: the turning point (34 to 50 s). On interview day the dove taps on the waiting-room window carrying a small folded card: his final score, "10, You've got this." Same fixed series dove design (`dove()` in `common.js`); it returns at the end perched on the video-call frame with the "10" card.
- Choices I made myself, as the prompt allows: seven failed interviews before this one; thirty nights of practice; his paper tie cut from notebook paper; the scores 3, 4, 6, 7, 8, 9 and then 10; the interview panel are plain pencil figures with no names or faces of real people.

## 4. The story in 3 sentences
The Girl has been rejected after her seventh job interview, so the Boy becomes her interviewer: every night on a video call he puts on a paper tie and asks her one hard question, then holds up a score. Over thirty nights her answers get calmer and his scores climb from 3 to 9, and on interview day, when she is shaking in the waiting room, the Postal Dove brings his final score card: "10, You've got this." She walks in ready and is hired, and on the next call she puts on the paper tie herself and holds up a card for him: "Your turn."

## 5. Scene-by-scene prompts
1. **Hook (0–6 s).** Pencil drawing on lined notebook paper. The Girl (mustard kameez, teal dupatta, long dark hair) sits on a bench outside an office door marked "Interviews", holding a letter. A red rubber stamp slams onto it: NOT SELECTED. Seven red tally marks in the margin, labelled "interviews". She slumps.
2. **The paper tie (6–20 s).** A video call drawn on the page: a big frame shows the Boy (navy coat, red scarf, short black hair) at his desk; a small frame shows her. He puts on a tie cut from notebook paper ("pop!"), looks stern, and holds up an index card: "Tell me about you." She panics: wide eyes, sweat drop, wobbly mouth. He holds up a score card: 3. "Day 1" in red in the corner.
3. **Thirty nights (20–34 s).** Page-turn montage on the same call: Day 5, 11, 18, 24, 30. A new question card each time ("Why this job?", "Your biggest weakness?", "Where in five years?", "Why should we pick you?", "Any questions for us?"), then a score card: 4, 6, 7, 8, 9. Her small frame changes from panicked to talking with her hands to laughing.
4. **Turning point: the Postal Dove (34–50 s).** A pencil waiting room in a capital city: a window with tall towers, a clock, a door marked "Interview". She sits shaking with a blue folder. A white dove flies to the window with a folded card and taps. She opens the window and takes the card: big on screen, a red "10" and "You've got this." She smiles, stands up and walks to the door.
5. **Hired (50–64 s).** The interview room: three plain pencil panel members behind a table, hatched shading, no colour. She talks with confident hand gestures; her speech bubble shows simple pictures (a light bulb, a rising arrow, a heart). The panel nods, one gives a thumbs up, and a big red stamp slams onto the page: HIRED.
6. **Your turn (64–82 s).** The video call again, roles swapped: her big frame, holding up an offer letter stamped HIRED, laughing, paper confetti falling; his small frame, cheering. Then she puts on the paper tie and holds up a card: "Your turn." His frame: wide eyes, sweat drop, a red "!". The Postal Dove lands on top of her frame with the little "10" card. Closing line.

## 6. On-screen text, in order
| Time | Text (line breaks as shown) |
|---|---|
| 0.2–5.9 s | Interview seven. / Rejected again. |
| 1.0–6 s | NOT SELECTED (stamp on the letter) |
| 7.2–13.2 s | "Tell me / about you." (his card) |
| 7.2–12.6 s | So he became / her interviewer. |
| 13.6–19.6 s | Every single night. |
| 20–34 s | Day 5 to Day 30, question cards and score cards (props) |
| 20.4–26.6 s | Day by day, / she got better. |
| 28.6–33.7 s | Thirty nights. |
| 34.3–37.7 s | Interview day. |
| 40.5–46.0 s | "10 / You've got this." (the dove's card) |
| 40.6–46.0 s | Then the dove / brought his score. |
| 50.4–56.4 s | This time, / she was ready. |
| 57.2–64 s | HIRED (stamp) |
| 64.4–70.0 s | Thirty nights / were worth it. |
| 70.2–82 s | "Your turn." (her card) |
| 70.6–76.2 s | Next month, / she's the interviewer. |
| 76.8–82 s | A new love story, / every day. |

All captions are burned in, white Baloo Da 2 ExtraBold with a dark navy edge, 2 to 4 words per line, no em dashes. No dialogue is heard and no narrator. The library's reading-time check (`core/render/readcheck.mjs`) passed for every caption and every story prop it was given (the stamps, his first card, the dove's card, her last card).

## 7. Music prompt (as made)
Light, hopeful original instrumental, 82 seconds, G major (E minor for the hook). Nylon-string guitar, upright piano, marimba, pizzicato cellos, violins, violas, cellos, clarinet, bassoon, tuba, harp, glockenspiel, woodblock. A sad little piano line for the rejection; comic marimba and pizzicato for the paper tie, with a low bassoon "bwomp" on the score of 3; strummed guitar and a climbing violin hook for the thirty-night montage, a glockenspiel ping on every score; tense held strings and a ticking clock in the waiting room, then harp and glockenspiel for the dove and a warm string chord on "You've got this"; the full theme for the interview and a big chord on HIRED; marimba celebration, a falling bassoon for his gulp, and a warm G major close. No vocals, no lyrics, no existing song: melody and chords written for this episode.

Sound effects, all synthesised for this episode from noise and sine waves: rubber-stamp thumps, paper and page turns, call-connect beeps, a pop, a clock tick, dove wing flaps, beak taps on glass, footsteps, a murmur of the panel (shaped noise, no words), confetti pops, a falling whistle.

## 8. Asset log
| Asset | Source | Licence / status |
|---|---|---|
| All pictures: notebook page, video call, rooms, office, waiting room, interview room, panel, cards, stamps, confetti | `ep04.js` and `sketch.js` | original, created for this episode |
| Pencil sketch kit `sketch.js` (boiling lines, colour-pencil fills, hatching, stamps, index cards, pencil figures) | written for this episode | original, created for this episode |
| The Boy and the Girl designs | series designs, no real person's face or likeness | original, created for this series |
| The interview panel | plain pencil figures, no names, not based on anyone | original, created for this episode |
| The Postal Dove design (`dove()` in `common.js`) | fixed series design | original, created for this series |
| Drawing engine `engine.js` (a tool; it does not appear on screen) | Lemo-Opuscar library, MIT licence; its LICENSE says films made with it belong to the maker, commercial use included | tool under MIT, output is original |
| Music: melody, chords, arrangement | `mix.py` | original, created for this episode |
| Upright piano, violins, violas, cellos, pizzicato cellos, clarinet, bassoon, tuba samples | VS Chamber Orchestra: Community Edition (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Marimba, harp, glockenspiel, woodblock samples | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Nylon guitar samples (`guitar_nylon`) | FreePats project, Spanish Classical Guitar | CC0 1.0 (a CC0 1.0 Universal text file ships with the samples) |
| Sound effects | `mix.py` | original, created for this episode |
| Caption and stamp font: Baloo Da 2 ExtraBold | Google Fonts | SIL Open Font License 1.1, allowed by the series prompt |
| Handwriting font: Caveat SemiBold | Google Fonts | SIL Open Font License 1.1, allowed by the series prompt |
| Voices | none | none used |

**Sample licence note.** The CC0 status of the Versilian samples comes from the licence table inside the Lemo-Opuscar sampler; I have not opened the upstream Versilian licence pages myself. The font files are not stored in this repository; download "Baloo Da 2" (800) and "Caveat" (600) from Google Fonts to rebuild.

## Files
- `out/ep04-practice-interviewer-9x16.mp4`: final video, H.264 + AAC 256k, 82 s
- `common.js` (shared cast), `sketch.js` (pencil kit), `ep04.js`, `engine.js`, `index.html`, `mix.py`, `master.py`
