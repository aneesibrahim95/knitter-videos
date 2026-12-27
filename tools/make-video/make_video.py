"""Draw an episode: still boards, thumbnails, stills of every shot, or the full video. No credits are spent here.

    python tools/make-video/make_video.py pravasi-07 out --boards all            still boards from art/sets.js, to get the look approved
    python tools/make-video/make_video.py pravasi-07 out --thumbs C,D            thumbnails from art/thumb.js
    python tools/make-video/make_video.py kerala-04 out --covers k4h3            covers from design/thumbnail-kit/thumbs.js
    python tools/make-video/make_video.py pravasi-07 out --script pravasi-07_neighbours-eyes --voice takes                 the full video
    python tools/make-video/make_video.py pravasi-07 out --script pravasi-07_neighbours-eyes --voice takes --stills mid.5  one still per shot
    python tools/make-video/make_video.py pravasi-07 out --script pravasi-07_neighbours-eyes --voice takes --part 100-130  only that part, with sound

--voice placeholder uses beeps of about the right length, to check shots and timing before a voice is paid for.
--stills also takes exact seconds: 12,40.5

The episode needs art/film.cjs and sfx.py for video, art/shoot.cjs for boards and art/thumb.cjs for thumbnails.
Never run this on Anees's laptop. Send it to the cloud with submit_render.py.
"""
import argparse, csv, json, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FPS, STEP = 30, 60  # frames are drawn one minute at a time, so the browser never runs out of memory

def run(*args):
    print('+', *[Path(a).name if isinstance(a, Path) else a for a in args], flush=True)
    subprocess.run([str(a) for a in args], check=True)

def seconds(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(path)],
                                check=True, capture_output=True, text=True).stdout)

def placeholder(cues, folder):
    """One beep per clip, about as long as the line will take (0.0685 s a character before the 1.25x speed)."""
    folder.mkdir(parents=True, exist_ok=True)
    for r in csv.DictReader(open(cues, encoding='utf-8-sig')):
        length = max(.6, len(r['spoken']) * .0685)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'sine=f=220:d={length:.2f}', '-af', 'volume=0.3',
                        str(folder / f"{r['id']}.mp3")], check=True)

def draw(film, timings, frames, a, b):
    """Draw frames a to b, and draw a minute again if any of its frames is missing."""
    while a < b:
        end = min(b, a + STEP)
        want = [frames / f'{i:05}.jpg' for i in range(round(a * FPS), round(end * FPS))]
        for _ in range(3):
            run('node', film, timings, frames, FPS, f'{a}-{end}')
            missing = [p.name for p in want if not p.exists()]
            if not missing: break
        assert not missing, f'frames missing after 3 tries: {missing[:5]}'
        a = end

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
ap.add_argument('episode'); ap.add_argument('out', type=Path)
for name in ('boards', 'thumbs', 'covers', 'script', 'voice', 'stills', 'part'): ap.add_argument('--' + name)
o = ap.parse_args()
if not (o.boards or o.thumbs or o.covers or (o.script and o.voice)): ap.error('give --boards, --thumbs, --covers, or --script with --voice')

art, out = ROOT / 'episodes' / o.episode, o.out.resolve()
if o.boards or o.thumbs or o.covers:
    if o.boards:
        (out / 'boards').mkdir(parents=True, exist_ok=True)
        run('node', art / 'art' / 'shoot.cjs', out / 'boards', *([] if o.boards == 'all' else o.boards.split(',')))
    if o.thumbs:
        (out / 'thumbs').mkdir(parents=True, exist_ok=True)
        run('node', art / 'art' / 'thumb.cjs', out / 'thumbs', o.thumbs)
    if o.covers:
        (out / 'covers').mkdir(parents=True, exist_ok=True)
        for scale in (1, 3): run('node', ROOT / 'design/thumbnail-kit/shot.cjs', out / 'covers', o.covers, scale)
    sys.exit()

cues, work = ROOT / 'scripts' / o.script / 'cues.csv', out / 'work'; work.mkdir(parents=True, exist_ok=True)
takes = Path(o.voice).resolve()
if o.voice == 'placeholder':
    takes = work / 'placeholder'; placeholder(cues, takes)
missing = [r['id'] for r in csv.DictReader(open(cues, encoding='utf-8-sig')) if not (takes / f"{r['id']}.mp3").exists()]
if missing: sys.exit(f'no voice take for: {", ".join(missing)}')

run(sys.executable, ROOT / 'episodes/pravasi-01/voice.py', takes, work, o.script)
timings, film = work / 'timings.json', art / 'art' / 'film.cjs'
shutil.copy(timings, out / 'timings.json')
if o.stills:
    run('node', film, timings, out / 'stills', FPS, o.stills)
    sys.exit()

run(sys.executable, art / 'sfx.py', work)
run(sys.executable, ROOT / 'episodes/pravasi-01/captions.py', timings, out / f'{o.episode}_ml.srt', o.script)
mix, frames = work / 'mix.wav', work / 'frames'
start, stop = map(float, o.part.split('-')) if o.part else (0, round(seconds(mix) * FPS) / FPS)
shutil.rmtree(frames, ignore_errors=True)
draw(film, timings, frames, start, stop)
video = out / f'{o.episode}{"_part" if o.part else ""}.mp4'
run('ffmpeg', '-v', 'error', '-y', '-framerate', FPS, '-start_number', round(start * FPS), '-i', frames / '%05d.jpg',
    '-ss', start, '-t', stop - start, '-i', mix, '-c:v', 'libx264', '-preset', 'medium', '-crf', 18, '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-ar', 48000, '-movflags', '+faststart', '-shortest', video)
got = seconds(video)
print(f'{video.name}: {got:.2f} s, expected {stop - start:.2f} s')
assert abs(got - (stop - start)) < .2, 'the video has the wrong length'
