// pravasi-05 cast: Jose, Lisy and Anna. Faces are look v2 (face4 in pravasi-04/art/cast.js). The neighbour is new too.
// Same coordinates as before: chin at y 118, adult feet at y 1150.
const CAST5={top:['#7cb84f','#4d9440'],topS:'#33702f',trim:'#ff8fa8',shirt:['#8b62cf','#6741ab'],shirtS:'#4a2d86',collar:'#d9c8ff',sskin:'#b97350',sskinS:'#864331',skin:'#d58c62',skinS:'#a65a43',wall:['#fff3d6','#ffdfae']};
const D5={...DAY,...CAST5}, N5={...N,...CAST5,wall:N.wall};

// ---- Jose, 47: hair combed back from a high forehead, grey at the temples, a short trimmed grey-flecked moustache, violet checked shirt ----
function joseHead(t,o={}){const s=t.sskin,ss=t.sskinS,h=t.hair,g='#9aa3c2';
 return `${HEAD4(o.nod??4)}${face4(t,{sk:s,ss,look:o.look||[5,3],lid:o.lid??.22,brow:o.brow??-.5,mouth:o.mouth??-4,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M34 65Q46 54 59 57Q72 54 86 64Q73 67 60 66Q47 67 34 65Z',h)
 +L('M30 -66Q52 -72 74 -66',ss,3.5,'opacity=".5"')
 +P('M-92 26Q-118 -58 -82 -112Q-30 -160 44 -146Q102 -132 104 -74Q84 -106 44 -106Q4 -104 -26 -78Q-50 -54 -54 -18L-58 22Z',h)
 +L('M-66 -96Q-34 -136 26 -134M-46 -82Q-16 -116 40 -122',t.hairH,8)
 +P('M-92 26Q-104 -8 -97 -44Q-76 -40 -56 -22L-58 22Z',g)+L('M-90 -22Q-80 -10 -80 10',h,5,'opacity=".5"')
 +ear(s,ss)+tears4(o.cry||0,o.fall)+`</g>`;}
const jNeck=t=>P('M-44 70H58V166Q8 218 -52 166Z',t.sskinS);
const checks=(id,d,y0,y1,x0,x1)=>`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})" opacity=".34">${rep(Math.ceil((x1-x0)/46),i=>R(x0+i*46,y0,7,y1-y0,'#e9dcff'))}${rep(Math.ceil((y1-y0)/46),i=>R(x0,y0+i*46,x1-x0,7,'#e9dcff'))}</g>`;
const jCollar=t=>P('M-86 154L-46 138Q6 214 56 138L90 154L58 238L6 206L-48 240Z',t.collar);
function jose(t,o={}){const d='M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z';
 return P(d,'url(#shirt)')+checks('jb',d,150,640,-214,206)+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z',t.shirtS,'opacity=".8"')+jNeck(t)+jCollar(t)+L('M6 208V640',t.shirtS,5)+rep(5,i=>C(6,250+i*62,5,t.collar))+joseHead(t,o);}
const jArm=(t,S,E,W,far)=>arm(S,E,W,far?t.shirtS:t.shirt[0],far?t.sskinS:t.sskin,{cut:.7});
// Standing. o.mundu: at home, a cream mundu with a gold edge; otherwise trousers.
function joseStand(t,o={}){const near=o.near||[[-190,430],[-150,590]],far=o.far||[[192,420],[172,580]],d='M-176 260Q-170 172 -72 152H70Q168 172 172 260L150 690H-150Z';
 return jArm(t,[140,238],...far,1)+(o.mundu?E(66,1156,58,18,t.sskinS)+E(-62,1160,58,18,t.sskin)+P('M-160 640H160L144 1120H-144Z','#fff6e0')+P('M40 640H160L144 1120H76Z','#dccdb0')+R(-145,1096,290,16,'#c99a2e')
  :L('M58 640L70 1110','#2b3252',112)+L('M-62 640L-66 1110','#3b4468',118)+shoe(66,1160,'#5b3426')+shoe(-70,1164,'#74452e'))
 +P(d,'url(#shirt)')+checks('js',d,150,690,-176,172)+P('M70 152Q168 172 172 260L150 690H86Q130 330 70 152Z',t.shirtS,'opacity=".8"')+jNeck(t)+jCollar(t)+L('M6 208V680',t.shirtS,5)+joseHead(t,o)+(o.noNear?'':jArm(t,[-138,242],...near));}

// ---- Lisy, 42: a centre parting, low bun, a few grey strands, a thin chain with a cross, green cotton saree with a pink edge ----
function lisyHead(t,o={}){const s=t.skin,ss=t.skinS,h=t.hair;
 return `${HEAD4(o.nod??5)}`+C(-104,58,44,h)+L('M-134 50Q-108 30 -78 48M-132 74Q-106 56 -80 72',t.hairH,6)
 +face4(t,{sk:s,ss,look:o.look||[4,4],lid:o.lid??.22,brow:o.brow??-.6,mouth:o.mouth??-3,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-86 44Q-126 -78 -62 -128Q-12 -156 40 -146Q108 -132 108 -44Q98 -84 58 -108Q50 -112 44 -116Q10 -84 -34 -60Q-54 -40 -58 14Z',h)+P('M44 -116Q84 -104 106 -36Q112 -92 76 -126Z',h)
 +L('M-74 -62Q-58 -112 0 -126M-52 -56Q-22 -92 26 -112',t.hairH,7)+L('M-66 -30Q-56 -72 -18 -92','#c5cadd',4)
 +ear(s,ss)+C(-65,50,7,t.gold)+`</g>`;}
const lNeck=t=>P('M-42 70H54V158Q6 220 -52 158Z',t.skinS)+L('M-38 158Q6 236 48 158',t.gold,4)+L('M6 200V228M-2 209H14',t.gold,5);
const pallu=(t,b)=>P(`M-206 ${b}V300Q-200 200 -118 172L-66 156Q-20 300 96 ${b}Z`,'url(#top)')+L(`M-66 158Q-20 300 96 ${b}`,t.trim,15)+rep(7,i=>rep(4,j=>C(-176+i*30+(j%2)*14,300+j*78+i*8,5,'#e9ffd2','opacity=".7"')));
function lisy(t,o={}){const b=640;return P('M-204 640V294Q-198 184 -72 158H64Q180 178 192 298V640Z','#e4567f')+P('M64 158Q180 178 192 298V640H116Q144 336 64 158Z','#ad3560')+lNeck(t)
 +P(`M-60 420Q60 470 192 440V${b}H-60Z`,t.topS)+pallu(t,b)+lisyHead(t,o);}
const lArm=(t,S,E,W,far)=>arm(S,E,W,far?'#ad3560':'#e4567f',far?t.skinS:t.skin,{ws:72,wf:44,h:27,cut:.62})+L(`M${W[0]+(E[0]-W[0])*.22-14} ${W[1]+(E[1]-W[1])*.22-10}l28 20`,t.gold,7);
function lisyStand(t,o={}){const near=o.near||[[-176,420],[-60,510]],far=o.far||[[176,420],[80,520]];
 return lArm(t,[122,238],...far,1)+E(64,1140,50,15,t.skinS)+E(-30,1146,52,15,t.skin)
 +P('M-140 520Q-176 860 -166 1120H176Q184 860 134 520Z','url(#top)')+P('M40 520H134Q184 860 176 1120H70Q90 800 40 520Z',t.topS)+rep(4,i=>L(`M${10+i*24} 560Q${20+i*30} 860 ${6+i*36} 1100`,t.topS,5,'opacity=".7"'))+L('M-164 1106H174',t.trim,17)
 +P('M-150 262Q-146 180 -72 158H64Q136 180 146 262L128 540H-136Z','#e4567f')+P('M64 158Q136 180 146 262L128 540H96Q116 330 64 158Z','#ad3560')+lNeck(t)
 +P('M-152 560V268Q-146 192 -100 170L-62 156Q-10 330 132 480V560Z','url(#top)')+L('M-62 158Q-10 330 132 480',t.trim,14)+rep(9,i=>C(-128+(i*47)%120,300+i*26,5,'#e9ffd2','opacity=".7"'))+lisyHead(t,o)+(o.noNear?'':lArm(t,[-122,242],...near));}
const lPhone=(t,d=0)=>armR({...t,trim:t.trim},d).replaceAll('url(#top)','#e4567f');

// ---- Anna, 16: high ponytail with a fringe, round glasses, coral T-shirt ----
function annaHead(t,o={}){const s='#d08459',ss='#a05540',h=t.hair,sw=o.sway||0;
 return `${HEAD4(o.nod??2)}`+P(`M-70 -96Q-150 -116 ${-160+sw} -20Q${-168+sw} 70 ${-122+sw} 122Q${-116+sw} 30 -84 -40Z`,h)+L(`M-112 -78Q-146 -30 ${-140+sw} 50`,t.hairH,7)
 +face4(t,{sk:s,ss,look:o.look||[4,2],lid:o.lid??.12,brow:o.brow??0,mouth:o.mouth??2,say:o.say,smile:o.smile})
 +P('M-88 40Q-122 -76 -60 -126Q-10 -156 44 -144Q108 -128 104 -46Q92 -74 74 -84Q40 -50 -8 -56Q-40 -56 -52 -34L-58 18Z',h)+L('M-66 -78Q-40 -120 16 -128',t.hairH,8)+C(-78,-98,15,'#ffc845')
 +ear(s,ss)+`<circle cx="30" cy="4" r="25" fill="#fff" fill-opacity=".14" stroke="#174a8c" stroke-width="5"/><circle cx="81" cy="4" r="20" fill="#fff" fill-opacity=".14" stroke="#174a8c" stroke-width="5"/>`+L('M-58 8L5 3M55 2H61','#174a8c',5)+`</g>`;}
const annaTop=b=>P(`M-150 ${b}Q-156 270 -138 226Q-120 170 -66 156H60Q116 170 130 228Q148 280 144 ${b}Z`,'#ff7f6a')+P(`M60 156Q116 170 130 228Q148 280 144 ${b}H92Q110 320 60 156Z`,'#d9544a')+P('M-40 70H50V152Q6 200 -48 152Z','#a05540')+L('M-52 156Q6 214 56 154','#ffd9c9',10);
const anna=(t,o={})=>annaTop(640)+annaHead(t,o);
const annaStand=(t,o={})=>arm([112,236],[158,410],[150,560],'#d9544a','#a05540',{ws:70,wf:42,h:25,cut:.6})+L('M50 620L56 1100','#234f86',92)+L('M-52 620L-56 1100','#2f6bb0',96)+E(66,1140,48,15,'#a05540')+E(-46,1144,50,15,'#d08459')+annaTop(660)+annaHead(t,o)+arm([-118,240],...(o.near||[[-164,410],[-150,560]]),'#ff7f6a','#d08459',{ws:70,wf:42,h:25,cut:.6});

// ---- The neighbour: a bald crown, white side hair, thick white moustache, sky-blue shirt, towel on the shoulder ----
function mathai(t,o={}){const s='#9f5f41',ss='#743b2b',h='#eef1f8';
 return P('M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z','#58a9de')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z','#2f7db5')+P('M-44 70H58V166Q8 218 -52 166Z',ss)+P('M-86 154L-46 138Q6 214 56 138L90 154L58 236L6 206L-48 238Z','#d5eeff')
 +P('M-206 640V270Q-196 186 -120 160L-62 150Q-96 330 -84 640Z','#fffaf0')+rep(3,i=>L(`M-204 ${540+i*28}H-86`,'#e4533f',7))
 +`${HEAD4(o.nod??3)}${face4({...t,brow:h},{sk:s,ss,look:o.look||[6,2],lid:.16,brow:o.brow??.5,mouth:4,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M-50 -84Q0 -124 62 -112Q34 -98 -10 -78Z','#c08262','opacity=".55"')+P('M28 66Q44 50 59 55Q74 50 92 66Q76 70 60 67Q44 70 28 66Z',h)
 +P('M-92 40Q-116 -30 -92 -76Q-70 -70 -58 -28L-56 30Z',h)+L('M-92 -44Q-96 0 -84 28','#b4bad2',5)+ear(s,ss)+`</g>`;}
