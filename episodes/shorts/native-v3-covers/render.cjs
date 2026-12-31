// node render.cjs <out> <scale> [ids]   covers for the 30 Shorts of 31 Dec 2026. Cloud only. Scale 1 = 1080x1920, 2 = 2160x3840.
if(process.platform==='win32'){console.error('Laptop rule: drawing runs in the cloud.');process.exit(2);}
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const EP=path.join(__dirname,'../..'),read=f=>fs.readFileSync(path.join(EP,f),'utf8');
const list=e=>[...read(`${e}/art/index.html`).matchAll(/src=([^\s>]+\.js)/g)].map(m=>path.join(e,'art',m[1]));
const b64=f=>fs.readFileSync(path.join(EP,'pravasi-01/art',f)).toString('base64');
const css=`@font-face{font-family:K;font-weight:900;src:url(data:font/woff2;base64,${b64('f-malayalam-900.woff2')});unicode-range:U+0D00-0D7F,U+200C-200D,U+25CC}@font-face{font-family:K;font-weight:900;src:url(data:font/woff2;base64,${b64('f-latin-900.woff2')});unicode-range:U+0000-00FF}*{margin:0}svg{display:block}`;
// Shajir lives only in his Shorts.
const sh=read('short-kerala-special_three-masks/art/look.js');const shajir=sh.slice(sh.indexOf('const CAST_SH'),sh.indexOf('const nsIds'));
const page=e=>`<!doctype html><meta charset=utf8><style>${css}</style><svg id=s xmlns="http://www.w3.org/2000/svg" width=1080 height=1920 viewBox="0 0 1080 1920"></svg>`+[...list(e).map(read),...(e==='pravasi-07'?[shajir]:[]),fs.readFileSync(path.join(__dirname,'covers.js'),'utf8')].map(s=>`<script>${s}</script>`).join('\n');
(async()=>{const [out,scale='1',only]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
await Promise.all(['pravasi-07','kerala-04','general-22'].map(async e=>{const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:+scale});p.on('pageerror',x=>{console.log(e,String(x));process.exitCode=1});
 await p.setContent(page(e));await p.evaluate(()=>Promise.all(['ഒ','A1'].map(s=>document.fonts.load('900 40px K',s))));
 for(const id of await p.evaluate(e=>Object.keys(COVERS).filter(k=>COVERS[k][0]===e),e)){if(only&&!only.split(',').some(o=>id.includes(o)))continue;
  const bad=await p.evaluate(id=>{const [,t,f]=COVERS[id];const T0=t();const h=defs(T0)+f(T0);document.getElementById('s').innerHTML=h;const out=[];if(/NaN|undefined/.test(h))out.push('NaN/undefined in the drawing');
   for(const el of document.querySelectorAll('[data-h]')){const r=el.getBoundingClientRect();if(r.left<50||r.right>1030||r.top<236||r.bottom>1690)out.push('outside the grid crop: '+el.textContent+' '+[r.left,r.right,r.top,r.bottom].map(Math.round));}return out},id);
  if(bad.length){console.log(id,bad.join(' | '));process.exitCode=1}
  await p.screenshot({path:`${out}/${id}.jpg`,type:'jpeg',quality:+scale>1?90:94});}}));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
