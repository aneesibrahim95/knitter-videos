# Pravasi 01: the empty daily call

- Script, tones and cues: `scripts/pravasi-01_empty-daily-call/`.
- `art/base.js`: palettes, Reena, Saji and the approved rooms (look round 2). `art/more.js`: Alan, Ammachi, Biju, Saji's sister, the riders and the other sets.
- Every figure is a function of its pose (`look`, `lid`, `brow`, `mouth`, `say`, `smile`, `nod`), so the film can animate them frame by frame.
- Day uses `DAY`, night uses `N`. Sunday (t_02, t_03) uses `SUN`: a pink kurta, because it is two weeks later.
- Stills: `node art/shoot.cjs <out dir> [board ...]`. Reference images are in `/mnt/project-files/scripts/pravasi-01_empty-daily-call/cast-and-sets/`.
