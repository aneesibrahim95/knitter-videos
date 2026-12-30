"""Render the 2 polished pilots + remaining 27 Shorts ONE AT A TIME (Anees approved, 0 credits).
Cleans temp work/ after each verified MP4 and writes videos/short-batch-2026-12-31/INDEX.md.
"""
import re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from audit_batch import SLUGS

# Keep already-approved short-pravasi-01_one-minute-forty intact; re-render 2 polished pilots + remaining 27!
ALREADY_DONE = {'short-pravasi-01_one-minute-forty'}
QUEUE = [s for s in SLUGS if s not in ALREADY_DONE]

def measure(mp4):
    dur = float(subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(mp4)],
        text=True
    ).strip())
    err = subprocess.run(
        ['ffmpeg', '-i', str(mp4), '-af', 'ebur128=peak=true', '-f', 'null', '-'],
        capture_output=True, text=True
    ).stderr
    m = re.findall(r'I:\s*(-?[\d.]+)\s*LUFS', err)
    return dur, mp4.stat().st_size / 1e6, (m[-1] if m else '?')

def run_one(slug, port):
    takes = ROOT / 'videos' / slug / 'voice' / 'raw-final'
    out = ROOT / 'videos' / slug
    work = out / 'work'
    work.mkdir(parents=True, exist_ok=True)
    for cmd in [
        [sys.executable, ROOT / 'episodes/pravasi-01/voice.py', takes, work, slug],
        [sys.executable, ROOT / 'episodes' / slug / 'sfx.py', work],
        [sys.executable, ROOT / 'episodes/pravasi-01/captions.py', work / 'timings.json', out / f'{slug}_ml.srt', slug],
        ['node', HERE / 'render_pilot_cdp.mjs', slug, str(port)],
    ]:
        subprocess.run([str(x) for x in cmd], check=True)
    mp4 = out / f'{slug}.mp4'
    dur, mb, lufs = measure(mp4)
    # Clean heavy temp artifacts after MP4 is verified
    shutil.rmtree(work, ignore_errors=True)
    return dur, mb, lufs

failed = []
for i, slug in enumerate(QUEUE, 1):
    print(f'\n========== [{i}/{len(QUEUE)}] {slug} ==========', flush=True)
    try:
        dur, mb, lufs = run_one(slug, 9350 + (i % 10))
        print(f'  OK: {slug}.mp4 | {dur:.2f} s | {mb:.2f} MB | {lufs} LUFS', flush=True)
    except Exception as e:
        print(f'  FAIL: {slug} -> {e}', flush=True)
        failed.append((slug, str(e)))

# Write master INDEX.md covering all 30 Shorts
idx_dir = ROOT / 'videos' / 'short-batch-2026-12-31'
idx_dir.mkdir(parents=True, exist_ok=True)
rows = ['# All 30 Native 9:16 Knitter Shorts (31 Dec 2026, 0 ElevenLabs credits)', '',
        '| # | Short | MP4 | SRT | Covers | Dur | Size | LUFS |', '|---:|---|---|---|---|---:|---:|---:|']
ok_count = 0
for n, slug in enumerate(SLUGS, 1):
    mp4 = ROOT / 'videos' / slug / f'{slug}.mp4'
    if mp4.exists():
        ok_count += 1
        dur, mb, lufs = measure(mp4)
        rows.append(f'| {n} | `{slug}` | `videos/{slug}/{slug}.mp4` | `videos/{slug}/{slug}_ml.srt` | `cover_A.jpg`, `cover_B.jpg` | {dur:.2f} s | {mb:.2f} MB | {lufs} |')
    else:
        rows.append(f'| {n} | `{slug}` | **MISSING** | — | — | — | — | — |')
(idx_dir / 'INDEX.md').write_text('\n'.join(rows) + '\n', encoding='utf-8')
print(f'\n===== BATCH COMPLETE: {ok_count}/30 MP4s PRESENT, FAILED={len(failed)} =====', flush=True)
for f in failed:
    print('  FAILED:', f, flush=True)
raise SystemExit(1 if failed else 0)
