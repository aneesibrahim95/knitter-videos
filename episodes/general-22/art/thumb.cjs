const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { pathToFileURL } = require('url');
const [out, keys] = process.argv.slice(2);
const read = (ep, name) => fs.readFileSync(path.resolve(__dirname,'../..',ep,'art',name+'.js'),'utf8');
const src = ['pravasi-03','pravasi-04','pravasi-05','general-22'].reduceRight(
  (inner,ep) => '(()=>{\n'+['cast','sets','scenes'].map(f=>read(ep,f)).join('\n')+'\n'+inner+'\n})();',
  ['thumb_v2','thumb_v3','thumb_v4','thumb_v5','thumb_v6','thumb_v7','thumb'].map(name=>read('general-22',name)).join('\n'));
new Function(src);
(async()=>{
  const browser = await chromium.launch();
  try {
    for(const scale of [1,3]) {
      const page = await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:scale});
      await page.goto(pathToFileURL(path.resolve(__dirname,'../../pravasi-02/art/film.html')).href);
      await page.addScriptTag({content:src});
      await page.evaluate(async()=>{
        if(!(await document.fonts.load('900 120px K','ന1')).length) throw Error('Missing font');
        await document.fonts.ready;
      });
      for(const key of keys.split(',')){
        const base = path.join(out,'general-22_'+key);
        await page.evaluate(k=>{
          const svg = document.getElementById('s');
          svg.innerHTML = window.cover22(k);
          if(/NaN|undefined/.test(svg.innerHTML)) throw Error('Invalid SVG');
        },key);
        await page.screenshot(scale===1 ? {path:base+'.png'} : {path:base+'_4K.jpg',quality:96});
        if(scale===1){
          if(/^D3[AB]$/.test(key)){
            await page.evaluate(()=>{
              document.getElementById('s').insertAdjacentHTML('beforeend',
                '<rect x="1060" y="610" width="220" height="110" rx="14" fill="#000" opacity=".86"/><text x="1170" y="688" text-anchor="middle" font-size="70" font-family="K" font-weight="900" fill="white">9:45</text>');
            });
            await page.screenshot({path:base+'_badge-check.png'});
          }
          if(key.length>1) continue;
          await page.evaluate(k=>document.getElementById('s').innerHTML=window.reference22(k),key);
          await page.screenshot({path:base+'_scene.jpg',quality:88});
        }
      }
      await page.close();
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
