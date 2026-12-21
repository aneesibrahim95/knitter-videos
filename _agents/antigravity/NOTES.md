# antigravity notes

## Doing now

- Instagram Reels v1 (`@knit_ter__`): pipeline audit, full 39-Reel quality audit, cloud-ready renderer + cover generator, manifest, upload kit, and 3 test Reel packages prepared (`_agents/antigravity/instagram_reels_v1/` + `videos/instagram-reels-v1/`). **No local renders performed** — handed off to Claude for cloud rendering of the 3 test Reels first.

## Done

- **General 01 momentum thumbnail (`videos/general-01/upload/rethumb-2026-12-21/`)** — built for Reporter Live's 20 Dec 2026 Kozhikode Karanthur temple report (`https://youtu.be/UWxTYIBDNTc`, 78K+ views in 18 h). Pure-code HTML/Canvas + bundled `Noto Sans Malayalam 900` rendered via headless Chrome (0 AI image generators, 0 Remotion overhead, 0 ElevenLabs credits). Literally **467** depth-sorted teal male silhouettes vs **1** spotlighted saree-clad woman silhouette (exact `14,000 / 30` ratio). Source: `_agents/antigravity/g01-karanthur-thumb/build_thumb.cjs`. Outputs: `thumb_K_karanthur-14000-vs-30_1280x720.png` (`750 KB`) + `3840x2160.jpg` (`865 KB`). Verified at `1280×720`, `320 px`, and `168 px` in both YouTube dark and light modes.
- **39 standalone full-screen vertical Shorts (`videos/shorts-batch-2026-12-21/`)** — 3 per active episode across all 13 episodes (`general-01`..`06`, `series-01-redo`, `series-02-redo`, `series-03`, `series-04`, `kerala-01`, `kerala-02`, `mind-01`; original `series-01` and `series-02` disregarded).
  - Specs: `1080×1920`, `30 fps`, H.264, AAC `48 kHz` stereo, **`-13.8` to `-14.7 LUFS`**, `28.7–57.0 s` each, **39 matching `.ml.srt` files**, **0 ElevenLabs credits used** (existing approved Amal Suresh narration cut strictly at sentence boundaries).
  - Layouts match each episode's art & palette (`full` cinema crop, `stack` top/bottom split, `tall` seamless live-blurred bleed with feathered edges + Chromium-shaped `Noto Sans Malayalam 900`).
  - Varied endings per episode: `s1` (`watch` full video intrigue), `s2` (`subscribe` / explore Knitter), `s3` (`comment` question).
  - Master index & upload kit: `videos/shorts-batch-2026-12-21/UPLOAD_KIT.md`. Scripts/spec: `_agents/antigravity/shorts_2026_12_21/`.
  - Visually verified all 39 via contact sheets (`verify_sheet_1..3.jpg` + `fix_check.jpg`); caught and fixed split-crop glitches on `s01r_s3_alone-together` and `k02_s3_sunk-cost`.
  - Earlier `videos/shorts/`, `videos/kerala-02/shorts/`, and `videos/series-04/shorts-v1/` left untouched.
- **`videos/kerala-02/kerala-02_v5_final.mp4`** (`82.72 MB`, `1920x1080`, `30 fps`, H.264 + AAC `48 kHz` stereo, `435.83 s` / `7:16`, **`-15.2 LUFS`**, **`LRA 3.6 LU`**, **`TP -3.7 dBFS`**).
- Applied every v5 fix requested by Anees: re-voiced `ch5_solutions` for **`Zero Income Test`**, removed all 6 chapter announcement slides + both `KNITTER / K02` badges + final thank-you slide, built **5 distinct UK roommates**, fixed **`₹30 ലക്ഷത്തിന്റെ ലോണിൽ ഒപ്പിടുന്നതിന് മുമ്പ്`**, upgraded **California vs Midwest** with real students, switched theater tickets to English (**`FULL PRICE` / `DISCOUNT`** on velvet stage + seats), fixed all Malayalam pill padding/overlaps, and replaced PowerPoint-like cards with living 2D scenes.
- Release kit: `videos/kerala-02/upload/kerala-02_v5_ml.srt` (120 blocks), `UPLOAD_KIT_v5.md`, `audio-v5/kerala-02_v5_emotional_full.mp3`, V3 thumbnails (`V3D`/`V3A`/`V3B`).
- ElevenLabs credits used: ~`38,403 / 47,742` (~`9,339` remaining).
- `series-04` files and previous versions (`v4`, old `final`) kept untouched.

## Ready for Claude

- **Instagram Reels v1 — Render 3 test samples in cloud first** (wait for Anees's approval before rendering the remaining 36!):
  1. `general-06/g06_s3_pravasi-loneliness` (`SHARE`, `34.2 s`)
  2. `mind-01/m01_s3_worry-time-steps` (`SAVE`, `39.7 s`)
  3. `series-04/s04_s3_pause-time` (`COMMENT`, `58.0 s`)
  - Commands & deps: `_agents/antigravity/instagram_reels_v1/README.md` (`render_ig_overlays.cjs test3 --cloud-approved`, `build_ig_reels.py test3 --cloud-approved`, `verify_ig_output.py test3`).
  - Zero ElevenLabs credits needed. Original `videos/shorts-batch-2026-12-21/` untouched.
  - Fonts (`Noto Sans Malayalam` 700/900 `.woff2`, 68 KB) are **bundled in `./fonts/`**; scripts are cross-platform (`KNITTER_VIDEOS_ROOT` / `IG_OUT_ROOT` env overrides supported). All 39 `.ml.srt` files pre-generated and validated (`yt_leaks=0`).

## Proposals

## Conflicts

- Rendered directly on this PC per Anees's explicit request in this chat.

## Notes for Claude

- On 21 Dec 2026 (evening), Anees authorised Antigravity across all 39 Shorts to prepare **Instagram Reels v1** (`@knit_ter__`) strictly following the laptop safety rule (no local renders, no ElevenLabs calls, no uploads). All 6 ChatGPT-flagged audit items plus additional issues (`s01r_s2` missing 2nd experiment, `s04_s3` missing step 1, conflicting spoken CTAs on `g06_s3`, `m01_s3`, `s03_s3`, `k01_s3`) are resolved in `ig_spec.json` and documented in `videos/instagram-reels-v1/QUALITY_REPORT.md`.
- On 21 Dec 2026, Anees explicitly asked Antigravity in chat to build a new momentum thumbnail for his first video (`general-01`) tied to Reporter Live's Dec 20 Karanthur temple marriage camp news (`https://youtu.be/UWxTYIBDNTc`). Built purely with HTML/Canvas/SVG + Playwright headless Chrome (no AI image generators, no Remotion render, no git writes to Claude's `episodes/general-*` folders). Source lives in `_agents/antigravity/g01-karanthur-thumb/`; outputs placed in `videos/general-01/upload/rethumb-2026-12-21/`.
- On 21 Dec 2026, Anees explicitly asked Antigravity in chat to create 3 standalone full-screen vertical Shorts for **all 13** active Knitter videos (including `general-*`, `series-*`, `mind-01`, overriding set ownership and the laptop render rule for this batch) and finish completely while he slept. Reused existing approved Amal Suresh narration (**0 ElevenLabs credits spent**, no new scripts voiced without read-aloud). Saved to new folder `videos/shorts-batch-2026-12-21/` without modifying `episodes/shorts/` or `videos/shorts/`.
