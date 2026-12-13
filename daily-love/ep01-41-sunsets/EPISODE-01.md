# Postal Doves: Episode 1

## 1. Episode number and date
Episode 1, 10 December 2026. This replaces the first cut ("The Same Sunset", 9 December 2026), which the owner found too generic.

## 2. Title
**41 Sunsets**

## 3. Place and animation style
- Places: a northern harbour city in winter (his side) and green tea hills (her side). Both are invented; neither is a real address.
- Style: soft watercolour storybook, painted in code with the Lemo-Opuscar watercolour engine.
- Format: vertical 9:16, 1080x1920, 30 fps, 81 seconds. No 16:9 copy.
- Postal Dove: the turning point (40 to 56 s). The dove carries a tiny parcel: her sunset tin.
- Choices I made myself, as the prompt allows: his alarm is set for 3:15 pm (in an invented far-northern city in winter, a mid-afternoon sunset is plausible); the "bank" is a teal tin with a sun on the lid; "Withdrawal approved" is the turning-point line.

## 4. The story in 3 sentences
The Boy has missed 41 sunsets in a row, and he keeps count with tally marks in the frost on his office window. Far away, the Girl laughs at his photo of the window and starts a sunset bank: every evening she photographs her sunset and drops the print into a tin with a sun on the lid. On the day he finally runs out in time, the sky is all cloud, so she sends the whole tin with the Postal Dove, and that night he tapes all 41 sunsets over the frost until his window is the warmest light in the city.

## 5. Scene-by-scene prompts
1. **Hook (0–6 s).** Inside a small office at dusk. A big window is covered in frost, with 40 tally marks finger-drawn in it (eight groups of five). Behind the frost, the low sun sinks behind blurred harbour houses and is gone. The Boy (navy coat, red scarf, short black hair) stands at the window and draws mark number 41 with one finger, then his shoulders drop. Warm lamp light inside, cold blue outside.
2. **The sunset bank (6–17 s).** Green tea hills at sunset. The Girl (mustard kameez, teal dupatta, long dark hair) looks at her phone, which shows his frosted tally window, and laughs. She raises the phone and photographs her sunset (white flash). Cut to a close-up: a teal tin with a painted sun on the lid sits on a wooden board in the grass. The lid opens, showing a stack of sunset prints; a new print falls in; the lid closes. Warm golden light.
3. **The race (17–31 s).** Office: the wall clock goes from 3:06 to 3:15, the alarm rings and shakes, the Boy jumps up and hurries out. Cut to the harbour promenade in a low winter afternoon light: he runs left to right past the coloured houses and the boats, slips on a patch of ice (arms flying), a gull flaps off the railing, and he keeps running. Grey clouds slide in from the right and cover the sun. Wide shot, gentle comedy.
4. **Cloudy (31–40 s).** The end of a wooden pier: grey layered cloud fills the whole sky, grey water, a bench, a dim lamp. He arrives out of breath, looks up at nothing but grey, and sits down on the bench, slumped. Snow begins. Wide static shot, cold grey light.
5. **Turning point: the Postal Dove (40–56 s).** Tea hills at sunset: the Girl holds up the sun tin; a white dove lands on it, takes the string in its beak and flies off. Then the journey: the dove flies across the frame while the land below scrolls from tea hills to open sea to harbour houses, and the sky changes from warm orange to cold grey with snow. Then the pier: the dove glides down and sets the tin on the bench beside him. He opens the lid; warm orange light bursts out and sunset prints float up around him; he smiles and blushes. The dove perches beside the tin.
6. **Payback (56–71 s).** That night in the office: he tapes the prints over the frosted window one by one until all 41 sunsets cover the tally marks, and the dark room glows orange. The camera pulls out through the window to the whole harbour at night: one warm orange window among the blue houses.
7. **Closing (71–81 s).** Outside his building at night, in the snow: the window filled with sunset prints glows; the Postal Dove rests on the windowsill. Closing line. Hold to the end.

## 6. On-screen text, in order
| Time | Text (line breaks as shown) |
|---|---|
| 0.1–5.9 s | He has missed / 41 sunsets in a row. |
| 12.0–16.8 s | So she opened / a sunset bank. |
| 19.0–22.7 s | Today he left / on time. |
| 34.1–39.4 s | Of course / it was cloudy. |
| 52.2–56.0 s | Withdrawal / approved. |
| 59.9–65.3 s | 41 sunsets. / All paid back. |
| 72.2–81 s | A new love story, / every day. |

All captions are burned in, white Baloo Da 2 ExtraBold with a dark navy edge, 2 to 4 words per line, no em dashes. No dialogue, no narrator. The library's reading-time check (`core/render/readcheck.mjs`) passed for every caption.

## 7. Music prompt (as made)
Gentle original instrumental, 81 seconds, D major. Upright piano, nylon-string guitar, harp, violins, violas, cellos, glockenspiel. Cold and sparse for the hook; warm guitar arpeggios and a glockenspiel "giggle" for the sunset bank; quick playful guitar and harp for the race, with a falling glockenspiel run for the slip; almost silent, falling piano notes on the cloudy pier; soft harp as the dove takes the tin, the main theme on strings during the flight and a big warm chord when the tin opens; the piano theme as the window fills; a held D major chord at the end. No vocals, no lyrics, no existing song: melody and chords written for this episode.

Sound effects, all synthesised for this episode from noise and sine waves: room tone, a finger squeaking on frosted glass, camera shutter, tin clinks, a print dropping in, alarm-clock bell, running footsteps, an ice slide, gull and dove wing flaps, a bench creak, wind, the flight whoosh, sparkles, tape pieces, page turns.

## 8. Asset log
| Asset | Source | Licence / status |
|---|---|---|
| All pictures: characters, office, frost and tally marks, tea hills, harbour, pier, tin, photos, snow | `ep01.js` and `common.js` | original, created for this episode |
| The Boy and the Girl designs | series designs, no real person's face or likeness | original, created for this series |
| The Postal Dove design (`dove()` in `common.js`) | fixed series design | original, created for this series |
| Watercolour paper texture `paper.jpg` | generated by `paper.py` from random noise | original, created for this episode |
| Drawing engine `engine.js` (a tool; it does not appear on screen) | Lemo-Opuscar library, MIT licence; its LICENSE says films made with it belong to the maker, commercial use included | tool under MIT, output is original |
| Music: melody, chords, arrangement | `mix.py` | original, created for this episode |
| Piano (`upright`), violins, violas, cellos samples | VS Chamber Orchestra: Community Edition (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Harp and glockenspiel samples | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Nylon guitar samples (`guitar_nylon`) | FreePats project, Spanish Classical Guitar | CC0 1.0 (a CC0 1.0 Universal text file ships with the samples) |
| Sound effects | `mix.py` | original, created for this episode |
| Caption font: Baloo Da 2 ExtraBold | Google Fonts | SIL Open Font License 1.1, allowed for captions by the series prompt |
| Voices | none | none used |

**Sample licence note.** The CC0 status of the Versilian samples comes from the licence table inside the Lemo-Opuscar sampler; I have not opened the upstream Versilian licence pages myself. The font files are not stored in this repository; download "Baloo Da 2" (weight 800) from Google Fonts to rebuild.

## Files
- `out/ep01-41-sunsets-9x16.mp4`: final video, H.264 + AAC 256k, 81 s
- `common.js` (shared cast: the Boy, the Girl, the Postal Dove, the tin, places, captions), `ep01.js`, `engine.js`, `index.html`, `paper.py`, `mix.py`, `master.py`
