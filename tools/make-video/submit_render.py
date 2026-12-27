"""Send a drawing or render job to the cloud (GitHub Actions). Nothing heavy runs on this computer.

    python tools/make-video/submit_render.py pravasi-08 --boards all
    python tools/make-video/submit_render.py pravasi-08 --thumbs A
    python tools/make-video/submit_render.py pravasi-08 --script pravasi-08_x --voice placeholder --stills mid.5
    python tools/make-video/submit_render.py pravasi-08 --script pravasi-08_x --voice videos/pravasi-08/voice/raw-final

The options are those of make_video.py. Commit your episode's code first: the job uses your last commit, not unsaved work.
It pushes that commit plus the voice takes to a temporary branch, render/<episode>. Your folder, its branch and its files
are not touched. The temporary branch is deleted when the job ends. Get the result from the page it prints.
"""
import json, os, subprocess, sys, tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

def git(*args, env=None, text=None):
    r = subprocess.run(['git', *args], cwd=ROOT, env=env, input=text.encode() if text else None, capture_output=True)  # bytes, or Windows adds \r
    if r.returncode: sys.exit(f'git {args[0]} failed:\n{r.stderr.decode(errors="replace")}')
    return r.stdout.decode().strip()

if len(sys.argv) < 3 or sys.argv[1].startswith('-'): sys.exit(__doc__)
episode, options = sys.argv[1], sys.argv[2:]
if not (ROOT / 'episodes' / episode).is_dir(): sys.exit(f'there is no folder episodes/{episode}')
script = options[options.index('--script') + 1] if '--script' in options else None
changed = git('status', '--porcelain', '--', f'episodes/{episode}', 'tools/make-video', *([f'scripts/{script}'] if script else []))
if changed: sys.exit(f'commit these first, or the cloud will not see them:\n{changed}')

files = {}
if '--voice' in options and (i := options.index('--voice') + 1) and options[i] != 'placeholder':
    takes = Path(options[i]).resolve()
    files = {f'render-job/voice/{p.name}': p for p in sorted(takes.iterdir()) if p.suffix == '.mp3' or p.name == 'speeds.json'}
    if not files: sys.exit(f'no .mp3 takes in {takes}')
    options[i] = 'render-job/voice'

with tempfile.TemporaryDirectory() as tmp:
    env = {**os.environ, 'GIT_INDEX_FILE': str(Path(tmp) / 'index')}  # a private index, so the shared one stays as it is
    git('read-tree', 'HEAD', env=env)
    blobs = {'render-job/job.json': git('hash-object', '-w', '--stdin', text=json.dumps({'episode': episode, 'options': options}, indent=1))}
    for name, path in files.items(): blobs[name] = git('hash-object', '-w', '--no-filters', str(path))
    git('update-index', '--add', '--index-info', env=env, text=''.join(f'100644 {sha}\t{name}\n' for name, sha in blobs.items()))
    commit = git('commit-tree', git('write-tree', env=env), '-p', 'HEAD', '-m', f'render job: {episode} {" ".join(options)}')
git('push', '--force', 'origin', f'{commit}:refs/heads/render/{episode}')
repo = git('remote', 'get-url', 'origin').split('github.com')[-1].strip(':/').removesuffix('.git')
print(f'sent {episode} with {len(files)} voice files\nwatch it and download the result here: https://github.com/{repo}/actions/workflows/render.yml')
