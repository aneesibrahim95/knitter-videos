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

Voice: 105 clips in use, one take each, no tone tags. The first 103 cost 3,859 credits (8 lines were later cut) and the 10 clips for v3 cost 235. Raw takes and timings are in the project files, `voice/raw-final`.

Status 26 Dec 2026: v3 built after Anees's notes on v2 (more emotion, better pacing). It adds the daughter's three scenes, cuts 8 slow lines, and has no pause under 0.7 s. Waiting for Anees's full watch. Not uploaded.
