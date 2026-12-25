// pravasi-02 sets and the still boards.
// Bathroom: tiles, bulb, high vent, tap running into a bucket. p moves the water.
const TILE=(t,a,b,x0=0,x1=1280,y1=560)=>rep(Math.ceil((x1-x0)/80),i=>rep(Math.ceil(y1/80),j=>R(x0+i*80+2,j*80+2,76,76,(i*5+j*3)%7==0?b:a,4)));
function bathroom(t,o={}){const n=t===NI,p=o.p||0,on=o.on!==0;
 return R(0,0,1280,720,n?'#1a2a5e':'#d9efe9')+TILE(t,n?'#2a478a':'#f2fbf7',n?'#33589f':'#bfe4df')+R(0,560,1280,160,n?'#15224f':'#a9cfc9')+R(0,552,1280,12,n?'#101a40':'#7fb0a9')
 +R(60,64,220,110,t.frame,6)+rep(4,i=>P(`M72 ${76+i*24}H268L262 ${90+i*24}H78Z`,n?'#4b74c4':'#ffffff',n?'opacity=".8"':''))
 +R(690,86,190,236,t.frame,12)+R(702,98,166,212,n?'#5d83cc':'#d5f0fb',7)+P('M720 298L800 98H842L762 298Z','#fff','opacity=".16"')+R(684,334,204,14,t.wood,4)+R(712,292,20,42,'#ff8a5c',4)+R(746,280,24,54,'#59c7d6',7)+P('M800 334L806 296H832L838 334Z','#fff3dc')+L('M812 298L804 266M824 298L832 262','#e4533f',6)
 +C(560,58,340,'url(#glow)','style="mix-blend-mode:screen"')+R(546,0,28,26,t.ink)+C(560,42,22,n?t.moon:'#fff')
 +R(1010,250,18,130,'#9fb4d6',6)+C(1019,372,24,'#c3d1e6')+P('M1000 360H930Q908 360 908 384V404H934V390Q934 386 940 386H1000Z','#c3d1e6')+R(1008,322,22,24,'#8aa0c4',4)+R(990,312,58,14,'#e4533f',7)
 +(on?P(`M911 404H931L934 566H908Z`,'#bfeaff','opacity=".88"')+rep(4,i=>L(`M${915+i*4} ${410+((p*300+i*47)%110)}v34`,'#fff',3,'opacity=".8"'))+rep(5,i=>C(886+i*18+6*Math.sin(p*9+i),556-12*Math.abs(Math.sin(p*7+i*1.7)),5,'#dff5ff')):'')
 +P('M836 560H1008L986 706H858Z','#e4533f')+P('M950 560H1008L986 706H936Z','#b83c3b')+E(922,560,86,17,on?'#bfeaff':'#8c2c30')+(on?E(922,560,44,8,'#fff','opacity=".7"'):'')+`<path d="M842 560Q922 470 1002 560" fill="none" stroke="#c3d1e6" stroke-width="6"/>`;}
