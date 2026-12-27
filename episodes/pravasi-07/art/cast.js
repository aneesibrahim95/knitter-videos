// pravasi-07 cast: Remya, Anil, Anil's mother, Omana chechi, two neighbours, the relative, the young wife. Faces are look v2 (face4).
// Same coordinates as before: chin at y 118, adult feet at y 1150.
const CAST7={top:['#ffc93a','#f2a51f'],topS:'#cc7f14',trim:'#d92f7c',shirt:['#d9553f','#b23a35'],shirtS:'#7d2530',collar:'#ffe0c4',sskin:'#b8724b',sskinS:'#844330',skin:'#d38a5e',skinS:'#a45a42',wall:['#f3ecff','#d9cdf2']};
const D7={...DAY,...CAST7}, N7={...N,...CAST7,wall:N.wall};
const PLAIN=['#9c8bd6','#6d5cab','#e9e0ff']; // Remya's old house kurta: main, shade, trim
const PINK=['#e23d86','#a92561'];

// ---- Remya, 29: centre parting, one long low ponytail over the near shoulder, small bindi, jhumkas ----
function remyaHead(t,o={}){const s=t.skin,ss=t.skinS,h=t.hair;
 return `${HEAD4(o.nod??5)}`+P('M-82 -44Q-126 30 -108 104L-58 132L-44 20Z',h)
 +face4(t,{sk:s,ss,look:o.look||[4,4],lid:o.lid??.2,brow:o.brow??-.5,mouth:o.mouth??-3,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-86 52Q-128 -74 -64 -128Q-14 -160 46 -148Q110 -130 107 -36Q100 -84 56 -112Q22 -84 -22 -66Q-50 -50 -56 -6L-60 44Z',h)
 +L('M-76 -56Q-60 -114 6 -130M-56 -54Q-26 -88 32 -114M-74 2Q-80 30 -76 50',t.hairH,7)
 +C(58,-50,5,'#a92561')+ear(s,ss)+C(-65,48,6,t.gold)+P('M-77 66Q-65 46 -53 66Z',t.gold)+rep(3,i=>C(-74+i*9,71,3,t.gold))+`</g>`;}
const rPony=t=>P('M-104 20Q-168 170 -150 330Q-146 420 -118 474Q-86 420 -82 330Q-64 220 -40 110L-40 20Z',t.hair)+L('M-112 170Q-140 240 -126 410M-88 160Q-108 260 -106 400',t.hairH,6)+R(-124,128,62,17,'#d92f7c',8,'transform="rotate(14 -92 136)"');
const rNeck=t=>P('M-42 70H54V158Q6 214 -52 158Z',t.skinS);
const dots7=(b,c)=>rep(12,i=>{const x=-172+(i*89)%330,y=300+(i*67)%(b-330);return C(x,y,6,c,'opacity=".9"')+C(x,y,2.6,'#fffdf4');});
function remya(t,o={}){const b=640,c=o.old?PLAIN[0]:'url(#top)',d=o.old?PLAIN[1]:t.topS,tr=o.old?PLAIN[2]:t.trim;
 return P(`M-204 ${b}V292Q-198 182 -72 156H64Q180 176 192 296V${b}Z`,c)+P(`M64 156Q180 176 192 296V${b}H116Q146 334 64 156Z`,d)+(o.old?'':dots7(b,t.trim))
 +P('M-74 156L-50 150Q6 240 56 150L80 158Q12 284 -74 156Z',tr)+rNeck(t)
 +(o.old?'':P(`M60 150Q120 158 150 182Q196 330 176 ${b}H92Q124 340 40 166Z`,PINK[0])+P(`M112 176Q150 350 132 ${b}H92Q124 340 40 166Z`,PINK[1],'opacity=".7"')+rep(5,i=>C(158+i*3,250+i*74,5,'#ffe08a')))
 +rPony(t)+remyaHead(t,o);}
const rArm=(t,S,E,W,far,old)=>arm(S,E,W,old?(far?PLAIN[1]:PLAIN[0]):far?t.topS:t.top[0],far?t.skinS:t.skin,{ws:72,wf:44,h:27,cut:.9})+L(`M${W[0]+(E[0]-W[0])*.2-14} ${W[1]+(E[1]-W[1])*.2-10}l28 20`,t.gold,6);
const rPhone=(t,old,d=0)=>{const s=armR({...t,trim:old?PLAIN[2]:t.trim},d);return old?s.replaceAll('url(#top)',PLAIN[0]):s;};
// Standing in the churidar, class bag on the shoulder.
function remyaStand(t,o={}){const near=o.near||[[-170,420],[-96,520]],far=o.far||[[172,420],[150,580]];
 return rArm(t,[120,238],...far,1)+L('M44 860L52 1112','#a92561',66)+L('M-44 860L-48 1112','#e23d86',72)+E(72,1142,52,15,t.skinS)+E(-32,1148,54,15,t.skin)+L('M28 1152H118M-78 1160H16','#6b3634',9)
 +P('M-146 256Q-142 178 -72 156H64Q136 176 146 256L124 510Q160 700 170 900H-172Q-160 700 -126 510Z','url(#top)')+P('M64 156Q136 176 146 256L124 510Q160 700 170 900H96Q112 500 64 156Z',t.topS)+L('M-168 886H166',t.trim,16)+dots7(860,t.trim).replace(/cx="-1[4-7]\d/g,'cx="-90')
 +P('M-74 156L-50 150Q6 240 56 150L80 158Q12 284 -74 156Z',t.trim)+rNeck(t)+P('M60 150Q108 158 128 184Q170 400 156 760H96Q120 380 40 166Z',PINK[0])
 +rPony(t)+remyaHead(t,o)+L('M-108 190Q60 330 128 560','#2b5fa8',15)+R(84,540,150,170,'#174a8c',18)+R(84,540,150,60,'#2b5fa8',16)+R(148,586,24,26,'#ffcc79',5)+(o.noNear?'':rArm(t,[-118,242],...near));}

// ---- Anil, 36: swept fringe, short full beard, brick-red shirt; navy overalls with orange bands at work ----
function anilHead(t,o={}){const s=t.sskin,ss=t.sskinS,h=t.hair;
 return `${HEAD4(o.nod??4)}${face4(t,{sk:s,ss,look:o.look||[5,3],lid:o.lid??.2,brow:o.brow??-.5,mouth:o.mouth??-4,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M-66 12Q-62 56 -30 66Q4 58 28 57Q56 47 92 57L101 40Q104 84 80 100Q52 124 10 120Q-42 116 -68 78Q-80 46 -66 12ZM36 67Q58 60 84 67Q82 92 60 93Q40 92 36 67Z',h,'fill-rule="evenodd" opacity=".92"')
 +(o.hat?P('M-104 -36Q-112 -150 6 -154Q112 -148 110 -46Z','#ffc02e')+P('M-108 -40Q0 -66 130 -46L134 -30Q10 -48 -108 -24Z','#d9952a')+R(-10,-158,34,96,'#ffd76e',10)
 :P('M-88 24Q-120 -62 -80 -112Q-30 -166 50 -152Q122 -138 104 -46Q86 -56 66 -88Q30 -58 -16 -64Q-44 -58 -54 -22L-58 18Z',h)+L('M-66 -90Q-32 -138 32 -136M-34 -84Q14 -104 62 -112',t.hairH,8))
 +ear(s,ss)+tears4(o.cry||0,o.fall)+`</g>`;}
const aNeck7=t=>P('M-44 70H58V166Q8 216 -52 166Z',t.sskinS);
function anil(t,o={}){const w=o.work,d='M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z';
 return P(d,w?'#2b4a86':'url(#shirt)')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z',w?'#1d2f66':t.shirtS)+(w?R(-212,440,416,34,'#ff8a3c')+R(-212,452,416,8,'#e9f3f5')+L('M-120 164V640M124 176V640','#ff8a3c',26):'')
 +aNeck7(t)+P('M-86 154L-46 138Q6 214 56 138L90 154L58 236L6 206L-48 238Z',w?'#5f7dbd':t.collar)+L('M6 208V640',w?'#1d2f66':t.shirtS,5)+(w?'':rep(5,i=>C(6,246+i*62,5,t.collar)))+anilHead(t,{...o,hat:w&&o.hat!==false});}
const aArm=(t,S,E,W,far,w)=>arm(S,E,W,w?(far?'#1d2f66':'#2b4a86'):far?t.shirtS:t.shirt[0],far?t.sskinS:t.sskin,{cut:w?1:.7});
const aPhone=(t,w,d=0)=>armR({...t,skin:t.sskin,skinS:t.sskinS,trim:w?'#ff8a3c':t.collar,gold:t.ink},d).replaceAll('url(#top)',w?'#2b4a86':'url(#shirt)');

// ---- The older women share one builder. hair: bun, curl or knot ----
function woman(t,o){const {sk,ss,hc=t.hair,hl=t.hairH,c,d,hair='bun'}=o;
 return (hair=='bun'?C(-108,46,46,hc)+L('M-140 36Q-110 14 -80 36M-138 62Q-110 42 -80 60',hl,6):hair=='curl'?rep(7,i=>C(-98-12*Math.sin(i*1.3),-50+i*40,42-i*2,hc)):'')
 +P('M-206 640V292Q-198 182 -72 156H64Q182 178 194 296V640Z',c)+P('M64 156Q182 178 194 296V640H116Q146 332 64 156Z',d)+P('M-42 70H54V160Q6 216 -52 160Z',ss)+(o.over||'')
 +`${HEAD4(o.nod??4)}`+(hair=='knot'?C(-30,-160,44,hc)+L('M-60 -164Q-30 -190 0 -164',hl,6):'')
 +face4({...t,lip:o.lip||'#94404a',brow:o.bc||hc},{sk,ss,look:o.look||[5,2],lid:o.lid??.2,brow:o.brow??-.2,mouth:o.mouth??2,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P(hair=='curl'?'M-86 40Q-132 -76 -62 -130Q-10 -162 44 -146Q110 -128 104 -46Q90 -82 62 -92Q40 -72 14 -94Q-10 -62 -36 -66Q-54 -36 -58 18Z':'M-88 42Q-124 -80 -60 -130Q-12 -156 40 -146Q106 -132 104 -48Q88 -88 46 -110Q2 -78 -40 -58Q-56 -36 -58 16Z',hc)
 +L('M-76 -60Q-60 -112 0 -128M-54 -58Q-24 -92 26 -114',hl,7)+(o.old?L('M20 28Q28 33 38 31M28 62Q23 70 27 80M26 -68Q46 -74 66 -68',ss,3.5,'opacity=".7"'):'')
 +ear(sk,ss)+C(-65,50,7,t.gold)+(o.bindi?C(58,-52,5.5,o.bindi):'')+`</g>`;}
const sareeOver=(c,e,b=640)=>P(`M-208 ${b}V292Q-202 194 -122 170L-68 156Q-24 300 92 ${b}Z`,c)+L(`M-68 158Q-24 300 92 ${b}`,e,14);
// Omana chechi, 57: grey-streaked bun, a washed-out grey cotton saree. She never wore bright colours. o.bright gives her a new saree at the end.
const omana=(t,o={})=>woman(t,{sk:'#bd7850',ss:'#8a4936',hc:'#5b607e',hl:'#c5cadd',c:'#8b7a72',d:'#665750',old:1,...o,over:sareeOver('#a9b0bd','#7f8798')+rep(6,i=>L(`M${-190+i*30} ${330+i*50}V640`,'#969eae',4))});
const oArm=(t,S,E,W,far)=>arm(S,E,W,far?'#665750':'#8b7a72',far?'#8a4936':'#bd7850',{ws:76,wf:46,h:28,cut:.6})+L(`M${W[0]+(E[0]-W[0])*.2-14} ${W[1]+(E[1]-W[1])*.2-10}l28 20`,t.gold,5);
// Neighbour 1: curls, maroon house gown, a checked towel on the shoulder. Neighbour 2: top knot, sea-green gown.
const thorthu=P('M-168 640V260Q-158 190 -112 172L-66 160Q-84 330 -78 640Z','#fffaf0')+rep(3,i=>L(`M-166 ${420+i*30}H-80`,'#e4533f',6))+L('M-140 210V640M-108 190V640','#e8a08f',4);
const nbr1=(t,o={})=>woman(t,{sk:'#cf8658',ss:'#9c5540',c:'#a5324a',d:'#751f38',hair:'curl',bindi:'#a5324a',...o,over:rep(9,i=>C(-20+(i*61)%190,270+(i*71)%340,8,'#ffc7a8'))+thorthu});
const nbr2=(t,o={})=>woman(t,{sk:'#a9653f',ss:'#75382a',c:'#2f9c8c',d:'#1c6b66',hair:'knot',bindi:'#1c6b66',...o,over:rep(11,i=>G(-170+(i*79)%330,300+(i*53)%310,.8,rep(4,j=>E(0,-8,5,8,'#d5f3dc',`transform="rotate(${j*90})"`))))+L('M-54 160Q6 240 58 158','#d5f3dc',12)});
// Anil's mother, 62: white hair, cream mundum neriyathum with a green edge.
const amma7=(t,o={})=>woman(t,{sk:'#c98058',ss:'#955039',hc:'#dfe3ee',hl:'#a9b0cb',bc:'#8b91ad',c:'#4d9a7a',d:'#2f6e59',old:1,...o,over:sareeOver('#fffaf0','#2f8a5a')+L('M-86 164Q-40 300 70 640','#e0a93c',5)});
const mPhone7=t=>armR({...t,skin:'#c98058',skinS:'#955039',trim:'#e9f5ea'}).replaceAll('url(#top)','#4d9a7a');
// The young wife at the end, in a new violet saree.
const young7=(t,o={})=>woman(t,{sk:'#dc9468',ss:'#ad5f47',c:'#ff9a5c',d:'#d96f3a',bindi:'#e4533f',lip:t.lip,...o,over:sareeOver('#7a4fc4','#ffd267')+rep(9,i=>C(-180+(i*43)%120,330+i*32,5,'#ffd267'))});
// The relative who calls: balding, moustache, white shirt.
function relative7(t,o={}){const s='#a9643f',ss='#79402c',h='#2a2f4d';return P('M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z','#e8f0fa')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z','#b4c3dc')+P('M-44 70H58V166Q8 218 -52 166Z',ss)+P('M-86 154L-46 138Q6 214 56 138L90 154L58 236L6 206L-48 238Z','#ffffff')
 +`${HEAD4(o.nod??3)}${face4(t,{sk:s,ss,look:o.look||[6,2],lid:.3,brow:o.brow??-.4,mouth:2,man:4,plain:1,say:o.say})}`+P('M26 67Q44 50 59 56Q74 50 94 67Q76 71 60 67Q44 71 26 67Z',h)+P('M-90 36Q-120 -40 -86 -96Q-60 -112 -40 -106Q-62 -70 -58 -24L-58 26Z',h)+P('M-60 -104Q-10 -134 40 -122Q14 -108 -30 -90Z',h)+ear(s,ss)+`</g>`;}
