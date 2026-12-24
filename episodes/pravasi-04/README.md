# Pravasi 04: whose hands the money goes to

Script: `scripts/pravasi-04_who-holds-the-money/` (final, 25 Dec 2026). To change a line, edit `script.tsv`, then run `build/build_script.py`.

- `art/cast.js`: Nazeera, Shafeek, Minnu and Umma. Loads after the cast files of pravasi-01, 02 and 03.
- `art/sets.js`: Umma's room, front room, Muscat bakery and bunk room, the shops, the notebook, the sandal, and the 14 still boards.
- `cd art && node shoot.cjs <out dir> [board ...]` makes the stills.

Look v2 (Anees, 25 Dec 2026): faces halfway between videos 1 to 3 and Kerala 02. `face4()` in `cast.js` draws solid dark eyes, one small nose on the outline, a small mouth and a 13% larger head; skin, clothes and sets are unchanged. Look v1 is in git history (commit before this one).

- `art/scenes.js`: every shot. The `SH4` table maps narration clips to shots, palettes and dissolves.
- `art/film.cjs` loads pravasi-03's files and this episode's inside nested functions, because some names are used in both.

Build, in order (cloud only). S = `pravasi-04_who-holds-the-money`:

1. `python episodes/pravasi-01/voice.py <raw takes> <voice dir> S` writes `voice.wav` and `timings.json`.
2. `node episodes/pravasi-04/art/film.cjs <timings.json> <frames dir> 30` renders the frames. Add `12,40.5` for small stills, `mid.5` for one still halfway through each shot, or `100-130` for one part.
3. `python episodes/pravasi-04/sfx.py <voice dir>` writes the effects and the mix; `python episodes/pravasi-01/captions.py <timings.json> <out.srt> S` writes the captions.
4. Join frames and `mix.wav` with ffmpeg. Thumbnail: `node episodes/pravasi-04/art/thumb.cjs <out dir>`.

Voice: 101 clips, one take each, no tone tags. Raw takes and timings are in the project files, `voice/raw-final`.
