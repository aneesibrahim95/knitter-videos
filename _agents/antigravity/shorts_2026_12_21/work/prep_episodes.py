import os, re, json, subprocess
from pathlib import Path

ROOT = Path(r"c:\Users\anees\Desktop\Youtube project")
WORK = ROOT / "_agents/antigravity/shorts_2026_12_21/work"
WORK.mkdir(parents=True, exist_ok=True)

EPISODES = {
    "general-01": ("videos/general-01/general-01_v4.mp4", "videos/general-01/upload/v4/general-01_v4_ml.srt"),
    "general-02": ("videos/general-02/general-02_final.mp4", "videos/general-02/upload/general-02_ml.srt"),
    "general-03": ("videos/general-03/general-03_final.mp4", "videos/general-03/general-03_ml.srt"),
    "general-04": ("videos/general-04/general-04_final.mp4", "videos/general-04/upload/general-04_ml.srt"),
    "general-05": ("videos/general-05/general-05_final.mp4", "videos/general-05/upload/general-05_ml.srt"),
    "general-06": ("videos/general-06/general-06_final.mp4", "videos/general-06/upload/general-06_ml.srt"),
    "series-01-redo": ("videos/series-01-redo/series-01-redo_final.mp4", "videos/series-01-redo/upload/series-01-redo_ml.srt"),
    "series-02-redo": ("videos/series-02-redo/series-02-redo_final.mp4", "videos/series-02-redo/upload/series-02-redo_ml.srt"),
    "series-03": ("videos/series-03/series-03_final.mp4", "videos/series-03/upload/series-03_ml.srt"),
    "series-04": ("videos/series-04/episode-v7/local-v4/Knitter-Series-04.mp4", "videos/series-04/episode-v7/Malayalam.srt"),
    "kerala-01": ("videos/kerala-01/kerala-01_final.mp4", "videos/kerala-01/upload/kerala-01_ml.srt"),
    "kerala-02": ("videos/kerala-02/kerala-02_v5_final.mp4", "episodes/series-04/upload/cut-7/kerala-02_v5_ml.srt"),
    "mind-01": ("videos/mind-01/mind-01_final.mp4", "videos/mind-01/upload/mind-01_ml.srt"),
}

def ts_to_sec(s):
    s = s.strip().replace(",", ".")
    h, m, sec = s.split(":")
    return int(h) * 3600 + int(m) * 60 + float(sec)

def parse_srt(path):
    raw = path.read_text(encoding="utf-8-sig")
    blocks = re.split(r"\r?\n\r?\n+", raw.strip())
    cues = []
    for b in blocks:
        lines = [l.strip() for l in b.splitlines() if l.strip()]
        if len(lines) < 2:
            continue
        ti = 1 if "-->" in lines[1] else (0 if "-->" in lines[0] else -1)
        if ti < 0:
            continue
        m = re.match(r"(\d+:\d+:\d+[.,]\d+)\s*-->\s*(\d+:\d+:\d+[.,]\d+)", lines[ti])
        if not m:
            continue
        text = " ".join(lines[ti+1:])
        cues.append({
            "i": len(cues) + 1,
            "start": round(ts_to_sec(m.group(1)), 3),
            "end": round(ts_to_sec(m.group(2)), 3),
            "text": text,
        })
    return cues

all_data = {}
lines_out = []
for ep, (vp, sp) in EPISODES.items():
    cues = parse_srt(ROOT / sp)
    dur = float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ROOT / vp)],
        text=True
    ).strip())
    all_data[ep] = {"video": vp, "srt": sp, "duration": round(dur, 3), "cues": cues}
    lines_out.append(f"\n==================== {ep} ({dur:.1f}s, {len(cues)} cues) ====================")
    for c in cues:
        lines_out.append(f"{c['i']:3d} [{c['start']:6.2f}-{c['end']:6.2f}] ({c['end']-c['start']:4.2f}s) {c['text']}")

(WORK / "episodes_cues.json").write_text(json.dumps(all_data, ensure_ascii=False, indent=2), encoding="utf-8")
(WORK / "episodes_cues.txt").write_text("\n".join(lines_out), encoding="utf-8")
print("Parsed", len(all_data), "episodes; total cues:", sum(len(v["cues"]) for v in all_data.values()))

# Build a contact sheet of 13 episodes (3 frames each: 10%, 40%, 75%)
from PIL import Image, ImageDraw
tw, th = 320, 180
sheet = Image.new("RGB", (tw * 3 + 140, th * len(EPISODES)), (18, 20, 26))
draw = ImageDraw.Draw(sheet)
tmp = WORK / "_tmp_f.jpg"
for row, (ep, data) in enumerate(all_data.items()):
    vp = ROOT / data["video"]
    dur = data["duration"]
    draw.text((10, row * th + 80), ep, fill=(255, 220, 100))
    for col, frac in enumerate([0.08, 0.38, 0.72]):
        t = dur * frac
        subprocess.run(
            ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.2f}", "-i", str(vp),
             "-frames:v", "1", "-vf", f"scale={tw}:{th}", str(tmp)],
            check=True
        )
        im = Image.open(tmp).convert("RGB")
        sheet.paste(im, (140 + col * tw, row * th))
        draw.text((146 + col * tw, row * th + 6), f"{int(t//60)}:{int(t%60):02d}", fill=(255,255,255))
sheet.save(WORK / "all_13_styles.jpg", quality=88)
print("Saved all_13_styles.jpg")
