# Postal Doves: Episode 3

## 1. Episode number and date
Episode 3, 11 December 2026.

## 2. Title
**After the Fight**

## 3. Place and animation style
- Places: his bedroom in the harbour city and her bedroom in the tea town, at night, shown at the same time as a split screen (his room on top, hers below). Both are invented; neither is a real address.
- Style: dark minimal split screen. A near-black stage, one cone of spotlight per room, thin white line-art props (bed, lamp, window), small spaced-out monospace labels ("HIM 11:02 PM"), and simple round-headed figures with a pale rim. After the fight a crack splits the screen; wherever the dove crosses it, it heals in gold. Made in code with a new kit (`noir.js`).
- Inspiration: the series owner liked the general look of a dark minimalist motivational-animation account. Only the broad genre was used (dark stage, spotlight, line art, comparison layout). No characters, scenes, text or branding from that account were copied.
- The couple keeps the fixed series design: the Boy in a navy coat and red scarf with short black hair, the Girl in a mustard kameez and teal dupatta with long dark hair. Their skin tones are kept, so they are not plain white figures.
- Format: vertical 9:16, 1080x1920, 30 fps, 80 seconds. No 16:9 copy.
- Theme: (c) growing together.
- Postal Dove: the turning point (33 to 64 s). The dove carries a folded letter, his note to her and then her note back to him. Same fixed series design (`dove()` in `common.js`); at the very end it holds a small flower.
- Choices I made myself, as the prompt allows: the fight happens over a phone call (no words heard or shown); the times on screen (11:02 PM to 3:35 AM); both notes say the same thing, "Sorry. You were right."; the healed crack is shown as a gold seam.

## 4. The story in 3 sentences
After a fight on the phone the screen cracks in two: the Boy in his room above, the Girl in hers below, both insisting they are fine, both typing "sorry" and both deleting it. At 3 a.m. neither can sleep, so each writes it on paper instead, and the Postal Dove carries his note down across the crack to find her already waiting at her window with hers. The dove carries hers back, the notes turn out to say the exact same words, the crack heals in gold, and they finally call each other laughing.

## 5. Scene-by-scene prompts
1. **Hook (0–7 s).** Split screen, dark minimal style. Top: the Boy sits on his bed shouting into his phone, small red anger marks. Bottom: the Girl does the same in her room. Both hang up; a white flash and a jagged crack splits the screen across the middle with a shake. Now each sits turned away with arms crossed, phone tossed on the bed.
2. **Fine (7–20 s).** Same split. Both frown with arms crossed. Then both pick up their phones; the screen light shows on their faces; a white bubble above each phone shows "sorry" being typed letter by letter, then deleted. The clock labels jump from 11:09 PM to 1:47 AM.
3. **Night (20–33 s).** Both lie in bed under a blanket, eyes open, at 3:12 AM. Cut to both sitting up as their bedside lamps click on, writing on a small notepad on their knee, then folding the note.
4. **Turning point: the Postal Dove (33–49 s).** Top: he stands at his open window holding the folded note; a white dove lands on the sill and takes it in its beak. The dove flies down across the crack, and where it crosses, the crack turns to a glowing gold seam. Bottom: she is already standing at her window holding her own folded note; she opens it as the dove lands, gasps, then laughs.
5. **Same words (49–64 s).** A big note card over her half: "Sorry. You were right." She hands the dove her note; it flies back up and the rest of the crack heals in gold. A big card over his half: the same words, "Sorry. You were right." He blushes.
6. **Ending (64–80 s).** Both sit on their beds on a phone call, laughing and blushing, lamps warm. The rooms dim; a single spotlight falls on the gold seam in the middle, and the Postal Dove glides in and perches on it holding a small flower. Closing line.

