# Daily Love Story: Episode 1

## 1. Episode number and date
Episode 1, 9 December 2026

## 2. Title
**The Same Sunset**

## 3. Place and animation style
- Place: a northern harbour city on a cold blue evening (his side) and green tea hills at sunset (her side). Both places are invented; neither is a real address.
- Style: soft watercolour storybook, painted in code with the Lemo-Opuscar watercolour engine.
- Format: vertical 9:16, 1080x1920, 30 fps, 78 seconds. **No 16:9 version yet** (the scenes are composed for vertical; a 16:9 cut needs re-framing, which I have not done).
- Choices I made myself, as the prompt allows: the Girl's side is tea hills (from the prompt's "green tea-growing town" idea); the story ends with him answering by sending a photo of his first star; a small storybook planet shows "two sides of the world" literally.

## 4. The story in 3 sentences
The Boy works so late that the sun sets while he is still at his desk, and he walks home along the snowy harbour under a dark sky. Far away, the Girl stands in the tea hills, photographs a huge orange sunset and sends it to him, and the warm picture lights up his face on the cold street. He answers with a photo of his first evening star, she holds it to her heart, and for one moment they share one sky from two sides of the world.

## 5. Scene-by-scene prompts
1. **Hook (0–5 s).** Wide shot of a harbour town at the end of a cold blue evening. Tall gabled houses in red, ochre, teal, cream and blue stand along the water with mirrored reflections; two small sailboats rock. The last sliver of sun sinks behind the houses, windows switch on one by one, light snow falls. The camera pushes slowly toward one glowing office window. Cold blue light, soft watercolour washes on paper texture.
2. **Working late (5–15 s).** Inside a small office at night. The Boy (navy coat, red scarf, short black hair) types at a desk with a laptop, a stack of papers, a steaming mug and a teal desk lamp. Through the big window behind him the sky turns from orange to deep blue while the wall clock's hands spin fast. He turns to the window too late, sees only night, and his shoulders drop. Static medium shot, warm lamp light against cold window light.
3. **The walk (15–25 s).** Night harbour promenade with railings, two street lamps, the coloured houses across the water. The Boy walks in from the left through falling snow, scarf moving in the wind, little puffs of breath. He stops, looks up, and finds the first evening star. He smiles a little. Wide static shot, blue night, warm lamp pools.
4. **Her sunset (25–36 s).** Far away: rolling green tea hills with rows of tea bushes and thin shade trees, an orange and coral sky, a big low sun, three birds. The Girl (mustard kameez, teal dupatta, long dark hair) raises her phone, takes a photo (white flash), looks at it, smiles, and sends it: a small glowing heart lifts from the phone and flies off the top of the frame. Wide shot, warm golden light.
5. **The photo arrives (36–46 s).** Close-up of the Boy on the cold street at night with soft bokeh lights and snow. The glowing heart flies in and lands in his phone; the phone buzzes; the screen fills with her sunset. Warm light spreads over his face; he smiles and blushes. Medium close-up, warm screen glow against blue night.
6. **Two sides of one sky (46–57 s).** A tiny storybook planet: tea hills on top, a little harbour with coloured houses underneath. The Girl stands on top under a warm sunset sky with the sun; the Boy stands upside-down at the bottom under a starry night sky with one bright star. Both lift their phones. A dotted line of light travels around the planet from her to him. The planet turns slowly. Centered wide shot.
7. **His answer (57–68 s).** On the harbour, the Boy lifts his phone to the star, takes a photo (flash) and sends it: a small blue star flies up and away. Cut to the tea hills at dusk (pink-purple sky, first stars): the blue star lands in the Girl's phone; the screen shows his night harbour and the star. She holds the phone to her heart, closes her eyes, smiles; small hearts float up. Wide shot, then medium close-up.
8. **Closing (68–78 s).** The little planet again, smaller, turning slowly, with both of them on it; six small hearts circle it. Closing text appears. Hold to the end.

