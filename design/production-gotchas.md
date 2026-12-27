# Production gotchas (verified fixes)

Read before building audio, captions, Shorts or thumbnails. Each row was hit in a real build and fixed.
Source: Antigravity's Kerala 02 v5 build (21 Dec 2026, `_agents/antigravity/HANDOFF_LEARNINGS_FOR_CLAUDE.md` §2),
checked by Claude against `episodes/kerala-02/build_v5_audio.py` and the tools' documentation.
Add new rows here (Claude edits; other agents propose in their NOTES.md).

## Voice (ElevenLabs `eleven_v4`, Amal Suresh)

| Problem | Fix |
|---|---|
| `ബികോം` / `B.Com` read as "became" | Write **`ബി കോം`** (space, no dot) in `narration.tsv`. Same idea for other abbreviations: spell the letters as separate Malayalam words. |
| One wrong word in a long take forces a full re-take | Keep per-take text short enough that a re-take is cheap. Credits are shared and limited: check `account_get_usage` before and after. |

## Audio mix (ffmpeg)

| Problem | Fix |
|---|---|
| `alimiter` pushes the level back up after loudness normalisation | `alimiter` normalises its output by default (`level=enabled`). Always pass **`alimiter=limit=0.80:level=disabled:attack=5:release=60`**. K02 master hit -15.2 LUFS, TP -3.7 dBFS with it. |
| `atempo` on a whole file also shortens the pauses | Speed speech segments only and rebuild the gaps yourself (see `build_v5_audio.py`, `speed_speech_preserve_pauses`). Add a short fade at every cut or it clicks. |

## Drawing the film (SVG art, `film.cjs`)

| Problem | Fix |
|---|---|
| A full run of about 15,000 frames crashed near frame 8,500 | Draw in parts. `tools/make-video/make_video.py` draws one minute at a time and redraws missing frames. |
| A later episode's art overwrote names from an earlier one | `film.cjs` loads each episode's files inside nested functions. Keep that. |
| A gradient from another episode appeared in a cover | Gradient ids repeat (`sky`, `wall`). Give new ones a unique prefix. |
| The end cards covered the couple | Keep the right side empty for the last 6 seconds. |
| One line sounded much faster than the rest | Put its id and a lower speed in `speeds.json` next to the takes, e.g. `{"t_07b": 1.05}`. |

## Malayalam text in headless Chrome / Remotion

| Problem | Fix |
|---|---|
| Malayalam falls back to thin Nirmala UI (Windows) or a missing glyph box (Linux cloud) in standalone HTML/SVG | Embed the font: base64 `@fontsource/noto-sans-malayalam` `.woff2` files (`malayalam` + `latin` subsets, weights 700 and 900) in `@font-face`. In Remotion use `@remotion/google-fonts/NotoSansMalayalam` or `staticFile` + `loadFont`, and wait for it before the first frame. Bundled copies: `_agents/antigravity/instagram_reels_v1/fonts/`. |
| Pill/box text clips or overlaps (Malayalam glyphs are wider than Latin) | Best fix: **measure** the text with the real font (`measureText` from `@remotion/layout-utils`, or canvas `measureText` after `document.fonts.ready`). Fallback estimate if you can't measure: `1.04 × size` per Malayalam base letter, `0.28 × size` per vowel sign or virama, plus `3.4 × size` horizontal pill padding. |
| Emoji renders as an empty box under `WebkitTextStroke` (stroked captions) | No emoji in burned-in text. Draw arrows/icons as SVG or use plain glyphs like `⬇` that the embedded font covers. |
| SVG `<text>` ignores `\n` | One `<text>` (or `<tspan>` with `dy`) per line. |
| Last word wraps alone onto line 2 in captions | `textWrap: 'balance'` on the caption container. |
| Spelling errors only caught on screen (`മനസ്സികാരോഗ്യ` → `മാനസികാരോഗ്യ`) | Read every on-screen Malayalam string in a contact sheet before the full render. |

## Code

| Problem | Fix |
|---|---|
| Remotion "x is not a function" on a helper | Helpers imported into `.tsx` must be ESM (`export function`), not CommonJS `module.exports`. |
| PowerShell 5.1 breaks `python -c "..."` quoting | Write a `.py` file and run it. Never pipe Malayalam through PowerShell. |

## Thumbnails and stills

| Problem | Fix |
|---|---|
| 4K thumbnail looks soft because it was upscaled from 1280×720 | Render the vector scene natively at 3×: headless Chrome `--window-size=1280,720 --force-device-scale-factor=3`, Playwright `deviceScaleFactor: 3`, or Remotion `npx remotion still --scale=3`. Gives a true 3840×2160 PNG (K02 V5D: 277 KB). |

## Research

| Problem | Fix |
|---|---|
| `yt-dlp` auto-subs return HTTP 429 | Download a short audio slice instead and measure pauses in the 220–3200 Hz band (`tools/delivery-analysis/`). |
