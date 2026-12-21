# Knitter Instagram Reels v1 (`@knit_ter__`) — Cloud Render Handoff

No local renders were run (laptop safety rule strictly honored). No ElevenLabs credits used. Zero uploads performed.
All Malayalam fonts (`Noto Sans Malayalam` 700/900 + Latin `.woff2`, 68 KB total) are **bundled in `./fonts/`**, so cloud containers do **not** need `remotion-workspace/`.

## Cloud Requirements
- **3 test Reels (`test3`):** ~2 min on 2 vCPU / 4 GB RAM · ~15–20 MB MP4s + 3 covers (`1080×1920`). Cost: `$0` extra on existing cloud container.
- **Full 39 Reels (`all`):** ~18–25 min sequential (~5 min parallel) on 2 vCPU / 4 GB RAM · ~260–320 MB MP4s + ~15 MB covers. **Gate:** Wait for Anees's explicit approval of the 3 test Reels before running `all`.
- **Dependencies:** Node + Playwright Chromium, Python 3.12 + Pillow, FFmpeg.

## Environment Overrides (if cloud paths differ from repo layout)
- `KNITTER_VIDEOS_ROOT` — directory containing the 13 episode folders (`general-01/general-01_v4.mp4`, etc.). Defaults to `<repo>/videos`.
- `IG_OUT_ROOT` — output directory for Instagram Reels. Defaults to `<repo>/videos/instagram-reels-v1`.

## Exact Commands (Claude Cloud Only)
```bash
# Phase 1: Render ONLY the 3 test Reels + covers + QA contact sheet
node _agents/antigravity/instagram_reels_v1/render_ig_overlays.cjs test3 --cloud-approved
python3 _agents/antigravity/instagram_reels_v1/build_ig_reels.py test3 --cloud-approved
python3 _agents/antigravity/instagram_reels_v1/verify_ig_output.py test3

# Phase 2 (ONLY after Anees approves the 3 test Reels):
node _agents/antigravity/instagram_reels_v1/render_ig_overlays.cjs all --cloud-approved
python3 _agents/antigravity/instagram_reels_v1/build_ig_reels.py all --cloud-approved
python3 _agents/antigravity/instagram_reels_v1/verify_ig_output.py all
```

## Outputs
- `videos/instagram-reels-v1/<ep>/<id>_IG.mp4` (`1080×1920`, `30 fps`, H.264 `yuv420p` bt709, AAC `48 kHz` stereo, `-14.5 LUFS`)
- `videos/instagram-reels-v1/<ep>/<id>_IG.ml.srt` (all **39** already pre-generated!)
- `videos/instagram-reels-v1/<ep>/<id>_IG_cover.png` (`1080×1920`, essential content inside centered `900×900` crop-safe square)
- `docs/` (git-tracked mirrors) + `videos/instagram-reels-v1/`:
  - `INSTAGRAM_MANIFEST.json` (39 entries, exact schema)
  - `INSTAGRAM_UPLOAD_KIT.md` (captions, hashtags, parent YouTube URLs)
  - `QUALITY_REPORT.md` (full audit of all 39 + all 6 ChatGPT flags + independent fixes)
