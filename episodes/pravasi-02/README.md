# pravasi-02: the wife who cries alone

Script: `scripts/pravasi-02_crying-alone/`. Look: pravasi-01's cream day and navy night palettes with a new cast and sets.

- `art/cast.js`: Anju, Vinod, Malu, Amma, the visiting relative.
- `art/sets.js`: bathroom, Thrissur house, dusk veranda, supermarket, Vinod's room, hospital, night street with the auto, and the still boards.
- `art/index.html` loads `../pravasi-01/art/base.js` and `more.js` first, so changing those changes both episodes.

- `art/scenes.js`: every shot, with the `SH2` table that maps narration clips to shots, palettes and dissolves. Vinod's shots are mirrored so the calls cut like a conversation.
- Stills of the cast and sets: `cd art && node shoot.cjs <out dir> [board ...]`. Thumbnail: `node art/thumb.cjs <out dir>`.

Build, in order (cloud only). S = `pravasi-02_crying-alone`:

1. `python ../pravasi-01/voice.py <raw takes> <voice dir> S` writes `voice.wav` and `timings.json`. Before the voice exists, `python est_timings.py <out.json>` estimates the timings.
2. `node art/film.cjs <timings.json> <frames dir> 30` renders the frames. Add `12,40.5` for small stills or `100-130` for one part.
3. `python sfx.py <voice dir>` writes the effects and the mix; `python ../pravasi-01/captions.py <timings.json> <out.srt> S` writes the captions.
4. Join frames and `mix.wav` with ffmpeg.

Status: voice recorded (112 clips, one take each, no tone tags). Raw takes and timings are in the project files, `voice/raw-final`.
