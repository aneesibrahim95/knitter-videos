"""Cloud worker only. Export the five silent vector studies and the cover."""
from pathlib import Path
import os
import subprocess
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
if os.name == 'nt':
    raise SystemExit('Use the Linux cloud worker for export.')
out = root / 'out'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True, executable_path=os.getenv('BE') or None)
    page = browser.new_page(viewport={'width':1280,'height':720})
    page.goto((root/'upload/ThumbA.svg').as_uri())
    page.evaluate('document.fonts.ready.then(()=>true)')
    page.screenshot(path=str(out/'ThumbA.png'))
    page.set_viewport_size({'width':1920,'height':1080})
    files = sorted((root/'snippets').glob('*.svg'))
    assert len(files)==5
    for f in files:
        page.goto(f.as_uri())
        page.evaluate("""() => {const s=document.documentElement;
            s.setAttribute('width','1920');s.setAttribute('height','1080');
            s.pauseAnimations();s.setCurrentTime(0)}""")
        target = out / (f.stem + '.mp4')
        cmd = ['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-i','pipe:0',
               '-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-movflags','+faststart',str(target)]
        with subprocess.Popen(cmd,stdin=subprocess.PIPE) as proc:
            for frame in range(240):
                page.evaluate('t=>document.documentElement.setCurrentTime(t)',frame/30)
                proc.stdin.write(page.screenshot(type='png'))
            proc.stdin.close()
            if proc.wait():
                raise RuntimeError(f.name)
        print(target)
    browser.close()