// The house in Thrissur: brass lamp, wooden wall, cane chair, the bathroom door at the back (door 0 shut, light under it).
const nila=(x,y,k,lit)=>G(x,y,k,E(0,0,54,12,'#b8792a')+R(-9,-170,18,170,'#e0a93c',5)+E(0,-60,22,9,'#b8792a')+E(0,-112,18,8,'#b8792a')+P('M-52 -186H52Q42 -160 0 -158Q-42 -160 -52 -186Z','#e0a93c')+P('M-7 -186L0 -226L7 -186Z','#e0a93c')+(lit?rep(3,i=>P(`M${-46+i*46} -188Q${-56+i*46} -206 ${-46+i*46} -222Q${-36+i*46} -206 ${-46+i*46} -188Z`,'#ff9a3c'))+C(0,-200,210,'url(#glow)','style="mix-blend-mode:screen"'):''));
function house(t,o={}){const n=t===NI;
 return R(0,0,1280,720,'url(#wall)')+R(0,560,1280,160,n?'#4a2440':'#c9634a')+R(0,548,1280,14,n?'#331a38':'#8f3d33')+rep(7,i=>L(`M${i*230-120} 720L${i*160+160} 562`,n?'#3a1c38':'#b45440',4))
 +R(0,0,1280,40,n?'#43264a':'#8f5a3c')+rep(9,i=>R(i*160+20,0,26,58,n?'#331a38':'#74452e'))
 +R(930,150,210,404,t.frame,6)+R(946,166,178,388,n?'#6b3a55':'#0f8583')+R(966,190,60,150,n?'#55304c':'#0a6568',5)+R(1044,190,60,150,n?'#55304c':'#0a6568',5)+R(966,370,138,150,n?'#55304c':'#0a6568',5)+C(1106,360,8,t.gold)+(o.light===0?'':R(946,548,178,7,'#ffe08a')+(n?C(1035,556,150,'url(#glow)','style="mix-blend-mode:screen"'):''))
 +`<g transform="translate(${(o.photo??560)-560} 0)">`+R(560,130,230,150,t.frame,8)+R(574,144,202,122,n?'#c9d3ee':'#d8f0ff',3)+P('M600 266Q604 214 640 210Q676 214 680 266Z','#7cc56c')+C(640,190,23,'#c98258')+P('M616 188Q618 162 642 162Q666 164 664 188Q640 172 616 188Z',t.hair)+P('M676 266Q680 222 712 218Q746 222 750 266Z','#e4568f')+C(712,198,21,'#d98a5f')+P('M690 200Q690 172 714 172Q738 174 734 200Q716 178 690 200Z',t.hair)+'</g>'
 +(o.calendar===false?'':R(840,170,58,82,'#fffdf4',3)+R(840,170,58,22,'#e4533f',3)+rep(9,i=>R(848+(i%3)*16,200+((i/3)|0)*16,9,8,'#9fb6c2',1)));}
// Veranda at dusk with the evening lamp.
function dusk(t){
 return `<defs>${lg('dsk',['#3c3a86','#f2875c'])}</defs>`+R(0,0,1280,720,'url(#dsk)')+C(980,400,60,'#ffd08a')+P('M560 470Q800 390 1000 430T1280 420V600H560Z','#4a2f66')+palm(1130,190,1,'#2f2358')+palm(900,250,.72,'#3d2b62')
 +R(0,0,1280,50,'#5b2f45')+rep(12,i=>R(i*110,34,60,34,'#7c3d4c',6))+R(0,50,520,520,'#7a5a92')+R(150,170,170,400,'#4a2f3d',5)+R(166,186,138,384,'#ffc873')+R(60,220,60,120,'#4a2f3d',3)
 +R(520,50,38,520,'#e8c7a8')+R(508,50,62,20,'#c99b7c')+R(508,540,62,30,'#c99b7c')+R(0,566,1280,154,'#a34c48')+R(0,560,1280,14,'#c9655a')+nila(690,606,1,1);}
// Supermarket in Qatar.
function market(t){const c=['#e4533f','#ffb53e','#28b5a6','#174a8c','#ff8a5c','#7cc56c','#a24fb0','#59c7d6'];
 return R(0,0,1280,720,'#eef6f7')+rep(5,i=>R(60+i*260,18,170,14,'#ffffff',6)+R(60+i*260,32,170,5,'#cfe0e6',2))+R(0,590,1280,130,'#d3e2e6')+rep(9,i=>L(`M${i*180-160} 720L${i*120+160} 590`,'#c0d3d9',4))
 +R(440,64,860,526,'#cfe0e6',4)+rep(4,j=>R(440,190+j*124,860,16,'#8fb0c0')+R(440,206+j*124,860,12,'#e4633f')+rep(15,i=>{const k=(i*3+j*5)%8,x=456+i*56,y=190+j*124;return (i+j*2)%5==0?C(x+22,y-24,23,c[k])+C(x+22,y-24,9,'#fff','opacity=".5"'):(i+j)%3?R(x,y-82,44,82,c[k],5)+R(x+6,y-56,32,22,'#fff9ea',3):P(`M${x+12} ${y-88}H${x+30}V${y-66}Q${x+42} ${y-58} ${x+42} ${y-40}V${y}H${x}V${y-40}Q${x} ${y-58} ${x+12} ${y-66}Z`,c[k])+R(x,y-34,42,18,'#fff9ea');}))
 +R(0,64,300,526,'#dcebef')+rep(3,i=>R(24,96+i*160,250,130,'#bfe9ff',8)+rep(4,j=>R(44+j*56,136+i*160,38,90,['#fffdf4','#ffcc79','#fffdf4','#ff8a5c'][j],6)));}
