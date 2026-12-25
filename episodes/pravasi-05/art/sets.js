// pravasi-05 sets and still boards. Two objects carry the story: the blue suitcase and the row of kitchen tins.
const TINS=[['#e4533f','മുളക്'],['#ffb53e','മഞ്ഞൾ'],['#0f8583','കടുക്'],['#8b62cf','ജീരകം'],['#59a6d8','പരിപ്പ്'],['#c9853f','മല്ലി'],['#e4568f','ഉപ്പ്']];
const tin=(x,y,k,i,lab)=>{const [c,n]=TINS[i%7];return G(x,y,k,R(-38,-104,76,104,c,8)+R(14,-104,24,104,'#121c3b',8,'opacity=".16"')+R(-42,-116,84,18,'#dfe7f0',6)+R(-42,-104,84,6,'#9fb0c9')+(lab?R(-34,-72,68,36,'#fffdf4',4)+TXT(0,-48,n,n.length>5?13.5:16,INK3):''));};
const cooker=(x,y,k)=>G(x,y,k,R(-150,-36,300,36,INK3,8)+C(-70,-16,9,'#ff8a5c')+C(70,-16,9,'#ff8a5c')+rep(5,i=>P(`M${46+i*13} -36q-7 -14 4 -26q11 12 7 26Z`,'#58a9de'))+P('M4 -58H136L118 -22L22 -22Z'.replace(/-22/g,'-46'),INK3));
const fryPan=(x,y,k,p=0,smoke=0)=>G(x,y,k,P('M-84 -40H84Q76 0 36 0H-36Q-76 0 -84 -40Z','#33506e')+E(0,-40,84,13,'#121c3b')+E(0,-39,70,9,'#e0a93c')+L('M84 -34L176 -52','#8a4f2a',14)+(smoke?rep(4,i=>L(`M${-44+i*30} ${-62}q${-26+i*5} -46 6 -84q30 -36 -4 -86`,'#aeb8cc',22-i*2,`opacity="${.5-i*.06}"`)):''));
// Lisy's kitchen. o.sorted: Jose has lined the tins up by size, all labelled. Otherwise they stand the way she uses them.
function kit5(t,o={}){const n=t===N5;
 return R(0,0,1280,720,'url(#wall)')+rep(6,j=>rep(17,i=>R(i*78+2,250+j*44,74,40,(i*3+j*5)%7?(n?'#263c78':'#fffaf0'):(n?'#31559b':'#ffc98f'),3)))
 +windowR(o.win??890,60,220,170,t,R(o.win??890,60,220,170,'url(#sky)')+palm((o.win??890)+70,140,.6,t.palm)+C((o.win??890)+176,96,18,t.moon))+rep(4,i=>R((o.win??890)+40+i*44,60,7,170,t.frame))
 +R(60,214,700,16,'#8a4f2a',4)+R(90,230,14,30,'#6b3634')+R(716,230,14,30,'#6b3634')
 +(o.tins===false?'':o.sorted?rep(7,i=>tin(116+i*84,214,1-.045*i,i,1)):[[112,1.05,0],[196,.78,4],[270,1,5],[420,.8,2],[500,1.05,1],[584,.7,3],[690,.95,6]].map(([x,k,i])=>tin(x,214,k,i)).join(''))
 +R(0,520,1280,24,'#9a4a3a')+R(0,544,1280,176,'#c4764a')+rep(5,i=>R(24+i*256,566,220,140,'#a85c38',8)+C(220+i*256,632,8,t.gold));}
// Front yard with a low wall and an open gate.
function yard5(t){return sky(t,[1130,90])+cloud(230,90,.8)+cloud(760,60,.55)+P('M0 400Q300 330 640 380T1280 350V560H0Z','#8fd19a')+palm(1180,170,.95,'#2f8a5a')+palm(60,200,.8,'#2f8a5a')
 +R(420,190,560,330,'#fff4dc')+P('M370 206L520 96H880L1030 206Z','#d8573f')+R(370,198,660,16,'#a63c30')+R(640,300,120,220,'#8a4f2a',4)+R(652,312,46,96,'#a8683a',3)+R(702,312,46,96,'#a8683a',3)+R(470,300,120,110,'#58a9de',5)+R(526,300,8,110,'#fffdf4')+R(810,300,120,110,'#58a9de',5)+R(866,300,8,110,'#fffdf4')+rep(3,i=>R(620-i*14,500+i*14,160+i*28,16,'#e8d2ac'))
 +R(0,540,1280,180,'#eebd8f')+P('M560 540H840L980 720H420Z','#f7d6ac')+bush(400,520,.7,'#4d9440')+bush(1010,520,.7,'#4d9440');}
