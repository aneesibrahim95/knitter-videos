# Character rig (test, 30 Dec 2026)

Heads that turn, hair and cloth that trail, hands with fingers, light from one side. Plain JavaScript that returns SVG, like the current episodes. **A test: Anees has not approved it as the house look yet.**

- `rig.js`: the parts (head space, face, hands, limbs, timing: `key`, `drag`, `blink`).
- `people.js`: Vivek and Neethu from general-22, and Vivek from behind.
- `sample.js`: the 30-second station farewell, seven shots. `voice.js`: loudness of the existing narration, for the mouths.
- `film.cjs`: `node film.cjs <out dir> 30` draws all frames, `node film.cjs <out dir> 30 1.5,8.3` draws stills. Never on the laptop. The sound is general-22 from 61.4 s.

Acting order that works: eyes, then a blink during the head turn, then the new expression, then hair and stole settle.
Head turns look right up to about 42 degrees. No side profile, walk or hug yet.
Blurred layers: `film.cjs` replaces the whole SVG and waits two paints, otherwise Chromium leaves broken tiles in single frames.