const cartons=(x,y)=>G(x,y,1,R(-90,-130,180,130,'#d9a066',5)+R(-90,-130,180,24,'#c48848',4)+R(-14,-130,28,130,'#ecc490')+R(-70,-240,150,112,'#e3b07a',5)+R(-70,-240,150,20,'#c48848',4)+R(-8,-240,26,112,'#f2d3a4'));
// Vinod's room: single bed by a window over Doha, desk fan, photo of the two of them.
const dohaLine=(t,x,y,k,c)=>G(x,y,k,P('M0 0V-120Q20 -168 40 -120V0ZM54 0V-90L92 -110V0ZM104 0V-150H134V0ZM146 0V-196Q168 -230 190 -196V0ZM202 0V-110L222 -140L242 -110V0ZM254 0V-86H296V0Z',c)+rep(22,i=>R(8+(i*37)%280,-20-(i*23)%84,6,9,t.cityL,1,`opacity="${.35+(i%3)*.3}"`)));
function vroom(t){const n=t===NI;
 return R(0,0,1280,720,'url(#wall)')+R(0,580,1280,140,t.floor)
 +windowR(640,90,360,240,t,R(640,90,360,240,'url(#sky)')+C(940,140,26,t.moon)+dohaLine(t,668,300,1.02,n?'#3f62b0':'#7fb3d2')+R(640,296,360,40,n?'#0f1f58':'#58a9de'))+R(816,90,8,240,t.frame)
 +P('M612 66H650Q664 200 630 350H604Z',t.sheet)+P('M990 66H1034V350H1010Q976 200 990 66Z',t.sheet)+R(596,58,452,12,t.wood2,6)
 +R(1100,150,110,138,t.wood,6)+R(1112,162,86,114,'#fff4dc')+C(1140,206,16,'#c98258')+C(1172,208,15,'#d98a5f')+P('M1118 276Q1120 226 1142 226Q1158 228 1158 276Z','#7cc56c')+P('M1154 276Q1156 230 1174 228Q1192 232 1194 276Z','#e4568f')
 +R(640,430,24,190,t.steel,5)+R(652,500,640,60,t.pillow,14)+R(652,538,640,54,t.sheet2)+R(660,456,150,60,t.pillow2,22)+P('M880 500Q1080 470 1292 500V592H860Z',t.sheet)+R(640,588,652,20,t.steelS,5)
 +C(330,40,430,'url(#glow)','style="mix-blend-mode:screen"')+R(326,0,8,40,t.ink)+P('M286 74Q290 38 330 38T374 74Z',t.ink)+E(330,76,28,9,t.moon);}
// Hospital waiting ward at night: clock at two, drip stand, plastic chairs.
function hospital(t){
 return R(0,0,1280,720,'#24508a')+R(0,330,1280,240,'#2f7f97')+R(0,322,1280,12,'#8fd0d6')+R(0,566,1280,154,'#1c3568')+rep(3,i=>R(120+i*430,0,220,16,'#e9fbff',4)+P(`M${120+i*430} 16H${340+i*430}L${430+i*430} 330H${30+i*430}Z`,'#bfeaff','opacity=".07"'))
 +C(640,130,56,t.ink)+C(640,130,46,'#fffdf4')+rep(12,i=>R(638,92,4,8,t.ink,1,`transform="rotate(${i*30} 640 130)"`))+L('M640 130L661 118',t.ink,7)+L('M640 130L644 95',t.ink,5)
 +R(900,90,250,476,'#16305f',5)+R(914,104,108,462,'#5aa9bd')+R(1028,104,108,462,'#5aa9bd')+R(934,140,68,120,'#d8f6ff',5)+R(1048,140,68,120,'#d8f6ff',5)+R(930,44,190,40,'#e4533f',6)+TXT(1025,72,'അത്യാഹിതം',22,'#fff')
 +R(60,120,180,130,'#fffdf4',5)+R(128,144,24,80,'#e4533f',3)+R(100,172,80,24,'#e4533f',3);}
