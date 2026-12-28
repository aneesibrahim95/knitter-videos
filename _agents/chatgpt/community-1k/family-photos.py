"""One browser page per family, reusing the original episode artwork and approved proof."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
exec((here/'album.py').read_text(encoding='utf8').split('chrome=')[0])
proof=read(here/'pradeep-v3.js').split('display(back+bench')[0]
styles=read(here/'seating.js')
furniture=styles[:styles.index('const sofaArt=')]
rig=read(here/'rope.js')
legs=between(rig,' const lower=child',' const armPose=')
art=proof+"const variant='dusk';\n"+furniture+"\n"+read(here/('family-scale.js' if '--scale' in sys.argv else 'family-reach.js' if '--reach' in sys.argv else 'family-originals.js' if '--originals' in sys.argv else 'family-photos.js')).replace('/*LEGS*/',legs)+'\n})();'
html+='<script>'+art+'</script>'
dest=here/('family-scale' if '--scale' in sys.argv else 'family-reach' if '--reach' in sys.argv else 'family-originals' if '--originals' in sys.argv else 'family-album')
chrome=Path(os.environ['ProgramFiles'])/'Google/Chrome/Application/chrome.exe'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
    page=Path(folder)/'family.html'
    final='--final' in sys.argv
    for arg in sys.argv[1:]:
        if arg.startswith('--'):continue
        if arg=='overview':
            imgs=sorted(dest.glob('0*/*.png'))
            assert len(imgs)==15
            page.write_text('<style>body{display:grid;background:#17182c;grid-template-columns:repeat(3,1fr);margin:0;gap:6px}img{width:100%}</style>'+''.join('<img src="'+f.as_uri()+'">' for f in imgs))
            subprocess.run([str(chrome),'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+folder+'/profile','--hide-scrollbars','--window-size=1092,1824','--virtual-time-budget=1500','--screenshot='+str(dest/'overview.png'),page.as_uri()],check=True,timeout=25,creationflags=subprocess.CREATE_NO_WINDOW)
            continue
        n=int(arg)
        size=1800 if final else 620
        outdir=dest/(('01-post' if n<10 else '02-more') if final else 'proofs')
        outdir.mkdir(exist_ok=True,parents=True)
        out=outdir/f'F{n:02}.png'
        page.write_text(html,encoding='utf8')
        subprocess.run([str(chrome),'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+folder+'/profile','--hide-scrollbars','--window-size='+str(size)+','+str(size),'--virtual-time-budget=1200','--screenshot='+str(out),page.as_uri()+'#p'+arg],check=True,timeout=25,creationflags=subprocess.CREATE_NO_WINDOW)
        if out.stat().st_size<18000:raise ValueError(str(out))
        print(arg,flush=True)
