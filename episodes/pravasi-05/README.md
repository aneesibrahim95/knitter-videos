# Pravasi 05: coming home for good

Script: `scripts/pravasi-05_coming-home/`. To change a line, edit `script.tsv`, then run `build/build_script.py`.

- `art/cast.js`: Jose, Lisy, Anna and the neighbour, in look v2 (`face4()` from pravasi-04). Loads after the cast files of pravasi-01 to 04.
- `art/sets.js`: front yard, dining room, godown, kitchen with the tins, bedroom, the paper, the suitcase, and the 14 still boards.
- `cd art && node shoot.cjs <out dir> [board ...]` makes the stills.

- `art/scenes.js`: every shot. The `SH5` table maps narration clips to shots, palettes and dissolves.
- `art/film.cjs` loads the files of pravasi-03, pravasi-04 and this episode inside nested functions, because some names are used in all three.

Build, in order (cloud only). S = `pravasi-05_coming-home`:

1. `python episodes/pravasi-01/voice.py <raw takes> <voice dir> S` writes `voice.wav` and `timings.json`.
2. `node episodes/pravasi-05/art/film.cjs <timings.json> <frames dir> 30` renders the frames. Add `12,40.5` for small stills, `mid.5` for one still halfway through each shot, or `100-130` for one part.
3. `python episodes/pravasi-05/sfx.py <voice dir>` writes the effects and the mix; `python episodes/pravasi-01/captions.py <timings.json> <out.srt> S` writes the captions.
4. Join frames and `mix.wav` with ffmpeg. Thumbnail: `node episodes/pravasi-05/art/thumb.cjs <out dir>`.

Voice: 102 clips, one take each, no tone tags. Raw takes and timings are in the project files, `voice/raw-final`.

Status 25 Dec 2026: script and look approved by Anees. Full video v1 rendered, waiting for Anees's full watch. Not uploaded.
