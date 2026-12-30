# Character rig (test, 30 Dec 2026)

Heads that turn, hair and cloth that trail, hands with fingers, light from one side. Plain JavaScript that returns SVG, like the current episodes. **A test: Anees has not approved it as the house look yet.**

- `rig.js`: the parts (head space, face, hands, limbs, timing: `key`, `drag`, `blink`).
- `people.js`: Vivek and Neethu from general-22, and Vivek from behind.
- `sample.js`: the 30-second station farewell, seven shots. `voice.js`: loudness of the existing narration, for the mouths.
- `film.cjs`: `node film.cjs <out dir> 30` draws all frames, `node film.cjs <out dir> 30 1.5,8.3` draws stills. Never on the laptop. The sound is general-22 from 61.4 s.

Acting order that works: eyes, then a blink during the head turn, then the new expression, then hair and stole settle.
Head turns look right up to about 42 degrees. No side profile, walk or hug yet.
Blurred layers: `film.cjs` replaces the whole SVG and waits two paints, otherwise Chromium leaves broken tiles in single frames.

## Version 2: 70% Knitter, 30% new acting (31 Dec 2026)
Anees found version 1 (`rig.js`, `people.js`, `sample.js`) too close to the reference video and asked for about 30% influence. `gentle.js` keeps general-22's own drawings, colours, sets, bubbles and cuts, and only adds acting: `face` (turns the head, eyes shut while it changes side), `tilt`, `swing` (hair trails), `gulp`, and a few simple hands. Draw it with `node film-gentle.cjs <general-22 timings.json> <out dir> [stills]`. Also a test, not yet approved.

## Version 3: character design too (31 Dec 2026)
Anees: take character design insights as well, not just the movement. `design3.js` redraws Vivek and Neethu at the same size and palette, with the version 2 acting: clumped hair with loose strands, drawn nose, jaw, clean face with one narrow shadow, tapered brows, ears, cloth folds, and one personal detail each (her jhumka and gold-edged stole; his open shirt over a tee and pocket pen). `OLD=1 node film-gentle.cjs ...` draws version 2. Not yet approved.
