from pathlib import Path
import tempfile, subprocess, os
here=Path(__file__).resolve().parent
episodes=here.parents[2]/'episodes'
art=episodes/'pravasi-01/art'
k=(episodes/'kerala-02/full-v4/episode_k02_body.js').read_text(encoding='utf8')
def part(a,b):
    return k[k.index(a):k.index(b,k.index(a))]
kerala=part('const EP_PALETTES','function frameK02Body')+"""
function groupK(){
 const t=0,pk='k02',smooth=x=>0;
""" + part('  const P = EP_PALETTES','  // ---------- Environments') + part('  const palm =','  const keralaHorizon')+"""
 return {person,palm,colors:['jose','lissy','alan'].map(n=>grad(n,P[n+'A'],P[n+'B'])).join('')};
}
"""
sources=[art/'base.js',art/'more.js',episodes/'pravasi-02/art/cast.js',episodes/'pravasi-03/art/cast.js']
html='<!doctype html><meta charset=utf-8><style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'
for alphabet in ['latin','malayalam']:
    html+='<style>@font-face{font-family:K;font-weight:900;src:url('+ (art/f'f-{alphabet}-900.woff2').as_uri()+')}</style>'
html+='<svg viewBox="0 0 1080 1080"></svg><script>window.onerror=(msg,u,l)=>document.body.innerText=msg+" "+l;</script>'
for file in sources+[episodes/name/'art/cast.js' for name in ['pravasi-04','pravasi-05','general-22']]:
    html+='<script src="'+file.as_uri()+'"></script>'
import json,base64,re
times=json.loads(re.search(r"const times=(.*?);",(here/"reunion.js").read_text(encoding="utf8"))[1])
videos=episodes.parent/'videos'
sources2=['general-%02d'%j for j in range(1,7)]+['kerala-01','mind-01','series-01-redo','series-02-redo','series-03','series-04','kerala-special']
paths=[]
for ep in sources2:
    name={'general-01':'general-01_v4.mp4','series-04':'episode-v7/local-v4/Knitter-Series-04.mp4','kerala-special':'kerala-special_v10.mp4'}.get(ep,ep+'_final.mp4')
    path=videos/ep/name
    assert path.exists(),path
    # Read a single paused frame into memory, one input at a time. No video or audio output.
    pixels=subprocess.check_output(['ffmpeg','-loglevel','error','-threads','1','-ss',str(times[len(paths)]),'-i',str(path),'-an','-frames:v','1','-vf','scale=384:216','-pix_fmt','rgba','-f','rawvideo','pipe:1'],timeout=6,creationflags=subprocess.CREATE_NO_WINDOW)
    assert len(pixels)==384*216*4
    paths.append(base64.b64encode(pixels).decode())
html+='<script>const files='+json.dumps(paths)+';</script>'
html+='<script>'+kerala+'\n'+(here/'reunion.js').read_text(encoding='utf8')+'</script>'
chrome=Path(os.environ['ProgramFiles'])/'Google/Chrome/Application/chrome.exe'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
    page=Path(folder)/'portrait.html'
    page.write_text(html,encoding='utf8')
    import sys
    size=1800 if '--final' in sys.argv else 810
    out=here/('Knitter-1000-reunion.png' if size==1800 else 'reunion-preview.png')
    cmd=[str(chrome),'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+folder+'/profile','--hide-scrollbars','--force-device-scale-factor=1',f'--window-size={size},{size}','--virtual-time-budget=60000','--screenshot='+str(out),page.as_uri()]
    subprocess.run(cmd,check=True,timeout=20,creationflags=subprocess.CREATE_NO_WINDOW)
if size==1800:
    guide=(here/'cast-guide.in.html').read_text(encoding='utf8')
    (here/'Knitter-cast-guide.html').write_text(guide.replace('__MEMORIES__',json.dumps(paths)),encoding='utf8')
