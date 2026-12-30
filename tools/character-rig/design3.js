// Vivek and Neethu, design 3 (31 Dec 2026). Same head size, palette, glasses, kurti and stole as general-22, so they stay Knitter people.
// Design lessons taken: hair in clumps with a broken outline and loose strands, a drawn nose instead of a bump, a jaw and chin, a face kept
// clean with one narrow shadow, round blush, tapered brows, visible ears, clothes with folds, layers and one personal detail each.
// Loaded after general-22's scenes.js and before gentle.js. Paths use absolute M L Q C only, because gentle.js bends them.
const FN='M-80 -40Q-82 -126 8 -127Q98 -126 101 -36Q103 4 98 30Q92 66 72 94Q56 117 35 118Q4 119 -36 91Q-73 62 -79 14Z', FV='M-80 -40Q-82 -126 8 -127Q98 -126 102 -36Q104 6 101 38Q98 72 84 97Q66 119 36 120Q0 121 -42 96Q-74 68 -80 14Z';
const inFace=(id,d,s)=>`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
function face5(t,o,man,hairD){const {sk,ss,look=[4,4],lid=.2,brow=-.5,mouth=-4,say=0,smile}=o,lx=look[0]*.8-3,ly=look[1]*.6,ink='#1d1830',F0=man?FV:FN,id=man?'f41':'f40';
 const shut=lid>.85,h=(man?12.6:13.6)*(1-Math.max(0,lid-.1)*.6);
 const eye=(x,k,far)=>shut?L(`M${x-11*k} 3Q${x} 13 ${x+11*k} 3`,ink,5)
  :E(x+lx,3+ly,8.2*k,h,ink)+C(x+lx+2.6*k,-1.5+ly-h*.15,2.7,'#fff')+(man?L(`M${x+lx-12*k} ${1+ly-h}Q${x+lx-1} ${-5+ly-h} ${x+lx+11*k} ${ly-h}`,ss,3.6)
   :L(`M${x+lx-12*k} ${3+ly-h*.7}Q${x+lx-3*k} ${-4+ly-h} ${x+lx+11*k} ${1+ly-h*.8}`,ink,4.6)+(far?L(`M${x+lx+10*k} ${1+ly-h*.8}L${x+lx+16*k} ${-3+ly-h*.8}`,ink,3.4):L(`M${x+lx-11*k} ${3+ly-h*.7}L${x+lx-18*k} ${-1+ly-h*.7}`,ink,3.6)));
 const b=brow<0?brow*7:brow*2,up=brow>0?brow*7:0,bw=man?6.2:4.4,bc=man?'#1b1a2e':'#2f2236';
 // brows: thick at the nose, thin at the temple
 const br=(xi,yi,xm,ym,xo,yo)=>P(`M${xi} ${yi-bw}Q${xm} ${ym-bw} ${xo} ${yo}Q${xm} ${ym+bw*.7} ${xi} ${yi+bw}Q${xi+(xi>xo?5:-5)} ${yi} ${xi} ${yi-bw}Z`,bc);
 return `<clipPath id="${id}"><path d="${F0}"/></clipPath>`+P(F0,sk)+`<g clip-path="url(#${id})">`+P('M-90 -30Q-70 -8 -64 26Q-50 84 10 108Q34 116 60 112L60 132L-110 132Z',ss,'opacity=".8"')+P(hairD,ss,'opacity=".55" transform="translate(5 11)"')+'</g>'
  +E(12,42,18,15,t.blush,'opacity=".5"')+`<g clip-path="url(#${id})">${E(94,42,13,14,t.blush,'opacity=".42"')}</g>`
  +(man?P('M-60 34Q-24 62 24 60Q58 50 100 58Q96 92 66 114Q20 126 -30 104Q-60 82 -70 50Z','#1b1a2e',`opacity=".12" clip-path="url(#${id})"`):'')
  +L(man?'M63 8Q76 26 73 34Q68 40 58 36':'M65 13Q74 27 71 33Q67 38 59 35',man?'#7d3f2a':'#a4543c',man?4.6:4)
  +eye(32,1)+eye(80,.86,1)+`<g transform="translate(0 ${-up})">`+br(46,-35+b*.85,28,-41-b*.1,9,-29-b*.8)+br(69,-35+b*.85,83,-40-b*.1,96,-28-b*.7)+'</g>'
  +(man?`<g transform="translate(0 4)">${mouth4(t,man,say,smile,mouth,1)}</g>`:mouth4(t,0,say,smile,mouth,0)+(say>.1||smile?'':L('M54 84Q60 87 66 84',ss,3,'opacity=".7"')))
  ;}
// ---- Neethu: one side tucked behind the ear, wavy ends, a jhumka, a small nose stud ----
const NCAP='M36 -118Q22 -72 -24 -50Q-54 -36 -62 0Q-74 -6 -84 12Q-98 30 -100 66Q-126 24 -116 -40Q-120 -106 -62 -142Q-24 -170 26 -160Q82 -162 108 -108Q124 -70 113 -20Q120 28 106 74Q99 36 100 -2Q98 -58 74 -88Q58 -108 36 -118Z';
const nee5=(t,o={})=>{const s=t.skin,ss=t.skinS,h='#231a2c',H='#5a4668',M='#372840';
 return `${HEAD4(o.nod??5)}`
 +P('M-72 -80Q-128 -40 -120 26Q-144 66 -125 104Q-146 140 -122 184Q-116 172 -106 170Q-104 188 -84 196Q-82 180 -70 176Q-60 190 -40 188Q-46 172 -30 166L-14 60L58 60L62 164Q74 176 70 190Q90 186 94 172Q104 176 108 188Q128 158 114 128Q130 98 112 62Q122 20 104 -40Z',h)
 +L('M-112 60Q-126 96 -106 134Q-100 152 -108 166M-92 76Q-104 112 -84 146Q-78 162 -84 178M-66 96Q-74 124 -58 150Q-52 160 -56 172M100 80Q112 108 98 136Q92 152 98 164',H,4.6)
 +face5({...t,hair:h},{...o,sk:s,ss,look:o.look||[4,4],lid:o.lid??.18},0,NCAP)+tears4(o.cry||0,o.fall)
 +E(-66,22,17,22,s)+L('M-74 14Q-62 8 -61 26',ss,4.6)
 +`<g transform="rotate(${((o.swing||0)*-1.6-(o.nod??5)*.7).toFixed(2)} -67 44)">`+C(-67,46,5,'#ffcf5e')+P('M-80 68Q-80 52 -67 52Q-54 52 -54 68Z','#f0ae3c')+L('M-80 68L-54 68','#ffe39a',4.4)+C(-75,75,3,'#ffcf5e')+C(-67,77,3,'#ffcf5e')+C(-59,75,3,'#ffcf5e')+'</g>'
 +P(NCAP,h)
 // loose locks: over the forehead, in front of the ear, flying off the crown
 +P('M38 -118Q34 -84 4 -58Q16 -84 16 -106ZM40 -118Q62 -92 62 -62Q74 -84 64 -108Z',h)+P('M-46 -40Q-62 -6 -50 34Q-46 56 -54 74Q-38 54 -42 28Q-50 -4 -36 -44Z',h)
 +P('M-60 -128Q-100 -104 -104 -52Q-94 -96 -50 -118ZM-20 -146Q-72 -118 -84 -62Q-64 -104 -8 -132ZM52 -146Q92 -124 100 -80Q82 -118 46 -136Z',M)
 +L('M30 -122Q-24 -104 -52 -66M12 -138Q-46 -118 -74 -70M56 -128Q88 -104 96 -62',H,5)
 +L('M74 -148Q96 -150 106 -134M-112 0Q-128 14 -128 34',h,3.4)+C(61,30,3,'#ffe08a')+`</g>`;};
const kurti5=(t,b)=>P(`M-198 ${b}V304Q-194 208 -116 180Q-82 168 -64 164H70Q88 170 118 182Q182 208 188 304V${b}Z`,'url(#top)')+P(`M120 184Q182 208 188 304V${b}H132Q150 330 104 178Z`,t.topS,'opacity=".85"')
 +L('M-128 300Q-116 372 -128 470M-150 270Q-120 300 -96 300M118 300Q106 380 118 480M58 340Q88 322 108 296',t.topS,5,'opacity=".75"')+rep(7,i=>G(-112+(i*83)%250,360+(i*71)%240,1,C(0,-6,3.6,t.trim)+C(6,0,3.6,t.trim)+C(0,6,3.6,t.trim)+C(-6,0,3.6,t.trim)+C(0,0,2.6,'#ffcf6e'),20*i));
const stole5=()=>P('M-84 226Q-40 262 -22 262Q-50 420 -44 640H-140Q-104 420 -96 206Z','#fff8f4')+L('M-88 250Q-98 430 -120 640','#e9d3da',6)+L('M-66 262Q-82 430 -80 640','#e9d3da',5)+L('M-36 266Q-58 420 -54 640','#e8b04a',6)
 +P('M-104 184Q-78 152 -48 148Q4 226 58 146Q86 152 102 178Q98 236 36 260Q-18 276 -66 250Q-102 226 -104 184Z','#fff8f4')+L('M-84 178Q-34 252 40 232Q74 218 88 186M-66 166Q-16 232 40 204Q62 190 72 170M-92 214Q-46 256 6 256','#e9d3da',5.5)+L('M-102 190Q-94 232 -58 250Q-16 270 34 257Q92 236 100 184','#e8b04a',4.5);
const neethu0=neethu;
neethu=(t,o={})=>o.coat?neethu0(t,o):kurti5(t,640)+P('M-38 66H50V160Q6 214 -48 160Z',t.skinS)+P('M-38 66H50V104Q20 132 -38 104Z','#8f4a36','opacity=".55"')+stole5()+neeHead(t,o);
// ---- Vivek: loose wavy hair that falls over the forehead, a light moustache and stubble, the same glasses; open ochre shirt over a tee ----
const VCAP='M-56 32Q-86 26 -94 -8Q-116 -28 -104 -56Q-120 -82 -97 -102Q-98 -130 -62 -136Q-44 -160 -8 -151Q22 -172 56 -156Q88 -161 100 -134Q124 -122 115 -92Q124 -70 104 -46Q104 -66 92 -78Q92 -56 76 -48Q80 -68 68 -82Q58 -56 34 -48Q44 -68 36 -84Q18 -54 -12 -48Q2 -64 -2 -80Q-28 -58 -44 -28Q-50 -8 -48 6Q-48 22 -56 32Z';
const viv5=(t,o={})=>{const s=t.sskin,ss=t.sskinS,h='#1b1a2e',f='#20233f',M='#2b2a48';
 return `${HEAD4(o.nod??4)}`+face5({...t,hair:h},{...o,sk:s,ss,look:o.look||[5,3],lid:o.lid??.18,brow:o.brow??-.4,mouth:o.mouth??-3},1,VCAP)
 +P(VCAP,h)+P('M-88 -98Q-60 -130 -20 -130Q-58 -114 -72 -72Q-92 -84 -88 -98ZM-6 -138Q34 -156 66 -136Q30 -136 4 -110Q-12 -124 -6 -138ZM78 -141Q104 -132 102 -100Q94 -118 74 -120Z',M)
 +L('M-74 -64Q-64 -106 -26 -122M-90 -40Q-84 -62 -76 -72M-2 -98Q14 -128 48 -136M38 -96Q52 -114 74 -118M88 -90Q98 -102 98 -118',t.hairH,5)+L('M88 -146Q106 -156 118 -146M-104 -58Q-118 -58 -122 -48',h,4)
 +rep(2,i=>`<rect x="${[4,60][i]}" y="${-17}" width="${[52,42][i]}" height="42" rx="13" fill="#fff" fill-opacity=".12" stroke="${f}" stroke-width="4.6"/>`)+L('M56 -2L60 -2M4 -2L-58 6',f,4.6)+L('M14 -4L24 -11M69 -4L77 -11','#fff',3,'opacity=".6"')
 +E(-65,20,18,24,s)+L('M-74 12Q-60 6 -59 26Q-62 34 -68 34',ss,4.6)+tears4(o.cry||0,o.fall)+`</g>`;};
const neck5=t=>P('M-42 68H56V168Q8 220 -50 168Z',t.sskinS)+P('M-42 68H56V108Q24 136 -42 108Z','#6b3424','opacity=".55"');
const vbody5=t=>P('M-208 640V306Q-204 212 -122 184Q-86 170 -70 168H80Q96 172 132 186Q198 212 202 306V640Z','url(#shirt)')+P('M134 188Q198 212 202 306V640H146Q164 330 116 180Z',t.shirtS,'opacity=".75"')
 +L('M-136 300Q-122 380 -136 480M-160 276Q-130 304 -104 300M128 304Q114 380 126 480M66 300Q98 296 120 272M-104 470Q-70 480 -46 462',t.shirtS,5,'opacity=".7"');
vivek=(t,o={})=>vbody5(t)+P('M-60 158Q4 214 70 158L52 262Q26 330 4 356Q-22 330 -46 262Z','#f5efe4')+neck5(t)+L('M-49 172Q6 236 61 172','#ffffff',9)+L('M-46 186Q6 250 58 186','#d9cdbf',3.5)
 +P('M-60 146Q-86 158 -92 176L-78 250L-34 222Q-56 190 -60 146ZM68 146Q92 158 102 178L86 250L42 222Q66 190 68 146Z',t.collar)+P('M-34 222L-50 242Q-22 330 2 370L10 370Q34 326 58 242L42 222Q24 290 6 330Q-14 290 -34 222Z',t.shirtS)
 +L('M6 366V640',t.shirtS,5)+rep(4,i=>C(6,394+i*62,5,t.collar))+R(70,330,74,76,t.shirtS,8,'opacity=".32"')+L('M70 344H144',t.shirtS,4)+R(84,312,7,40,'#23306b',3)+R(82,308,11,9,'#ffcf6e',3)+vivHead(t,o);
neeHead=nee5;vivHead=viv5;
