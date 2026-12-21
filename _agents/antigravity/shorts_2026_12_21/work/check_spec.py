import json, subprocess
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(r"c:\Users\anees\Desktop\Youtube project")
BASE = ROOT / "_agents/antigravity/shorts_2026_12_21"
WORK = BASE / "work"
spec = json.loads((BASE / "shorts_spec.json").read_text(encoding="utf-8"))
ep_data = json.loads((WORK / "episodes_cues.json").read_text(encoding="utf-8"))

# Validate cue ranges and calculate estimated durations
total_dur = 0
print(f"{'ID':28s} {'EP':15s} {'GOAL':10s} {'DUR':>6s}  RANGES")
print("-" * 80)
rows_for_sheet = []
for s in spec["shorts"]:
    cues = ep_data[s["ep"]]["cues"]
    d = 0.0
    for a, b in s["ranges"]:
        assert 1 <= a <= b <= len(cues), f"Bad range {a}-{b} for {s['id']} (max {len(cues)})"
        t0 = max(0.0, cues[a-1]["start"] - 0.12)
        t1 = min(ep_data[s["ep"]]["duration"], cues[b-1]["end"] + 0.30)
        d += (t1 - t0)
        rows_for_sheet.append((s["id"], s["ep"], f"{a}-{b}", (t0+t1)/2, s["crops"][f"{a}-{b}"]))
    # Add 2.2s end card hold if needed
    total_dur += d + 1.8
    flag = " ⚠️" if d < 20 or d > 58 else ""
    print(f"{s['id']:28s} {s['ep']:15s} {s['goal']:10s} {d:5.1f}s  {s['ranges']}{flag}")

print("-" * 80)
print(f"Total Shorts: {len(spec['shorts'])}, est total duration w/ CTA hold: {total_dur/60:.1f} min")

# Build 2 compact crop preview sheets showing proposed center crop box & full frame
tmp = WORK / "_crop_tmp.jpg"
def make_sheet(items, out_name):
    tw, th = 320, 180
    cols = 4
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new("RGB", (tw * cols, th * rows), (15, 17, 22))
    dr = ImageDraw.Draw(sheet)
    for idx, (sid, ep, rng, t, crop) in enumerate(items):
        vp = ROOT / ep_data[ep]["video"]
        subprocess.run(
            ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.2f}", "-i", str(vp),
             "-frames:v", "1", "-vf", f"scale={tw}:{th}", str(tmp)],
            check=True
        )
        im = Image.open(tmp).convert("RGB")
        x = (idx % cols) * tw
        y = (idx // cols) * th
        sheet.paste(im, (x, y))
        # Draw crop overlay
        cw = int(tw * 608 / 1920)
        if crop["mode"] == "stack":
            dr.line([(x + tw//2, y), (x + tw//2, y + th)], fill=(80, 240, 200), width=2)
        elif crop["mode"] == "pan":
            for frac, col in [(crop["x0"], (255, 220, 80)), (crop["x1"], (255, 120, 80))]:
                cx = int(tw * frac)
                x0 = max(0, min(tw - cw, cx - cw // 2))
                dr.rectangle([x + x0, y + 1, x + x0 + cw, y + th - 1], outline=col, width=2)
        else:
            cx = int(tw * crop["cx"])
            x0 = max(0, min(tw - cw, cx - cw // 2))
            dr.rectangle([x + x0, y + 1, x + x0 + cw, y + th - 1], outline=(255, 220, 80), width=2)
        dr.rectangle([x, y, x + 210, y + 18], fill=(0, 0, 0))
        dr.text((x + 4, y + 3), f"{sid} [{rng}] {crop['mode']}", fill=(255, 255, 255))
    sheet.save(WORK / out_name, quality=85)

# One representative frame per Short (longest segment)
reps = []
for s in spec["shorts"]:
    cues = ep_data[s["ep"]]["cues"]
    best = max(s["ranges"], key=lambda r: cues[r[1]-1]["end"] - cues[r[0]-1]["start"])
    a, b = best
    t = (cues[a-1]["start"] + cues[b-1]["end"]) / 2
    reps.append((s["id"], s["ep"], f"{a}-{b}", t, s["crops"][f"{a}-{b}"]))

make_sheet(reps[:20], "crops_check_1.jpg")
make_sheet(reps[20:], "crops_check_2.jpg")
print("Saved crops_check_1.jpg and crops_check_2.jpg")
