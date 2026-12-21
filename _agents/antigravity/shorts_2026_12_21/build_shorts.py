import json, os, re, subprocess, sys, math
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(r"c:\Users\anees\Desktop\Youtube project")
BASE = ROOT / "_agents/antigravity/shorts_2026_12_21"
WORK = BASE / "work"
OUT_ROOT = ROOT / "videos/shorts-batch-2026-12-21"
OUT_ROOT.mkdir(parents=True, exist_ok=True)

SPEC = json.loads((BASE / "shorts_spec.json").read_text(encoding="utf-8"))
EP_DATA = json.loads((WORK / "episodes_cues.json").read_text(encoding="utf-8"))

def fmt_srt(sec):
    ms = int(round(max(0.0, sec) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

def chunk_malayalam(text, max_line=24, max_chars=48):
    words = text.strip().split()
    if not words:
        return [text]
    lines = []
    cur = ""
    for w in words:
        if cur and len(cur) + 1 + len(w) > max_line:
            lines.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        lines.append(cur)
    # Group into 2-line chunks at most
    chunks = []
    for i in range(0, len(lines), 2):
        chunks.append("\n".join(lines[i:i+2]))
    return chunks

def build_manifest(only_ids=None):
    manifest = []
    for s in SPEC["shorts"]:
        if only_ids and s["id"] not in only_ids:
            continue
        ep = s["ep"]
        info = EP_DATA[ep]
        cues = info["cues"]
        theme = SPEC["themes"][ep]
        segs = []
        out_chunks = []
        t_cursor = 0.0
        srt_lines = []
        srt_idx = 1

        for a, b in s["ranges"]:
            key = f"{a}-{b}"
            c0 = cues[a - 1]
            c1 = cues[b - 1]
            # Use safe handles without clipping neighboring sentence
            prev_end = cues[a - 2]["end"] if a > 1 else 0.0
            next_start = cues[b]["start"] if b < len(cues) else info["duration"]
            pre = min(0.14, max(0.02, (c0["start"] - prev_end) * 0.45)) if a > 1 else min(0.14, c0["start"])
            post = min(0.32, max(0.05, (next_start - c1["end"]) * 0.55)) if b < len(cues) else min(0.45, info["duration"] - c1["end"])
            src_start = max(0.0, c0["start"] - pre)
            src_end = min(info["duration"], c1["end"] + post)
            seg_dur = src_end - src_start

            segs.append({
                "key": key,
                "srcStart": round(src_start, 3),
                "srcEnd": round(src_end, 3),
                "dur": round(seg_dur, 3),
                "crop": s["crops"][key],
            })

            for ci in range(a - 1, b):
                c = cues[ci]
                rel_s = t_cursor + (c["start"] - src_start)
                rel_e = t_cursor + (c["end"] - src_start)
                rel_s = max(t_cursor, rel_s)
                rel_e = min(t_cursor + seg_dur, rel_e)
                pieces = chunk_malayalam(c["text"])
                total_len = sum(max(1, len(p.replace("\n", " "))) for p in pieces)
                pc = rel_s
                for p in pieces:
                    frac = max(1, len(p.replace("\n", " "))) / total_len
                    pe = pc + (rel_e - rel_s) * frac
                    out_chunks.append({"text": p, "start": round(pc, 3), "end": round(pe, 3)})
                    srt_lines.append(f"{srt_idx}\n{fmt_srt(pc)} --> {fmt_srt(pe)}\n{p}\n")
                    srt_idx += 1
                    pc = pe

            t_cursor += seg_dur

        tail_hold = 2.6
        total_dur = t_cursor + tail_hold
        cta_start = max(0.0, t_cursor - 0.5)

        manifest.append({
            "id": s["id"],
            "ep": ep,
            "num": s["num"],
            "goal": s["goal"],
            "hookTitle": s["hookTitle"],
            "ctaText": s["ctaText"],
            "ytTitle": s["ytTitle"],
            "video": info["video"],
            "theme": theme,
            "segs": segs,
            "chunks": out_chunks,
            "contentDur": round(t_cursor, 3),
            "tailHold": tail_hold,
            "ctaStart": round(cta_start, 3),
            "totalDur": round(total_dur, 3),
            "srt": "\n".join(srt_lines),
        })

    (WORK / "render_manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    return manifest

def ensure_feather_mask(h, fade_px=76):
    p = WORK / f"mask_{h}.png"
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

def run_ff(args):
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-nostdin", "-y", "-threads", "2", "-filter_threads", "1", "-filter_complex_threads", "1"] + args
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"FFmpeg failed:\n{' '.join(cmd[:16])}...\n{r.stderr[-1500:]}")

def render_one(item):
    sid = item["id"]
    ep = item["ep"]
    out_dir = OUT_ROOT / ep
    out_dir.mkdir(parents=True, exist_ok=True)
    out_mp4 = out_dir / f"{sid}.mp4"
    out_srt = out_dir / f"{sid}.ml.srt"
    out_srt.write_text(item["srt"], encoding="utf-8")

    ov_dir = WORK / "overlays" / sid
    bg_png = ov_dir / "bg.png"
    hook_png = ov_dir / "hook.png"
    cta_png = ov_dir / "cta.png"
    tmp_dir = WORK / "tmp" / sid
    tmp_dir.mkdir(parents=True, exist_ok=True)

    src_video = str(ROOT / item["video"])
    accent_hex = item["theme"]["accent"].lstrip("#")
    parts = []
    segs = item["segs"]

    for i, seg in enumerate(segs):
        part_mp4 = tmp_dir / f"seg_{i:02d}.mp4"
        ss = seg["srcStart"]
        dur = seg["dur"]
        crop = seg["crop"]
        mode = crop["mode"]
        is_last = (i == len(segs) - 1)
        pad_tail = item["tailHold"] if is_last else 0.0
        total_seg = dur + pad_tail

        af = f"afade=t=in:st=0:d=0.025,afade=t=out:st={max(0.01, dur-0.06):.3f}:d=0.06,aresample=48000,aformat=channel_layouts=stereo"
        if pad_tail > 0:
            af += f",apad=pad_dur={pad_tail:.3f}"

        tpad = f",tpad=stop_mode=clone:stop_duration={pad_tail:.3f}" if pad_tail > 0 else ""

        if mode == "full":
            cx = float(crop.get("cx", 0.50))
            base_x = int(max(0, min(1920 - 608, round(cx * 1920 - 304))))
            # gentle horizontal drift within safe bounds so frame breathes
            max_drift = min(18, base_x, 1920 - 608 - base_x)
            if max_drift >= 6:
                xexpr = f"{base_x}+{max_drift}*sin(2*PI*t/9.0)"
            else:
                xexpr = str(base_x)
            vf = f"crop=608:1080:x='{xexpr}':y=0,scale=1080:1920:flags=lanczos,unsharp=3:3:0.35,fps=30,format=yuv420p{tpad}"
            run_ff([
                "-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src_video,
                "-vf", vf, "-af", af, "-t", f"{total_seg:.3f}",
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
                str(part_mp4)
            ])
        elif mode == "stack":
            fc = (
                f"[0:v]fps=30,split=2[vl][vr];"
                f"[vl]crop=960:854:0:72,scale=1080:960:flags=lanczos[top];"
                f"[vr]crop=960:854:960:72,scale=1080:960:flags=lanczos[bot];"
                f"[top][bot]vstack,drawbox=x=0:y=957:w=1080:h=6:color=0x{accent_hex}@0.92:t=fill,unsharp=3:3:0.3,format=yuv420p{tpad}[outv]"
            )
            run_ff([
                "-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src_video,
                "-filter_complex", fc, "-map", "[outv]", "-map", "0:a",
                "-af", af, "-t", f"{total_seg:.3f}",
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
                str(part_mp4)
            ])
        else:  # "tall" seamless vertical bleed — live atmospheric color-matched background + feathered sharp center
            zoom = float(crop.get("zoom", 1.08))
            cw = int(round(1920 / zoom / 2) * 2)
            cx = float(crop.get("cx", 0.50))
            x0 = int(max(0, min(1920 - cw, round(cx * 1920 - cw / 2))))
            sh = int(round(1080 * 1080 / cw / 2) * 2)
            y_pos = max(360, min(690, (1920 - sh) // 2 - 20))
            mask_png = ensure_feather_mask(sh, fade_px=96)
            is_light = bool(item["theme"].get("light", False))
            eq_b = "0.02" if is_light else "-0.18"
            eq_s = "1.05" if is_light else "1.18"
            fc = (
                f"[0:v]fps=30{tpad},split=2[bgsrc][fgsrc];"
                f"[bgsrc]scale=3414:1920:flags=bilinear,crop=1080:1920:1167:0,scale=270:480,gblur=sigma=14,scale=1080:1920:flags=bilinear,eq=brightness={eq_b}:saturation={eq_s},format=rgb24[bg];"
                f"[fgsrc]crop={cw}:1080:{x0}:0,scale=1080:{sh}:flags=lanczos,unsharp=3:3:0.25,format=rgb24[fg];"
                f"[1:v]format=gray[m];"
                f"[fg][m]alphamerge[fga];"
                f"[bg][fga]overlay=0:{y_pos}:format=auto:shortest=1,format=yuv420p[outv]"
            )
            run_ff([
                "-ss", f"{ss:.3f}", "-t", f"{dur:.3f}", "-i", src_video,
                "-loop", "1", "-framerate", "30", "-t", f"{total_seg + 0.2:.3f}", "-i", str(mask_png),
                "-filter_complex", fc, "-map", "[outv]", "-map", "0:a",
                "-af", af, "-t", f"{total_seg:.3f}",
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
                str(part_mp4)
            ])
        parts.append(part_mp4)

    # Concat segments into base_mp4
    concat_txt = tmp_dir / "concat.txt"
    concat_txt.write_text("\n".join(f"file '{p.as_posix()}'" for p in parts) + "\n", encoding="utf-8")
    base_mp4 = tmp_dir / "base.mp4"
    run_ff([
        "-f", "concat", "-safe", "0", "-i", str(concat_txt),
        "-c", "copy", str(base_mp4)
    ])

    # Composite hook + timed caption PNGs + CTA pill + loudnorm to -14 LUFS
    chunks = item["chunks"]
    cta_start = item["ctaStart"]
    inputs = ["-i", str(base_mp4), "-i", str(hook_png), "-i", str(cta_png)]
    for i in range(len(chunks)):
        inputs += ["-i", str(ov_dir / f"cap_{i:03d}.png")]

    fc_parts = []
    # Hook persistent on top (subtle, keeps context throughout Short)
    fc_parts.append(f"[0:v][1:v]overlay=0:0:shortest=0[v_h]")
    prev = "v_h"
    for i, ch in enumerate(chunks):
        inp_idx = 3 + i
        cs = max(0.0, ch["start"] - 0.04)
        # Hide caption slightly before CTA appears if it's in the final CTA zone
        ce = min(cta_start - 0.02, ch["end"] + 0.14) if ch["end"] > cta_start - 0.1 else ch["end"] + 0.14
        if ce <= cs + 0.05:
            continue
        nxt = f"v_c{i}"
        fc_parts.append(f"[{prev}][{inp_idx}:v]overlay=0:0:enable='between(t,{cs:.3f},{ce:.3f})'[{nxt}]")
        prev = nxt
    # CTA pill appears cleanly at cta_start and holds through tailHold
    fc_parts.append(f"[{prev}][2:v]overlay=0:0:enable='gte(t,{cta_start:.3f})',format=yuv420p[outv]")

    run_ff(inputs + [
        "-filter_complex", ";".join(fc_parts),
        "-map", "[outv]", "-map", "0:a",
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000",
        "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_trc", "bt709", "-color_primaries", "bt709",
        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        "-movflags", "+faststart",
        str(out_mp4)
    ])

    # Clean up per-short temp mp4s to keep disk spotless
    for p in parts:
        p.unlink(missing_ok=True)
    base_mp4.unlink(missing_ok=True)

    sz = out_mp4.stat().st_size / (1024 * 1024)
    print(f"[DONE] {ep}/{sid}.mp4 ({item['totalDur']:.1f}s, {sz:.1f} MB)")

def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "all"
    only_ids = None if mode in ("all", "manifest") else set(mode.split(","))
    manifest = build_manifest(only_ids)
    if mode == "manifest":
        print(f"Wrote manifest for {len(manifest)} Shorts.")
        return
    for item in manifest:
        out_mp4 = OUT_ROOT / item["ep"] / f"{item['id']}.mp4"
        if out_mp4.exists() and "--force" not in sys.argv:
            print(f"[SKIP] {item['id']} already exists")
            continue
        render_one(item)

if __name__ == "__main__":
    main()
