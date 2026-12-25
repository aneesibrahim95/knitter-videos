# Kerala 04: one more year

Script: `scripts/kerala-04_one-more-year/`. To change a line, edit `script.tsv`, then run `build/build_script.py`.

- `art/cast.js`: Ashokan at three ages, Shobha, Babu, Vishnu and the neighbour, in look v2 (`face4()` from pravasi-04). Loads after the cast files of pravasi-01 to 06.
- `art/sets.js`: the nail and calendars, the Sharjah room, the house with and without its upper floor, and the 16 still boards.
- `cd art && node shoot.cjs <out dir> [board ...]` makes the stills.

- `art/scenes.js`: every shot. The `SHK` table maps narration clips to shots, palettes and dissolves.
- `art/film.cjs` loads the files of pravasi-03 to 05 and this episode inside nested functions, because some names are used in all of them.

Build, in order (cloud only). S = `kerala-04_one-more-year`:

1. `python episodes/pravasi-01/voice.py <raw takes> <voice dir> S` writes `voice.wav` and `timings.json`.
2. `node episodes/kerala-04/art/film.cjs <timings.json> <frames dir> 30` renders the frames. Add `12,40.5` for small stills, `mid.5` for one still halfway through each shot, or `100-130` for one part.
3. `python episodes/kerala-04/sfx.py <voice dir>` writes the effects and the mix; `python episodes/pravasi-01/captions.py <timings.json> <out.srt> S` writes the captions.
4. Join frames and `mix.wav` with ffmpeg. Thumbnail: `node episodes/kerala-04/art/thumb.cjs <out dir>`.

Voice: 103 clips, one take each, no tone tags, 3,859 credits. Raw takes and timings are in the project files, `voice/raw-final`.

Status 25 Dec 2026: script and look approved by Anees. Full video v2 built (v1 with an end frame that leaves room for end-screen cards), waiting for Anees's full watch. Not uploaded.
