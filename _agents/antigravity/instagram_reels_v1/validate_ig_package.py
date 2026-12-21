import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "videos/instagram-reels-v1"
man = json.loads((OUT / "INSTAGRAM_MANIFEST.json").read_text(encoding="utf-8"))
srts = sorted(OUT.rglob("*_IG.ml.srt"))

assert len(man) == 39, f"manifest={len(man)}"
assert len({m["originalShortId"] for m in man}) == 39, "duplicate ids"
assert len(srts) == 39, f"srts={len(srts)}"

BANNED = ["#shorts", "subscribe", "സബ്സ്ക്രൈബ്", "ചാനൽ പേരിന് താഴെയുള്ള ലിങ്കിൽ", "⬇", "🔔", "Related video"]
REQ = [
    "originalShortId", "sourceEpisode", "finalMp4Path", "coverPath", "srtPath",
    "durationSec", "openingHook", "primaryCtaCategory", "exactCtaText",
    "suggestedInstagramCaption", "suggestedHashtags", "parentYoutubeVideoUrl",
    "changesMade", "qualityCheckStatus", "remainingIssues",
]
leaks = []
for m in man:
    sid = m["originalShortId"]
    for k in REQ:
        assert k in m and m[k] is not None and str(m[k]).strip() != "", f"missing {k} in {sid}"
    blob = " ".join(str(m[k]) for k in ("openingHook", "exactCtaText", "suggestedInstagramCaption", "suggestedHashtags"))
    for b in BANNED:
        if b.lower() in blob.lower():
            leaks.append((sid, b))
for p in srts:
    txt = p.read_text(encoding="utf-8")
    assert "-->" in txt, f"empty srt {p}"
    for b in BANNED:
        if b.lower() in txt.lower():
            leaks.append((p.name, b))

print(f"ALL CHECKS PASSED: manifest={len(man)}, unique_ids=39, srts={len(srts)}, yt_leaks={len(leaks)}")
if leaks:
    print("LEAKS:", leaks)
    raise SystemExit(1)
