// pravasi-06 cast: Sreeja, Manoj, Kannan and the customer. Faces are look v2 (face4 in pravasi-04/art/cast.js).
// Same coordinates as before: chin at y 118, adult feet at y 1150.
const CAST6={top:['#fff0cf','#f3d9a6'],topS:'#d8b27c',trim:'#e4533f',shirt:['#19b3a2','#0f8583'],shirtS:'#0a5f66',collar:'#0a5f66',sskin:'#b9744c',sskinS:'#854631',skin:'#cf8558',skinS:'#a05640',wall:['#e3f1ee','#bfe0dc']};
const D6={...DAY,...CAST6}, N6={...N,...CAST6,wall:N.wall};

// ---- Sreeja, 31: side parting, a loose braid over the near shoulder, nose stud, cream kurta with a red yoke, tape measure round the neck ----
function sreejaHead(t,o={}){const s=t.skin,ss=t.skinS,h=t.hair;
 return `${HEAD4(o.nod??5)}`+P('M-84 -40Q-128 40 -96 122L-52 126L-46 20Z',h)
 +face4(t,{sk:s,ss,look:o.look||[4,4],lid:o.lid??.22,brow:o.brow??-.6,mouth:o.mouth??-3,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-88 50Q-128 -76 -66 -128Q-16 -160 42 -148Q110 -132 106 -40Q92 -86 66 -108Q18 -108 -14 -78Q-46 -50 -54 -8L-56 34L-66 74Q-86 72 -88 50Z',h)
 +L('M-78 -48Q-62 -112 0 -130M-62 -40Q-34 -92 34 -122M-76 0Q-80 30 -74 56',t.hairH,7)
 +C(58,-52,5.5,'#e4533f')+C(97,30,3.6,t.gold)+ear(s,ss)+C(-65,51,8,'#e4533f')+C(-65,51,3.5,t.gold)+`</g>`;}
const sBraid=t=>rep(7,i=>`<g transform="translate(${-104+Math.sin(i*.6)*10} ${146+i*42}) rotate(${i%2?18:-18})">${E(0,0,31-i*2,29,t.hair)}${L('M-14 -11Q0 2 14 -9',t.hairH,5)}</g>`)+R(-122,430,34,13,t.trim,6)+P('M-118 443Q-128 484 -102 502Q-86 476 -92 443Z',t.hair);
const tape=(t,b=430)=>L(`M-74 168Q-40 300 -34 ${b}`,'#ffc845',21)+L(`M66 164Q84 290 74 ${b-60}`,'#ffc845',21)+rep(9,i=>L(`M${-68+i*4.5} ${206+i*25}l11 -4`,t.ink,3))+rep(6,i=>L(`M${70+i*1.5} ${204+i*26}l11 0`,t.ink,3));
const sNeck6=t=>P('M-42 70H54V158Q6 214 -52 158Z',t.skinS);
function sreeja(t,o={}){const b=640;return P(`M-204 ${b}V294Q-198 184 -72 156H64Q180 176 192 298V${b}Z`,'url(#top)')+P(`M64 156Q180 176 192 298V${b}H116Q144 336 64 156Z`,t.topS)
 +P('M-104 172Q-84 158 -58 154Q6 230 58 153Q84 156 100 172Q96 300 4 330Q-90 300 -104 172Z',t.trim)+rep(5,i=>C(-68+i*36,238+Math.sin(i/4*3.14)*44,5.5,'#ffd98a'))+sNeck6(t)+L('M4 330V640',t.topS,4)
 +tape(t)+sBraid(t)+sreejaHead(t,o);}
const srArm=(t,S,E,W,far)=>arm(S,E,W,far?t.topS:t.top[0],far?t.skinS:t.skin,{ws:74,wf:46,h:28,cut:.9})+rep(2,i=>L(`M${W[0]+(E[0]-W[0])*(.2+i*.1)-14} ${W[1]+(E[1]-W[1])*(.2+i*.1)-10}l28 20`,i?'#e4533f':t.gold,6));
const srPhone=(t,d=0)=>armR(t,d);

// ---- Manoj, 35: short cropped hair with a quiff, light stubble and no moustache, teal rider jacket with reflective bands; a mustard T-shirt at night ----
function manojHead(t,o={}){const s=t.sskin,ss=t.sskinS,h=t.hair;
 return `${HEAD4(o.nod??4)}${face4(t,{sk:s,ss,look:o.look||[5,3],lid:o.lid??.22,brow:o.brow??-.5,mouth:o.mouth??-4,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M40 96Q54 91 68 95Q62 110 44 115Q36 108 40 96Z',h,'opacity=".8"')
 +P('M-86 22Q-104 -48 -78 -100L-52 -96L-54 -36L-58 14Z',h,'opacity=".72"')
 +P('M-84 -66Q-98 -128 -44 -146Q0 -176 60 -164Q118 -152 110 -96Q100 -70 98 -56Q86 -88 48 -92Q-4 -96 -48 -62Z',h)+L('M-60 -98Q-30 -138 30 -146M-26 -100Q14 -128 78 -130M20 -104Q56 -116 94 -104',t.hairH,8)
 +ear(s,ss)+tears4(o.cry||0,o.fall)+`</g>`;}
const mNeck=t=>P('M-44 70H58V166Q8 214 -52 166Z',t.sskinS);
const TEE=['#f0b23c','#c98a24','#ffd98a'];
function manoj(t,o={}){const d='M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z',tee=o.tee;
 return P(d,tee?TEE[0]:'url(#shirt)')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z',tee?TEE[1]:t.shirtS)
 +(tee?mNeck(t)+L('M-62 158Q6 232 66 156',TEE[2],13)
 :R(-212,470,338,30,'#e9f3f5')+R(126,470,80,30,'#a9c4cc')+R(-212,482,338,7,'#ffc845')+P('M-60 150Q6 214 64 150L48 640H-30Z','#f0b23c')+mNeck(t)+P('M-92 158L-52 132Q-48 180 -14 232L-58 268Q-90 220 -92 158Z',t.shirtS)+P('M94 158L58 132Q56 180 26 232L66 268Q94 220 94 158Z','#084a52')+R(96,330,66,44,'#e9f3f5',7)+L('M112 352l12 12l22 -22','#0f8583',7))+manojHead(t,o);}
const mArm=(t,S,E,W,far,tee)=>arm(S,E,W,tee?(far?TEE[1]:TEE[0]):far?t.shirtS:t.shirt[0],far?t.sskinS:t.sskin,{cut:tee?.62:1.0});
const mPhone=(t,tee,d=0)=>{const s=armR({...t,skin:t.sskin,skinS:t.sskinS,trim:tee?TEE[2]:'#e9f3f5',gold:t.ink},d);return s.replaceAll('url(#top)',tee?TEE[0]:'url(#shirt)');};
const helmet6=(x,y,k,r=0)=>G(x,y,k,P('M-96 40Q-118 -92 0 -104Q112 -98 108 26L96 52H-84Z','#19b3a2')+P('M10 -52Q86 -54 104 6L100 26H18Q-4 -10 10 -52Z','#131b3d')+L('M28 -36Q62 -38 82 -16','#fff',7,'opacity=".6"')+P('M-104 0Q-40 -20 6 -12L14 14H-102Z','#ffc845')+R(-86,44,184,14,'#0a5f66',7),r);

// ---- The customer: curly hair in a high bun, glasses, violet churidar with a leaf-green shawl ----
function chechi(t,o={}){const s='#b8714b',ss='#84422f',h=t.hair;
 return P('M-206 640V290Q-198 180 -72 156H64Q180 176 194 294V640Z','#8b62cf')+P('M64 156Q180 176 194 294V640H116Q146 330 64 156Z','#6741ab')+P('M-42 70H54V158Q6 212 -52 158Z',ss)
 +P('M-206 640V270Q-190 184 -112 166L-58 154Q6 238 58 153L98 170Q92 270 6 292Q-60 300 -84 640Z','#7cc56c')+L('M-108 180Q-60 268 4 270','#4d9a4f',6)+rep(6,i=>C(-170+(i%3)*30,360+i*46,6,'#fff6d8'))
 +`${HEAD4(o.nod??4)}`+C(-40,-166,46,h)+rep(5,i=>C(-78+i*20,-172-14*Math.sin(i/4*3.14),17,h))
 +face4(t,{sk:s,ss,look:o.look||[5,2],lid:.14,brow:o.brow??.6,mouth:o.mouth??5,say:o.say,smile:o.smile})
 +P('M-86 30Q-118 -76 -58 -124Q-10 -152 40 -142Q106 -126 104 -48Q84 -88 48 -102Q-16 -88 -44 -44Q-56 -12 -58 16Z',h)+rep(7,i=>C(-78+i*28,-88-34*Math.sin((i+.5)/7*3.14),20,h))+L('M-62 -62Q-46 -104 4 -120',t.hairH,7)
 +ear(s,ss)+C(-65,52,8,t.gold)+`<circle cx="30" cy="4" r="26" fill="#fff" fill-opacity=".14" stroke="#e4533f" stroke-width="5"/><circle cx="82" cy="4" r="21" fill="#fff" fill-opacity=".14" stroke="#e4533f" stroke-width="5"/>`+L('M-58 8L4 3M56 2H61','#e4533f',5)+`</g>`;}
// Kannan, 6, asleep on his side; only the head shows above the sheet.
const kannanAsleep=(t,x,y,k)=>G(x,y,k,`<g transform="rotate(-72)">${face4(t,{sk:'#cf8558',ss:'#a05640',lid:1,brow:.2,mouth:2,plain:1,man:2})}${P('M-88 24Q-116 -70 -66 -124Q-10 -160 52 -140Q106 -122 102 -58Q74 -86 58 -62Q40 -92 16 -64Q-6 -88 -26 -54Q-48 -54 -56 14Z',t.hair)}${ear('#cf8558','#a05640')}</g>`);
