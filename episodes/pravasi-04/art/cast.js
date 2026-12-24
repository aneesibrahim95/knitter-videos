// pravasi-04 cast: Nazeera, Shafeek, Minnu and Umma (Shafeek's mother). Uses base.js, more.js and the cast files of pravasi-02 and 03.
// Same coordinates as before: chin at y 118, adult feet at y 1150.
const CAST4={top:['#c23f5e','#8f2746'],topS:'#6b1c3a',trim:'#ffd98a',shirt:['#f0803f','#d05a2c'],shirtS:'#9c3f28',collar:'#ffe3b8',sskin:'#c07a50',sskinS:'#8d4934',skin:'#dc9268',skinS:'#ad5d44',wall:['#eaf7e8','#c3e6d3'],shawl:'#ffd471',shawlS:'#e3a63c',shawlH:'#ffecb4'};
const D4={...DAY,...CAST4}, N4={...N,...CAST4,wall:N.wall};

// ---- Faces, look v2 (Anees, 25 Dec 2026: "somewhere in the middle" between this series and Kerala 02) ----
// From Kerala 02: solid dark eyes, one small nose on the outline, a small mouth, a rounder and larger head.
// From this series: skin, clothes, shading, lashes and lip colour. Same options as head() in base.js.
const FACE4='M-86 -34Q-86 -124 8 -124Q96 -124 100 -40L101 -2Q113 5 113 15Q112 25 101 26Q101 62 80 90Q56 118 14 118Q-36 116 -66 78Q-88 46 -86 -34Z';
function face4(t,o){const {sk,ss,look=[4,4],lid=.2,brow=-.5,mouth=-4,man,plain,say=0,smile}=o,lx=look[0]*.75-3,ly=look[1]*.55,ink=t.ink,line=o.line||ink;
 const shut=lid>.85,h=14.5*(1-Math.max(0,lid-.1)*.55);
 const eye=(x,k)=>shut?L(`M${x-11*k} 4Q${x} 14 ${x+11*k} 4`,line,5.5):E(x+lx,3+ly,9*k,h,line)+C(x+lx+3*k,-2+ly-(14.5-h)*-.3,3.2,'#fff')+C(x+lx-2.5*k,9+ly-(14.5-h)*.5,1.6,'#fff','opacity=".7"')
  +(man?(lid>.3?L(`M${x+lx-12*k} ${3+ly-h}Q${x+lx} ${-1+ly-h} ${x+lx+12*k} ${4+ly-h}`,ss,4):''):L(`M${x+lx-15*k} ${2+ly-h*.55}Q${x+lx-6*k} ${-3+ly-h} ${x+lx+11*k} ${0+ly-h*.85}`,ink,4.5));
 const b=brow<0?brow*7:brow*2,up=brow>0?brow*7:0,bc=t.brow||(man==4?t.hair:ink),bw=man==4?10:7;
 return `<clipPath id="f4${man?1:0}"><path d="${FACE4}"/></clipPath>`+P(FACE4,sk)+P('M-92 -24Q-60 -10 -50 28Q-28 94 60 101L86 88L70 130H-104Z',ss,`clip-path="url(#f4${man?1:0})"`)
  +E(6,40,18,11,t.blush,'opacity=".55"')+E(91,42,8,8,t.blush,'opacity=".4"')
  +(man==4?P('M-52 40Q-20 60 30 58Q60 50 99 56Q92 92 58 110Q14 124 -36 104Q-60 84 -66 60Z',t.hair,`opacity=".13" clip-path="url(#f41)"`):'')
  +eye(32,1)+eye(80,.88)+`<g transform="translate(0 ${-up})">${L(`M10 ${-29-b*.9}Q26 ${-41-b*.2} 45 ${-35+b*.8}`,bc,bw)+L(`M70 ${-35+b*.8}Q82 ${-39-b*.2} 94 ${-28-b*.8}`,bc,bw)}</g>`
  +mouth4(t,man,say,smile,mouth,plain);}
const mouth4=(t,man,say,smile,m,plain)=>{const c=man||plain?'#8d3b34':t.lip;
 if(smile&&say<=.1)return P('M36 67Q58 75 82 66Q78 89 58 90Q41 88 36 67Z',c)+P('M41 70Q58 77 77 69L75 75Q58 82 44 76Z','#fffaf0');
 if(say>.1)return P(`M42 70Q58 ${66-say*2} 77 70Q77 ${78+say*16} 59 ${79+say*18}Q43 ${78+say*16} 42 70Z`,c)+P(`M48 ${72}Q59 ${69-say} 71 72L69 ${74+say*3}Q59 ${73+say*2} 50 ${74+say*3}Z`,'#fffaf0');
 return L(`M42 ${73-m*.35}Q59 ${73+m*.75} 76 ${72-m*.35}`,c,man?5:6.5);};