const wall5=(gate=1)=>R(0,560,430,160,'#fffaf0')+R(-10,546,446,20,'#d8573f',4)+R(850,560,430,160,'#fffaf0')+R(844,546,446,20,'#d8573f',4)+rep(6,i=>R(20+i*70,600,46,90,'#ecdcc0',4)+R(870+i*70,600,46,90,'#ecdcc0',4))+R(410,470,44,250,'#e8d2ac',4)+R(402,456,60,20,'#d8573f',4)+R(826,470,44,250,'#e8d2ac',4)+R(818,456,60,20,'#d8573f',4);
// Dining room at night, hanging lamp.
function dine5(t){const n=t===N5;return R(0,0,1280,720,'url(#wall)')+R(0,560,1280,160,t.floor)+R(70,110,230,190,t.frame,6)+R(84,124,202,162,'url(#sky)')+C(236,160,18,t.moon)+palm(130,200,.5,t.palm)+R(180,124,8,162,t.frame)
 +R(1000,90,190,470,n?'#1a2656':'#8a4f2a',6)+R(1018,110,154,450,n?'#101a40':'#a8683a')+C(1036,340,8,t.gold)
 +G(860,130,1,R(-44,-60,88,120,'#fff4dc',5)+L('M0 -36V36M-18 -14H18','#b8653f',8))
 +C(620,200,430,'url(#glow)','style="mix-blend-mode:screen"')+R(616,0,8,90,t.ink)+P('M560 134Q566 86 620 86T680 134Z','#ffb53e')+E(620,136,40,11,'#fff6d8');}
const plate=(x,y,k,half)=>G(x,y,k,E(0,10,128,24,'#121c3b','opacity=".25"')+E(0,0,124,28,'#cfd9e6')+E(0,-5,110,22,'#fffdf4')+(half?P('M-70 -12Q-50 -44 -12 -38Q14 -30 18 -8Q-20 6 -70 -12Z','#fff'):P('M-80 -10Q-50 -54 0 -52Q60 -48 70 -8Q0 10 -80 -10Z','#fff'))+rep(half?6:10,i=>E(-56+(i*37)%(half?66:110),-20-(i*7)%12,7,3.5,'#dfe5f0'))+E(66,-8,26,8,'#c4512f'));
const steelCup=(x,y,k)=>G(x,y,k,P('M-28 -70H28L22 0H-22Z','#c3d1e6')+E(0,-70,28,7,'#8fa8c8'));
// The Bahrain godown.
function godown(t){return R(0,0,1280,720,'#cfdbe8')+rep(7,i=>L(`M${i*210-20} 0V90`,'#a9bacd',10))+R(0,84,1280,12,'#a9bacd')+R(0,560,1280,160,'#9db0c4')+windowR(1010,130,190,130,t,R(1010,130,190,130,'#ffe2a8')+R(1030,170,30,90,'#d9a066')+R(1070,150,34,110,'#c98a62')+P('M1110 260V190Q1130 140 1150 190V260Z','#d9a066')+R(1160,180,34,80,'#c98a62'))
 +rep(2,j=>rep(3,i=>R(40+i*300,210+j*175,290,14,'#e4633f')+rep(3,k=>R(56+i*300+k*90,(210+j*175)-(96-(i+k+j)%3*16),80,96-(i+k+j)%3*16,['#d9a066','#e3b07a','#c98a4e'][(i+k)%3],4)+R(88+i*300+k*90,(210+j*175)-(96-(i+k+j)%3*16),16,96-(i+k+j)%3*16,'#f2d3a4'))))+rep(4,i=>R(34+i*300,90,16,470,'#2f6ea6'))
 +G(1080,560,1,R(-120,-30,240,20,'#8a4f2a',4)+cartons(0,-30));}
