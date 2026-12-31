// node thumb.cjs <out dir> [names]   1280x720 PNG and native 3840x2160 JPG of each cover
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{
  const out=process.argv[2];
  fs.mkdirSync(out,{recursive:true});
  const read=ep=>['cast','sets','scenes'].map(f=>fs.readFileSync(path.join(__dirname,'../..',ep,'art',f+'.js'),'utf8')).join('\n');
  const src='(()=>{'+read('pravasi-03')+'\n(()=>{'+read('pravasi-04')+'\n(()=>{'+read('film-love-01')+'\n'+fs.readFileSync(path.join(__dirname,'thumb.js'),'utf8')+'\nwindow.thumbFL=thumbFL;})();})();})()';
  const b=await chromium.launch();
  for(const [k,ext] of [[1,'png'],[3,'jpg']]){
    const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:k});
    p.on('pageerror',e=>console.log('PAGEERROR:',String(e)));
    await p.goto('file://'+path.join(__dirname,'../../pravasi-02/art/film.html'));
    await p.addScriptTag({content:src});
    await p.evaluate(()=>document.fonts.load('900 96px K','ഞാൻറൂമിലുണ്ട്ഭർത്താവ്അറിഞ്ഞിരുന്നെങ്കിൽ?'));
    for(const n of (process.argv[3]||'A,B').split(',')){
      await p.evaluate(n=>{document.getElementById('s').innerHTML=thumbFL[n]();},n);
      await p.waitForTimeout(200);
      await p.screenshot({path:`${out}/thumb_${n}_${1280*k}x${720*k}.${ext}`,...(ext=='jpg'?{type:'jpeg',quality:92}:{})});
      console.log('saved',n,k+'x');
    }
  }
  await b.close();
})();
