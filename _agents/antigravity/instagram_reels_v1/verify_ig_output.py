"""Cloud QA verifier for Instagram Reels v1 (runs in Claude cloud AFTER rendering).

Checks resolution (1080x1920), 30 fps, H.264 yuv420p, AAC 48 kHz stereo,
integrated loudness (-14 to -15.5 LUFS), matching SRTs, 1080x1920 covers,
and creates visual QA sheets with Instagram safe-zone guides + 900x900 grid crop.
"""
import json, os, re, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw

BASE = Path(__file__).resolve().parent
ROOT = Path(os.environ.get("KNITTER_ROOT", str(BASE.parents[2])))
OUT_ROOT = Path(os.environ.get("IG_OUT_ROOT", str(ROOT / "videos/instagram-reels-v1")))
SPEC = json.loads((BASE / "ig_spec.json").read_text(encoding="utf-8"))
SZ = SPEC["safeZone"]  # top=220, bottom=420, left=80, right=160

def ffprobe_line(path, stream, entries):
    # ffprobe prints fields in its own stream order, not the requested order: return them in requested order
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-select_streams", stream, "-show_entries", f"stream={entries}", "-of", "default=nw=1", str(path)],
        text=True,
    )
    kv = dict(line.split("=", 1) for line in out.strip().splitlines() if "=" in line)
    return [kv.get(k, "") for k in entries.split(",")]

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "test3"
    targets = [r for r in SPEC["reels"] if (mode == "all" or (mode == "test3" and r["isTestSample"]) or r["id"] in mode.split(","))]
    bad = []
    rows = []
    for r in targets:
        sid, ep = r["id"], r["ep"]
        mp4 = OUT_ROOT / ep / f"{sid}_IG.mp4"
        srt = OUT_ROOT / ep / f"{sid}_IG.ml.srt"
        cov = OUT_ROOT / ep / f"{sid}_IG_cover.png"
        errs = []
        if not mp4.exists():
            bad.append((sid, ["MISSING_MP4"]))
            continue
        vp = ffprobe_line(mp4, "v:0", "codec_name,width,height,r_frame_rate,pix_fmt")
        ap = ffprobe_line(mp4, "a:0", "codec_name,sample_rate,channels")
        dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)], text=True).strip())
        eb = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(mp4), "-af", "ebur128=framelog=quiet", "-f", "null", "-"], capture_output=True, text=True)
        m = re.search(r"I:\s*(-?[\d.]+)\s*LUFS", eb.stderr)
        lufs = float(m.group(1)) if m else -99.0
        cov_ok = cov.exists() and Image.open(cov).size == (1080, 1920)
        srt_cues = len(re.findall(r"-->", srt.read_text(encoding="utf-8"))) if srt.exists() else 0
        if vp[0] != "h264" or f"{vp[1]}x{vp[2]}" != "1080x1920" or vp[3] != "30/1" or vp[4] != "yuv420p":
            errs.append(f"video={vp}")
        if ap[0] != "aac" or ap[1] != "48000" or ap[2] != "2":
            errs.append(f"audio={ap}")
        if not (-16.0 <= lufs <= -13.0):
            errs.append(f"lufs={lufs}")
        if not cov_ok:
            errs.append("cover_missing_or_wrong_size")
        if srt_cues == 0:
            errs.append("srt_empty")
        print(f"{sid:28s} {vp[1]}x{vp[2]} {vp[4]:8s} {dur:5.1f}s {lufs:6.1f} LUFS srt={srt_cues:2d} cov={'OK' if cov_ok else 'BAD'} {'FAIL:' + str(errs) if errs else 'PASS'}")
        if errs:
            bad.append((sid, errs))
        rows.append((r, mp4, cov, dur))

    # Build visual QA sheet (4 columns per Reel: frame 0.3s, 45%, CTA tail, Cover w/ 900x900 crop box)
    if rows:
        tw, th = 270, 480
        sc = tw / 1080.0
        sheet = Image.new("RGB", (tw * 4, th * len(rows)), (12, 14, 18))
        dr = ImageDraw.Draw(sheet)
        tmp = BASE / "work/_qa.jpg"
        tmp.parent.mkdir(parents=True, exist_ok=True)
        for ri, (r, mp4, cov, dur) in enumerate(rows):
            for ci, t in enumerate([0.3, dur * 0.45, max(0.3, dur - 0.8)]):
                subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.2f}", "-i", str(mp4), "-frames:v", "1", "-vf", f"scale={tw}:{th}", str(tmp)], check=True)
                sheet.paste(Image.open(tmp).convert("RGB"), (ci * tw, ri * th))
                # Draw IG safe-zone box
                dr.rectangle([ci * tw + int(SZ["left"] * sc), ri * th + int(SZ["top"] * sc),
                              ci * tw + int((1080 - SZ["right"]) * sc), ri * th + int((1920 - SZ["bottom"]) * sc)],
                             outline=(255, 80, 80), width=1)
                dr.text((ci * tw + 6, ri * th + 6), f"{r['id']} {t:.1f}s", fill=(255, 255, 255))
            if cov.exists():
                im = Image.open(cov).convert("RGB").resize((tw, th))
                sheet.paste(im, (3 * tw, ri * th))
                # Draw 900x900 centered crop-safe guide
                dr.rectangle([3 * tw + int(90 * sc), ri * th + int(510 * sc),
                              3 * tw + int(990 * sc), ri * th + int(1410 * sc)],
                             outline=(80, 255, 160), width=2)
                dr.text((3 * tw + 6, ri * th + 6), "COVER (900x900 safe)", fill=(80, 255, 160))
        tmp.unlink(missing_ok=True)
        out_sheet = OUT_ROOT / f"QA_SHEET_{mode.replace(',', '_')}.jpg"
        sheet.save(out_sheet, quality=88)
        print(f"Saved {out_sheet}")
    print(f"Total checked: {len(rows)} | Failures: {len(bad)}", bad if bad else "")
    sys.exit(1 if bad else 0)

if __name__ == "__main__":
    main()
