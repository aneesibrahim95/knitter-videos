"""Claude Linux cloud worker only. Mix existing raw hook clips. Never calls TTS."""
import array
import json
import math
import os
from pathlib import Path
import subprocess as sp
import sys
import tempfile
import wave

ROOT = Path(__file__).resolve().parent
IDS = [f'h_{n:02}' for n in (1,2,3,4,5,6,7,10,11,12,13,14,15,17)]
GAPS = dict(h_01=2, h_04=1, h_07=2, h_10=2, h_12=1, h_14=1, h_15=1, h_17=1)
RATE = 48000

def envelope(samples):
    win = RATE // 60
    energy = [math.sqrt(sum(v*v for v in samples[i:i+win])/win)
              for i in range(0,len(samples),win)]
    ref = sorted(energy)[int(.93*len(energy))]
    if ref < 50:
        raise ValueError('Near silent take')
    levels = [min(1,max(0,(e/ref-.045)*1.2))**.68 for e in energy]
    return [round(sum(levels[max(0,i-1):i+2])/3,3) for i in range(len(levels))]

def prepare(folder, work):
    ids = [row.split('\t')[0] for row in (ROOT.parent/'hook-board-v1'/'hook_v1.tsv').read_text(encoding='utf-8-sig').splitlines()]
    if IDS != ids:
        raise ValueError('Unexpected hook edit')
    files = {}
    for key in IDS:
        paths = [folder/(key+ext) for ext in ('.wav','.mp3','.m4a')]
        files[key], = [path for path in paths if path.is_file()]
    cues = {}
    voice = work/'voice.wav'
    with wave.open(str(voice),'wb') as dest:
        dest.setparams((1,2,RATE,0,'NONE','NONE'))
        for key, path in files.items():
            data = sp.check_output(['ffmpeg','-v','error','-i',str(path),'-af',
                'atempo=1.25,loudnorm=I=-15:TP=-2:LRA=9','-ar',str(RATE),'-ac','1','-f','s16le','-'])
            if len(data)<RATE//2:
                raise ValueError(key+' too short')
            start = dest.tell()/RATE
            dest.writeframes(data)
            cues[key] = dict(start=start, end=dest.tell()/RATE, env=envelope(array.array('h',data)))
            dest.writeframes(bytes(round(GAPS.get(key,.6)*RATE)*2))
        duration = dest.tell()/RATE
    return cues, duration, voice

def main(folder, output):
    if not sys.platform.startswith('linux') or os.getenv('KNITTER_CLAUDE_CLOUD') != '1':
        sys.exit('Claude cloud worker only')
    from playwright.sync_api import sync_playwright
    if output.exists() or output.suffix != '.mp4':
        sys.exit('Choose a new MP4 path')
    output.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as tmp, sync_playwright() as pw:
        work = Path(tmp)
        cues, duration, voice = prepare(folder,work)
        print('Hook seconds', duration, flush=True)
        browser = pw.chromium.launch(headless=True,executable_path=os.getenv('BE') or None)
        page = browser.new_page(viewport={'width':1280,'height':720})
        page.set_content('<style>body{margin:0}svg{display:block}</style><main></main>')
        page.add_script_tag(content=(ROOT/'acting.js').read_text(encoding='utf8'))
        page.evaluate('c=>{window.cues=c}',cues)
        temp = work/'preview.mp4'
        fps = 30
        # Quiet filtered rain from a fixed noise seed. No music or external assets.
        mix = ('[2:a]highpass=f=490,lowpass=f=6500,loudnorm=I=-34:TP=-8:LRA=5,'
               f'afade=t=out:st={duration-.65}:d=.65[room];'
               '[1:a][room]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.93:latency=1[a]')
        cmd = ['ffmpeg','-v','error','-f','image2pipe','-framerate',str(fps),'-i','pipe:0',
               '-i',str(voice),'-f','lavfi','-i',f'anoisesrc=color=pink:seed=412:d={duration}',
               '-filter_complex',mix,'-map','0:v','-map','[a]','-c:v','libx264','-crf','17',
               '-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-b:a','192k','-movflags','+faststart',str(temp)]
        with sp.Popen(cmd,stdin=sp.PIPE) as proc:
            for i in range(math.ceil(duration*fps)):
                page.evaluate('t=>{document.querySelector("main").innerHTML=frame(t,window.cues)}',i/fps)
                proc.stdin.write(page.screenshot(type='png'))
            proc.stdin.close()
            if proc.wait():
                raise RuntimeError('Hook encode failed')
        browser.close()
        info = json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(temp)]))
        streams = {s['codec_type']:float(s['duration']) for s in info['streams']}
        if any(abs(streams[k]-duration)>.15 for k in ('audio','video')):
            raise RuntimeError('Check A/V sync')
        temp.rename(output)
        print(output,streams)

if __name__ == '__main__':
    main(Path(sys.argv[1]),Path(sys.argv[2]))

