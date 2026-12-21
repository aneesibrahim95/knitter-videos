import json
from pathlib import Path

ROOT = Path(r"c:\Users\anees\Desktop\Youtube project")
WORK = ROOT / "_agents/antigravity/shorts_2026_12_21/work"
OUT = ROOT / "videos/shorts-batch-2026-12-21"
report = json.loads((WORK / "verify_report.json").read_text(encoding="utf-8"))

for r in report:
    mp4 = OUT / r["file"]
    if mp4.exists():
        r["sizeMB"] = round(mp4.stat().st_size / (1024 * 1024), 1)
(WORK / "verify_report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")

total_mb = sum(r["sizeMB"] for r in report)
total_s = sum(r["dur"] for r in report)

lines = [
    "# Knitter Standalone Vertical Shorts — Batch 2026-12-21 (39 Shorts)",
    "",
    "3 standalone full-screen vertical Shorts (`1080×1920`, `30 fps`, H.264, AAC `48 kHz` stereo, **`-13.8` to `-14.7 LUFS`**, zero background music, **zero ElevenLabs credits used**) for each of the **13 active full-length episodes** (redos used; original `series-01` and `series-02` excluded).",
    "",
    f"- **Total files:** `39` MP4s + `39` matching `.ml.srt` subtitle files",
    f"- **Total runtime:** `{total_s/60:.1f} min` (`28.7–57.0 s` each)",
    f"- **Total size:** `{total_mb:.1f} MB`",
    "- **Voice:** Existing approved ElevenLabs Amal Suresh narration (cut strictly at complete sentence boundaries — no internal pauses cut)",
    "- **Visuals:** Episode-matched palettes & art assets, Noto Sans Malayalam 900 typography rendered via Chromium, full-screen vertical layouts (`full` cinema crop, `stack` top/bottom split, or `tall` seamless live-blurred bleed with feathered edges)",
    "",
    "## Varied Ending Goals (3 per episode)",
    "- **Short 1 (`watch`)** — Hook / cliffhanger intrigue → points to the full video via YouTube Shorts **Related video** link",
    "- **Short 2 (`subscribe`)** — Standalone research/psychology payoff → invites exploring the channel / subscribing to **Knitter**",
    "- **Short 3 (`comment`)** — Relatable myth/test/question → invites comments",
    "",
    "## Upload Settings (All 39)",
    "- **Language:** Malayalam · **Category:** Education · **Audience:** Not made for kids",
    "- **Related video (Studio → Content → Short → Related video):** Link each episode's Shorts (especially `watch` Shorts) to its corresponding long video before promoting.",
    "- **Altered/synthetic content:** Same setting as the parent long video.",
    "- **Description template (`watch`):** `ചാനൽ പേരിന് താഴെയുള്ള ലിങ്കിൽ മുഴുവൻ വീഡിയോ കാണാം / Full video linked under the channel name. #shorts #malayalam #psychology #knitter`",
    "- **Description template (`subscribe`):** `മലയാളത്തിൽ മനസ്സിന്റെയും ബന്ധങ്ങളുടെയും സയൻസ് — Knitter. #shorts #malayalam #psychology #knitter`",
    "- **Description template (`comment`):** `നിങ്ങളുടെ അഭിപ്രായവും അനുഭവവും കമന്റിൽ പറയൂ! #shorts #malayalam #kerala #knitter`",
    "",
    "## Complete 39-Short Index",
    "",
]

eps_order = []
by_ep = {}
for r in report:
    if r["ep"] not in by_ep:
        eps_order.append(r["ep"])
        by_ep[r["ep"]] = []
    by_ep[r["ep"]].append(r)

ep_related = {
    "general-01": "General 01 (Kerala marriage crisis)",
    "general-02": "General 02 (Arranged vs love marriage — `youtu.be/ppSM7ItErN8`)",
    "general-03": "General 03 (Science of divorce — `youtu.be/6lbZgiC3BlQ`)",
    "general-04": "General 04 (Mother vs wife)",
    "general-05": "General 05 (Four Horsemen — `youtu.be/NSUP0Thf_rU`)",
    "general-06": "General 06 (Pravasi marriage)",
    "series-01-redo": "Series 01 Redo (Loneliness & health)",
    "series-02-redo": "Series 02 Redo (Neuroticism & marriage)",
    "series-03": "Series 03 (Rejection sensitivity)",
    "series-04": "Series 04 Cut 7 (Emotional flooding — `youtu.be/9wn6xGOEmXY`)",
    "kerala-01": "Kerala 01 (Locked houses)",
    "kerala-02": "Kerala 02 v5 (Children leaving — `youtu.be/xSK_AEW9KL8`)",
    "mind-01": "Mind Toolkit 01 (Overthinking / Worry Time)",
}

for ep in eps_order:
    lines.append(f"### {ep} — Related: {ep_related.get(ep, ep)}")
    lines.append("| # | File | Goal | Dur | LUFS | MB | Suggested YouTube Title |")
    lines.append("|---|---|---|---:|---:|---:|---|")
    for r in by_ep[ep]:
        lines.append(f"| {r['num']} | `{r['file']}` | `{r['goal']}` | {r['dur']:.1f}s | {r['lufs']:.1f} | {r['sizeMB']:.1f} | {r['ytTitle']} |")
    lines.append("")

lines.extend([
    "## Suggested Rollout Rhythm",
    "- Post **1 Short/day** (around **7:00 PM IST**), rotating across episodes so the Shorts feed stays fresh — never dump 3 from the same episode back-to-back.",
    "- Weeks 1–2: start with each episode's `s1` (`watch`) hook Shorts for your strongest long videos (`g03`, `k02`, `s04`, `g06`, `m01`, `k01`, `g05`, `g04`, `s03`, `s02r`, `s01r`, `g02`, `g01`).",
    "- Weeks 3–4: roll out `s2` (`subscribe`) standalone science payoffs.",
    "- Weeks 5–6: roll out `s3` (`comment`) relatable tests & debates.",
    "",
    "## Rebuild Notes",
    "- Source spec & scripts: `_agents/antigravity/shorts_2026_12_21/` (`shorts_spec.json`, `render_overlays.cjs`, `build_shorts.py`).",
    "- To re-render any single Short: `python _agents/antigravity/shorts_2026_12_21/build_shorts.py <short_id> --force`.",
    "- `videos/shorts-batch-2026-12-21/` sits alongside (and never overwrites) earlier `videos/shorts/`, `videos/kerala-02/shorts/`, and `videos/series-04/shorts-v1/`.",
])

(OUT / "UPLOAD_KIT.md").write_text("\n".join(lines), encoding="utf-8")
print(f"Wrote UPLOAD_KIT.md ({total_s/60:.1f} min, {total_mb:.1f} MB)")
