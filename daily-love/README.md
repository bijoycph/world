# Postal Doves (@postaldoves)

A daily series of short original love-story animations about one fictional, unnamed couple ("the Boy" and "the Girl").
Made with the open-source Lemo-Opuscar library (https://github.com/lemomo-ai/lemo-opuscar).

- `SERIES_PROMPT.md`: the standing instruction, the Story Bank and the episode log.
- `ep01-41-sunsets/`: Episode 1, "41 Sunsets" (vertical 9:16, 81 s). Final video in `out/`, episode sheet in `EPISODE-01.md`. `common.js` holds the shared cast: the Boy, the Girl and the Postal Dove.
- `ep02-whole-roll/`: Episode 2, "One Whole Roll of Tape" (vertical 9:16, 82 s, paper cut-out style). Final video in `out/`, episode sheet in `EPISODE-02.md`. `papercut.js` is the paper cut-out kit.
- `ep03-after-the-fight/`: Episode 3, "After the Fight" (vertical 9:16, 80 s, dark minimal split screen). Final video in `out/`, episode sheet in `EPISODE-03.md`. `noir.js` is the dark minimal kit.
- `ep04-practice-interviewer/`: Episode 4, "The Practice Interviewer" (vertical 9:16, 82 s, pencil sketch on notebook paper). Final video in `out/`, episode sheet in `EPISODE-04.md`. `sketch.js` is the pencil sketch kit.

## Rebuilding an episode
Copy the episode folder into a Lemo-Opuscar clone under `films/daily-love/`, add the caption fonts (`fonts/bn.css` plus its `.woff2` files, SIL OFL 1.1, from Google Fonts "Baloo Da 2", weight 800; Episodes 2, 3 and 4 also need `fonts/latin.css` with "Caveat" 600, and Episode 3 "IBM Plex Mono" 400), then from the library root:

    node core/render/video.mjs films/daily-love/ep01-41-sunsets --fps 30 --size 1080x1920 --out films/daily-love/ep01-41-sunsets/out/video.mp4
    .venv/bin/python films/daily-love/ep01-41-sunsets/mix.py
    .venv/bin/python films/daily-love/ep01-41-sunsets/master.py

then mux `out/video.mp4` and `out/mix_master.wav` with ffmpeg.
