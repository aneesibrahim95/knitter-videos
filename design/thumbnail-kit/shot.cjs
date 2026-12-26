// node shot.cjs <out dir> <n6,n7,k4> [scale] [episodes dir]: renders the covers with the characters of the episodes' own cast.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');(async()=>{const [,,out,names,k=1,EP=path.join(__dirname,'../../episodes')]=process.argv,b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:+k});p.on('pageerror',e=>console.log(String(e)));
const read=(ep,fs_=['cast','sets','scenes'])=>fs_.map(f=>fs.readFileSync(path.join(EP,ep,'art',f+'.js'),'utf8')).join('\n');
const src='window.rigs={};(()=>{'+read('pravasi-03')+'\n(()=>{'+read('pravasi-04')+'\n(()=>{'+read('pravasi-05')+'\n(()=>{'+read('kerala-04')+'\nrigs.k4={SD,ash,aArm,sroom};})();(()=>{'+read('pravasi-06')+'\nrigs.p6={D6,N6,sreeja,srPhone,sew6};(()=>{'+read('pravasi-07')+'\nrigs.p7={D7,remya,omana,nbr1,nbr2,lane7};})();})();})();})();})()';
await p.goto('file://'+path.join(path.resolve(EP),'pravasi-02/art/film.html'));await p.evaluate(()=>document.fonts.load('900 31px K','ഒ1'));
await p.evaluate(async([a,l])=>{for(const [n,u] of [['AK',a],['LT',l]]){const f=new FontFace(n,`url(data:font/woff2;base64,${u})`);await f.load();document.fonts.add(f)}},['f-anek-800','f-latin-900'].map(f=>fs.readFileSync(path.join(__dirname,f+'.woff2')).toString('base64')));
await p.addScriptTag({content:src});for(const f of ['lib','thumbs'])await p.addScriptTag({path:path.join(__dirname,f+'.js')});
const pal={n6:'p6.N6',n7:'p7.D7',k4:'k4.SD'};
for(const n of names.split(',')){await p.evaluate(([n,q])=>{const [e,d]=q.split('.');document.getElementById('s').innerHTML=defs(rigs[e][d])+K.BASE()+TH[n]()},[n,pal[n]]);await p.screenshot({path:`${out}/${n}${k>1?'_4k.jpg':'.png'}`,...(k>1?{type:'jpeg',quality:92}:{})})}await b.close()})()
