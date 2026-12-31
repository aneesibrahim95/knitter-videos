# Covers for the 30 Shorts of 31 Dec 2026

`node render.cjs <out> <1|2> [ids]` (cloud only). 1 = 1080x1920 for Instagram, 2 = 2160x3840 for YouTube.
These replace `cover_A` / `cover_B` in `episodes/short-*/art/thumb.js`.

- People, rooms and props are the long episodes' own code, so faces and clothes match.
- One composition per Short. Anything drawn with `H()` is checked against Instagram's grid crop (y 240 to 1680).
- The check always reports `1:40`: it measures the font's line box. The digits themselves are inside.
- Anees's verdict: not given yet (31 Dec 2026).
