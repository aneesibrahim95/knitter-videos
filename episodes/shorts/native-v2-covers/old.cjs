const fs=require('fs'),B=process.env.KIT;const {chromium}=require('playwright');const [out,scale]=process.argv.slice(2);
const b=f=>fs.readFileSync(f).toString('base64');const f=(s,u)=>`@font-face{font-family:K;font-weight:900;unicode-range:${u};src:url(data:font/woff2;base64,${b(`${B}/fonts/noto-sans-malayalam-${s}-900-normal.woff2`)})}`;
// [frame, crop x,y,w,h, placed top, bg, lines, sizes]
const S={ig_k02_2am_call:['k02',330,652,740,590,230,'#101c2b',['അച്ഛാ,','ജോലി പോയി'],[118,124]],
ig_g05_four_habits:['g05',150,690,860,500,430,'#15132e',['ഈ 4 ശീലം','സൂക്ഷിക്കണം'],[118,116]],
ig_g02_no_return_shop:['g02',110,700,860,500,430,'#12303a',['ഇവിടെ','റിട്ടേൺ ഇല്ല'],[118,134]]};
(async()=>{fs.mkdirSync(out,{recursive:true});const br=await chromium.launch();for(const [id,[im,x,y,w,h,top,bg,l,z]] of Object.entries(S)){const k=1080/w,H=h*k;
const p=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:+scale});
await p.setContent(`<style>${f('malayalam','U+0D00-0D7F,U+200C-200D')}${f('latin','U+0000-00FF')}*{margin:0}body{width:1080px;height:1920px;background:${bg};position:relative;overflow:hidden;font-family:K;font-weight:900;text-align:center}
.i{position:absolute;top:${top}px;width:1080px;height:${H}px;background:url(data:image/png;base64,${b('old/'+im+'.png')}) ${-x*k}px ${-y*k}px/${1080*k}px auto;-webkit-mask:linear-gradient(transparent,#000 9%,#000 86%,transparent)}
.t{position:absolute;bottom:310px;width:1080px;white-space:nowrap;line-height:1.32;filter:drop-shadow(0 6px 10px #050214)}</style><div class=i></div><div style="position:absolute;top:1000px;bottom:0;width:100%;background:linear-gradient(transparent,#0c0826b0 30%,#0c0826d8)"></div><div class=t><div style="font-size:${z[0]}px;color:#fff">${l[0]}</div><div style="font-size:${z[1]}px;color:#ffd54a">${l[1]}</div></div>`);
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${out}/${id}.png`});}await br.close()})();
