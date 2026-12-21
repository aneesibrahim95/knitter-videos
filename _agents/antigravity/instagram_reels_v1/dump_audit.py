import json
from pathlib import Path

ROOT = Path(r"c:\Users\anees\Desktop\Youtube project")
spec = json.loads((ROOT / "_agents/antigravity/shorts_2026_12_21/shorts_spec.json").read_text(encoding="utf-8"))
ep = json.loads((ROOT / "_agents/antigravity/shorts_2026_12_21/work/episodes_cues.json").read_text(encoding="utf-8"))

YT_WORDS = ["youtube", "യൂട്യൂബ്", "സബ്സ്ക്രൈബ്", "subscribe", "ചാനൽ", "ലിങ്കിൽ", "എപ്പിസോഡ്", "വീഡിയോയിൽ", "അടുത്ത എപ്പിസോഡ്", "കഴിഞ്ഞ എപ്പിസോഡ്", "വീഡിയോ", "ബെൽ", "#shorts", "താഴെ"]

out = []
for s in spec["shorts"]:
    cues = ep[s["ep"]]["cues"]
    out.append(f"\n=== {s['id']} ({s['ep']}, yt_goal={s['goal']}, ranges={s['ranges']}) ===")
    out.append(f"  hook: {s['hookTitle']} | cta: {s['ctaText']}")
    for a, b in s["ranges"]:
        seg_t = " ".join(cues[i-1]["text"] for i in range(a, b+1))
        out.append(f"  [{a}-{b}] {seg_t}")
        prev_t = cues[a-2]["text"] if a > 1 else "<START>"
        next_t = cues[b]["text"] if b < len(cues) else "<END>"
        last_ch = seg_t.rstrip()[-1] if seg_t.strip() else ""
        if last_ch not in ".?!…\"”":
            out.append(f"    !! END_NO_PUNCT -> next [{b+1}]: {next_t}")
        if a > 1 and (prev_t.rstrip()[-1] if prev_t.strip() else "") not in ".?!…\"”":
            out.append(f"    !! START_AFTER_NO_PUNCT <- prev [{a-1}]: {prev_t}")
        hits = [w for w in YT_WORDS if w.lower() in seg_t.lower()]
        if hits:
            out.append(f"    ** REF_WORDS: {hits}")

dest = ROOT / "_agents/antigravity/instagram_reels_v1/audit_39_dump.txt"
dest.write_text("\n".join(out), encoding="utf-8")
print(f"Wrote {dest.name}: {len(out)} lines")
