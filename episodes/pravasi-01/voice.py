"""Trim, speed up and join the raw takes. No audio is generated here.

    python episodes/pravasi-01/voice.py <raw takes dir> <out dir> [script folder]

Takes are named by clip id (h_01.mp3, t_05b.mp3). Order and pauses come from cues.csv.
A speeds.json next to the takes ({"h_03": 1.0}) overrides the 1.25x speed for single clips.
Writes voice.wav and timings.json (clip id -> [start, end]).
"""
import csv, json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

RAW, OUT = Path(sys.argv[1]), Path(sys.argv[2])
SCRIPT = sys.argv[3] if len(sys.argv) > 3 else 'pravasi-01_empty-daily-call'
CUES = Path(__file__).resolve().parents[2] / 'scripts' / SCRIPT / 'cues.csv'
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB'
LEAD = TAIL = 0.3
SPEEDS = json.loads((RAW / 'speeds.json').read_text()) if (RAW / 'speeds.json').exists() else {}

def run(*args):
    r = subprocess.run(args, capture_output=True, text=True)
    assert r.returncode == 0, r.stderr[-600:]
    return r.stdout

def duration(path):
    return float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path))

def process(cid):
    out, speed = OUT / 'proc' / f'{cid}.wav', SPEEDS.get(cid, 1.25)
    tempo = '' if speed == 1 else f'atempo={speed},'
    run('ffmpeg', '-v', 'error', '-y', '-i', RAW / f'{cid}.mp3', '-af',
        f'{TRIM},areverse,{TRIM},areverse,{tempo}aformat=sample_rates=48000:channel_layouts=mono', out)
    return duration(out)

(OUT / 'proc').mkdir(parents=True, exist_ok=True)
rows = list(csv.DictReader(open(CUES, encoding='utf-8-sig')))
with ThreadPoolExecutor(4) as pool:
    lengths = list(pool.map(process, [r['id'] for r in rows]))

inputs, timings, t = ['-f', 'lavfi', '-t', str(LEAD), '-i', 'anullsrc=r=48000:cl=mono'], {}, LEAD
for i, (r, d) in enumerate(zip(rows, lengths)):
    gap = TAIL if i == len(rows) - 1 else float(r['pause_after_s'])
    timings[r['id']] = [round(t, 3), round(t + d, 3)]
    inputs += ['-i', OUT / 'proc' / f"{r['id']}.wav", '-f', 'lavfi', '-t', str(gap), '-i', 'anullsrc=r=48000:cl=mono']
    t += d + gap
n = 1 + 2 * len(rows)
run('ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex',
    ''.join(f'[{i}:a]' for i in range(n)) + f'concat=n={n}:v=0:a=1,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[o]',
    '-map', '[o]', OUT / 'voice.wav')
(OUT / 'timings.json').write_text(json.dumps(timings, indent=1))
print(len(rows), 'clips', round(t, 2), 's; file', duration(OUT / 'voice.wav'))