const board5=(x,y,k,r=0)=>G(x,y,k,R(-70,-96,140,192,'#8a4f2a',8)+R(-58,-78,116,164,'#fffdf4',4)+R(-26,-106,52,24,'#c3d1e6',6)+rep(5,i=>L(`M-40 ${-52+i*28}H${20+(i%2)*18}`,'#9fb6c2',6)+L('M34 '+(-56+i*28)+'l6 7l11 -14','#2f8a5a',5)),r);
// Their bedroom: almirah with room on top for the suitcase, cot, window.
const bigCase=(x,y,k,r=0)=>G(x,y,k,R(-130,-150,260,150,'#174a8c',18)+rep(5,i=>R(-104+i*46,-136,12,122,'#0f3568',5))+R(-34,-176,68,30,'none',10,'stroke="#121c3b" stroke-width="10"')+R(-130,-86,260,12,'#ffcc79')+P('M60 -120l44 10l-8 36l-44 -10Z','#fffdf4')+L('M66 -104l26 6','#e4533f',6),r);
function bed5(t,o={}){const n=t===N5;return R(0,0,1280,720,'url(#wall)')+R(0,570,1280,150,t.floor)+windowR(o.win??520,100,220,220,t,R(o.win??520,100,220,220,'url(#sky)')+palm((o.win??520)+70,200,.6,t.palm)+C((o.win??520)+168,150,24,t.moon))+R((o.win??520)+106,100,8,220,t.frame)
 +almirah(o.alm??1080,600,.92)+(o.top||'')+(o.cot===false?'':R(-30,470,330,150,'#8a4f2a',12)+R(-30,440,380,70,t.sheet,20)+R(-30,486,380,40,t.sheet2)+R(30,410,150,60,t.pillow,24));}
const paper5=(x,y,k,r=0)=>G(x,y,k,R(-270,-210,540,430,'#121c3b',6,'opacity=".18" transform="translate(12 14)"')+R(-270,-210,540,430,'#fffdf4',6)+rep(8,i=>L(`M-246 ${-140+i*46}H246`,'#cfdcea',2.5))+L('M-200 -206V216','#f0a3a0',3)
 +[['ബാങ്കിൽ','4,00,000'],['ലോൺ','12,000'],['വീട്ടുചെലവ്','18,000'],['ഒരു മാസം','30,000']].map(([a,b],i)=>`<text x="-180" y="${-150+i*72}" font-family="K" font-weight="900" font-size="34" fill="${i==3?'#a3243f':'#27407d'}">${a}</text><text x="236" y="${-150+i*72}" text-anchor="end" font-family="K" font-weight="900" font-size="34" fill="${i==3?'#a3243f':'#27407d'}">${b}</text>`).join('')
 +L('M-184 24H240','#27407d',5)+R(-186,112,424,82,'#ffe08a',10)+TXT(26,166,'ഏകദേശം ഒരു വർഷം',31,'#27407d'),r);