## 6. On-screen text, in order
| Time | Text (line breaks as shown) |
|---|---|
| 0.2–6.7 s | They had a fight. |
| 7.3–11.6 s | Both said / "I'm fine." |
| 12.1–15.95 s | Both typed sorry. |
| 11.9–19.4 s | "sorry" typed and deleted in a message bubble (a prop) |
| 16.0–19.8 s | Both deleted it. |
| 20.4–25.0 s | Neither could sleep. |
| 25.7–31.4 s | So they wrote it / instead. |
| 36.4–41.0 s | The dove / took his first. |
| 42.6–48.6 s | She was already / at the window. |
| 49.5–53.4 s | "Sorry. / You were right." (his note, shown big) |
| 58.0–62.2 s | "Sorry. / You were right." (her note, shown big) |
| 60.8–64.0 s | Same words. |
| 64.4–70.8 s | Next fight, / sorry comes first. |
| 73.0–80 s | A new love story, / every day. |

Small labels "HIM" and "HER" with a clock time sit in the corner of each half. All captions are burned in, white Baloo Da 2 ExtraBold with a dark navy edge, 2 to 4 words per line, no em dashes. No dialogue is heard and no narrator. The library's reading-time check (`core/render/readcheck.mjs`) passed for every caption and both note cards.

## 7. Music prompt (as made)
Quiet original instrumental, 80 seconds, D minor turning to D major. Upright piano, cellos, violas, violins, harp, clarinet, glockenspiel. A tense low string drone for the fight and one heavy piano note on the crack; a four-note falling "sorry" motif on sparse piano in D minor while they sit apart; near silence and a ticking clock while they can't sleep, then soft harp and clarinet as the lamps come on; harp and glockenspiel as the dove takes the note, and the motif turns major on strings as the crack heals; the piano motif in D major for the notes, a warm chord on "Same words"; gentle harp for the call and a long D major chord as the dove settles. No vocals, no lyrics, no existing song: melody and chords written for this episode.

Sound effects, all synthesised for this episode from noise and sine waves: room tone, two muffled phone voices (shaped noise, no words), the crack, a clock tick, phone typing taps, lamp clicks, pencil scribbling, paper rustles, window creaks, dove wing flaps, a golden healing shimmer, a call-connect beep.

## 8. Asset log
| Asset | Source | Licence / status |
|---|---|---|
| All pictures: rooms, windows, beds, lamps, phones, bubbles, notes, crack and gold seam | `ep03.js` and `noir.js` | original, created for this episode |
| Dark minimal kit `noir.js` (stage, spotlight, line props, round-headed figures, crack) | written for this episode | original, created for this episode |
| The Boy and the Girl designs | series designs, no real person's face or likeness | original, created for this series |
| The Postal Dove design (`dove()` in `common.js`) | fixed series design | original, created for this series |
| Drawing engine `engine.js` (a tool; it does not appear on screen) | Lemo-Opuscar library, MIT licence; its LICENSE says films made with it belong to the maker, commercial use included | tool under MIT, output is original |
| Music: melody, chords, arrangement | `mix.py` | original, created for this episode |
| Upright piano, violins, violas, cellos, clarinet samples | VS Chamber Orchestra: Community Edition (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Harp and glockenspiel samples | Versilian Community Sample Library (Versilian Studios) | CC0 1.0 (per the library's sampler licence table) |
| Sound effects | `mix.py` | original, created for this episode |
| Caption font: Baloo Da 2 ExtraBold | Google Fonts | SIL Open Font License 1.1, allowed by the series prompt |
| Note font: Caveat SemiBold; label and bubble font: IBM Plex Mono Regular | Google Fonts | SIL Open Font License 1.1, allowed by the series prompt |
| Style reference | a public account the owner liked; only the general genre was used | nothing copied; no asset taken from it |
| Voices | none | none used |

**Sample licence note.** The CC0 status of the Versilian samples comes from the licence table inside the Lemo-Opuscar sampler; I have not opened the upstream Versilian licence pages myself. The font files are not stored in this repository; download "Baloo Da 2" (800), "Caveat" (600) and "IBM Plex Mono" (400) from Google Fonts to rebuild.

## Files
- `out/ep03-after-the-fight-9x16.mp4`: final video, H.264 + AAC 256k, 80 s
- `common.js` (shared cast), `noir.js` (dark minimal kit), `ep03.js`, `engine.js`, `index.html`, `mix.py`, `master.py`
