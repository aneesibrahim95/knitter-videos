"""Linux cloud export for the packaged Cut 7 player. No TTS or upload."""
from pathlib import Path
import argparse, base64, math, os, subprocess, sys

ROOT = Path(__file__).resolve().parent

def main():
    args = argparse.ArgumentParser()
    args.add_argument('--video', action='store_true', help='Also export the full episode')
    opts = args.parse_args()
    if sys.platform != 'linux' or os.environ.get('KNITTER_CLOUD') != '1':
        raise SystemExit('Run on the approved Linux cloud worker with KNITTER_CLOUD=1.')
    from playwright.sync_api import sync_playwright
    out = ROOT/'out'
    out.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, executable_path=os.getenv('BE') or None)
        page = browser.new_page(viewport={'width':3840,'height':2160})
        page.goto((ROOT/'Thumbnail.svg').as_uri())
        page.evaluate('document.fonts.ready.then(()=>true)')
        assert page.evaluate("""() => [...document.fonts].some(f=>f.family==='KnitterML' && f.status==='loaded')""")
        page.screenshot(path=str(out/'Thumbnail.png'))
        subprocess.run(['ffmpeg','-n','-loglevel','error','-i',str(out/'Thumbnail.png'),'-vf','scale=168:-1:flags=lanczos',str(out/'proof-168.png')],check=True)
        if not opts.video:
            browser.close()
            return
        page.set_viewport_size({'width':1920,'height':1080})
        page.goto((ROOT/'Episode.html').as_uri())
        page.wait_for_function("ready && Object.keys(cues).length===107",timeout=120000)
        duration = page.evaluate('audio.duration / 1.25')
        assert abs(duration-460.248)<0.2
        # Read original PCM from the player's own scene mix. Change tempo once.
        length = page.evaluate("async()=>{window.master=makeTrack(1);return master.size}")
        wav = out/'mix.wav'
        with wav.open('xb') as stream:
            for start in range(0,length,262144):
                chunk = page.evaluate("""async i=>{
                  const bytes=new Uint8Array(await master.slice(i,i+262144).arrayBuffer())
                  let b=''
                  for(let j=0;j<bytes.length;j+=8192)b+=String.fromCharCode(...bytes.subarray(j,j+8192))
                  return btoa(b)
                }""",start)
                stream.write(base64.b64decode(chunk))
        page.add_style_tag(content="""body{margin:0;overflow:hidden;background:#23184e}
        main,header,footer,nav,#caption{display:none!important}
        #masterPicture{position:fixed;inset:0;width:1920px;height:1080px}""")
        page.evaluate("""()=>{const d=document.createElement('div');d.id='masterPicture';document.body.append(d)}""")
        dest=out/'Knitter-Series-04.mp4'
        cmd=['ffmpeg','-n','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','png','-i','pipe:0',
             '-i',str(wav),'-map','0:v','-map','1:a','-af','atempo=1.25,apad','-shortest',
             '-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-c:a','aac',
             '-ar','48000','-b:a','192k','-movflags','+faststart',str(dest)]
        with subprocess.Popen(cmd,stdin=subprocess.PIPE) as encoder:
            for i in range(math.ceil(duration*30)):
                page.evaluate("""async t=>{document.getElementById('masterPicture').innerHTML=episodeFrame(t,cues);await document.fonts.ready}""",i*1.25/30)
                encoder.stdin.write(page.screenshot(type='png'))
            encoder.stdin.close()
            if encoder.wait():
                raise RuntimeError('Encoding failed')
        browser.close()

if __name__=='__main__':
    main()
