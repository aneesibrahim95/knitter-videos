"""Extend the approved album without re-encoding the cover or existing portraits."""
from pathlib import Path
import sys, shutil, json, zipfile
here=Path(__file__).resolve().parent
dest=here/'family-channel'
dest.mkdir(exist_ok=True)
old=here/'family-scale'
for f in old.glob('0*/*.png'):
    (dest/f.parent.name).mkdir(exist_ok=True)
    if not (dest/f.relative_to(old)).exists():shutil.copyfile(f,dest/f.relative_to(old))
engine=(here/'family-photos.py').read_text(encoding='utf8')
exec(engine.split('art=proof')[0])
for ep in ['pravasi-06','pravasi-07']:
    html+='<script src="'+(episodes/ep/'art/cast.js').as_uri()+'"></script>'
html+='<script>'+between(read(episodes/'pravasi-07/art/scenes.js'),'function chinnu','// ---- Props')+'</script>'
body=read(here/'family-scale.js').replace('/*LEGS*/',legs)
body=body[:body.index('const titles=')]+read(here/'channel-cast.js')+"""
const [subject,ids,xs,ending,scene]=extra[n-15];
const heading=n>=20?title(540,87,43,cream,subject)+title(540,137,25,g,'Knitter'):
 banner.replace('പ്രദീപ്',subject).replace('font-size="82"','font-size="66"');
"""+body[body.index('const sofa='):]
body=body.replace("['min','malu']","['min','malu','chi7','kan6']").replace('malu:739','chi7:737,kan6:649,malu:739')
body=body.replace('const sizeGroups=[',"""const sizeGroups=[
 [.595,'arj rah jith man6 anil7 greenM redM'],[.578,'d2 sne anu sr6 ram7 greenW redW'],
 [.56,'mom7'],[.39,'kan6'],[.399,'chi7'],""")
body=body[:body.index('const scenes=')]+"""
function labelBand(){
"""+body[body.index(' return R(0,899'):]
body=body.replace('scenes[n]()','scene()').replace('n===11?26:31',"id==='mom7'?24:31").replace('n===8','n>=15')
html+='<script>'+proof+"const variant='dusk';\n"+furniture+body+'\n})();</script>'
runner=engine[engine.index('chrome=Path') :].replace('==15','==20').replace('1092,1824','1458,1824').replace('repeat(3','repeat(4').replace("('01-post' if n<10 else '02-more')","('02-more' if n<20 else 'optional')")
exec(runner)
