// node film.cjs <timings.json> <out dir> <fps> [stills t1,t2,... | from-to]   JPEG frames of the film, or of one part of it
const {chromium}=require('playwright'),fs=require('fs');(async()=>{
const [tj,out,fps,only]=process.argv.slice(2),q=JSON.parse(fs.readFileSync(tj)),end=q.e_06[1]+6.3,stills=only&&!only.includes('-'),W=4;fs.mkdirSync(out,{recursive:true});
const [from,to]=only&&!stills?only.split('-').map(Number):[0,end];
const list=stills?only.split(',').map(Number):Array.from({length:Math.round(end*fps)},(_,i)=>i/fps).map((t,i)=>[t,i]).filter(([t])=>t>=from&&t<to);
const b=await chromium.launch();
await Promise.all(Array.from({length:W},async(_,w)=>{
 const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:stills?.5:1.5});
 p.on('pageerror',e=>console.log(String(e)));
 await p.goto('file://'+__dirname+'/film.html');await p.evaluate(()=>document.fonts.load('900 31px K','ഒ1'));
 for(let i=w;i<list.length;i+=W){const [t,n]=stills?[list[i],i]:list[i];
  try{await p.evaluate(([T,q])=>{document.getElementById('s').innerHTML=frame2(T,q)},[t,q]);}catch(e){console.log(t,String(e).split('\n')[0]);continue;}
  await p.screenshot({path:`${out}/${String(n).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});}
}));
await b.close();console.log(list.length);})()