const chairs=(x,n)=>rep(n,i=>G(x+i*200,0,1,R(0,360,176,170,'#ff8a5c',22)+R(0,520,176,34,'#e4633f',12)+L('M20 554V680M156 554V680','#9fb4d6',11)))+R(x-16,566,n*200+8,10,'#7c93bd');
// Night street with the auto: black hood, open sides, a driver, one front wheel. f = the passengers in the lit back seat.
const autoDriver=t=>P('M150 -60V-150Q154 -186 186 -188Q216 -184 220 -150L214 -60Z','#c9a26a')+L('M196 -160L236 -128L262 -132','#b08a54',22)+C(266,-133,10,'#a9603f')+R(180,-206,18,24,'#8a4a30')+C(192,-224,25,'#a9603f')+P('M166 -218Q160 -254 194 -254Q220 -252 218 -232Q196 -240 184 -226L180 -206Z',t.ink);
const auto=(t,f='')=>E(120,64,270,15,'#0c1638','opacity=".5"')+wheel(300,20,t)
 +P('M-118 -110V-238Q-116 -290 -62 -294H210Q262 -290 292 -236L330 -112Z','#ffcf74')+P('M130 -276H214Q246 -272 268 -230L306 -112H130Z','#2b4a86')
 +R(-98,-190,42,130,'#17713f',10)+`<clipPath id="cab"><rect x="-100" y="-290" width="226" height="184"/></clipPath><g clip-path="url(#cab)">${f}</g>`+R(118,-280,14,200,t.ink)+autoDriver(t)
 +P('M-128 -100V-240Q-124 -304 -62 -308H214Q276 -304 304 -240L282 -232Q258 -276 210 -278H-52Q-82 -276 -84 -240V-100Z',t.ink)+L('M292 -238L334 -106',t.ink,9)
 +P('M-132 -116H112L128 -40H226L250 -112H326Q372 -96 366 -30Q340 -60 300 -56Q262 -50 250 8H-104Q-138 -40 -132 -116Z','#ffc02e')+P('M-136 -46H122L128 -30H238L250 8H-104Q-130 -14 -136 -46Z','#d9952a')+L('M-132 -78H112','#fffdf4',7)
 +C(354,-86,15,'#fff3c4')+P('M366 -98L700 -160V60L366 -72Z','#fff3c4','opacity=".16"')+P('M268 -10Q276 -48 312 -44Q344 -38 348 -8L332 -8Q322 -28 304 -28Q288 -26 284 -8Z',t.ink)+wheel(-24,16,t)+R(-134,-24,18,16,'#e4533f',4);
function street(t,x=0){
 return R(0,0,1280,720,'url(#sky)')+C(1080,110,38,t.moon)+rep(16,i=>C(40+(i*197)%1200,24+(i*83)%200,2.6,t.moon,`opacity="${.4+(i%3)*.2}"`))+P('M0 440Q240 330 520 400T1280 380V560H0Z',t.hill)
 +`<g transform="translate(${-x*.4} 0)">`+palm(90,170,1,t.palm)+palm(1180,190,.95,t.palm)+R(240,290,250,230,'#24407c')+P('M214 300L262 230H470L516 300Z','#55304c')+R(280,350,64,70,'#ffcf74',3)+R(400,340,60,180,'#4a2f3d',3)+R(760,330,300,190,'#1f3870')+R(744,314,332,20,'#43264a',4)+R(790,372,240,148,'#2b4a86',3)+rep(5,i=>L(`M790 ${396+i*26}H1030`,'#1f3870',5))+'</g>'
 +R(610,150,12,370,t.ink)+L('M616 156Q620 130 680 134',t.ink,10)+E(690,140,26,9,'#ffe9b0')+P('M668 144H712L800 520H580Z','#ffe08a','opacity=".12"')+R(0,512,1280,208,'#22305f')+R(0,512,1280,9,'#33467f')+rep(8,i=>R(((i*190-x*1.6)%1520+1520)%1520-200,640,104,12,'#c9d3ee',4,'opacity=".7"'));}

