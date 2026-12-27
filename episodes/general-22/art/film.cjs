// node film.cjs <timings.json> <out dir> <fps> [stills t1,t2,... | mid | from-to]   JPEG frames of the film, of one part, or one still per shot.
// The page is pravasi-02/art/film.html for its helpers. The files of pravasi-03 to 05 and this episode load inside nested functions, so their names cannot clash.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');(async()=>{
const [tj,out,fps,only]=process.argv.slice(2),q=JSON.parse(fs.readFileSync(tj)),end=q.e_02b[1]+6.3,W=4;fs.mkdirSync(out,{recursive:true});
const read=ep=>['cast','sets','scenes'].map(f=>fs.readFileSync(path.join(__dirname,'../..',ep,'art',f+'.js'),'utf8')).join('\n');
const src='(()=>{'+read('pravasi-03')+'\n(()=>{'+read('pravasi-04')+'\n(()=>{'+read('pravasi-05')+'\n(()=>{'+read('general-22')+'\nwindow.frame22=frame22;window.plan22=plan22;})();})();})();})()';
const b=await chromium.launch(),pages=await Promise.all(Array.from({length:W},async()=>{
 const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:only&&!/^[\d.]+-/.test(only)?.5:1.5});p.on('pageerror',e=>console.log(String(e)));
 await p.goto('file://'+path.join(__dirname,'../../pravasi-02/art/film.html'));await p.addScriptTag({content:src});await p.evaluate(()=>document.fonts.load('900 31px K','ഒ1'));return p;}));
let list,names;
if(only&&/^mid/.test(only)){const f=+(only.slice(3)||.6);const pl=await pages[0].evaluate(q=>plan22(q).map(s=>[s.a,s.b,s.id]),q);list=pl.map(([a,b])=>a+(b-a)*f);names=pl.map((s,i)=>String(i).padStart(3,'0')+'_'+s[2]);}
else if(only&&!/^[\d.]+-/.test(only)){list=only.split(',').map(Number);names=list.map((t,i)=>String(i).padStart(3,'0')+'_'+t);}
else{const [from,to]=only?only.split('-').map(Number):[0,end];const all=Array.from({length:Math.round(end*fps)},(_,i)=>i).filter(i=>i/fps>=from&&i/fps<to);list=all.map(i=>i/fps);names=all.map(i=>String(i).padStart(5,'0'));}
await Promise.all(pages.map(async(p,w)=>{for(let i=w;i<list.length;i+=W){
 try{await p.evaluate(([T,q])=>{const h=frame22(T,q);if(/NaN|undefined/.test(h))console.log('bad');document.getElementById('s').innerHTML=h;window.badF=/NaN|undefined/.test(h)?h.match(/.{60}(NaN|undefined).{30}/)?.[0]:''},[list[i],q]);const bad=await p.evaluate(()=>window.badF);if(bad)console.log(names[i],'BAD',bad);}catch(e){console.log(names[i],String(e).split('\n')[0]);continue;}
 await p.screenshot({path:`${out}/${names[i]}.jpg`,type:'jpeg',quality:92});}}));
await b.close();console.log(list.length);})()
