"""Cloud-ready Instagram Reels v1 video & cover builder.

HARD SAFETY: Refuses to render locally unless --cloud-approved (or ALLOW_RENDER=1) is set.
Coordinate with Claude for cloud rendering per AGENTS.md section 4 & task brief section 12.
"""
import json, math, os, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw

BASE = Path(__file__).resolve().parent
ROOT = Path(os.environ.get("KNITTER_ROOT", str(BASE.parents[2])))
SPEC = json.loads((BASE / "ig_spec.json").read_text(encoding="utf-8"))
OUT_ROOT = Path(os.environ.get("IG_OUT_ROOT", str(ROOT / "videos/instagram-reels-v1")))
VIDEOS_ROOT = Path(os.environ.get("KNITTER_VIDEOS_ROOT", str(ROOT / "videos")))
OV_ROOT = BASE / "work/overlays"
TMP_ROOT = BASE / "work/tmp"
PROG_FILE = BASE / "PROGRESS_LOG.json"

def run_ff(args):
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-nostdin", "-y", "-threads", "2"] + args
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"FFmpeg failed:\n{r.stderr[-1500:]}")

def ensure_mask(h, fade_px=96):
    p = BASE / "work" / f"mask_{h}.png"
    p.parent.mkdir(parents=True, exist_ok=True)
    if p.exists():
        return p
    im = Image.new("L", (1080, h), 255)
    dr = ImageDraw.Draw(im)
    f = min(fade_px, h // 4)
    for y in range(f):
        val = int(255 * (0.5 - 0.5 * math.cos(math.pi * y / f)))
        dr.line([(0, y), (1079, y)], fill=val)
        dr.line([(0, h - 1 - y), (1079, h - 1 - y)], fill=val)
    im.save(p)
    return p

def update_progress(done_id):
    prog = json.loads(PROG_FILE.read_text(encoding="utf-8")) if PROG_FILE.exists() else {"completed": []}
    if done_id not in prog["completed"]:
        prog["completed"].append(done_id)
    for k in ("pendingTestSamples", "pendingRemaining"):
        if k in prog and done_id in prog[k]:
            prog[k].remove(done_id)
    PROG_FILE.write_text(json.dumps(prog, ensure_ascii=False, indent=2), encoding="utf-8")

def render_reel(r):
    sid, ep = r["id"], r["ep"]
    ep_out = OUT_ROOT / ep
    ep_out.mkdir(parents=True, exist_ok=True)
    out_mp4 = ep_out / f"{sid}_IG.mp4"
    out_srt = ep_out / f"{sid}_IG.ml.srt"
    out_cov = ep_out / f"{sid}_IG_cover.png"
    out_srt.write_text(r["srt"], encoding="utf-8")

    ov = OV_ROOT / sid
    tmp = TMP_ROOT / sid
    tmp.mkdir(parents=True, exist_ok=True)
    rel_vid = r["video"].replace("\\", "/")
    src = str(VIDEOS_ROOT / rel_vid.removeprefix("videos/")) if rel_vid.startswith("videos/") else str(ROOT / rel_vid)
    accent_hex = r["theme"]["accent"].lstrip("#")
    is_light = bool(r["theme"].get("light", False))
    parts = []

    for i, seg in enumerate(r["segs"]):
        p = tmp / f"seg_{i:02d}.mp4"
        ss, dur, crop = seg["srcStart"], seg["dur"], seg["crop"]
        mode = crop["mode"]
        pad_tail = r["tailHold"] if i == len(r["segs"]) - 1 else 0.0
        total_seg = dur + pad_tail
        af = f"afade=t=in:st=0:d=0.025,afade=t=out:st={max(0.01, dur-0.06):.3f}:d=0.06,aresample=48000,aformat=channel_layouts=stereo"
        if pad_tail > 0:
            af += f",apad=pad_dur={pad_tail:.3f}"
        tpad = f",tpad=stop_mode=clone:stop_duration={pad_tail:.3f}" if pad_tail > 0 else ""

        if mode == "full":
            cx = float(crop.get("cx", 0.50))
            bx = int(max(0, min(1920 - 608, round(cx * 1920 - 304))))
            md = min(14, bx, 1920 - 608 - bx)
            xe = f"{bx}+{md}*sin(2*PI*t/10.0)" if md >= 6 else str(bx)
            vf = f"crop=608:1080:x='{xe}':y=0,scale=1080:1920:flags=lanczos,unsharp=3:3:0.30,fps=30,format=yuv420p{tpad}"
            run_ff(["-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src, "-vf", vf, "-af", af, "-t", f"{total_seg:.3f}",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", str(p)])
        elif mode == "stack":
            fc = (f"[0:v]fps=30,split=2[vl][vr];"
                  f"[vl]crop=960:854:0:72,scale=1080:960:flags=lanczos[top];"
                  f"[vr]crop=960:854:960:72,scale=1080:960:flags=lanczos[bot];"
                  f"[top][bot]vstack,drawbox=x=0:y=957:w=1080:h=6:color=0x{accent_hex}@0.90:t=fill,unsharp=3:3:0.25,format=yuv420p{tpad}[outv]")
            run_ff(["-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src, "-filter_complex", fc, "-map", "[outv]", "-map", "0:a",
                    "-af", af, "-t", f"{total_seg:.3f}", "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", str(p)])
        else:
            zoom = float(crop.get("zoom", 1.08))
            cw = int(round(1920 / zoom / 2) * 2)
            cx = float(crop.get("cx", 0.50))
            x0 = int(max(0, min(1920 - cw, round(cx * 1920 - cw / 2))))
            sh = int(round(1080 * 1080 / cw / 2) * 2)
            y_pos = max(460, min(680, (1920 - sh) // 2))  # centered safely between IG top=220 & bottom=420
            mask = ensure_mask(sh, fade_px=96)
            eq_b = "0.02" if is_light else "-0.18"
            eq_s = "1.05" if is_light else "1.15"
            fc = (f"[0:v]fps=30{tpad},split=2[bgsrc][fgsrc];"
                  f"[bgsrc]scale=3414:1920:flags=bilinear,crop=1080:1920:1167:0,scale=270:480,gblur=sigma=14,scale=1080:1920:flags=bilinear,eq=brightness={eq_b}:saturation={eq_s},format=rgb24[bg];"
                  f"[fgsrc]crop={cw}:1080:{x0}:0,scale=1080:{sh}:flags=lanczos,unsharp=3:3:0.25,format=rgb24[fg];"
                  f"[1:v]format=gray[m];[fg][m]alphamerge[fga];"
                  f"[bg][fga]overlay=0:{y_pos}:format=auto:shortest=1,format=yuv420p[outv]")
            run_ff(["-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src,
                    "-loop", "1", "-framerate", "30", "-t", f"{total_seg+0.2:.3f}", "-i", str(mask),
                    "-filter_complex", fc, "-map", "[outv]", "-map", "0:a", "-af", af, "-t", f"{total_seg:.3f}",
                    "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", str(p)])
        parts.append(p)

    clist = tmp / "concat.txt"
    clist.write_text("\n".join(f"file '{p.as_posix()}'" for p in parts) + "\n", encoding="utf-8")
    base = tmp / "base.mp4"
    run_ff(["-f", "concat", "-safe", "0", "-i", str(clist), "-c", "copy", str(base)])

    # Composite hook (0..4.5s subtle fade? keep persistent for no-sound clarity!) + captions + single primary CTA
    inputs = ["-i", str(base), "-i", str(ov / "hook.png"), "-i", str(ov / "cta.png")]
    for i in range(len(r["chunks"])):
        inputs += ["-i", str(ov / f"cap_{i:03d}.png")]
    fc = ["[0:v][1:v]overlay=0:0[vh]"]
    prev = "vh"
    cta_s = r["ctaStart"]
    for i, ch in enumerate(r["chunks"]):
        cs = max(0.0, ch["start"] - 0.04)
        ce = min(cta_s - 0.02, ch["end"] + 0.12) if ch["end"] > cta_s - 0.08 else ch["end"] + 0.12
        if i + 1 < len(r["chunks"]):  # never show two captions at once (next caption appears at next start - 0.04)
            ce = min(ce, r["chunks"][i + 1]["start"] - 0.05)
        if ce <= cs + 0.05:
            continue
        fc.append(f"[{prev}][{3+i}:v]overlay=0:0:enable='between(t,{cs:.3f},{ce:.3f})'[vc{i}]")
        prev = f"vc{i}"
    fc.append(f"[{prev}][2:v]overlay=0:0:enable='gte(t,{cta_s:.3f})',scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p[outv]")

    run_ff(inputs + [
        "-filter_complex", ";".join(fc), "-map", "[outv]", "-map", "0:a",
        "-af", "loudnorm=I=-14.5:TP=-1.5:LRA=9,aresample=48000",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_trc", "bt709", "-color_primaries", "bt709",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart", str(out_mp4)
    ])

    # Extract clean cover frame from base.mp4 (without captions!) and composite dedicated cover_ov.png
    cov_t = max(0.2, r["contentDur"] * float(r.get("coverFrac", 0.45)))
    cov_bg = tmp / "cov_bg.png"
    run_ff(["-ss", f"{cov_t:.2f}", "-i", str(base), "-frames:v", "1", str(cov_bg)])
    run_ff(["-i", str(cov_bg), "-i", str(ov / "cover_ov.png"), "-filter_complex", "[0:v][1:v]overlay=0:0", str(out_cov)])

    for p in parts:
        p.unlink(missing_ok=True)
    base.unlink(missing_ok=True)
    update_progress(sid)
    print(f"[IG DONE] {ep}/{sid}_IG.mp4 + _IG_cover.png ({r['totalDur']:.1f}s)")

def main():
    if not os.environ.get("ALLOW_RENDER") and "--cloud-approved" not in sys.argv:
        sys.exit("Refusing to render locally (laptop rule). Run in Claude cloud with --cloud-approved (or ALLOW_RENDER=1).")
    mode = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else "test3"
    targets = [r for r in SPEC["reels"] if (mode == "all" or (mode == "test3" and r["isTestSample"]) or r["id"] in mode.split(","))]
    for r in targets:
        if (OUT_ROOT / r["ep"] / f"{r['id']}_IG.mp4").exists() and "--force" not in sys.argv:
            print(f"[SKIP] {r['id']}")
            continue
        render_reel(r)

if __name__ == "__main__":
    main()
