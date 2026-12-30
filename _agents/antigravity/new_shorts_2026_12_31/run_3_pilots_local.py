"""Orchestrate Anees's approved 3-pilot local render exception (one Short at a time)."""
import subprocess, sys, re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PILOTS = sys.argv[1:] or [
    'short-pravasi-01_one-minute-forty',
    'short-kerala-special_three-masks',
    'short-general-22_thumb-over-send',
]

def run(*args):
    subprocess.run([str(a) for a in args], check=True)

for idx, slug in enumerate(PILOTS):
    print(f'\n========== [{idx+1}/{len(PILOTS)}] {slug} ==========', flush=True)
    takes = ROOT / 'videos' / slug / 'voice' / 'raw-final'
    out = ROOT / 'videos' / slug
    work = out / 'work'
    work.mkdir(parents=True, exist_ok=True)
    run(sys.executable, ROOT / 'episodes/pravasi-01/voice.py', takes, work, slug)
    run(sys.executable, ROOT / 'episodes' / slug / 'sfx.py', work)
    run(sys.executable, ROOT / 'episodes/pravasi-01/captions.py', work / 'timings.json', out / f'{slug}_ml.srt', slug)
    run('node', Path(__file__).parent / 'render_pilot_cdp.mjs', slug, str(9340 + idx))
    mp4 = out / f'{slug}.mp4'
    dur = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(mp4)], text=True).strip()
    lufs_out = subprocess.run(['ffmpeg', '-i', str(mp4), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s*(-?[\d.]+)\s*LUFS', lufs_out)
    print(f'  VERIFIED: {mp4.name} | {float(dur):.2f} s | {mp4.stat().st_size/1e6:.2f} MB | {m[-1] if m else "?"} LUFS', flush=True)
