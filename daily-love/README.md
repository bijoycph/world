# Daily Love Story

A daily series of short original love-story animations about one fictional, unnamed couple ("the Boy" and "the Girl").
Made with the open-source Lemo-Opuscar library (https://github.com/lemomo-ai/lemo-opuscar).

- `SERIES_PROMPT.md`: the standing instruction, the Story Bank and the episode log.
- `ep01-same-sunset/`: Episode 1, "The Same Sunset" (vertical 9:16, 78 s). Final video in `out/`, episode sheet in `EPISODE-01.md`.

## Rebuilding an episode
Copy the episode folder into a Lemo-Opuscar clone under `films/daily-love/`, add the caption fonts (`fonts/bn.css` plus its `.woff2` files, SIL OFL 1.1, from `films/arpa-birthday/fonts/` or Google Fonts "Baloo Da 2"), then from the library root:

    node core/render/video.mjs films/daily-love/ep01-same-sunset --fps 30 --size 1080x1920 --out films/daily-love/ep01-same-sunset/out/video.mp4
    .venv/bin/python films/daily-love/ep01-same-sunset/mix.py
    .venv/bin/python films/daily-love/ep01-same-sunset/master.py

then mux `out/video.mp4` and `out/mix_master.wav` with ffmpeg.
