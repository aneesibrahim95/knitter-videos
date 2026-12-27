// Anees's wording (23 Dec): the two-line exchange plus a series tag. Text sits in the upper left.
// node thumb_text.cjs <out prefix> [picture]   With a picture: finished thumbnail (1280 PNG, 3840 JPG). Without: transparent text layer.
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,out,pic]=process.argv,b=await chromium.launch();
const src=pic?`data:image/${/png$/i.test(pic)?'png':'jpeg'};base64,`+fs.readFileSync(pic).toString('base64'):'';
for(const k of [1,3]){const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:k});p.on('pageerror',e=>console.log(String(e)));await p.goto('file://'+__dirname+'/hook.html');
await p.evaluate(async src=>{await document.fonts.load('900 31px K','ഒ1');document.documentElement.style.background=document.body.style.background='transparent';
 const T=(x,y,s,z,f,w=.17)=>`<text x="${x}" y="${y}" font-family="K" font-weight="900" font-size="${z}" fill="${f}" stroke="#0a0d1c" stroke-width="${z*w}" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
 const W=(s,z)=>{const c=document.createElement('canvas').getContext('2d');c.font=`900 ${z}px K`;return c.measureText(s).width},fit=(s,w,m)=>Math.min(m,100*w/W(s,100));
 const tag='പ്രവാസി ദാമ്പത്യം',a='പിന്നെന്താ?',c='ഒന്നുമില്ല';
 document.getElementById('s').innerHTML=(src?`<image href="${src}" width="1280" height="720" preserveAspectRatio="xMidYMid slice"/><defs><linearGradient id="d"><stop stop-color="#070a18" stop-opacity=".8"/><stop offset=".55" stop-color="#070a18" stop-opacity="0"/></linearGradient></defs><rect width="1280" height="720" fill="url(#d)"/>`:'')
 +`<rect x="40" y="34" width="${W(tag,38)+44}" height="62" rx="10" fill="#d6322f"/><text x="62" y="78" font-family="K" font-weight="900" font-size="38" fill="#fff">${tag}</text>`
 +T(44,178,'ഭർത്താവ്:',46,'#fff')+T(40,300,a,fit(a,600,124),'#fff')+T(44,406,'ഭാര്യ:',46,'#ffd23f')+T(40,540,c,fit(c,600,138),'#ffd23f');},src);
if(pic)await p.screenshot({path:`${out}_${1280*k}x${720*k}.${k==1?'png':'jpg'}`,...(k==3?{type:'jpeg',quality:92}:{})});else await p.screenshot({path:`${out}_text-layer_${1280*k}x${720*k}.png`,omitBackground:true});}
await b.close()})()