// Anju's bedroom: wooden cot by a barred window, a paper kite and Malu's drawing on the wall.
function bedroom(t){const n=t===NI;
 return R(0,0,1280,720,'url(#wall)')+R(0,590,1280,130,n?'#4a2440':'#c9634a')+windowR(860,90,240,250,t,R(860,90,240,250,'url(#sky)')+C(1040,150,30,t.moon)+palm(920,210,.6,n?t.palm:'#0f8583'))+rep(5,i=>R(896+i*42,90,7,250,t.frame))
 +R(150,110,130,100,n?'#c9d3ee':'#fffdf4',4,'transform="rotate(-4 215 160)"')+C(190,150,15,'#ffc845')+P('M172 196L200 168L224 190L244 172L262 192Z','#7cc56c')+L('M226 146v26M214 158h24','#e4568f',5)
 +R(560,380,26,240,t.wood,8)+R(1230,420,26,220,t.wood,8)+P('M572 400Q900 350 1244 430V470H572Z',t.wood)+R(566,540,684,60,'#59c7d6',10)+R(566,586,684,34,t.wood2,6)+P('M590 540Q600 480 680 484H760Q810 488 812 540Z',t.pillow);}
// Her kitchen: window over the sink, steel plates, gas stove with a pressure cooker.
function kitchen2(t,u=0){
 return R(0,0,1280,720,'url(#wall)')+R(0,300,1280,220,'#f7d9b4')+rep(16,i=>P(`M${i*80} 300h40l40 40h-40Z`,'#eebd8f'))+windowR(120,80,260,190,t,R(120,80,260,190,'url(#sky)')+palm(280,150,.6,'#0f8583')+cloud(190,130,.5))
 +R(820,120,380,16,t.wood)+rep(6,i=>E(860+i*58,86,24,34,'#cfd9e6')+E(860+i*58,86,14,22,'#b3c1d4'))+R(820,220,380,16,t.wood)+rep(5,i=>R(840+i*72,164,46,56,['#e4533f','#ffb53e','#28b5a6','#a24fb0','#7cc56c'][i],7)+R(840+i*72,158,46,12,'#fffdf4',4))
 +R(0,506,1280,26,'#5c6d86')+R(0,532,1280,188,'#e08a5c')+rep(4,i=>R(26+i*320,556,284,150,'#c96f45',8))+R(860,474,300,34,t.ink,8)
 +P('M910 474V396H1060V474Z','#c3cede')+E(985,396,76,15,'#aab8cc')+R(975,366,20,24,t.ink,4)+L('M1060 414H1130',t.ink,16)+rep(3,i=>L(`M${970+i*14} ${352-((u*40+i*16)%46)}q-10 -14 0 -28`,'#9fb0c4',7,'opacity=".6"'));}
