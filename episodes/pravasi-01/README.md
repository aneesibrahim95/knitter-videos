# Pravasi 01: the empty daily call

- Script, tones and cues: `scripts/pravasi-01_empty-daily-call/`.
- `art/base.js`: palettes, Reena, Saji and the approved rooms (look round 2). `art/more.js`: Alan, Ammachi, Biju, Saji's sister, the riders and the other sets.
- Every figure is a function of its pose (`look`, `lid`, `brow`, `mouth`, `say`, `smile`, `nod`), so the film can animate them frame by frame.
- Day uses `DAY`, night uses `N`. Sunday (t_02, t_03) uses `SUN`: a pink kurta, because it is two weeks later.
- Stills: `node art/shoot.cjs <out dir> [board ...]`. Reference images are in `/mnt/project-files/scripts/pravasi-01_empty-daily-call/cast-and-sets/`.
- `art/hook.js`: the opening call (h_01 to h_12), timed from the voice timings. Render: `node art/film.cjs <opening_timings.json> <frames dir> 30`, then join the frames and the voice with ffmpeg. Preview: `/mnt/project-files/videos/pravasi-01/pravasi-01_opening_with-tags_v1.mp4` and `pravasi-01_opening_no-tags_v2.mp4`.
