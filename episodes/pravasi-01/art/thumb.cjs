// node thumb.cjs <out dir>   1280x720 PNG and native 3840x2160 JPG of each thumbnail
const {chromium}=require('playwright');(async()=>{const out=process.argv[2],b=await chromium.launch();
for(const [k,ext] of [[1,'png'],[3,'jpg']]){const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:k});p.on('pageerror',e=>console.log(String(e)));await p.goto('file://'+__dirname+'/hook.html');await p.evaluate(()=>document.fonts.load('900 31px K','ഒ1'));await p.addScriptTag({path:__dirname+'/thumb.js'});await p.addScriptTag({path:__dirname+'/thumb2.js'});await p.addScriptTag({path:__dirname+'/thumb3.js'});await p.addScriptTag({path:__dirname+'/thumb4.js'});
for(const n of (process.argv[3]||'C,D').split(',')){await p.evaluate(n=>{document.getElementById('s').innerHTML=defs(N)+thumbs[n]()},n);await p.screenshot({path:`${out}/thumb_${n}_${1280*k}x${720*k}.${ext}`,...(ext=='jpg'?{type:'jpeg',quality:92}:{})});}}
await b.close()})()
