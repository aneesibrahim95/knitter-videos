// node shoot.cjs <out dir> [board ...]   stills of the boards in sets.js
const {chromium}=require('playwright');
(async()=>{
  const [out='.',...only]=process.argv.slice(2);
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5});
  p.on('pageerror',e=>console.log('PAGEERROR:',String(e)));
  await p.goto('file://'+__dirname+'/index.html');
  await p.evaluate(()=>document.fonts.load('900 31px K','ഒ1സങ്കൽപ്പം'));
  const keys=only.length?only:await p.evaluate(()=>Object.keys(boardsFL));
  for(const k of keys){
    await p.evaluate(k=>{
      drawFL(k);
      const html=document.getElementById('s').innerHTML;
      if(/NaN|undefined/.test(html)){
        const m=html.match(/.{0,50}(NaN|undefined).{0,30}/);
        console.log('BAD_SVG',k,m?m[0]:'');
      }
    },k);
    await p.screenshot({path:`${out}/${k}.jpg`,type:'jpeg',quality:92});
    console.log('saved',k);
  }
  await b.close();
})();
