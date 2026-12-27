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
for file in sources:
    html+='<script src="'+file.as_uri()+'"></script>'
html+='<script>'+kerala+'\n'+(here/'defined.js').read_text(encoding='utf8')+'</script>'
chrome=Path(os.environ['ProgramFiles'])/'Google/Chrome/Application/chrome.exe'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
    page=Path(folder)/'portrait.html'
    page.write_text(html,encoding='utf8')
    import sys
    size=1440 if '--final' in sys.argv else 810
    out=here/('Knitter-1000-defined.png' if size==1440 else 'defined-preview.png')
    cmd=[str(chrome),'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+folder+'/profile','--hide-scrollbars','--force-device-scale-factor=1',f'--window-size={size},{size}','--virtual-time-budget=1200','--screenshot='+str(out),page.as_uri()]
    subprocess.run(cmd,check=True,timeout=20,creationflags=subprocess.CREATE_NO_WINDOW)