// The lane wall between two houses, for the friend next door.
const lane=t=>sky(t,[1100,96])+cloud(300,110,.8)+P('M0 420Q300 340 640 390T1280 370V560H0Z','#7fcfae')+palm(110,190,.95,'#075b5a')+R(860,230,420,300,'#ffe3c2')+P('M826 246L920 130H1300V246Z','#e4633f')+R(960,320,100,90,'#58a9de',4)+R(1130,310,96,220,'#0f8583',4)+R(0,540,1280,180,'#eebd8f');
const laneWall=()=>R(0,580,1280,140,'#eebd8f')+R(0,470,1280,110,'#fff4dc')+R(0,456,1280,20,'#d9775a')+rep(8,i=>R(i*170+30,500,90,8,'#ecd5b4',4));
const tent=t=>R(0,0,1280,720,'url(#sky)')+C(1060,110,34,t.moon)+rep(14,i=>C(40+(i*197)%1200,24+(i*83)%200,2.6,t.moon,'opacity=".7"'))+P('M0 460L260 260L460 400L760 210L1040 380L1280 280V600H0Z','#24407c')+R(0,560,1280,160,'#2a3a2e')+P('M640 580L860 300L1120 580Z','#5d6d3e')+P('M800 580L860 330L920 580Z','#ffcf74')+C(860,480,170,'url(#glow)','style="mix-blend-mode:screen"');
const clinic=t=>R(0,0,1280,720,'#e2f3f3')+R(0,570,1280,150,'#b6d5d6')+R(110,100,170,210,'#fffdf4',6)+R(184,130,22,90,'#e4533f',3)+R(150,164,90,22,'#e4533f',3)+R(134,240,122,8,'#9fb6c2',4)+R(134,262,90,8,'#9fb6c2',4)+R(960,90,230,240,t.frame,8)+R(974,104,202,212,'url(#sky)')+palm(1090,190,.6,'#0f8583')+R(1064,104,8,212,t.frame);
const deskC=()=>R(380,600,520,130,'#a8683a',10)+R(360,586,560,24,'#8a4f2a',8)+R(560,558,120,28,'#fffdf4',3)+R(600,566,60,5,'#9fb6c2',2);
const A=(x,y,k,t,o,x2='')=>G(x,y,k,anju(t,o)+x2);
const boards2={
 tap:[NI,t=>bathroom(t)+A(470,300,1.02,t,{nod:15,lid:.72,brow:-1.5,look:[4,9],mouth:-9,cry:1},anjuHush(t))],
 soap:[NI,t=>house(t,{photo:640,calendar:false})+A(470,290,1.02,t,{nod:5,lid:.3,brow:-.6,smile:1,look:[5,6],cry:.45},anjuPhone(t))+phoneLight2(610,560)],
 asks:[NI,t=>vroom(t)+G(330,290,1,vinod(t,{look:[6,6],brow:-1.1,mouth:-4,say:.5,nod:7,badge:false})+vinodPhone(t))+phoneLight2(470,560)],
 market:[DA,t=>market(t)+cartons(1050,700)+G(380,290,1,vinod(t,{look:[7,0],brow:-.4,mouth:2}))],
 auto:[NI,t=>street(t)+G(420,630,1.25,auto(t,G(0,-196,.36,anju(t,{nod:6,brow:-1.4,lid:.2,look:[7,2]}))+G(70,-140,.27,malu(t,{asleep:1,nod:-22,fever:1,mouth:-5}))))],
 hospital:[NI,t=>hospital(t)+chairs(120,3)+A(420,300,1,t,{nod:14,lid:.5,brow:-1.4,look:[5,9],mouth:-8})+G(560,560,.72,`<g transform="rotate(-62)">${malu(t,{asleep:1,nod:0,fever:1,mouth:-6})}</g>`)+L('M250 560Q300 680 520 640',t.top[0],64)+L('M520 640L650 600',t.skin,48)],
 lucky:[DA,t=>house(t,{light:0,photo:500,calendar:false})+nila(870,600,.8,0)+G(330,290,.98,relative(t,{say:.8,brow:1}))+G(900,310,.98,`<g transform="scale(-1 1)">${anju(t,{lid:.42,brow:-.9,look:[4,8],mouth:3,nod:9})}</g>`)],
 dusk:[NI,t=>dusk(t)+G(960,310,.96,`<g transform="scale(-1 1)">${amma(t,{say:.4,brow:.2})}</g>`)+A(330,300,.98,t,{nod:4,brow:-1.4,lid:.2,look:[7,1],mouth:-7})],
 malu:[DA,t=>house(t,{photo:640,calendar:false})+G(400,300,1.12,malu(t,{look:[5,3],brow:-.6,say:.7,nod:4})+maluPhone(t))],
 rest:[NI,t=>house(t,{light:0,photo:480,calendar:false})+nila(870,600,.8,1)+G(860,300,.98,`<g transform="scale(-1 1)">${amma(t,{smile:1,look:[5,5]})}</g>`)+G(735,470,.62,`<g transform="rotate(14)">${malu(t,{asleep:1,nod:14,mouth:3})}</g>`)+L('M1010 560Q930 690 700 640','#a5324a',62)+L('M760 654L650 606','#cf8159',44)+A(300,300,.98,t,{nod:5,brow:-.5,lid:.3,mouth:6,look:[8,4],cry:.4})],
};
function phoneLight2(x,y){return C(x,y,210,'url(#pg)','opacity=".42" style="mix-blend-mode:screen"');}
const draw2=k=>{const [t,f]=boards2[k];document.getElementById('s').innerHTML=defs(t)+f(t)};
