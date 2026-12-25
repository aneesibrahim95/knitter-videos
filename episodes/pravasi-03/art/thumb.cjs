// node thumb.cjs <out dir> [names]   1280x720 PNG and native 3840x2160 JPG of each thumbnail
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');(async()=>{const out=process.argv[2],A=path.join(__dirname,'../../pravasi-01/art/'),b=await chromium.launch();
const src='(()=>{'+['cast','sets','scenes','thumb'].map(f=>fs.readFileSync(path.join(__dirname,f+'.js'),'utf8')).join('\n')+'\nwindow.pal3=D3;})()';
for(const [k,ext] of [[1,'png'],[3,'jpg']]){const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:k});p.on('pageerror',e=>console.log(String(e)));await p.goto('file://'+path.join(__dirname,'../../pravasi-02/art/film.html'));await p.evaluate(()=>document.fonts.load('900 31px K','ഒ1'));
for(const f of ['thumb','thumb2','thumb3','thumb4','thumb5'])await p.addScriptTag({path:A+f+'.js'});await p.addScriptTag({content:src});await p.evaluate(async()=>{const f=new FontFace('AK','url(../../pravasi-01/art/f-anek-800.woff2)');await f.load();document.fonts.add(f)});
for(const n of (process.argv[3]||'A').split(',')){await p.evaluate(n=>{document.getElementById('s').innerHTML=defs(pal3)+thumb3[n]()},n);await p.waitForTimeout(300);await p.screenshot({path:`${out}/thumb_${n}_${1280*k}x${720*k}.${ext}`,...(ext=='jpg'?{type:'jpeg',quality:92}:{})});}}
await b.close()})()
