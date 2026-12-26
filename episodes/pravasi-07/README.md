# pravasi-07: the neighbours' eyes

Look v2 (approved for this series with video 4). Script and look approved by Anees on 25 Dec 2026. v2 has longer pauses, because v1 felt rushed. v3 (current) is v2 with the last shot redrawn: the people stand to the left, so the end-screen cards have the right third. Planned for Wed 30 Dec 2026, 10:30 PM IST; not yet confirmed as scheduled.

- Script source: `scripts/pravasi-07_neighbours-eyes/script.tsv`; rebuild with `build/build_script.py`.
- Art: `art/cast.js` (people), `art/sets.js` (places and the 15 still boards). It reuses the helpers of episodes pravasi-01 to pravasi-06.
- Stills: `cd art && node shoot.cjs <out dir> [board ...]`.
- Continuity: the yellow churidar goes from the lane to the bottom of the almirah, stays there through both night calls, then back to the lane. Her class books join it after the first night call.
- `art/scenes.js`: every shot. The `SH7` table maps narration clips to shots, palettes and dissolves.
- `art/film.cjs` loads the files of pravasi-03, 04, 05 and this episode inside nested functions, because some names are used in several of them.

Build, in order (cloud only). S = `pravasi-07_neighbours-eyes`:

1. `python episodes/pravasi-01/voice.py <raw takes> <voice dir> S` writes `voice.wav` and `timings.json`.
2. `node episodes/pravasi-07/art/film.cjs <timings.json> <frames dir> 30` renders the frames. Add `12,40.5` for small stills, `mid.5` for one still halfway through each shot, or `100-130` for one part.
3. `python episodes/pravasi-07/sfx.py <voice dir>` writes the effects and the mix; `python episodes/pravasi-01/captions.py <timings.json> <out.srt> S` writes the captions.
4. Join frames and `mix.wav` with ffmpeg. Thumbnail: `node episodes/pravasi-07/art/thumb.cjs <out dir>`.

Voice: 113 clips, one take each, no tone tags. Raw takes and timings are in the project files, `voice/raw-final` (`timings_v2.json` belongs to video v2). Keep `speeds.json` next to the takes: it plays t_07b at 1.05x instead of 1.25x.
