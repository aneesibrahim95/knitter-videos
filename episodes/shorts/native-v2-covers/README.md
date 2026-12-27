# Covers for the native 9:16 Shorts

Each cover is a frame of the Short itself, so the characters match, with the caption removed and a 2 to 5 word headline.
Needs the kit in `episodes/shorts/native-v2/` (PR 6).

- `covers.json`: per Short: time in seconds, zoom, centre x, centre y, headline lines (the last line is yellow).
- `KIT=<path to native-v2> node cover.cjs covers.json <out> 2 [ids]` renders 2160x3840 PNGs.
- `KIT=<path> node old.cjs <out> 2`: covers for three older cropped Reels; needs frames at `old/{k02,g05,g02}.png`.
- Keep words and faces inside y 240 to 1680 (Instagram's 3:4 profile grid) and check at 130 px wide.

YouTube Studio accepts an uploaded thumbnail on Shorts (seen on Knitter, 26 Dec 2026; official size 2160x3840).
Instagram's web edit window and Meta Business Suite show no cover option for a published or scheduled Reel.