## 6. On-screen text, in order
| Time | Text (line breaks as shown) |
|---|---|
| 0.2–5.2 s | He missed / the sunset. |
| 5.5–10.8 s | Working late / again. |
| 31.4–35.6 s | She caught it / for him. |
| 40.6–45.6 s | One photo. / One sunset. |
| 46.6–56.6 s | Two sides / of one sky. |
| 63.2–67.8 s | He sent back / the first star. |
| 68.6–78 s | Same sky, / always. |
| 71.2–78 s | A new love story, / every day. |

All captions are burned in, white Baloo Da 2 ExtraBold with a dark navy edge, 2 to 4 words per line, no em dashes. No spoken dialogue and no narrator. The reading-time check in the library (`core/render/readcheck.mjs`) passed for every caption.

## 7. Music prompt (as made)
Gentle original instrumental, about 78 seconds, D major, slow and tender. Upright piano, nylon-string guitar arpeggios, harp, soft violins, violas and cellos, glockenspiel sparkles. Cold and sparse at the start (single piano notes, string pad), ticking guitar arpeggios in the office, a simple piano theme on the snowy walk, warm guitar and strings on the tea hills, the theme on violins and harp at the planet, resolving on a held D major chord at the end. No vocals, no lyrics, no existing song. The melody and chords were written for this episode.

Sound effects (all synthesised for this episode from noise and sine waves): harbour water and cold wind, a fast ticking clock, keyboard typing, soft snow footsteps, evening birds, camera shutter, phone buzz, whooshes and small chimes for the flying heart and star, page turns.

Loudness: about -14 LUFS integrated, true peak about -1.9 dBFS (measured with ffmpeg ebur128).

## 8. Asset log
| Asset | Source | Licence / status |
|---|---|---|
| All pictures: characters, houses, office, tea hills, planet, phones, hearts, stars, snow | original, created for this episode (code in `ep01.js`) | original, created for this episode |
| The Boy and the Girl character designs | original, created for this series; no real person's face or likeness | original, created for this episode |
| Watercolour paper texture `paper.jpg` | original, generated by `paper.py` (random noise) for this episode | original, created for this episode |
| Drawing engine `engine.js` (a tool, not an asset that appears) | Lemo-Opuscar library, MIT licence; the library's LICENSE says films made with it belong to the maker, commercial use included | tool under MIT, output is original |
| Music: melody, chords, arrangement | original, composed for this episode (`mix.py`) | original, created for this episode |
| Piano samples (`upright`) | VS Chamber Orchestra: Community Edition (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Strings samples (`violins`, `violas`, `cellos`) | VS Chamber Orchestra: Community Edition (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Harp and glockenspiel samples | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Nylon guitar samples (`guitar_nylon`) | FreePats project, Spanish Classical Guitar | CC0 1.0 (a `cc0.txt` CC0 1.0 Universal file ships with the samples) |
| Sound effects | original, synthesised for this episode (`mix.py`) | original, created for this episode |
| Caption font: Baloo Da 2 ExtraBold | Google Fonts | SIL Open Font License 1.1, allowed by the series rule since 2026-12-09 |
| Voices | none | none used |

**Font note.** The series rule now allows SIL OFL 1.1 fonts (changed 2026-12-09), so the caption font is cleared. The font files are not stored in this repository; copy them from the Lemo-Opuscar film folders (`films/arpa-birthday/fonts/bn.css` and its `.woff2` files) to rebuild.

**Sample licence note.** The CC0 status of the piano, strings, harp and glockenspiel comes from the licence table inside the Lemo-Opuscar sampler. I have not opened the upstream Versilian licence pages to confirm it myself. For the guitar, the CC0 text file is in the downloaded folder.

## Files
- `out/ep01-the-same-sunset-9x16.mp4`: final video, H.264 + AAC 256k, 78 s
- `ep01.js`, `engine.js`, `index.html`, `paper.py`, `mix.py`, `master.py`: everything needed to rebuild the episode
