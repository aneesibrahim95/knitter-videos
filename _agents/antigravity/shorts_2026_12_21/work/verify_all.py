import json, re, subprocess
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(r"c:\Users\anees\Desktop\Youtube project")
BASE = ROOT / "_agents/antigravity/shorts_2026_12_21"
WORK = BASE / "work"
OUT = ROOT / "videos/shorts-batch-2026-12-21"
SPEC = json.loads((BASE / "shorts_spec.json").read_text(encoding="utf-8"))

report = []
bad = []
print(f"{'#':>2} {'ID':28s} {'RES':9s} {'FPS':>4s} {'DUR':>6s} {'MB':>5s} {'LUFS':>6s} {'SRT':>4s}")
print("-" * 74)

for idx, s in enumerate(SPEC["shorts"], 1):
    mp4 = OUT / s["ep"] / f"{s['id']}.mp4"
    srt = OUT / s["ep"] / f"{s['id']}.ml.srt"
    if not mp4.exists():
        bad.append((s["id"], "MISSING MP4"))
        continue
    vp = subprocess.check_output(
        ["ffprobe", "-v", "error", "-select_streams", "v:0",
         "-show_entries", "stream=width,height,r_frame_rate,pix_fmt,codec_name",
         "-of", "csv=p=0", str(mp4)], text=True
    ).strip().split(",")
    ap = subprocess.check_output(
        ["ffprobe", "-v", "error", "-select_streams", "a:0",
         "-show_entries", "stream=codec_name,sample_rate,channels",
         "-of", "csv=p=0", str(mp4)], text=True
    ).strip().split(",")
    dur = float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(mp4)], text=True
    ).strip())
    sz = mp4.stat().st_size / (1024 * 1024)
    eb = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(mp4), "-af", "ebur128=framelog=quiet", "-f", "null", "-"],
        capture_output=True, text=True
    )
    m = re.search(r"I:\s*(-?[\d.]+)\s*LUFS", eb.stderr)
    lufs = float(m.group(1)) if m else -99.0
    srt_cues = len(re.findall(r"-->", srt.read_text(encoding="utf-8"))) if srt.exists() else 0
    res = f"{vp[1]}x{vp[2]}" if len(vp) >= 3 else "?"
    fps = vp[3] if len(vp) >= 4 else "?"
    flag = ""
    if res != "1080x1920" or not (20 <= dur <= 60) or not (-16.5 <= lufs <= -12.0) or srt_cues == 0:
        flag = " FAIL"
        bad.append((s["id"], f"res={res} dur={dur:.1f} lufs={lufs} srt={srt_cues}"))
    print(f"{idx:2d} {s['id']:28s} {res:9s} {fps:>4s} {dur:5.1f}s {sz:4.1f}M {lufs:6.1f} {srt_cues:4d}{flag}")
    report.append({
        "id": s["id"], "ep": s["ep"], "num": s["num"], "goal": s["goal"],
        "ytTitle": s["ytTitle"], "hookTitle": s["hookTitle"], "ctaText": s["ctaText"],
        "file": f"{s['ep']}/{s['id']}.mp4", "srt": f"{s['ep']}/{s['id']}.ml.srt",
        "dur": round(dur, 2), "sizeMB": round(sz, 1), "res": res, "lufs": lufs,
        "codec": vp[0], "pix": vp[4] if len(vp) >= 5 else "", "audio": "/".join(ap), "srtCues": srt_cues
    })

(WORK / "verify_report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
print("-" * 74)
print(f"Verified: {len(report)}/39 | Issues: {len(bad)}", bad if bad else "")

# Build 3 visual contact sheets (13 Shorts per sheet: mid + CTA frame = 26 thumbs per sheet -> 2 cols x 13? Better: 6 thumbs wide x 5 rows? Actually 4 pairs per row? No: 13 rows is super tall! Use 3 cols of pairs = 6 cols x 5 rows = 15 pairs max!)
tw, th = 180, 320
tmp = WORK / "_v.jpg"
for chunk_i in range(3):
    items = report[chunk_i * 13 : (chunk_i + 1) * 13]
    cols_pairs = 3
    rows = (len(items) + cols_pairs - 1) // cols_pairs
    sheet = Image.new("RGB", (cols_pairs * (tw * 2 + 8), rows * (th + 22)), (12, 14, 18))
    dr = ImageDraw.Draw(sheet)
    for k, it in enumerate(items):
        r = k // cols_pairs
        c = k % cols_pairs
        x0 = c * (tw * 2 + 8)
        y0 = r * (th + 22)
        mp4 = OUT / it["file"]
        for j, frac in enumerate([0.42, 0.96]):
            t = it["dur"] * frac
            subprocess.run(
                ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.2f}",
                 "-i", str(mp4), "-frames:v", "1", "-vf", f"scale={tw}:{th}", str(tmp)],
                check=True
            )
            sheet.paste(Image.open(tmp).convert("RGB"), (x0 + j * tw, y0 + 20))
        dr.text((x0 + 4, y0 + 3), f"{it['id']} ({it['dur']:.0f}s, {it['lufs']:.1f} LUFS)", fill=(255, 225, 130))
    out_img = WORK / f"verify_sheet_{chunk_i + 1}.jpg"
    sheet.save(out_img, quality=84)
    print(f"Saved {out_img.name}")
