"""One-family proof. Reuse the album's episode imports and lightweight exporter."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
source=(here/'album.py').read_text(encoding='utf8')
exec(source[:source.index('chrome=')])
style=next((s for s in ['teak','dusk','linen'] if '--'+s in sys.argv),None)
v3=style or '--v3' in sys.argv
v2='--v2' in sys.argv
html+= '<script>'+read(here/('pradeep-v3.js' if v3 else 'pradeep-v2.js' if v2 else 'pradeep-portrait.js'))+'</script>'
outdir=here/('pradeep-proof-v3' if v3 else 'pradeep-proof-v2' if v2 else 'pradeep-proof')
if style:
    html=html.replace('display(back+bench+fatherPose(dad)',"const variant='"+style+"';\n"+read(here/'seating.js')+"\ndisplay(room+sofaArt+fatherPose(dad)")
    html=html.replace('display(room+sofaArt+', 'display(recolor(room+sofaArt+').replace('+contact+footer);','+contact+footer));')
    outdir=here/'seating-proofs'/style
outdir.mkdir(exist_ok=True,parents=True)
chrome=Path(os.environ['ProgramFiles'])/'Google/Chrome/Application/chrome.exe'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
    page=Path(folder)/'proof.html'
    page.write_text(html,encoding='utf8')
    size=1800 if '--final' in sys.argv else 900
    out=outdir/('Pradeep.png' if size==1800 else 'preview.png')
    subprocess.run([str(chrome),'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+folder+'/profile','--hide-scrollbars','--window-size='+str(size)+','+str(size),'--virtual-time-budget=1200','--screenshot='+str(out),page.as_uri()+'#proof'],check=True,timeout=25,creationflags=subprocess.CREATE_NO_WINDOW)
