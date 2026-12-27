// pravasi-03 cast: Pradeep, Divya, Aadi and Muthashi (Pradeep's mother). Uses base.js, more.js and pravasi-02/cast.js.
// Full figures share the head's coordinates: chin at y 118, adult feet at y 1150, Aadi's feet at y 640.
const CAST3={top:['#23a68f','#137a70'],topS:'#0d5a58',trim:'#ffd98a',shirt:['#5a86e0','#3560bd'],shirtS:'#264793',collar:'#dfe9ff',sskin:'#bf7650',sskinS:'#8c4632',skin:'#d68a60',skinS:'#a8563f'};
const D3={...DAY,...CAST3}, N3={...N,...CAST3};
// One limb: sleeve from the shoulder, skin to the wrist, round hand. cut = how far the sleeve reaches towards the elbow.
function arm(S,E,W,c,sk,{ws=82,wf=50,cut=.8,h=30}={}){const m=[S[0]+(E[0]-S[0])*cut,S[1]+(E[1]-S[1])*cut];
 return L(`M${m}L${E}L${W}`,sk,wf)+C(W[0],W[1],h,sk)+L(`M${S}L${m}`,c,ws);}

// ---- Pradeep: thick swept-up hair, short trimmed beard, blue shirt over a white tee ----
function pradeepHead(t,o={}){const s=t.sskin,ss=t.sskinS;
 return `<g transform="rotate(${o.nod??4} 0 100)">${face(t,{sk:s,ss,look:o.look||[5,3],lid:o.lid??.2,brow:o.brow??-.6,mouth:o.mouth??-5,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M-62 18Q-58 60 -26 70Q6 60 28 56Q58 48 92 58L101 44Q104 84 78 96Q50 124 8 119Q-40 114 -66 76Q-78 46 -62 18ZM36 68Q58 60 84 68Q82 92 60 94Q40 92 36 68Z',t.hair,'fill-rule="evenodd" opacity=".9"')
 +P('M-90 22Q-122 -62 -84 -108Q-84 -160 -14 -164Q44 -186 92 -146Q124 -118 101 -58Q82 -92 46 -92Q0 -88 -44 -56L-56 16Z',t.hair)+L('M-66 -92Q-44 -138 14 -142M-30 -84Q10 -122 66 -124',t.hairH,8)
 +ear(s,ss)+tears(o.cry||0,o.fall)+`</g>`;}
const pNeck=t=>P('M-44 70H58V166Q8 214 -52 166Z',t.sskinS);
const pTorso=(t,b=620)=>P(`M-176 260Q-170 172 -72 152H70Q168 172 172 260L150 ${b}H-150Z`,'url(#shirt)')+P(`M70 152Q168 172 172 260L150 ${b}H86Q130 330 70 152Z`,t.shirtS)
 +P(`M-46 150Q6 214 56 150L40 ${b}H-22Z`,'#fffaf0')+pNeck(t)+P(`M-84 154L-46 138L-10 226L-50 262Z`,t.collar)+P('M90 154L56 138L22 226L58 262Z',t.collar)+R(82,300,56,60,t.shirtS,6,'opacity=".6"');
// Bust, for close shots.
function pradeep(t,o={}){return P('M-216 640V288Q-208 174 -72 152H70Q196 176 208 296V640Z','url(#shirt)')+P('M70 152Q196 176 208 296V640H126Q158 330 70 152Z',t.shirtS)+P('M-46 150Q6 214 56 150L44 640H-26Z','#fffaf0')+pNeck(t)+P('M-88 154L-46 138L-8 230L-52 268Z',t.collar)+P('M92 154L56 138L20 230L62 268Z',t.collar)+pradeepHead(t,o);}
const pArm=(t,S,E,W,far)=>arm(S,E,W,far?t.shirtS:t.shirt[0],far?t.sskinS:t.sskin);
const shoe=(x,y,c)=>P(`M${x-44} ${y}V${y-34}Q${x-10} ${y-48} ${x+24} ${y-34}Q${x+76} ${y-24} ${x+80} ${y}Z`,c);
// Standing in trousers. arms: [[elbow],[wrist]] for the near and the far arm.
function pradeepStand(t,o={}){const near=o.near||[[-196,430],[-150,590]],far=o.far||[[196,420],[176,580]],c='#3b4468',d='#2b3252';
 return pArm(t,[142,236],...far,1)+L('M58 640L70 1110',d,112)+L('M-62 640L-66 1110',c,118)+shoe(66,1160,'#5b3426')+shoe(-70,1164,'#74452e')+pTorso(t,690)+pradeepHead(t,o)+(o.noNear?'':pArm(t,[-138,240],...near));}
// Down on one knee, both arms held out.
function pradeepKneel(t,o={}){const c='#3b4468',d='#2b3252',dr=o.drop||0;
 return pArm(t,[140,240],[290,300+dr*120],[420-dr*150,250+dr*330],1)+L('M-40 640L-70 850L-290 880',d,116)+shoe(-330,920,'#5b3426')+L('M40 640L230 660L226 880',c,118)+shoe(226,920,'#74452e')+pTorso(t,690)+pradeepHead(t,o)+pArm(t,[-130,244],[60,390+dr*60],[270-dr*150,390+dr*200]);}
// Cross-legged on the floor in a checked lungi. The floor is at y 800.
function pradeepSit(t,o={}){const near=o.near||[[-150,470],[70,560]],far=o.far||[[210,430],[190,560]];
 return pArm(t,[142,236],...far,1)+pTorso(t,660)+lungi()+pradeepHead(t,o)+pArm(t,[-138,240],...near);}
const lungi=()=>`<clipPath id="lg"><path d="M-160 600H156Q340 640 380 740Q386 806 300 806H-300Q-392 806 -384 740Q-340 640 -160 600Z"/></clipPath><g clip-path="url(#lg)">${R(-400,590,800,230,'#8e3b52')}${rep(12,i=>R(-380+i*68,590,16,230,'#c96a6a','opacity=".7"'.length?0:0,'opacity=".7"'))}${rep(4,i=>R(-400,622+i*52,800,12,'#f0b777',0,'opacity=".65"'))}${P('M-20 640Q60 720 380 760V820H-60Z','#5f2440','opacity=".45"')}</g>`+E(-250,804,62,22,'#bf7650')+E(236,806,62,22,'#8c4632');
// Workshop overalls, bust.
const pradeepWork=(t,o)=>P('M-216 640V288Q-208 174 -72 152H70Q196 176 208 296V640Z','#d9dfea')+P('M70 152Q196 176 208 296V640H126Q158 330 70 152Z','#aab4c8')+pNeck(t)+P('M-150 640V350H150V640Z','#e4633f')+P('M96 640V350H150V640Z','#b83c3b')+L('M-128 356L-104 176M126 356L106 178',"#e4633f",34)+C(-122,362,11,t.gold)+C(122,362,11,t.gold)+R(-56,420,112,90,'#b83c3b',8)+L('M-26 424V392M6 424V380','#cfd9e6',12)+P('M-140 540q30 -20 60 4q-10 30 -40 26Z','#3a2a3a','opacity=".45"')+pradeepHead(t,o)+L('M22 52l22 8M-40 -8l16 10','#3a2a3a',7,'opacity=".5"');

// ---- Divya: shoulder-length open hair, nose stud, teal kurta with a mustard dupatta ----
const divHairB=t=>P('M-84 -60Q-150 20 -132 150Q-128 236 -60 232L60 200L92 120L70 -40Z',t.hair)+L('M-112 20Q-124 120 -96 206',t.hairH,8);
function divyaHead(t,o={}){const s=t.skin,ss=t.skinS;
 return `<g transform="rotate(${o.nod??6} 0 100)">${face(t,{sk:s,ss,look:o.look||[4,5],lid:o.lid??.26,brow:o.brow??-.7,mouth:o.mouth??-5,say:o.say,smile:o.smile})}${tears(o.cry||0,o.fall)}`
 +P('M-90 90Q-136 -70 -66 -130Q-16 -160 40 -146Q110 -128 104 -40Q98 -80 74 -98Q40 -118 22 -132Q-20 -92 -46 -44Q-54 -10 -52 40Q-56 92 -72 120Z',t.hair)+L('M-84 -36Q-68 -106 -6 -130M-64 -40Q-44 -84 -6 -112',t.hairH,8)
 +ear(s,ss)+P('M-65 42l-9 20h18Z',t.gold)+C(55,31,4.5,t.gold)+C(60,-52,5.5,'#a3243f')+`</g>`;}
const dNeck=t=>P('M-42 70H52V160Q6 220 -52 160Z',t.skinS)+L('M-40 160Q4 214 48 158',t.gold,4);
function divya(t,o={}){return divHairB(t)+P('M-204 640V290Q-198 180 -72 156H64Q180 176 194 294V640Z','url(#top)')+P('M64 156Q180 176 194 294V640H116Q146 330 64 156Z',t.topS)+dNeck(t)+rep(5,i=>C(4,262+i*40,5,t.trim))
 +P('M-150 176Q-104 156 -72 158Q-10 330 -20 640H-128Q-96 380 -150 176Z','#f0a93a')+rep(5,i=>L(`M${-116+i*8} ${240+i*84}l58 -8`,'#c9762a',6))+divyaHead(t,o);}
function divyaStand(t,o={}){const near=o.near||[[-182,420],[-120,560]],far=o.far||[[186,420],[150,570]],A=(S,E,W,f)=>arm(S,E,W,f?t.topS:t.top[0],f?t.skinS:t.skin,{ws:74,wf:44,h:27,cut:.95});
 return divHairB(t)+A([126,236],...far,1)+L('M44 860L50 1112',"#d9b98a",74)+L('M-46 860L-48 1112','#fff0d2',78)+E(66,1140,52,18,t.skinS)+E(-34,1144,54,18,t.skin)
 +P('M-150 256Q-146 178 -72 156H64Q140 176 150 256L126 520Q170 720 186 920H-184Q-168 700 -128 520Z','url(#top)')+P('M64 156Q140 176 150 256L126 520Q170 720 186 920H104Q116 500 64 156Z',t.topS)+L('M-182 908H184',t.trim,14)+dNeck(t)
 +P('M-136 186Q-100 158 -70 158Q-14 330 -30 700L-110 706Q-88 420 -136 186Z','#f0a93a')+divyaHead(t,o)+(o.noNear?'':A([-122,240],...near));}

// ---- Aadi, three: a soft mop of hair with one curl standing up, blue striped tee, red shorts ----
function aadiHead(t,o={}){const s=t.skin,ss=t.skinS;
 return `<g transform="rotate(${o.nod??-4} 0 100)">${face(t,{sk:s,ss,look:o.look||[5,-3],lid:o.asleep?1:o.lid??.02,brow:o.brow??-.8,mouth:o.mouth??-4,man:2,plain:1,say:o.say,smile:o.smile})}`
 +L('M4 -140Q-6 -186 26 -184Q46 -178 34 -162',t.hair,13)+P('M-88 34Q-132 -60 -88 -112Q-50 -164 28 -152Q112 -146 110 -52Q104 -34 94 -40Q84 -66 70 -44Q56 -70 40 -46Q24 -72 6 -46Q-10 -66 -26 -40Q-44 -46 -50 -20L-56 18Z',t.hair)+L('M-74 -76Q-50 -124 6 -128',t.hairH,9)+ear(s,ss)+tears(o.cry||0,o.fall)+`</g>`;}
const tee=(b)=>`<clipPath id="te"><path d="M-104 ${b}Q-106 270 -84 196Q-66 158 -36 154H44Q76 160 92 200Q112 280 110 ${b}Z"/></clipPath><g clip-path="url(#te)">${R(-130,140,260,b-130,'#6cb8ea')}${rep(6,i=>R(-130,206+i*46,260,18,'#fffaf0'))}${P(`M52 150Q90 300 70 ${b}H140V150Z`,'#2f6ea6','opacity=".35"')}</g>`;
const kidArm=(t,S,E,W,far)=>arm(S,E,W,far?'#4a93c4':'#6cb8ea',far?t.skinS:t.skin,{ws:56,wf:36,h:23,cut:.7});
const kNeck=t=>P('M-32 80H42V150Q6 184 -38 150Z',t.skinS)+L('M-40 154Q4 194 48 154','#2f6ea6',9);
function aadi(t,o={}){const near=o.near||[[-122,290],[-104,370]],far=o.far||[[120,290],[110,366]],st=o.step||0;
 return kidArm(t,[78,206],...far,1)+L(`M40 460L${48+st} 610`,t.skinS,46)+L(`M-40 460L${-42-st} 614`,t.skin,48)+E(66+st,632,42,17,t.skinS)+E(-24-st,636,42,17,t.skin)+tee(430)+P('M-104 412H110L112 520H16L4 470L-8 520H-108Z','#e4533f')+P('M56 412H110L112 520H62Z','#b83c3b')+kNeck(t)+aadiHead(t,o)+(o.noNear?'':kidArm(t,[-74,210],...near));}
// Bust that runs off the bottom of the frame.
const aadiBust=(t,o={})=>kidArm(t,[78,206],...(o.far||[[126,300],[112,420]]),1)+tee(640)+kNeck(t)+aadiHead(t,o)+(o.noNear?'':kidArm(t,[-74,210],...(o.near||[[-128,310],[-112,430]])));

// ---- Muthashi: white hair in a small bun, round glasses, lavender saree ----
function muthashi(t,o={}){const s='#c47a53',ss='#92493a',h='#e4e6f1',hl='#b4bad2';
 return C(-100,-30,40,h)+L('M-126 -38Q-100 -58 -76 -34',hl,6)
 +P('M-196 640V296Q-190 188 -70 162H62Q172 182 184 300V640Z','#5c7f5a')+P('M62 162Q172 182 184 300V640H112Q140 340 62 162Z','#41603f')+P('M-42 74H52V164Q4 222 -52 164Z',ss)+L('M-48 168Q4 236 58 166',t.gold,5)
 +P('M-206 660V292Q-200 196 -130 174Q-44 280 60 660Z','#b9a3dc')+L('M-130 174Q-44 280 60 660','#6d549e',15)+rep(5,i=>L(`M${-176+i*16} ${300+i*66}h34`,'#6d549e',6,'opacity=".6"'))
 +`<g transform="rotate(${o.nod??5} 0 100)">${face({...t,lip:'#94404a',brow:'#8b91ad'},{sk:s,ss,look:o.look||[5,3],lid:o.lid??.2,brow:o.brow??.3,mouth:o.mouth??5,say:o.say,smile:o.smile})}`
 +P('M-88 40Q-122 -84 -58 -130Q-14 -154 36 -144Q104 -130 101 -54Q74 -92 32 -114Q-6 -72 -46 -48Q-56 -14 -58 16Z',h)+L('M-78 -56Q-62 -112 -4 -126M-56 -60Q-30 -98 20 -116',hl,7)+L('M4 40Q14 48 30 44M24 60Q20 70 26 82',ss,3.5,'opacity=".7"')
 +ear(s,ss)+C(-65,50,7,t.gold)+`<circle cx="26" cy="2" r="27" fill="#fff" fill-opacity=".14" stroke="#6b3634" stroke-width="5"/><circle cx="80" cy="2" r="22" fill="#fff" fill-opacity=".14" stroke="#6b3634" stroke-width="5"/>`+L('M-60 6L-1 1M53 0Q56 -4 58 0','#6b3634',5)+L('M52 -62H70','#ffe0a0',5)+`</g>`;}
const flipX=s=>`<g transform="scale(-1 1)">${s}</g>`;
// Aadi cross-legged on the floor. The floor is at y 500.
function aadiSit(t,o={}){return kidArm(t,[78,206],...(o.far||[[120,300],[90,400]]),1)+tee(440)+L('M30 440L128 456L20 484',t.skinS,44)+L('M-40 440L-140 456L-10 486',t.skin,46)+P('M-106 410H112L132 470Q60 492 8 468Q-60 494 -140 470Z','#e4533f')+E(40,490,34,16,t.skin)+E(-34,492,34,16,t.skinS)+kNeck(t)+aadiHead(t,o)+kidArm(t,[-74,210],...(o.near||[[-110,320],[20,410]]));}
// The man at the gate in the last story beat: grey side-parted hair, clean-shaven, mustard shirt, cream mundu.
function neighbour(t,o={}){const s='#a9643f',ss='#7c3f2b',a='#e2a93b',b='#b97a22',h='#7f88a6';
 return arm([142,236],[196,420],[176,580],b,ss)+E(66,1156,58,18,ss)+E(-62,1160,58,18,s)+P('M-160 640H160L140 1120H-140Z','#fff6e0')+P('M40 640H160L140 1120H70Z','#dccdb0')+R(-141,1096,282,16,'#c99a2e')
 +P('M-176 260Q-170 172 -72 152H70Q168 172 172 260L150 690H-150Z',a)+P('M70 152Q168 172 172 260L150 690H86Q130 330 70 152Z',b)+P('M-44 70H58V160L6 222L-52 160Z',ss)+P('M-84 154L-46 138L6 226L-50 254Z','#f7d27e')+P('M90 154L56 138L6 226L58 254Z','#f7d27e')
 +`<g transform="rotate(${o.nod??4} 0 100)">${face(t,{sk:s,ss,look:o.look||[5,3],lid:.2,brow:o.brow??.4,mouth:4,man:4,plain:1,smile:o.smile})}`+P('M-92 34Q-116 -60 -78 -112Q-30 -158 40 -142Q106 -126 101 -52Q88 -92 50 -100Q-10 -96 -46 -58L-58 20Z',h)+L('M-66 -92Q-30 -126 34 -122','#b4bad2',7)+ear(s,ss)+`</g>`+arm([-138,240],[-196,430],[-150,590],a,s);}
