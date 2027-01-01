// Script v3 look boards. Same cast as v2, but closer, with hands, props and places that carry the feeling.
const flip=(x,y,k,s)=>`<g transform="translate(${x} ${y}) scale(${-k} ${k})">${s}</g>`;
const clipR=(id,x,y,w,h,r,s)=>`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
const shade=(c,o)=>R(0,0,1280,720,c,0,`opacity="${o}"`);

// Jaanu v3: long open hair over the shoulder, so the face is framed and the head is not a cap
const jHairBack=P('M-96 -40Q-150 60 -140 210Q-136 330 -96 420Q-40 400 -30 300L-34 60Z','#191c2b')+L('M-116 60Q-130 220 -98 370M-88 110Q-100 230 -74 330','#3d4566',6);
function j3Head(t,o={}){const s=t.skin,ss=t.skinS,h='#191c2b',H='#3d4566';
 return HEAD4(o.nod??4)+face4({...t,hair:h,lip:'#a33f4d'},{sk:s,ss,look:o.look||[4,3],lid:o.lid??.2,brow:o.brow??-.5,mouth:o.mouth??-3,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-60 150Q-118 60 -104 -46Q-90 -152 16 -154Q112 -148 110 -46Q92 -92 44 -108Q-4 -96 -34 -52Q-58 -10 -56 50Q-60 110 -36 160Z',h)+L('M-84 -30Q-74 -112 6 -134M-86 20Q-90 90 -62 138','#3d4566',6)
 +C(58,-50,5,'#8c2432')+C(-50,66,7,'#f5c76b')+L('M-50 72V88','#f5c76b',4)+C(-50,92,6,'#f5c76b')+'</g>';}
function j3(t,o={}){const c='#c75b5a',d='#963f40';
 return jHairBack+P('M-204 640V292Q-196 184 -70 158H64Q182 180 194 298V640Z',c)+P('M64 158Q182 180 194 298V640H116Q144 334 64 158Z',d)
 +P('M-40 70H54V158Q6 218 -50 158Z',t.skinS)+L('M-38 158Q6 248 48 158',t.gold,4)+C(5,204,5,t.gold)
 +P('M-206 640V300Q-200 198 -114 170L-64 156Q-20 300 96 640Z','url(#fl_top)')+L('M-64 158Q-20 300 96 640',t.trim,16)
 +j3Head(t,o)+P('M-62 130Q-116 220 -104 360Q-84 410 -56 380Q-48 250 -30 170Z','#191c2b')+L('M-84 200Q-92 290 -80 350','#3d4566',6);}
// School Jaanu, fifteen: two ribbon plaits, white shirt, navy pinafore
function jTeen(t,o={}){const h='#191c2b',s='#d79a70',ss='#a8694b';
 const plait=(x,f)=>rep(6,i=>E(x+f*i*2,120+i*42,24-i*1.6,27,h)+L(`M${x-14+f*i*2} ${112+i*42}q14 12 28 0`,'#3d4566',4))+P(`M${x+f*12} 366l-34 -20v44zM${x+f*12} 366l34 -20v44z`,'#d9463e')+C(x+f*12,366,9,'#a82f2c');
 return plait(-104,-1)+P('M-170 640V290Q-162 184 -62 160H56Q150 182 158 296V640Z','#fdfaf1')+P('M56 160Q150 182 158 296V640H100Q122 334 56 160Z','#d5d9e4')
 +P('M-112 640V250L-62 168L-30 290H42L62 168L106 250V640Z','#2c4372')+P('M62 168L106 250V640H66Q82 400 42 290Z','#1f3158')
 +P('M-36 72H48V156Q6 206 -44 156Z',ss)+P('M-62 158L-34 142L6 196L48 142L70 160L44 222L6 198L-34 224Z','#ffffff')
 +HEAD4(o.nod??3)+face4({...t,hair:h,lip:'#b04f55',blush:'#dd7a66'},{sk:s,ss,look:o.look||[7,5],lid:o.lid??.12,brow:o.brow??-.9,mouth:o.mouth??-5,smile:o.smile})
 +P('M-88 60Q-118 -46 -78 -112Q-34 -156 34 -148Q102 -136 108 -60Q88 -92 46 -106Q-8 -98 -40 -58Q-60 -24 -58 34Z',h)+L('M-76 -40Q-56 -108 2 -126',H_,6)+C(58,-50,4,'#8c2432')+ear(s,ss)+'</g>';}
const H_='#3d4566';

Object.assign(boardsFL,{
// h_01-h_03: only Jaanu. Ram is a hand on the wheel and a pair of eyes in the mirror.
'31_lie-in-car':[FL_CN,t=>{
 const eyes=R(-70,-60,150,120,t.sskin,40)+P('M-80 -60H90V-34Q10 -50 -72 -20Z','#191c2b')+E(-22,16,9,12,t.ink)+C(-19,12,3.2,'#fff')+E(36,16,9,12,t.ink)+C(39,12,3.2,'#fff')+L('M-44 -8Q-24 -16 -4 -6M20 -6Q38 -16 56 -8','#171b2a',9);
 return R(0,0,1280,720,'url(#fl_sky)')+bokeh([[90,210,58,.3],[260,150,40,.26],[420,250,70,.2],[620,190,34,.3],[1180,190,64,.25]],'#ffbb52')+bokeh([[190,300,26,.34],[520,160,20,.3],[1090,260,30,.3]],'#e0585c')+bokeh([[350,330,22,.3],[1230,310,26,.3]],'#6fc7d8')
 +rainStreaks(0,30,1280,420,64,.36)
 +P('M0 0H1280V78Q640 40 0 78Z','#07101a')+P('M1280 0H1190L1120 470H1280Z','#0a1521')
 +R(760,130,360,520,'#1b3040',60)+R(820,60,230,140,'#233b4d',36)
 +C(790,330,330,'url(#fl_pg)','style="mix-blend-mode:screen"')
 +flip(900,300,1.18,j3(t,{look:[1,7],lid:.3,brow:-.95,mouth:-5,nod:7}))
 +L('M1090 430L760 720','#0f1a25',30)
 +flArm([1082,560],[1120,640],[1018,396],'#c75b5a',t.skin,{ws:84,wf:54,h:32,cut:.5})
 +G(1012,352,1,`<g transform="rotate(12)">`+R(-25,-66,50,118,'#0d1420',11)+R(-20,-58,40,100,'#a7dcff',7)+'</g>')+rep(4,i=>L(`M${1040} ${334+i*17}h-44`,i%2?t.skin:t.skin,15))
 +P('M0 560Q420 500 1280 590V720H0Z','#0b1620')+L('M0 564Q420 504 1280 594','#2a4458',4)
 +`<ellipse cx="150" cy="650" rx="235" ry="200" fill="none" stroke="#1a2a38" stroke-width="34"/>`+`<ellipse cx="150" cy="650" rx="235" ry="200" fill="none" stroke="#2f475b" stroke-width="5"/>`
 +flArm([-60,620],[30,610],[262,478],t.shirt[0],t.sskin,{ws:110,wf:66,h:40,cut:.55})+rep(4,i=>L(`M${262+i*17} ${462+i*9}q16 10 10 34`,t.sskin,18))
 +R(238,40,20,50,'#0f1a25')+R(86,78,340,104,'#0f1a25',26)+clipR('mir',96,88,320,84,18,R(96,88,320,84,'#20384a')+G(262,130,1,eyes)+R(96,88,320,84,'#0b1a28',0,'opacity=".22"'))
 +R(0,0,1280,720,'url(#fl_vign)');}],

// a_04: first day after the holidays. His place on the bench, still empty.
'32_empty-seat':[{...FL_DAY,wall:['#f7dfae','#e9bd7c']},t=>
 R(0,0,1280,720,'url(#fl_wall)')+R(0,470,1280,250,'#b98250')
 +R(500,80,330,220,'#7a4a2c',8)+R(514,94,302,192,'#2f5d4c',4)+L('M560 150H740M560 190H700M560 230H760','#cfe0d2',5,'opacity=".55"')
 +R(900,60,320,290,'#8a5632',8)+R(914,74,292,262,'#aee0f4')+C(1150,128,36,'#fff4cc')+P('M914 296Q1000 250 1080 286T1206 270V336H914Z','#6fb075')+rep(3,i=>R(980+i*74,74,8,262,'#8a5632'))
 +P('M914 336H1206L1120 720H520Z','#fff1c4','opacity=".34"')
 // one long bench for two: she sits on the left half, the right half is his
 +R(40,420,1200,40,'#9a5f36',10)+R(40,490,1200,30,'#8d552f',8)+R(90,420,26,180,'#6e3f22')+R(1160,420,26,180,'#6e3f22')
 +G(310,320,1,jTeen(t,{look:[11,6],brow:-1,mouth:-6,nod:6}))
 +R(-20,566,1320,44,'#a8683b',8)+R(-20,606,1320,120,'#85502c')+L('M0 570H1280','#cf935f',5)+L('M650 566V720','#6e3f22',6)
 +G(900,668,1,FL_TXT(0,0,'റാം',54,'#5c3219'))
 +flArm([220,520],[250,640],[420,560],'#fdfaf1',t.skin,{ws:70,wf:42,h:26,cut:.5})
 +G(520,552,1,R(-70,-10,140,26,'#4a78b8',4)+R(-66,-30,132,22,'#e8b84c',4))],

// b_04: "Was that you?"
'33_was-it-you':[FL_CN,t=>
 R(0,0,1280,720,'#3a2a34')+R(0,0,1280,720,'url(#fl_vign)')
 +windowR(470,50,360,350,{...t,frame:'#5b4350'},R(470,50,360,350,'url(#fl_sky)')+tower(490,190,80,220,'#16303f','#ffcf7a')+tower(600,130,90,280,'#122836','#ffcf7a')+tower(720,220,90,190,'#16303f','#ffcf7a')+rainStreaks(470,50,360,350,24,.4))
 +R(1110,250,16,210,'#8a6a4a')+P('M1050 260L1076 150H1160L1186 260Z','#ffd98a')+C(1118,250,360,'url(#fl_glow)')
 +G(360,310,1.16,flRam(t,{look:[-2,10],lid:.6,brow:-1,mouth:-5,nod:12}))
 +flip(930,300,1.24,j3(t,{look:[8,0],lid:.02,brow:-1.1,mouth:-4,say:.35,cry:1,fall:.5,nod:-2}))
 +flArm([1110,640],[1000,720],[862,560],'#c75b5a',t.skin,{ws:88,wf:54,h:32,cut:.5})
 +R(0,0,1280,720,'url(#fl_vign)')],

// e_04-e_05: the message from the house the film never shows
'34_message-home':[FL_SG,t=>
 R(0,0,1280,720,'url(#fl_wall)')
 +windowR(70,60,300,270,t,R(70,60,300,270,'url(#fl_sky)')+C(310,110,24,t.moon)+tower(90,190,60,150,t.city,t.cityL)+tower(170,140,70,200,t.city,t.cityL)+tower(260,200,80,140,t.city,t.cityL))
 +R(440,80,120,150,'#4a5680',8)+R(452,92,96,126,'#e9ddcf')+C(482,150,17,'#c8845f')+C(518,146,19,'#be7b56')+C(502,182,13,'#c8845f')+P('M462 218Q482 168 500 196Q520 166 540 218Z','#c95c5b')
 +R(-20,560,1320,180,'#3a4770')+P('M-20 470Q60 420 260 440L470 470V640H-20Z','#e9eefb')
 +G(190,440,1.25,flChildSleep(t),-8)+P('M-20 560Q200 500 470 560L560 720H-20Z','#8fa3d6')+rep(6,i=>C(40+i*80,620+(i%2)*40,13,'#f6d98c','opacity=".8"'))
 +C(900,560,330,'url(#fl_pg)','style="mix-blend-mode:screen"')
 +G(740,290,1.12,flHus(t,{look:[7,10],lid:.35,brow:.3,mouth:4,smile:1,nod:10}))
 +flArm([600,560],[690,690],[866,604],t.shirt[0],t.sskin,{ws:88,wf:54,h:34,cut:.5})
 +G(900,560,1,`<g transform="rotate(8)">`+R(-44,-86,88,160,'#0d1420',14)+R(-37,-76,74,140,'#cfe8ff',8)+rep(3,i=>R(-28,-60+i*30,40+i*8,16,i==1?'#7fc08f':'#ffffff',7))+'</g>')+rep(4,i=>L(`M${870} ${548+i*20}h34`,t.sskin,17))
 +P('M986 226H1226Q1252 226 1252 252V392Q1252 418 1226 418H1000L956 456L960 392V252Q960 226 986 226Z','#e6f6e3')+FL_TXT(1106,300,'മോള് ഉറങ്ങി.',29,'#1d3b2c')+FL_TXT(1106,362,'നീ കഴിച്ചോ?',33,'#1d3b2c')
 +imaginedTag(36,656)],

// p_08: lights off. Arthur says the thing he is afraid of.
'35_lights-off':[{...FL_NY,skin:'#a98a8c',skinS:'#75607a',askin:'#aa8b92',askinS:'#746079'},t=>
 R(0,0,1280,720,'#1b2440')+P('M700 0H1280V720H1010Z','#33456f','opacity=".55"')+rep(4,i=>P(`M${760+i*140} 0h60L${980+i*110} 720h-50Z`,'#4d6494','opacity=".28"'))
 +R(60,40,540,360,'#56648f',70)+R(680,40,540,360,'#4d5b86',70)+P('M90 90Q320 40 570 100','none')
 +G(350,250,1.22,flNoraHead(t,{look:[6,-3],lid:.15,brow:-.9,mouth:-3,nod:0})+'',-14)
 +G(910,250,1.22,flArthurHead(t,{look:[3,-8],lid:.1,brow:-1.1,mouth:-4,say:.2,nod:0}),-8)
 +P('M-20 470Q280 360 640 440T1300 420V740H-20Z','#3b4b7c')+P('M-20 470Q280 360 640 440T1300 420V462Q960 430 640 486T-20 516Z','#6b7db2')+L('M260 560Q330 640 300 720M760 540Q700 640 760 720M1060 520Q1120 620 1090 720','#2d3a63',8)
 +flArm([1010,620],[880,600],[700,500],'#3e5a6a',t.askin,{ws:80,wf:50,h:32,cut:.45})+flArm([330,640],[440,590],[600,512],'#4a4e66',t.skin,{ws:74,wf:46,h:30,cut:.5})
 +shade('#0b1330',.16)+R(0,0,1280,720,'url(#fl_vign)')],

// k_04: Smitha turns her phone face down as Rajesh walks in
'36_phone-down':[FL_DAY,t=>
 R(0,0,1280,720,'#f3e3c3')+rep(9,i=>L(`M${i*150} 0V500`,'#e6d0a6',3))+rep(4,i=>L(`M0 ${i*130}H1280`,'#e6d0a6',3))
 +R(800,40,330,620,'#8a5632')+R(824,64,282,600,'#9fd0c4')+R(824,420,282,240,'#c9976b')
 +G(966,250,.72,flGuideHus(t,{look:[-9,4],smile:1,nod:2}))+R(1130,0,160,560,'#f3e3c3')+R(1106,40,24,620,'#8a5632')
 +R(40,70,420,20,'#8a5632',5)+rep(5,i=>R(62+i*80,18,54,52,['#d9574c','#e7b143','#4d9a7a','#d9574c','#5a86b8'][i],9)+R(66+i*80,10,46,12,'#7b523b',4))
 +G(430,320,1.15,flGuideWife(t,{look:[9,-2],lid:.02,brow:-1,mouth:-3,nod:-2}))
 +R(-20,574,1320,160,'#a5623c')+R(-20,556,1320,34,'#e8d9c4',8)
 +G(820,540,1,P('M-54 30L-44 -50H44L54 30Z','#c7d3da')+E(0,-50,44,10,'#8b5a34')+L('M-16 -80q10 -20 0 -40M14 -80q10 -20 0 -40','#ffffff',5,'opacity=".7"'))
 +`<ellipse cx="628" cy="596" rx="86" ry="14" fill="#8b5a34" opacity=".35"/>`+G(628,572,1,R(-84,-14,168,28,'#22304e',12)+R(-70,-10,40,12,'#4b5f8c',6))
 +flArm([300,560],[440,690],[590,548],t.top[0],t.skin,{ws:88,wf:54,h:34,cut:.55})+rep(4,i=>L(`M${584+i*17} 540l8 26`,t.skin,16))],
});