// cry 0..1: wet lower lids and one tear running down the near cheek
const tears4=(cry,fall=.5)=>cry<=0?'':`<g opacity="${Math.min(1,cry*1.8)}">`+L('M22 21Q33 26 44 20M72 20Q81 25 89 19','#bfe6ff',4.5)+P(`M${24-fall*6} ${24+fall*34}q-9 15 0 20q10 -4 0 -20Z`,'#bfe6ff')+'</g>';
// The head is drawn 12% larger than in videos 1 to 3, from the base of the neck.
const HEAD4=nod=>`<g transform="rotate(${nod} 0 100) translate(0 112) scale(1.13) translate(0 -112)">`;

// ---- Nazeera: yellow shawl over the head, a little hair showing, wine-red kurta ----
const nHead=(t,o={})=>{const s=t.skin,ss=t.skinS;
 return `${HEAD4(o.nod??6)}`+P('M-92 96Q-144 -40 -92 -122Q-44 -178 32 -168Q116 -152 116 -58L106 -20L60 -60L-40 -20L-52 120Z',t.shawlS)
 +face4(t,{sk:s,ss,look:o.look||[4,5],lid:o.lid??.24,brow:o.brow??-.7,mouth:o.mouth??-4,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-70 6Q-84 -100 6 -138Q96 -134 106 -46Q82 -84 44 -98Q-20 -80 -46 -30Q-54 -8 -56 20Z',t.hair)+L('M-48 -40Q-24 -80 24 -98',t.hairH,6)
 +P('M-70 128Q-112 60 -108 -40Q-96 -156 14 -168Q112 -166 118 -58Q108 -108 62 -124Q10 -138 -34 -104Q-68 -72 -66 -10Q-66 60 -26 112L-10 140Z',t.shawl)+L('M-92 -34Q-84 -128 6 -148M-88 10Q-84 60 -56 104',t.shawlH,7)+L('M54 -147Q104 -132 112 -78',t.shawlS,6)+`</g>`;};
const shawlFront=(t,b)=>P(`M-96 120Q-60 92 -28 104Q40 170 62 132L92 168Q60 238 -8 226Q20 330 6 ${b}H-112Q-80 340 -150 206Q-140 150 -96 120Z`,t.shawl)+P(`M-28 104Q40 170 62 132L92 168Q60 238 -8 226Q-46 190 -58 134Z`,t.shawlS,'opacity=".55"')+L(`M-104 190Q-54 330 -64 ${b-8}`,t.shawlS,6)+L('M-60 150Q-20 200 40 206',t.shawlH,6);
function nazeera(t,o={}){return P('M-202 640V290Q-196 180 -72 156H64Q180 176 194 294V640Z','url(#top)')+P('M64 156Q180 176 194 294V640H116Q146 330 64 156Z',t.topS)
 +rep(12,i=>{const x=30+(i*61)%140,y=300+(i*83)%310;return C(x,y,5,t.trim,'opacity=".75"')+C(x-9,y+7,3,t.trim,'opacity=".5"');})+P('M-42 70H54V150Q6 200 -52 150Z',t.skinS)+shawlFront(t,640)+nHead(t,o);}
const nArm=(t,S,E,W,far)=>arm(S,E,W,far?t.topS:t.top[0],far?t.skinS:t.skin,{ws:72,wf:44,h:27,cut:.95});
// strap 0 = whole, 1 = snapped, 2 = held by a safety pin
const chappal=(x,y,k,o={})=>G(x,y,k,P('M-84 0Q-92 -20 -60 -22Q0 -18 58 -24Q92 -22 90 0Z',o.c||'#7a4a34')+P('M-84 0H90L86 10H-80Z',o.d||'#4d2d24')+(o.strap===1?L('M56 -22Q40 -58 10 -62',o.s||'#c9853f',11):L('M56 -22Q26 -66 -30 -22M56 -22Q40 -50 6 -52',o.s||'#c9853f',11)));
function nazeeraStand(t,o={}){const near=o.near||[[-176,420],[-60,500]],far=o.far||[[178,420],[60,510]];
 return nArm(t,[122,236],...far,1)+L('M44 900L50 1112','#d9c3a0',72)+L('M-46 900L-48 1112','#fff0d2',76)+E(68,1140,52,16,t.skinS)+E(-32,1146,54,16,t.skin)+L('M30 1150H116M-74 1158H18','#7a4a34',9)
 +P('M-148 256Q-144 178 -72 156H64Q138 176 148 256L126 520Q168 720 182 930H-180Q-166 700 -126 520Z','url(#top)')+P('M64 156Q138 176 148 256L126 520Q168 720 182 930H100Q114 500 64 156Z',t.topS)+L('M-178 916H180',t.trim,13)
 +rep(12,i=>C(14+(i*47)%100,330+i*48,5,t.trim,'opacity=".75"'))+P('M-42 70H54V150Q6 200 -52 150Z',t.skinS)+shawlFront(t,560)+nHead(t,o)+(o.noNear?'':nArm(t,[-118,240],...near));}

// ---- Shafeek: tight curls, clean chin with a short trimmed moustache, orange polo ----
function shafeekHead(t,o={}){const s=t.sskin,ss=t.sskinS,h=t.hair;
 return `${HEAD4(o.nod??4)}${face4(t,{sk:s,ss,look:o.look||[5,3],lid:o.lid??.22,brow:o.brow??-.5,mouth:o.mouth??-4,man:4,plain:1,say:o.say,smile:o.smile})}`
 +(o.young?'':P('M36 64Q46 55 59 58Q72 55 84 63Q72 66 60 65Q48 66 36 64Z',h))
 +(o.cap?P('M-96 -34Q-104 -84 -60 -92L-66 -146Q-40 -190 10 -178Q60 -200 92 -160L88 -98Q110 -84 104 -44Q10 -78 -96 -34Z','#fffdf4')+P('M-96 -34Q-104 -84 -60 -92Q20 -112 88 -98Q110 -84 104 -44Q10 -78 -96 -34Z','#e3e8f2')+P('M-94 18L-90 -30L-52 -40L-56 20Z',h)
  :P('M-92 24Q-116 -56 -84 -106Q-30 -150 44 -138Q104 -116 100 -56Q60 -84 10 -80Q-34 -70 -50 -40L-58 20Z',h)+rep(10,i=>{const a=(200+i*15)*Math.PI/180;return C(4+100*Math.cos(a),-36+100*Math.sin(a)*1.02,25,h);})+rep(5,i=>L(`M${-66+i*32} ${-104-14*Math.sin(i/4*3.14)}q10 -14 22 -4`,t.hairH,6))+rep(4,i=>C(-26+i*36,-78-6*Math.sin(i),17,h)))
 +ear(s,ss)+tears4(o.cry||0,o.fall)+`</g>`;}
const sNeck=t=>P('M-44 70H58V166Q8 218 -52 166Z',t.sskinS);
function shafeek(t,o={}){return P('M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z','url(#shirt)')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z',t.shirtS)+sNeck(t)
 +P('M-86 154L-46 138Q6 214 56 138L90 154L58 236L6 206L-48 238Z',t.collar)+L('M6 208V316',t.shirtS,5)+C(6,244,5,t.collar)+C(6,284,5,t.collar)+shafeekHead(t,o);}
const baker=(t,o={})=>P('M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z','#fffdf4')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z','#d3dae8')+sNeck(t)+P('M-60 150Q4 226 70 148L82 172Q10 262 -72 176Z','#e4633f')+rep(3,i=>C(-32,330+i*72,8,'#9fb0c9')+C(44,330+i*72,8,'#9fb0c9'))+shafeekHead(t,{cap:1,...o});
const sArm=(t,S,E,W,far)=>arm(S,E,W,far?t.shirtS:t.shirt[0],far?t.sskinS:t.sskin,{cut:.7});
const sPhone=(t,d=0)=>armR({...t,skin:t.sskin,skinS:t.sskinS,trim:t.collar,gold:t.ink},d).replaceAll('url(#top)','url(#shirt)');

// ---- Minnu, four: a round bob with a red clip, lilac frock ----
function minnuHead(t,o={}){const s=t.skin,ss=t.skinS;
 return `${HEAD4(o.nod??-4)}${P('M-96 78Q-142 -60 -78 -128Q-10 -172 64 -148Q128 -118 112 -20L96 -30L-30 -40L-44 84Z',t.hair)}${face4(t,{sk:s,ss,look:o.look||[4,-3],lid:o.lid??.06,brow:o.brow??0,mouth:o.mouth??2,man:2,plain:1,say:o.say,smile:o.smile})}`
 +P('M-92 84Q-134 -52 -78 -122Q-14 -166 58 -146Q122 -122 108 -36Q60 -64 6 -54Q-34 -48 -52 -30Q-62 30 -52 86Q-74 98 -92 84Z',t.hair)+L('M-76 -72Q-46 -124 12 -130M-88 10Q-88 48 -80 70',t.hairH,8)+R(-34,-98,44,15,'#e4533f',7,'transform="rotate(-24 -12 -90)"')+`</g>`;}
const minnu=(t,o={})=>`<g transform="translate(0 36) scale(.8)">`+P('M-126 640Q-118 380 -84 230Q-70 162 -40 154H46Q84 166 96 232Q124 380 132 640Z','#b48be6')+P('M46 154Q84 166 96 232Q124 380 132 640H78Q84 360 46 154Z','#8560c0')+rep(9,i=>C(-90+(i*71)%180,300+(i*47)%280,8,'#fff1c9','opacity=".85"'))+P('M-34 80H44V156Q6 192 -40 156Z',t.skinS)+P('M-62 158Q-40 142 -30 152Q6 186 40 150Q60 146 72 164Q50 210 8 204Q-40 206 -62 158Z','#fff1c9')
 +L('M-78 214Q-108 270 -104 330',t.skin,36)+P('M-98 178Q-60 150 -44 190L-62 246Q-100 250 -116 224Z','#b48be6')+'</g>'+G(0,46,1,minnuHead(t,o));

// ---- Umma: white thattam with a lace edge, sea-green blouse, a tape measure round the neck when she sews ----
const uSkin='#cb8059',uSkinS='#96503b';
const uHead=(t,o={})=>{const s=uSkin,ss=uSkinS;
 return `${HEAD4(o.nod??5)}`+P('M-90 110Q-140 -40 -90 -122Q-40 -172 34 -162Q114 -146 114 -54L100 -20L-40 -20Z','#cfd6e6')
 +face4({...t,lip:'#94404a',brow:'#6a7090'},{sk:s,ss,look:o.look||[5,3],lid:o.lid??.28,brow:o.brow??-.3,mouth:o.mouth??1,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-64 -20Q-50 -112 28 -132Q92 -122 106 -52Q70 -86 30 -90Q-20 -78 -58 -20Z','#aab0c9')
 +P('M-68 132Q-112 60 -108 -40Q-96 -152 14 -164Q112 -160 116 -56Q104 -104 58 -116Q8 -126 -34 -96Q-66 -68 -64 -8Q-62 62 -22 114L-8 140Z','#fffdf6')+L('M108 -72Q92 -110 54 -118Q8 -126 -36 -96Q-66 -66 -64 -8Q-62 60 -24 110','#dfe5f0',6,'stroke-dasharray="1 12"')+L('M-90 -34Q-82 -122 4 -142','#ffffff',7)
 +L('M18 26Q26 31 36 29M30 62Q25 70 28 80',ss,3.5,'opacity=".7"')+L('M26 -70Q46 -76 66 -70',ss,3.5,'opacity=".55"')+`</g>`;};
const thattam=b=>P(`M-98 122Q-60 94 -26 106Q40 172 64 134L112 190Q150 260 128 330Q40 280 -4 250Q-10 340 -60 ${b}H-150Q-190 320 -150 200Q-138 150 -98 122Z`,'#fffdf6')+P('M-26 106Q40 172 64 134L112 190Q70 250 -4 250Q-46 196 -58 136Z','#dfe5f0','opacity=".8"')+L(`M-60 ${b-6}Q-10 340 -4 250Q40 280 126 328`,'#cfd6e6',6,'stroke-dasharray="1 13"');
function umma(t,o={}){return P('M-204 640V294Q-198 186 -72 160H64Q180 180 192 300V640Z','#3f9d90')+P('M64 160Q180 180 192 300V640H116Q144 338 64 160Z','#22695f')+rep(10,i=>G(-150+(i*89)%320,360+(i*61)%250,.7,rep(4,j=>E(0,-8,5,8,'#d5f3dc',`transform="rotate(${j*90})" opacity=".6"`))))
 +P('M-42 74H52V164Q4 214 -52 164Z',uSkinS)+thattam(430)+(o.tape?L('M-92 200Q-104 330 -96 470','#ffc845',15)+rep(6,i=>L(`M-101 ${250+i*36}h11`,'#8a5a20',4)):'')+uHead(t,o);}
const uArm=(t,S,E,W,far)=>arm(S,E,W,far?'#22695f':'#3f9d90',far?uSkinS:uSkin,{ws:78,wf:48,h:28,cut:.9});
// Sitting on the edge of the bed, side on. The seat is at y 640.
const ummaSit=(t,o={})=>uArm(t,[126,250],...(o.far||[[190,420],[250,500]]),1)+L('M60 640L250 660L246 1080','#f2ead8',112)+L('M-10 650L186 676L180 1096','#fffaf0',118)+L('M130 1072H236','#c94f4a',12)+E(206,1130,60,18,uSkin)
 +P('M-170 290Q-160 180 -72 160H64Q150 180 160 290L170 660H-190Z','#3f9d90')+P('M64 160Q150 180 160 290L170 660H100Q130 330 64 160Z','#22695f')+P('M-42 74H52V164Q4 214 -52 164Z',uSkinS)+thattam(430)+uHead(t,o)+uArm(t,[-126,256],...(o.near||[[-120,450],[90,520]]));
