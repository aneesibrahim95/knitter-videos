from pathlib import Path
import sys, shutil, zipfile
here=Path(__file__).resolve().parent
exec((here/'album.py').read_text(encoding='utf8').split('chrome=')[0])
dest=here/'family-red'
dest.mkdir(exist_ok=True)
src=here/'family-channel'
for ep in ['pravasi-06','pravasi-07']:
    html+='<script src="'+(episodes/ep/'art/cast.js').as_uri()+'"></script>'
html+='<script>'+read(here/'courtyard-red.js')+'</script>'
chrome=Path(os.environ['ProgramFiles'])/'Google/Chrome/Application/chrome.exe'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
    page=Path(folder)/'evening.html'
    def snap(data,out,w,h,variant="A"):
        page.write_text(data,encoding='utf8')
        subprocess.run([str(chrome),'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+folder+'/profile','--hide-scrollbars',f'--window-size={w},{h}','--virtual-time-budget=1500','--screenshot='+str(out),page.as_uri()+'#'+variant],check=True,timeout=25,creationflags=subprocess.CREATE_NO_WINDOW)
    for key in 'ABC':
        snap(html,dest/(key+'.png'),1800,1800,key)
    snap('<style>body{margin:0;display:flex;background:#141831;color:#fff2cf;gap:9px;text-align:center;font: bold 22px/40px Georgia}img{width:420px;display:block}</style>'+''.join('<div>'+key+'<img src="'+(dest/(key+'.png')).as_uri()+'"></div>' for key in 'ABC'),dest/'comparison.png',1278,460)
    if '--final' in sys.argv:
        for d in ['01-post','02-more','optional']:
            (dest/d).mkdir(exist_ok=True)
            for p in (src/d).glob('F*.png'):shutil.copyfile(p,dest/d/p.name)
        viewer=read(src/'index.html')
        viewer=viewer[:viewer.index('<p><strong>Near')]+'''<p><strong>Near the veranda</strong> · Ramya, Anil, Leela Teacher, Rajan, Bindu, Suresh, Asha reading and Faisal.</p>
<p><strong>Middle</strong> · Lissy and Jose from Kerala 02, Vivek and Neethu, Meera and Manu, Shafeeq and Sreeja.</p>
<p><strong>Front</strong> · Nazeera, Vinod’s mother, Vinod, Anju, Malu, Aadi, Divya, Pradeep and Muthashi.</p>
<p>The older silhouette and line-art stories use illustrated interpretations in this album.</p>
'''+viewer[viewer.index('</details>'):]
        (dest/'index.html').write_text(viewer,encoding='utf8')
        cover=dest/'01-post/00.png'
        shutil.copyfile(dest/'A.png',cover)
        images=sorted(dest.glob('0*/*.png'))
        def grid(files,out,w,h,cols):
            snap('<style>body{width:'+str(w)+'px;display:grid;background:#17182c;grid-template-columns:repeat('+str(cols)+',1fr);margin:0;gap:6px}img{width:100%}</style>'+''.join('<img src="'+f.as_uri()+'">' for f in files),dest/out,w,h)
        grid([cover],'mobile.png',360,360,1)
        grid(images,'overview.png',1458,1824,4)
        with zipfile.ZipFile(dest/'Knitter-1K.zip','w') as z:
            for p in images+sorted((dest/'optional').glob('*.png'))+[dest/'index.html']:z.write(p,p.relative_to(dest).as_posix())
