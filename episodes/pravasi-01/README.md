# Pravasi 01: the empty daily call

- Script, tones and cues: `scripts/pravasi-01_empty-daily-call/`.
- `art/base.js`: palettes, Reena, Saji and the approved rooms (look round 2). `art/more.js`: Alan, Ammachi, Biju, Saji's sister, the riders and the other sets.
- Every figure is a function of its pose (`look`, `lid`, `brow`, `mouth`, `say`, `smile`, `nod`), so the film can animate them frame by frame.
- Day uses `DAY`, night uses `N`. Sunday (t_02, t_03) uses `SUN`: a pink kurta, because it is two weeks later.
- Stills: `node art/shoot.cjs <out dir> [board ...]`. Reference images are in `/mnt/project-files/scripts/pravasi-01_empty-daily-call/cast-and-sets/`.
- `art/hook.js`: the opening call (h_01 to h_12). `art/scenes.js`: every shot from d_01 to e_09, with the `SHOTS` table that maps narration lines to shots, palettes and dissolves.
- Build, in order (cloud only):
  1. `python voice.py <raw takes> <voice dir>` joins the takes and writes `timings.json`. Final takes: `/mnt/project-files/scripts/pravasi-01_empty-daily-call/voice/raw-final/`.
  2. `node art/film.cjs <voice dir>/timings.json <frames dir> 30` renders JPEG frames. Add `12,40.5` for small stills or `100-130` for one part.
  3. `python sfx.py <voice dir>` writes the effects and the mix; `python captions.py <timings.json> <out.srt>` writes the captions.
  4. Join frames and `mix.wav` with ffmpeg.
- After a line is redone, rerun all four steps. Shots, effects and captions follow the new timing.
- `node art/thumb.cjs <out dir>` renders the thumbnails. `UPLOAD_KIT.md` has the title, description and chapters.
