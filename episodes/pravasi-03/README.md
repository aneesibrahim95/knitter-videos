# Pravasi 03: the father his son does not know

Script: `scripts/pravasi-03_father-stranger/` (final, 24 Dec 2026). Look: bright cream by day, night blue at night, round faces.

- `art/cast.js`: Pradeep, Divya, Aadi, Muthashi and the neighbour. Loads after pravasi-01 `base.js`/`more.js` and pravasi-02 `cast.js`.
- `art/sets.js`: yard and gate, hall, bedroom, Riyadh workshop, and the 12 still boards.
- `node art/shoot.cjs <out dir> [board ...]` makes the stills.

The floor tiles measure the distance between father and son. No labels or counters on them.

- `art/scenes.js`: every shot. The `SH3` table maps narration clips to shots, palettes and dissolves.
- `art/film.cjs` opens pravasi-02's `film.html` for its helpers and loads this episode's files inside one function, because some names are used in both.

Build, in order (cloud only). S = `pravasi-03_father-stranger`:

1. `python episodes/pravasi-01/voice.py <raw takes> <voice dir> S` writes `voice.wav` and `timings.json`.
2. `node episodes/pravasi-03/art/film.cjs <timings.json> <frames dir> 30` renders the frames. Add `12,40.5` for small stills, `mid` for one still per shot, or `100-130` for one part.
3. `python episodes/pravasi-03/sfx.py <voice dir>` writes the effects and the mix; `python episodes/pravasi-01/captions.py <timings.json> <out.srt> S` writes the captions.
4. Join frames and `mix.wav` with ffmpeg. Thumbnail: `node episodes/pravasi-03/art/thumb.cjs <out dir>`.

Voice: 98 clips, one take each, no tone tags. Raw takes and timings are in the project files, `voice/raw-final`.

Aadi's lines h_03 and l_06 are recordings Anees sent, made into a child's voice by `kid_voice.py` and saved as takes with speed 1 in `speeds.json` (level matched to about -16.5 LUFS). t_13 and p_08 are still Amal's until Anees records them.
