# Pravasi 06: online, but he didn't call

Script: `scripts/pravasi-06_online-no-call/`. To change a line, edit `script.tsv`, then run `build/build_script.py`.

- `art/cast.js`, `art/sets.js`: Sreeja, Manoj, Kannan, the sewing room, the shared room in Dubai, the chat phone, and the 14 still boards (`cd art && node shoot.cjs <out dir> [board ...]`).
- `art/scenes.js`: every shot. The `SH6` table maps narration clips to shots, palettes and dissolves.
- `art/film.cjs` loads the files of pravasi-03, 04, 05 and this episode inside nested functions, because some names are used in all of them.

Build, in order (cloud only). S = `pravasi-06_online-no-call`:

1. `python episodes/pravasi-01/voice.py <raw takes> <voice dir> S` writes `voice.wav` and `timings.json`.
2. `node episodes/pravasi-06/art/film.cjs <timings.json> <frames dir> 30` renders the frames. Add `12,40.5` for small stills, `mid.5` for one still halfway through each shot, or `100-130` for one part. Render in parts of about 250 s: one run of the whole film stopped near frame 8,500 with a screenshot timeout.
3. `python episodes/pravasi-06/sfx.py <voice dir>` writes the effects and the mix; `python episodes/pravasi-01/captions.py <timings.json> <out.srt> S` writes the captions.
4. Join frames and `mix.wav` with ffmpeg. Thumbnail: `node episodes/pravasi-06/art/thumb.cjs <out dir>`.

Voice: 104 clips, one take each, no tone tags. Raw takes and timings are in the project files, `voice/raw-final`.

Status 26 Dec 2026: script and look approved by Anees. v2 = longer pauses. v3 = the night moved from 12 to 1:07 AM (Anees's choice): h_01, h_02, l_01 and p_08 re-recorded, clocks and message times changed. For v3, take those four clips and words.json from `voice/raw-final/v3-1am/` and the rest from `voice/raw-final/`. Thumbnail = thumb_D_1-07, made in the thumbnails thread. Waiting for Anees's full watch. Not uploaded.