const blankets=(x,y,k)=>G(x,y,k,rep(3,i=>R(-108+i*4,-52-i*42,216-i*8,46,['#e4567f','#ffc845','#59c7d6'][i],18)+L(`M-86 ${-30-i*42}H86`,'#fffdf4',5,'stroke-dasharray="14 12"')));
const openCase=(x,y,k)=>G(x,y,k,P('M-210 -130L-180 -320H180L210 -130Z','#0f3568')+P('M-186 -146L-162 -300H162L186 -146Z','#2b5fa8')+blankets(0,-60,1.45)+R(-210,-140,420,140,'#174a8c',18)+rep(7,i=>R(-180+i*56,-122,14,104,'#0f3568',5))+R(-24,-84,48,26,'#ffcc79',5));
const boards5={
 '01_the-gate':[D5,t=>yard5(t)+G(1040,300,.8,flipX(jose(t,{look:[7,1],brow:.2,mouth:3,nod:2})))+wall5()+G(250,270,.92,mathai(t,{look:[8,2],say:.5,brow:.7}))+R(0,646,430,80,'#fffaf0')+R(-10,632,446,20,'#d8573f',4)+R(850,646,430,80,'#fffaf0')+R(844,632,446,20,'#d8573f',4)],
 '02_she-asks':[N5,t=>dine5(t)+G(350,280,1,jose(t,{look:[8,6],brow:-1.4,mouth:-7,nod:10}))+G(910,280,1,flipX(lisy(t,{look:[3,9],brow:-1.4,say:.25,lid:.36,nod:11})))+R(-20,614,1320,120,'#a8683a')+R(-20,602,1320,18,'#d98f58')+plate(450,646,1,1)+plate(800,646,1)+steelCup(630,650,1)],
 '03_he-is-home':[D5,t=>yard5(t)+G(420,178,.46,joseStand(t,{smile:1,look:[8,1],brow:.7,far:[[180,420],[120,560]]}))+suitcase(318,712,1.12)+G(770,186,.45,flipX(lisyStand(t,{smile:1,look:[8,1],brow:.8,cry:.4})))+G(930,216,.42,flipX(annaStand(t,{smile:1,look:[8,0],brow:.6})))],
 '04_godown':[D5,t=>godown(t)+G(560,290,1,jose({...t},{look:[8,4],brow:.3,mouth:4}))+board5(790,560,1.15,8)+jArm(t,[442,540].map((v,i)=>v),[560,650],[724,600])],
 '05_sorting-tins':[D5,t=>kit5(t,{sorted:1,win:1040})+jArm(t,[830,520],[748,430],[742,262])+tin(738,234,.8,2,1)+G(950,290,1,flipX(jose(t,{look:[6,-7],smile:1,brow:.6,nod:-6})))],
 '06_where-is-the-mustard':[D5,t=>kit5(t,{sorted:1,win:920})+cooker(640,520,1.1)+fryPan(720,452,1,0,1)+G(330,290,1,lisy(t,{look:[8,-3],brow:-1,say:.55,nod:0}))+G(1040,290,1,flipX(jose(t,{look:[6,2],brow:.3,mouth:0,nod:2})))],
 '07_no-message':[D5,t=>room4({...t,wall:['#fff3d6','#ffdfae']}).replaceAll('#9fd3bd','#ffc98f').replaceAll('#6bb39a','#d9955c')+G(430,290,1,lisy(t,{look:[7,8],brow:-1.4,mouth:-7,lid:.34,nod:12})+lPhone(t))],
 '08_the-suitcase':[N5,t=>bed5(t,{win:470,alm:1120})+G(400,270,1,jose(t,{look:[7,9],brow:-1.6,mouth:-9,lid:.42,nod:13}))+bigCase(700,690,1.25)+jArm(t,[520,510],[580,620],[690,500])],
 '09_behind-the-door':[D5,t=>kit5(t,{sorted:1,win:300})+G(420,290,1,lisy(t,{look:[-2,8],brow:-1.3,say:.35,lid:.36,nod:8})+lArm(t,[-126,250],[-190,430],[-92,96])+R(-104,20,34,104,INK3,10))+R(840,0,440,720,'#ffdfae')+R(840,0,44,720,'#8a4f2a')+R(884,0,14,720,'#6b3634')+G(1090,290,1,flipX(jose(t,{look:[-3,8],brow:-1.5,mouth:-5,lid:.4,nod:12})))],
 '10_the-truth':[N5,t=>bed5(t,{win:530,alm:1160})+G(380,290,1,jose(t,{look:[3,9],brow:-1.6,say:.3,lid:.4,nod:14,cry:.35}))+G(880,290,1,flipX(lisy(t,{look:[7,2],brow:-1,mouth:-1,nod:3})))+jArm(t,[500,560],[570,664],[640,640])+lArm(t,[760,560],[720,668],[660,628])],
 '11_the-sums':[N5,t=>R(0,0,1280,720,'#a8683a')+rep(6,i=>L(`M0 ${60+i*130}Q640 ${30+i*130} 1280 ${64+i*130}`,'#8f5530',5))+C(640,300,560,'url(#glow)','style="mix-blend-mode:screen"')+paper5(620,370,1.2,-3)+L('M1290 640L1130 560','#6741ab',120)+L('M1150 570L1010 500',t.sskin,72)+E(985,488,48,40,t.sskin)+pen(950,520,1.1,40)+L('M-20 610L110 560','#e4567f',110)+L('M100 566L210 520',t.skin,62)+E(236,512,44,34,t.skin)],
 '12_first-he-asks':[D5,t=>kit5(t,{win:560})+G(350,290,1,jose(t,{look:[8,2],smile:1,brow:.7,nod:3}))+G(930,290,1,flipX(lisy(t,{look:[8,2],smile:1,brow:.8,nod:2})))+jArm(t,[230,540],[330,668],[560,600])+tin(596,640,1.35,2,1)],
 '13_he-has-come-back':[D5,t=>yard5(t)+G(960,300,.8,flipX(jose(t,{look:[7,2],smile:1,brow:.6,nod:4})))+G(1150,304,.8,flipX(lisy(t,{look:[9,0],say:.45,brow:.8,nod:-2})))+wall5()+G(230,270,.92,mathai(t,{look:[8,2],smile:1,brow:.7}))+R(0,646,430,80,'#fffaf0')+R(-10,632,446,20,'#d8573f',4)+R(850,646,430,80,'#fffaf0')+R(844,632,446,20,'#d8573f',4)],
 '14_blankets':[D5,t=>bed5(t,{win:120,alm:1130,cot:false})+R(-20,600,1320,140,t.sheet)+R(-20,590,1320,20,t.sheet2)+openCase(560,680,1.15)+G(1010,310,.95,flipX(lisy(t,{look:[7,8],smile:1,brow:.6,nod:9})))+lArm(t,[900,560],[860,640],[740,610])]
};
const draw5=k=>{const [t,f]=boards5[k];document.getElementById('s').innerHTML=defs(t)+f(t)};
