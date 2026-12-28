from pathlib import Path
import sys, json, re, base64, subprocess, tempfile, os
from xml.etree import ElementTree as ET
here=Path(__file__).resolve().parent
root=here.parents[2]
episodes=root/'episodes'
def read(p):return p.read_text(encoding='utf8')
def between(s,a,b):return s[s.index(a):s.index(b,s.index(a))]

k=read(episodes/'kerala-02/full-v4/episode_k02_body.js')
def part(a,b):return between(k,a,b)
kerala=part('const EP_PALETTES','function frameK02Body')+"""
function groupK(){
 const t=0,pk='k02',smooth=x=>0;
"""+part('  const P = EP_PALETTES','  // ---------- Environments')+part('  const palm =','  const keralaHorizon')+"""
 return {person,palm,colors:['jose','lissy','alan'].map(n=>grad(n,P[n+'A'],P[n+'B'])).join('')};
}
"""
art=episodes/'pravasi-01/art'
html='<!doctype html><meta charset=utf-8><style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'
for alphabet in ['latin','malayalam']:
    html+='<style>@font-face{font-family:K;font-weight:900;src:url('+ (art/f'f-{alphabet}-900.woff2').as_uri()+')}</style>'
html+='<svg viewBox="0 0 1080 1080"></svg><script>window.onerror=(msg,u,l)=>document.body.innerText=msg+" "+l;</script>'
for file in [art/'base.js',art/'more.js']+[episodes/name/'art/cast.js' for name in ['pravasi-02','pravasi-03','pravasi-04','pravasi-05','general-22']]:
    html+='<script src="'+file.as_uri()+'"></script>'
rig=read(episodes/'series-04/hook-preview-v2/acting.js')
rig4="""function seriesFour(woman){
 const wobble=0,u=0,herDrop=0,drop=0,blink=()=>0,speaks=()=>0,alone=true,recall=false,step=()=>0,answer=0,E=()=>0,opening=false,flinch=0,seated=false,washing=false;
"""+between(rig,"const layer=","const breath=w")+"return body(woman,'soft').replaceAll('#shirt','#seaShirt');}\n"
strip=read(episodes/'kerala-special/remotion-src/public/StoryStrip_v8.html')
data=json.loads(strip.split('type="application/json">')[1].split('</script>')[0])
svg=ET.fromstring(''.join(data['dict'][i] for i in data['shots'][0]['body']))
ET.register_namespace('', 'http://www.w3.org/2000/svg')
asha=ET.tostring(svg.find(".//*[@data-figure='asha']"),encoding='unicode')
mark='data:image/svg+xml;base64,'+base64.b64encode((root/'design/knitter-channel/v7_rope/knitter_icon_v7.svg').read_bytes().replace(b'fill="#ece3d2"',b'fill="none"')).decode()
prev=read(here/'reunion.js')
shared=between(prev,'const family=','const garland=')+between(prev,'function table(','document.querySelector(\'svg\').innerHTML=')
html+='<script>'+kerala+rig4+'const ashaArt='+json.dumps(asha)+',knitMark='+json.dumps(mark)+';\n'+shared+'\n'+read(here/'rope.js')+'\n'+read(here/'updates.js')+'\n' +read(here/'festival.js')+'</script>'
chrome=Path(os.environ['ProgramFiles'])/'Google/Chrome/Application/chrome.exe'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
    page=Path(folder)/'album.html'
    page.write_text(html,encoding='utf8')
    final='--final' in sys.argv
    for arg in sys.argv[1:]:
        if arg.startswith('--'):continue
        if arg.startswith('check'):
            files=sorted((here/'album-short-lines'/('01-post' if arg=='check1' else '02-more')).glob('*.png'))
            assert len(files)==(10 if arg=='check1' else 5)
            page.write_text('<style>body{margin:0;display:grid;grid-template-columns:repeat(3,1fr)}img{width:100%}</style>'+''.join('<img src="'+f.as_uri()+'">' for f in files))
        size=1800 if final else 750
        dest=here/'album-short-lines'/('01-post' if arg=='00' or int(arg[1:])<=9 else '02-more') if final else here/'album-short-lines'
        dest.mkdir(exist_ok=True,parents=True)
        out=dest/((arg+'.png') if final else 'review-'+arg+'.png')
        cmd=[str(chrome),'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+folder+'/profile','--hide-scrollbars','--force-device-scale-factor=1',('--window-size=1050,1400' if arg.startswith('check') else f'--window-size={size},{size}'),'--virtual-time-budget=1500','--screenshot='+str(out),page.as_uri()+'#'+arg]
        subprocess.run(cmd,check=True,timeout=25,creationflags=subprocess.CREATE_NO_WINDOW)
        if out.stat().st_size<24000:raise ValueError('Inspect '+str(out))
