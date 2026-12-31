// Covers for the 30 Shorts of 31 Dec 2026. People, rooms and props come from the episodes, so every face matches its Short.
// Each cover has its own composition. Words marked data-h must stay inside the Instagram grid crop (render.cjs checks).
const _cx=document.createElement('canvas').getContext('2d');
const wid=(s,z)=>{_cx.font=`900 ${z}px K`;return _cx.measureText(s).width;};
// Headline text that shrinks to fit. st = outline colour.
const H=(x,y,s,max,z,f,o={})=>{const k=Math.min(z,z*max/wid(s,z));return `<text data-h="1" x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-family="K" font-weight="900" font-size="${k}" fill="${f}" ${o.st?`stroke="${o.st}" stroke-width="${o.sw||24}" stroke-linejoin="round" paint-order="stroke"`:''} ${o.r?`transform="rotate(${o.r} ${x} ${y})"`:''}>${s}</text>`;};
const BG=(t,s,k,ox,oy,top,bot)=>R(0,0,1080,1920,top)+(bot?R(0,oy+700*k,1080,1920,bot):'')+G(ox,oy,k,s);
// Speech bubble. tail = [x,y] of the tip.
const BUB=(x,y,w,h,tail,f='#fffdf4')=>{const b=y+h,tx=Math.max(x+90,Math.min(x+w-150,tail[0]-30));return P(tail[1]>b?`M${tx} ${b-8}H${tx+92}L${tail[0]} ${tail[1]}Z`:`M${tx} ${y+8}H${tx+92}L${tail[0]} ${tail[1]}Z`,f)+R(x,y,w,h,f,46);};
const INKC='#131b3d',GLOW=(x,y,r,o=1)=>C(x,y,r,'url(#glow)',`style="mix-blend-mode:screen" opacity="${o}"`);
const PHG=(x,y,r)=>C(x,y,r,'url(#pg)','opacity=".45" style="mix-blend-mode:screen"');
const flip=s=>`<g transform="scale(-1 1)">${s}</g>`;
const mask=(x,y,k,c,d,mood,r=0)=>G(x,y,k,P('M-100 -120Q0 -160 100 -120Q124 20 70 104Q0 170 -70 104Q-124 20 -100 -120Z',c)+P('M0 -140Q60 -140 100 -120Q124 20 70 104Q36 140 0 146Z',d,'opacity=".55"')+(mood===1?L('M-66 -30Q-44 -58 -22 -30M22 -30Q44 -58 66 -30',INKC,14):P('M-70 -36Q-44 -62 -18 -36Q-44 -14 -70 -36ZM18 -36Q44 -62 70 -36Q44 -14 18 -36Z',INKC))+(mood===1?P('M-54 34Q0 58 54 34Q44 100 0 102Q-44 100 -54 34Z',INKC):L(mood===2?'M-40 68H40':'M-46 82Q0 36 46 82',INKC,14)),r);
const COVERS={
// ---------- general-22 ----------
'general-22_ask-twice-chai':['general-22',()=>N22,t=>BG(t,stall(t),1.75,-580,330,'#232656','#232656')+rep(8,i=>C(70+i*140,90+(i*83)%260,5,'#ffe9b0'))+GLOW(540,760,620)
 +G(285,1080,1.5,joby(t,{look:[9,1],brow:-.5,mouth:-2,nod:3}))+G(815,1080,1.5,flipX(vivek(t,{look:[4,9],brow:-1.1,say:.3,lid:.36,nod:11})))
 +R(-20,1640,1120,400,'#6b3b2e')+R(-20,1620,1120,36,'#b5734a')+teaG(390,1662,2.6)+teaG(690,1662,2.6)+steam(388,1470)+steam(688,1470)
 +BUB(110,300,860,390,[860,800])+H(540,450,'എടാ, ഒരു പത്ത്',740,118,INKC)+H(540,620,'മിനിറ്റുണ്ടോ?',740,150,'#c2341f')],
'general-22_thumb-over-send':['general-22',()=>E22,t=>BG(t,shop22(t),2,-700,0,'#ffe9c2','#ffe9c2')+R(0,0,1080,1920,'#4a2f66',0,'opacity=".5"')
 +G(500,880,2,vivek(t,{look:[7,9],brow:-.7,mouth:-2,nod:9}))
 +H(540,440,'അയക്കണോ?',920,210,'#fffdf4',{st:'#3a1f55',sw:34})
 +R(-20,1290,1120,700,'#e4dbf4',60)+R(300,1190,540,84,'#fffdf4',42,'opacity="0"')
 +R(50,1390,770,190,'#ffffff',95)+H(435,1510,'എനിക്ക് കിട്ടിയെടീ!',640,84,'#1d2340')+C(925,1485,100,'#1fae8e')+P('M880 1440L985 1485L880 1530L896 1485Z','#fff')+thumb22(t,960,1590,2.1)],
'general-22_who-hurts-longer':['general-22',()=>N22,t=>BG(t,platform(t,{sign:false}),2,-740,420,'#17194a','#2a2a66')
 +L('M250 0V330M830 0V330',INKC,14)+R(80,310,920,390,'#ffc93a',26)+R(100,330,880,350,'none',18,`stroke="${INKC}" stroke-width="9"`)+H(540,470,'പിരിഞ്ഞാൽ കൂടുതൽ',780,110,INKC)+H(540,625,'വേദന ആർക്കാ?',800,140,'#b3261e')
 +G(265,1130,1.5,flipX(neethu(t,{look:[4,8],brow:-1.1,mouth:-5,lid:.34,nod:9})))+G(815,1130,1.5,vivek(t,{look:[4,8],brow:-1,mouth:-4,lid:.34,nod:9}))+suitcase(540,1900,2.6)],
// ---------- kerala-04 ----------
'kerala-04_forty-thousand':['kerala-04',()=>HD,t=>R(0,0,1080,1920,'#2257a8')+R(0,0,1080,250,'#1b468a')+atm(860,1420,2.4)+R(0,0,1080,1920,'#123a78',0,'opacity=".35"')
 +G(400,925,1.95,ash(t,{look:[7,10],brow:-1.2,mouth:-6,nod:11}))
 +G(700,1420,1,L('M460 330L300 60',t.shirtS,190)+L('M400 230L240 -60',t.sskin,104)+slip(0,0,2.55,-5)+rep(3,i=>L(`M${216-i*4} ${-150+i*58}h-60`,t.sskin,52)))
 +H(540,385,'ആ പൈസ',560,130,'#fffdf4',{st:'#0e2c5c'})+H(540,560,'എവിടെപ്പോയി?',940,180,'#ffd84a',{st:'#0e2c5c',sw:30})],
'kerala-04_one-nail-23-calendars':['kerala-04',()=>SD,t=>R(0,0,1080,1920,'url(#wall)')+C(540,900,760,'#fff3dc','opacity=".4"')+stack(500,270,3.75,22,0,{old:1,note:['','']})+HANDW(200,1345,'5 വർഷം',132,'#23306b')+HANDW(200,1510,'മാത്രം',130,'#23306b')
 +G(560,900,1,R(-400,-130,800,250,'#c2341f',24)+R(-384,-114,768,218,'none',16,'stroke="#fff3dc" stroke-width="6"')+H(0,60,'23 വർഷമായി!',700,150,'#fff8e4'),-7)],
'kerala-04_upper-floor-cost':['kerala-04',()=>HD,t=>BG(t,land(t),1.9,-680,640,'#4fb4f0','#e2a877')+khouse(540,1560,1.62,{up:1,scaf:1})
 +H(540,370,'മുകളിലെ നിലയുടെ',900,110,INKC)+H(540,540,'ശരിക്കുള്ള വില?',900,150,'#b3261e',{st:'#fffdf4'})
 +G(610,960,1,L('M-20 -250Q60 -220 0 -120',INKC,9)+P('M-330 -20L-240 -120H330V120H-240Z','#ffd23f')+C(-250,0,20,INKC)+H(50,50,'4 വർഷം',500,140,INKC),-6)+G(215,1330,.42,ashStand(t,{look:[8,-6],brow:-.9,mouth:-4}))],
// ---------- kerala-special ----------
'kerala-special_spotlight-tshirt':['pravasi-07',()=>SH_A,t=>R(0,0,1080,1920,'#3a2a63')+P('M420 0H660L1010 1920H70Z','#ffe9a6','opacity=".34"')
 +rep(2,j=>rep(3,i=>G([90,540,990][i]+(j?0:(i-1)*-120),[830,980][j],j?1.05:.85,(i===2?flip:x=>x)(j&&i===1?'':shopUncle(t,{look:[i===1?0:9,3],brow:.6,cloth:['#6c5fa8','#7f73ba','#5f79b0'][i],clothS:['#544a8a','#665ba0','#4b628f'][i]})))))
 +R(0,0,1080,1920,'#2b1d52',0,'opacity=".28"')+G(540,1030,1.65,shajir(t,{look:[7,2],brow:-.8,mouth:-3,nod:4}))
 +G(560,1560,1,P('M0 -90Q-150 -160 -330 -110V130Q-150 80 0 150Q150 80 330 130V-110Q150 -160 0 -90Z','#c2341f')+P('M0 -110Q-150 -180 -306 -134V96Q-150 50 0 120Q150 50 306 96V-134Q150 -180 0 -110Z','#fffdf4')+L('M0 -110V120','#d6c7a0',7)+rep(4,i=>L(`M-260 ${-80+i*42}Q-150 ${-116+i*42} -40 ${-66+i*42}M40 ${-66+i*42}Q150 ${-116+i*42} 260 ${-80+i*42}`,'#c4cbd9',8)))+E(222,1600,56,42,t.sskin)+E(900,1600,56,42,t.sskin)
 +H(540,400,'എല്ലാവരും എന്നെ',900,125,'#fffdf4')+H(540,570,'നോക്കുന്നുണ്ടോ?',940,165,'#ffd23f')],
'kerala-special_three-masks':['pravasi-07',()=>SH_A,t=>BG(t,R(0,0,1280,720,'url(#sky)')+palm(120,250,1.1,'#0f8583')+palm(1130,210,1.1,'#0f8583')+P('M0 560Q300 480 640 540T1280 520V720H0Z','#7fcfae'),1.9,-680,560,'#64b8f0','#7fcfae')
 +L('M-20 270Q540 400 1100 270',INKC,11)+L('M200 318V420M540 336V470M880 318V420',INKC,8)+mask(200,560,1.18,'#ffc93a','#e89a1c',1,-5)+mask(540,630,1.18,'#9fd8f5','#5aa6d6',2)+mask(880,560,1.18,'#f59a86','#d66a58',3,5)
 +G(540,1120,1.6,shajir(t,{look:[0,-9],brow:-.6,mouth:-2,nod:-4}))
 +R(70,1440,940,230,'#fffdf4',40)+H(540,1600,'ഇന്ന് ഏത് മുഖം?',840,140,INKC)],
'kerala-special_wedding-question':['pravasi-07',()=>SH_B,t=>R(0,0,1080,1920,'#f7b04a')+rep(12,i=>P(`M540 900L${540+1600*Math.cos(i*Math.PI/6)} ${900+1600*Math.sin(i*Math.PI/6)}L${540+1600*Math.cos((i+.5)*Math.PI/6)} ${900+1600*Math.sin((i+.5)*Math.PI/6)}Z`,'#fcc264'))
 +rep(3,j=>rep(13,i=>C(-10+j*360+i*31,60+120*Math.sin(i/12*Math.PI),30,i%2?'#e4533f':'#ff8a2a')))+rep(4,i=>rep(5,j=>C(-6+i*362,70+j*50,24-j,j%2?'#fffdf4':'#e4533f')))
 +G(255,1190,1.3,shajir(t,{look:[8,-3],brow:-1,mouth:-5,nod:-2}))+G(780,1020,1.85,flip(shopUncle(t,{look:[8,4],brow:.8,smile:1,nod:6})))
 +BUB(70,290,800,380,[660,800])+H(470,440,'മോനേ, ശമ്പളം',680,115,INKC)+H(470,610,'എത്രയാ?',640,165,'#c2341f')],
// ---------- pravasi-01 ----------
'pravasi-01_change-the-question':['pravasi-07',()=>DAY,t=>R(0,0,1080,1920,'#ffd76e')+C(540,1240,560,'#ffe9a6')
 +G(500,1120,1.8,saji(t,{look:[8,4],brow:-.5,mouth:-3,nod:4})+armR({...t,skin:t.sskin,skinS:t.sskinS,trim:t.collar,gold:t.ink}).replaceAll('url(#top)','url(#shirt)'))
 +H(540,560,'വേറെന്താ?',960,260,INKC)+L('M70 540Q540 420 1010 470','#d8281c',26)+H(540,770,'വേണ്ട, ഇത് ചോദിക്ക്…',940,104,'#b3261e')],
'pravasi-01_group-photo-sting':['pravasi-07',()=>DAY,t=>R(0,0,1080,1920,'#e6efe9')+rep(24,i=>C((i*271)%1080,300+(i*197)%1600,16,'#d3e2da'))+R(0,0,1080,236,'#0a6568')+R(0,236,1080,130,'#0f8583')+C(110,300,44,'#ffcc79')+TXT(380,322,'വീട്ടുകാർ',62,'#fff')
 +R(50,420,900,850,'#fffdf4',44)+`<clipPath id="gp"><rect x="76" y="446" width="848" height="740" rx="28"/></clipPath><g clip-path="url(#gp)">${G(-590,322,1.2,(defs(boards.church[0])+boards.church[1](boards.church[0])).replace(/id="/g,'id="gp_').replace(/url\(#/g,'url(#gp_'))}</g>`+TXT(850,1244,'10:42',36,'#6d7c86')
 +BUB(130,1320,900,340,[1040,1690],'#c9f5c8')+H(580,1450,'എന്നോടെന്താ',760,120,INKC)+H(580,1610,'പറയാഞ്ഞത്?',760,140,'#b3261e')],
'pravasi-01_one-minute-forty':['pravasi-07',()=>T[1],t=>BG(t,home(t,' '),1.75,-1160,560,'#2b4a86','#16224e')+GLOW(880,1150,620)
 +G(440,1080,1.75,reena(t,{look:[6,9],brow:-1,mouth:-5,nod:11})+armR(t))+PHG(700,1540,360)
 +H(540,530,'1:40',900,360,'#ff8f7a')+H(540,720,'ഇന്നത്തെ കോൾ കഴിഞ്ഞു',900,92,'#fffdf4')],
// ---------- pravasi-02 ----------
'pravasi-02_eight-people-lonely':['pravasi-07',()=>NI,t=>R(0,0,1080,1920,'#2a2f6b')+R(0,1500,1080,420,'#1a1f4e')+GLOW(540,1180,640,.9)
 +`<g style="filter:brightness(.42) saturate(.55)">${G(90,900,.95,relative(t,{smile:1}))+G(400,860,.95,amma(t,{smile:1}))+G(700,860,.95,flip(relative(t,{smile:1})))+G(1000,900,.95,flip(amma(t,{smile:1})))+G(-10,1200,1.05,amma(t,{smile:1}))+G(1080,1200,1.05,flip(relative(t,{smile:1})))+G(250,1130,.8,malu(t,{smile:1}))}</g>`
 +G(560,1230,1.45,anju(t,{look:[3,7],brow:-1.2,mouth:-6,lid:.36,nod:9}))
 +H(540,420,'വീട്ടിൽ 8 പേർ.',920,150,'#fffdf4')+H(540,590,'എന്നിട്ടും ഒറ്റയ്ക്ക്',940,130,'#ff9fc4')],
'pravasi-02_just-listen':['pravasi-07',()=>NI,t=>R(0,0,1080,1920,'#1f7a5c')+C(540,1160,700,'#2a9270')
 +G(-660,560,1.88,G(640,350,1.12,R(-150,-270,300,540,t.ink,40)+`<clipPath id="sc2"><rect x="-132" y="-248" width="264" height="496" rx="24"/></clipPath><g clip-path="url(#sc2)">${R(-132,-248,264,496,'#33478a')+R(-90,-220,80,110,'#1d2f66',6)+C(-40,-180,14,'#ffe9b0')+G(-4,-10,.9,anju(t,{look:[3,5],brow:-1.3,mouth:-6,lid:.3,nod:8}))+C(0,206,24,'#e4533f')+L('M-9 206H9','#fff',7)}</g>`)
 +rep(2,i=>`<g transform="${i?'translate(1280 0) scale(-1 1)':''}">${P('M280 760L396 560Q402 450 452 420H476V640Q440 680 400 760Z',t.sskin)+rep(4,q=>L(`M462 ${440+q*42}h52`,t.sskin,43)+L(`M470 ${461+q*42}h38`,t.sskinS,4))}</g>`))
 +BUB(80,270,920,350,[40,850])+H(540,400,'ഞാൻ ഇവിടിരുന്ന്',780,110,INKC)+H(540,560,'എന്ത് ചെയ്യാനാ?',820,135,'#c2341f')],
'pravasi-02_tap-running':['pravasi-07',()=>NI,t=>BG(t,bathroom(t),2.05,-1280,430,'#1d2f66','#16224e')
 +G(330,1130,1.7,anju(t,{nod:14,lid:.8,brow:-1.4,look:[4,9],mouth:-6})+anjuHush(t))
 +H(540,390,'പൈപ്പ് തുറന്നിട്ടത്',940,130,'#fffdf4',{st:'#14204f'})+H(540,560,'എന്തിനാ?',760,185,'#8fe0ff',{st:'#14204f',sw:30})],
// ---------- pravasi-03 ----------
'pravasi-03_broken-toy-car':['pravasi-07',()=>D3,t=>R(0,0,1080,1920,'#f6dcb4')+rep(5,j=>rep(9,i=>(i+j)%2?R(j*240-60,i*240-120,240,240,'#e4a27c'):''))
 +E(540,1190,470,46,'#7a4326','opacity=".35"')+toy(540,1190,4.6,{wheel:0})
 +L('M-40 1700L150 1500',D3.shirt[0],210)+L('M110 1540L250 1420',t.sskin,120)+C(280,1400,72,t.sskin)+driver(400,1330,2,-38)+rep(3,i=>L(`M${262+i*34} ${1440-i*28}L${330+i*32} ${1400-i*28}`,t.sskin,50))
 +L('M1130 1760L1000 1620','#6fb7e8',170)+L('M1040 1660L900 1540',t.skin,86)+wheelOff(800,1470,4.4)+C(880,1530,58,t.skin)+rep(3,i=>L(`M${872-i*8} ${1500+i*30}L${820-i*4} ${1490+i*32}`,t.skin,36))
 +H(540,440,'ഈ ചക്രം',760,190,INKC,{st:'#fff3dc'})+H(540,650,'എവിടെയാ മോനേ?',940,150,'#c2341f',{st:'#fff3dc'})],
'pravasi-03_dad-as-threat':['pravasi-07',()=>D3,t=>BG(t,hall(t),1.75,-640,560,t.wall[0],'#d98a66')
 +G(320,830,.8,divyaStand(t,{look:[8,9],brow:-.9,say:.6,nod:9,far:[[230,400],[380,440]]}))+G(815,1240,.62,flipX(aadi(t,{look:[7,-8],brow:-1.4,mouth:-7,nod:-6})))
 +BUB(70,250,940,390,[450,750])+H(540,385,'അച്ഛനിങ്ങോട്ട്',800,120,INKC)+H(540,575,'വരട്ടെ!',640,170,'#c2341f')],
'pravasi-03_father-in-phone':['pravasi-07',()=>D3,t=>BG(t,gate(t,{car:false}),1.9,-1250,480,'#4fb4f0','#e9b48d')
 +G(860,1010,.62,flipX(pradeepKneel(t,{smile:1,brow:.5,look:[7,3],nod:2})))
 +G(420,1180,1.75,aadiBust(t,{look:[9,-3],brow:-1.3,say:.5,nod:-3,noNear:1}))+P('M-40 560L170 560Q300 1100 330 1920H-40Z',D3.top[0])+P('M150 560H190Q320 1100 350 1920H230Z',D3.topS)+P('M-10 560H80Q120 1200 110 1920H-40Z','#f0a93a')+rep(4,i=>L(`M${262+i*4} ${1490+i*44}h70`,t.skin,44))
 +BUB(90,270,900,350,[520,790])+H(540,400,'എന്റെ അച്ഛൻ',760,125,INKC)+H(540,560,'ഫോണിലാ!',720,165,'#1557bd')],
// ---------- pravasi-04 ----------
'pravasi-04_last-page-notebook':['pravasi-07',()=>D4,t=>R(0,0,1080,1920,'#2c4f63')+R(0,0,1080,1920,'#23404f',0,'opacity=".5"')
 +G(540,960,1,R(-470,-740,960,1500,'#8f2b34',30)+R(-440,-715,900,1450,'#fffdf2',16)+rep(12,i=>L(`M-440 ${-500+i*104}H460`,'#bcd3e6',5))+L('M-330 -715V735','#f0a3a0',6)
  +H(60,-552,'മിന്നുവിന്റെ മരുന്ന് 300',720,72,'#23306b')+H(60,-256,'എന്റെ മരുന്ന്',720,150,'#b3261e')+H(60,-40,'അടുത്ത മാസം',720,140,'#b3261e')+L('M-290 10H410','#b3261e',10),-3)
 +G(700,1360,1,strip(0,0,2.5,-12))+pen(270,1330,2.2,34)],
'pravasi-04_three-hundred-medicine':['pravasi-07',()=>D4,t=>BG(t,ummaRoom(t,{win:560,machine:false,alm:1130}),1.75,-880,560,t.wall[0],'#e2a07a')
 +cot(t,520,1420,640)+G(830,850,.86,flipX(ummaSit(t,{look:[7,-1],brow:-.1,mouth:-3,nod:-1,near:[[-60,450],[110,540]]})))+closedBook(700,1310,.95,-70)
 +G(280,1130,1.55,nazeera(t,{look:[9,3],brow:-1.3,say:.3,nod:7}))
 +BUB(90,270,840,360,[330,790])+H(510,410,'ഒരു 300 രൂപ',720,135,INKC)+H(510,570,'തരുമോ?',640,150,'#c2341f')],
'pravasi-04_three-meanings-money':['pravasi-07',()=>D4,t=>R(0,0,1080,1920,'#0f6b5c')+R(60,760,960,900,'#0c5a4e',60)+C(540,1200,560,'#17806e')
 +L('M-130 1420L140 1290','#a32a4a',190)+L('M120 1300L270 1240',t.skin,96)+L('M1250 1420L980 1290','#3f9d90',190)+L('M1000 1300L850 1240',uSkin,96)+L('M540 2000V1560','#e4633f',190)+L('M540 1580V1400',t.sskin,104)
 +[[-14,-60],[9,30],[-3,-14]].map(([r,d],i)=>note(540+d*.6,1120+i*46,3.4,r)).join('')
 +rep(3,i=>L(`M${280-i*6} ${1186+i*44}h70`,t.skin,44)+L(`M${838+i*6} ${1186+i*44}h-70`,uSkin,44)+L(`M${494+i*46} 1390v-90`,t.sskin,44))
 +H(540,430,'പൈസ ഒന്ന്,',860,190,'#ffd84a')+H(540,640,'വേദന മൂന്ന്!',920,180,'#fffdf4')],
// ---------- pravasi-05 ----------
'pravasi-05_layoff-confession':['pravasi-07',()=>N5,t=>BG(t,bed5(t,{win:400,alm:1160}),1.9,-560,560,t.wall[0],t.floor)
 +bigCase(830,1780,2.5,0)+G(400,1080,1.9,jose(t,{look:[5,10],brow:-1.5,say:.2,lid:.4,nod:13}))
 +H(540,400,'ഞാൻ നിർത്തി',820,150,'#fffdf4')+H(540,580,'പോന്നതല്ല…',900,190,'#d9c2ff')],
'pravasi-05_mustard-jar-fight':['pravasi-07',()=>D5,t=>BG(t,kit5(t,{sorted:1,win:-900,tins:false}),1.75,-560,700,'#fff4dc','#a8623a')+R(0,0,1080,760,'#fff4dc')+R(0,690,1080,34,'#8a4f2a')
 +rep(5,i=>tin(130+i*206,692,2.05,[0,1,3,4,5][i],0)+TXT(130+i*206,606,'?',96,'#fffdf4'))
 +cooker(800,1590,1.7)+fryPan(800,1486,1.7,0,1)+R(0,1590,1080,40,'#d98f58')+R(0,1625,1080,300,'#a8623a')+G(310,1170,1.6,lisy(t,{look:[8,-7],brow:-1,say:.6,nod:-3}))
 +H(540,390,'കടുക് എവിടെ?',930,170,'#c2341f')],
'pravasi-05_when-going-back':['pravasi-07',()=>N5,t=>BG(t,dine5(t),1.6,-485,240,t.wall[0],t.floor)+GLOW(540,600,700)
 +G(255,860,1.4,jose(t,{look:[7,9],brow:-1.4,mouth:-7,nod:12}))+G(820,860,1.4,flipX(lisy(t,{look:[8,3],brow:-1.1,say:.35,nod:5})))
 +R(0,1270,1080,700,'#a8683a')+R(0,1250,1080,34,'#d98f58')+plate(270,1330,1.6,1)+plate(810,1330,1.6)+steelCup(540,1350,1.6)
 +H(540,1500,'ഇനി എന്നാ',800,120,'#fffdf4')+H(540,1640,'തിരിച്ചു പോകുന്നത്?',900,124,'#ffe08a')],
// ---------- pravasi-06 ----------
'pravasi-06_last-seen-trap':['pravasi-07',()=>N6,t=>R(0,0,1080,1920,'#7a4326')+rep(9,i=>L(`M0 ${120+i*220}Q540 ${70+i*220} 1080 ${126+i*220}`,'#693820',8))+GLOW(600,1050,800)
 +chat6(t,720,1010,1.15,{st:'',night:1,r:6,w:330,msgs:[]})+G(730,1010,1,R(-225,-100,450,190,'#fffdf4',34)+TXT(0,-22,'last seen',58,'#5d6b78')+H(0,56,'കാണാനില്ല',380,64,'#b3261e'),6)
 +cloth6(470,1560,2.3)+L('M200 1610Q300 1720 380 1550T560 1680T740 1530','#ffc845',12)
 +L('M-40 1900L130 1730',t.top[0],190)+L('M100 1760L240 1640',t.skin,104)+C(258,1624,58,t.skin)+L('M275 1605L400 1530','#dfe9ee',12)
 +H(540,380,'പിന്നെ എന്തിനാ',860,135,'#fffdf4')+H(540,550,'മറച്ചുവെക്കുന്നത്?',940,140,'#ffd23f')],
'pravasi-06_six-bed-room':['pravasi-07',()=>N6,t=>R(0,0,1080,1920,'#223672')+R(0,1700,1080,220,'#16224e')+rep(2,c=>R(50+c*510,640,24,1100,'#8fa8d8')+R(496+c*510,640,24,1100,'#8fa8d8')+rep(3,r=>{const y=900+r*330,lit=c===1&&r===0;return R(50+c*510,y,470,26,'#5c76b0')+R(66+c*510,y-22,438,26,'#e9dcc4',8)+(lit?'':G(66+c*510,y-18,1.42,sleeper6(0,0,300,['#e4633f','#59c7d6','#7cb84f','#b48be6','#d9952a','#ff7f5c'][r*2+c],['#a9653f','#8a4a34'][(r+c)%2])));}))
 +GLOW(800,770,420)+R(590,800,190,84,'#c9d3ee',34)+G(690,800,.58,`<g transform="rotate(-62)">${manojHead(t,{lid:.3,brow:-.8,mouth:-5,nod:0,look:[6,2]})}</g>`)+P('M745 884Q800 770 900 800T1010 884Z','#28b5a6')+G(860,700,.8,R(-40,-70,80,140,INKC,14)+R(-32,-60,64,120,'#bfe9ff',8),14)+PHG(830,730,240)
 +H(540,400,'6 പേർ. ഒരു മുറി.',930,150,'#fffdf4')+H(540,560,'ഉറങ്ങാത്തത് ഒരാൾ',900,110,'#8fe0d6')],
'pravasi-06_typing-vanished':['pravasi-07',()=>N6,t=>BG(t,sew6(t,{win:90,rail:false,clock:false}),1.75,-20,700,t.wall[0],t.floor)
 +G(480,1290,1.65,sreeja(t,{look:[7,8],brow:-1,mouth:-3,lid:.2,nod:9})+srPhone(t))+PHG(700,1640,380)
 +BUB(110,260,600,250,[180,620],'#e9fbe4')+rep(3,i=>C(280+i*130,385,38,['#0f8583','#5fb3a8','#b4dcd3'][i]))+H(875,425,'1 AM',280,110,'#8fe0d6')
 +H(560,735,'എന്നിട്ട് മെസ്സേജ്',900,120,'#fffdf4',{st:'#14204f'})+H(560,910,'എവിടെ?',600,165,'#ffd23f',{st:'#14204f'})],
// ---------- pravasi-07 ----------
'pravasi-07_new-churidar':['pravasi-07',()=>D7,t=>BG(t,lane7(t),1.9,-790,480,t.sky[0],'#efc399')+G(540,800,.78,remyaStand(t,{look:[4,5],brow:-1,mouth:-4,nod:6}))
 +G(80,1330,1.25,nbr2(t,{look:[9,-7],mouth:-1,brow:.7,nod:-6}))+G(1010,1330,1.25,flipX(omana(t,{look:[9,-7],say:.4,brow:.8,nod:-6})))
 +H(540,390,'ആരെ കാണിക്കാനാ',930,120,INKC,{st:'#fffdf4'})+H(540,560,'ഈ ഒരുക്കം?',860,170,'#c2186b',{st:'#fffdf4'})],
'pravasi-07_omanachechi-confession':['pravasi-07',()=>D7,t=>BG(t,veranda7(t),1.9,-520,560,'#d8573f','#c0503c')+R(0,0,1080,680,'#8f3d33')+R(0,650,1080,40,'#6b2c26')
 +G(420,1080,1.8,omana(t,{look:[6,10],brow:-1.3,mouth:-3,lid:.4,nod:13}))+fold7(690,1640,2.7).replaceAll('#ffc93a','#8a3fc4').replaceAll('#f2a51f','#6a2aa0').replaceAll('#d92f7c','#ffd267').replaceAll('#e23d86','#e4533f')
 +L('M60 1860L330 1640','#8b7a72',150)+L('M250 1700L400 1590','#bd7850',90)+C(425,1570,54,'#bd7850')
 +H(540,390,'നല്ലൊരു സാരി പോലും',930,110,'#fffdf4')+H(540,560,'ഉടുത്തിട്ടില്ല',900,165,'#ffd267')],
'pravasi-07_rainy-auto-rumour':['pravasi-07',()=>D7,t=>BG(t,lane7(t,{rain:1}),1.9,-690,440,'#7389a3','#b98a68')+G(470,1480,1.62,auto(t,G(0,-196,.36,remya(t,{old:1,look:[2,4],brow:-.4,mouth:-2}))))
 +rep(46,i=>L(`M${(i*251)%1130} ${(i*173)%1920}l-22 76`,'#f0f6fc',6,'opacity=".6"'))
 +H(540,440,'ആ ഓട്ടോയിൽ',900,170,'#fffdf4',{st:'#26364f',sw:28})+H(540,650,'ആരാ?',620,220,'#ffd23f',{st:'#26364f',sw:32})],
};
