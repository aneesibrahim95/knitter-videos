from pathlib import Path
import sys, shutil, zipfile
here=Path(__file__).resolve().parent
exec((here/'album.py').read_text(encoding='utf8').split('chrome=')[0])
dest=here/'family-ten'
dest.mkdir(exist_ok=True)
src=here/'family-channel'
for ep in ['pravasi-06','pravasi-07']:
    html+='<script src="'+(episodes/ep/'art/cast.js').as_uri()+'"></script>'
html+='<script>'+read(here/'ten.js')+'</script>'
chrome=Path(os.environ['ProgramFiles'])/'Google/Chrome/Application/chrome.exe'
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as folder:
    page=Path(folder)/'evening.html'
    def snap(data,out,w,h,variant="A"):
        page.write_text(data,encoding='utf8')
        subprocess.run([str(chrome),'--headless','--disable-gpu','--no-first-run','--disable-background-networking','--user-data-dir='+folder+'/profile','--hide-scrollbars',f'--window-size={w},{h}','--virtual-time-budget=1500','--screenshot='+str(out),page.as_uri()+'#'+variant],check=True,timeout=25,creationflags=subprocess.CREATE_NO_WINDOW)
    snap(html,dest/'preview.png',800,800)
    if '--final' in sys.argv:
        import json,re
        from PIL import Image
        photos=dest/'photos'
        photos.mkdir(exist_ok=True)
        snap(html,photos/'00.png',1800,1800)
        keep=[0,1,2,3,4,5,6,7,8,18,19]
        for j,n in enumerate(keep[1:],1):
            orig=next(src.glob(f'0*/F{n:02}.png'))
            shutil.copyfile(orig,photos/f'{j:02}.png')
        viewer=read(src/'index.html')
        names=json.loads(viewer.split('const names=')[1].split(';')[0])
        ids=viewer.split('const ids=')[1].split(';')[0].strip('[]').replace("'","").split(',')
        viewer=viewer[:viewer.index('<p><strong>Near')]+"""<p><strong>Near the veranda</strong> · Ramya, Anil, Ammachi, Reena, Saji, Manoj, Anna and Lissy from Pravasi 05.</p>
<p><strong>Middle</strong> · Lissy and Jose from Kerala 02, Vivek and Neethu, Meera and Manu, Shafeeq and Sreeja.</p>
<p><strong>Front</strong> · Nazeera, Vinod’s mother, Vinod, Anju, Malu, Aadi, Divya, Pradeep and Muthashi.</p>
<p>Vivek and Neethu are former partners. The two Jose and Lissy portraits are from separate episodes.</p>
</details></main><script>
const names="""+json.dumps([names[n] for n in keep])+";\nconst ids="+json.dumps([ids[n] for n in keep])+";\n"+viewer[viewer.index('const by='):]
        viewer=re.sub('const fileFor=.*',"const fileFor=j=>'photos/'+String(j).padStart(2,'0')+'.png';",viewer)
        videos=['','hR736K5WDiE','fEnTvtajkSc','qT0CO04Jcdo','XNaxOh6yH4A','Pp0BDHYmSvc','xSK_AEW9KL8','9wn6xGOEmXY','UgCM7edRcz8','wlWp7ZwIyCI','JFhQ-jFR3Ec']
        viewer=re.sub('const videos=.*','const videos='+json.dumps(videos)+';',viewer)
        (dest/'index.html').write_text(viewer,encoding='utf8')
        images=sorted(photos.glob('*.png'))
        assert len(images)==len(set(videos))==11
        for p in images:
            with Image.open(p) as im:
                assert im.size==(1800,1800)
                im.verify()
        snap('<style>body{width:360px;margin:0}img{width:100%}</style><img src="'+images[0].as_uri()+'">',dest/'mobile.png',360,360)
        snap('<style>body{display:grid;background:#17182c;grid-template-columns:repeat(4,1fr);margin:0;gap:6px}img{width:100%}img:first-child{grid-column:span 2;grid-row:span 2}</style>'+''.join('<img src="'+f.as_uri()+'">' for f in images),dest/'overview.png',1298,1298)
        with zipfile.ZipFile(dest/'Knitter-1K.zip','w') as z:
            for p in images+[dest/'index.html']:z.write(p,p.relative_to(dest).as_posix())
        with zipfile.ZipFile(dest/'Knitter-1K.zip') as z:
            assert len(z.namelist())==12 and not z.testzip()
