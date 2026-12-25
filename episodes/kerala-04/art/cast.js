// kerala-04 cast: Ashokan at three ages, Shobha, Babu, Vishnu and the neighbour. Faces are look v2 (face4 in pravasi-04/art/cast.js).
// Same coordinates as before: chin at y 118, adult feet at y 1150.
const CASTK={skin:'#cd8459',skinS:'#9c513c',sskin:'#b56f49',sskinS:'#81402d',top:['#f5b52e','#e0932a'],topS:'#b36a1c',trim:'#0e7c7b',shirt:['#d65a3a','#b23f2b'],shirtS:'#842a20',collar:'#ffd9b8'};
const HD={...DAY,...CASTK,wall:['#e3efc4','#c8dfa4'],floor:'#c9724f',frame:'#2f6b4f',palm:'#2f7a4d'}, HN4={...N,...CASTK,wall:['#2a4a5c','#1c2f4c'],floor:'#2b2745'};
const SD={...DAY,...CASTK,wall:['#ffe6cf','#f5c5a2'],floor:'#b98a72',frame:'#8a5a44',sky:['#f7b267','#ffe3b0'],city:'#d9925f',cityL:'#fff0c8'}, SN={...N,...CASTK,wall:['#6b3f5c','#3d2747'],floor:'#2c1c38',sky:['#2a1c48','#8a4a6a'],frame:'#28182f',city:'#3a2350'};
const AGE=[{h:'#1b1a2e',H:'#46456b',side:'#1b1a2e'},{h:'#1b1a2e',H:'#5a5a80',side:'#6f7394'},{h:'#8d93ad',H:'#d5d9e8',side:'#c9cede'}];

// ---- Ashokan: a full straight moustache, hair parted on the far side; at 56 it is grey, thinner and further back. o.age 0, 1 or 2 ----
function ashHead(t,o={}){const s=t.sskin,ss=t.sskinS,a=AGE[o.age??2],old=(o.age??2)==2;
 return `${HEAD4(o.nod??4)}${face4({...t,hair:a.h,brow:old?'#6f7490':a.h},{sk:s,ss,look:o.look||[5,3],lid:o.lid??(old?.3:.18),brow:o.brow??-.4,mouth:o.mouth??-3,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M26 69Q34 52 58 55Q82 51 94 67Q93 75 82 72Q60 66 38 74Q27 77 26 69Z',a.h)
 +(old?L('M18 -72Q50 -80 82 -70M26 -58Q52 -64 76 -57',ss,3.5,'opacity=".55"')+L('M6 26Q14 34 24 34',ss,3.5,'opacity=".6"')
   +P('M-90 26Q-116 -56 -82 -106Q-40 -146 14 -140Q46 -136 58 -120Q10 -122 -22 -88Q-50 -58 -54 -18L-58 24Z',a.h)+P('M10 -138Q66 -146 92 -112Q70 -118 40 -116Z',a.h)
   :P('M-90 28Q-118 -60 -82 -116Q-30 -164 50 -150Q112 -136 108 -62Q100 -84 78 -98Q30 -86 -14 -92Q-46 -66 -54 -18L-58 24Z',a.h))
 +L(old?'M-70 -86Q-44 -120 2 -124M-62 -62Q-44 -92 -12 -108':'M-66 -92Q-36 -136 26 -136M-50 -80Q-10 -112 62 -114',a.H,7)
 +P('M-90 28Q-102 -6 -96 -42Q-76 -38 -56 -20L-58 42L-72 46Z',a.side)
 +ear(s,ss)+(o.helmet?P('M-98 -46Q-112 -158 14 -166Q122 -160 112 -66L142 -52Q136 -42 120 -44H-94Z','#ffc845')+P('M-98 -46Q-112 -158 14 -166Q-60 -140 -52 -46Z','#e0a02a')+L('M22 -164Q36 -110 34 -66','#fff0b0',8):'')+tears4(o.cry||0,o.fall)+`</g>`;}
const aNeck=t=>P('M-44 70H58V166Q8 218 -52 166Z',t.sskinS);
const BODY='M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z', BODYS='M70 152Q194 176 206 296V640H126Q156 330 70 152Z';
// Home: brick-red shirt, open collar. o.work: petrol-blue overall with an orange vest and reflective bands. o.vest: a white banian at night in the room.
function ash(t,o={}){
 const c=o.work?P(BODY,'#2f6f8f')+P(BODYS,'#1f4d69')+aNeck(t)+P('M-150 640V210Q-120 170 -72 154L-46 640Z','#ff8a2b')+P('M150 640V210Q120 170 72 154L54 640Z','#d9661a')+P('M-148 400H-58V436H-148ZM60 400H150V436H60Z','#fff6d0')+P('M-86 154L-46 138Q6 214 56 138L90 154L58 232L6 204L-48 234Z','#5fa0bd')
 :o.banian?P(BODY,t.sskin)+P(BODYS,t.sskinS)+aNeck(t)+P('M-150 640V250Q-120 200 -104 158L-62 150Q-50 268 6 272Q62 268 60 150L100 160Q120 210 140 250V640Z','#f4f1ea')+P('M60 150L100 160Q120 210 140 250V640H96Q120 330 60 150Z','#cfcbd6')
 :P(BODY,'url(#shirt)')+P(BODYS,t.shirtS,'opacity=".85"')+rep(6,i=>L(`M${-170+i*28} ${i<1?230:i<2?190:180}V640`,'#ef8a68',4,'opacity=".7"'))+aNeck(t)+P('M-86 154L-46 138Q6 214 56 138L90 154L62 240L6 212L-52 242Z',t.collar)+P('M-20 196L6 212L32 194L6 262Z',t.sskin)+L('M6 262V640',t.shirtS,5)+rep(4,i=>C(6,300+i*70,5,t.collar))+R(66,330,74,72,t.shirtS,8,'opacity=".55"');
 return c+ashHead(t,o);}
const aArm=(t,S,E,W,far,o={})=>arm(S,E,W,o.work?(far?'#1f4d69':'#2f6f8f'):o.banian?t.sskin:far?t.shirtS:t.shirt[0],far?t.sskinS:t.sskin,{cut:o.work?1:o.banian?.1:.62});
function ashStand(t,o={}){const near=o.near||[[-190,430],[-150,590]],far=o.far||[[192,420],[172,580]],d='M-176 260Q-170 172 -72 152H70Q168 172 172 260L150 690H-150Z';
 return aArm(t,[140,238],...far,1,o)+(o.work?L('M58 640L70 1110','#1f4d69',112)+L('M-62 640L-66 1110','#2f6f8f',118)+E(74,1144,66,22,'#33251f')+E(-62,1148,66,22,'#4a352b')
  :E(66,1156,58,18,t.sskinS)+E(-62,1160,58,18,t.sskin)+P('M-160 640H160L144 1120H-144Z','#fff9ec')+P('M40 640H160L144 1120H76Z','#ddd3bd')+R(-145,1096,290,16,'#0e7c7b'))
 +(o.work?P(d,'#2f6f8f')+P('M70 152Q168 172 172 260L150 690H86Q130 330 70 152Z','#1f4d69')+aNeck(t)+P('M-150 690V200L-72 154L-46 690Z','#ff8a2b')+P('M140 690V200L72 154L54 690Z','#d9661a')+P('M-150 430H-58V466H-150ZM58 430H142V466H58Z','#fff6d0')
  :P(d,'url(#shirt)')+P('M70 152Q168 172 172 260L150 690H86Q130 330 70 152Z',t.shirtS,'opacity=".85"')+aNeck(t)+P('M-86 154L-46 138Q6 214 56 138L90 154L62 240L6 212L-52 242Z',t.collar)+L('M6 214V680',t.shirtS,5))
 +ashHead(t,o)+(o.noNear?'':aArm(t,[-138,242],...near,0,o));}

// ---- Shobha: thick wavy hair in one low ponytail brought forward, a round red bindi, jasmine; mustard saree, teal blouse. o.age 0, 1 or 2 ----
function shoHead(t,o={}){const s=t.skin,ss=t.skinS,old=(o.age??2)==2,h=old?'#3d3d55':'#1b1a2e',H=old?'#c9cede':'#4b4870';
 return `${HEAD4(o.nod??5)}`+P('M-70 -20Q-146 10 -132 90Q-150 150 -112 200Q-128 250 -92 292Q-70 262 -78 214Q-52 170 -76 122Q-60 70 -50 40Z',h)+L('M-108 40Q-126 90 -104 130Q-116 180 -96 230',H,6)+R(-120,64,58,20,'#e4533f',10)
 +face4({...t,hair:h},{sk:s,ss,look:o.look||[4,4],lid:o.lid??.2,brow:o.brow??-.5,mouth:o.mouth??-3,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-88 46Q-132 -40 -86 -110Q-50 -160 20 -152Q96 -146 108 -70Q112 -48 106 -30Q98 -72 70 -98Q62 -78 36 -92Q22 -66 -8 -80Q-20 -50 -46 -50Q-60 -20 -58 18Z',h)
 +L('M-84 -40Q-72 -108 -14 -128M-62 -60Q-36 -104 24 -120M-80 -8Q-78 -34 -64 -50',H,old?6:7)+(old?P('M-90 30Q-104 -6 -94 -40Q-78 -30 -64 -6L-62 26Z','#b9bfd2'):'')
 +C(52,-48,7,'#c22f2f')+ear(s,ss)+C(-65,52,9,t.gold)+C(-65,52,4,'#c22f2f')+`</g>`;}
const sNeckK=t=>P('M-42 70H54V158Q6 220 -52 158Z',t.skinS)+L('M-40 158Q6 262 50 158','#8a1f2b',5)+C(5,212,8,t.gold);
function shobha(t,o={}){return P('M-204 640V294Q-198 184 -72 158H64Q180 178 192 298V640Z','#128a88')+P('M64 158Q180 178 192 298V640H116Q144 336 64 158Z','#0a5c60')+sNeckK(t)
 +P('M-60 420Q60 470 192 440V640H-60Z',t.topS)+P('M-206 640V300Q-200 200 -118 172L-66 156Q-20 300 96 640Z','url(#top)')+L('M-66 158Q-20 300 96 640','#b23f2b',17)+L('M-84 164Q-40 310 68 640','#fff0c0',4)+rep(5,i=>L(`M${-190+i*34} ${250+i*26}V640`,'#fff0c0',3.5,'opacity=".55"'))+shoHead(t,o);}
const sArmK=(t,S,E,W,far)=>arm(S,E,W,far?'#0a5c60':'#128a88',far?t.skinS:t.skin,{ws:72,wf:44,h:27,cut:.62})+rep(2,i=>L(`M${W[0]+(E[0]-W[0])*(.2+i*.09)-14} ${W[1]+(E[1]-W[1])*(.2+i*.09)-10}l28 20`,i?'#b23f2b':t.gold,6));
function shoStand(t,o={}){const near=o.near||[[-176,420],[-60,510]],far=o.far||[[176,420],[80,520]];
 return sArmK(t,[122,238],...far,1)+E(64,1140,50,15,t.skinS)+E(-30,1146,52,15,t.skin)
 +P('M-140 520Q-176 860 -166 1120H176Q184 860 134 520Z','url(#top)')+P('M40 520H134Q184 860 176 1120H70Q90 800 40 520Z',t.topS)+rep(4,i=>L(`M${10+i*24} 560Q${20+i*30} 860 ${6+i*36} 1100`,t.topS,5,'opacity=".7"'))+L('M-164 1106H174','#b23f2b',18)
 +P('M-150 262Q-146 180 -72 158H64Q136 180 146 262L128 540H-136Z','#128a88')+P('M64 158Q136 180 146 262L128 540H96Q116 330 64 158Z','#0a5c60')+sNeckK(t)
 +P('M-152 560V268Q-146 192 -100 170L-62 156Q-10 330 132 480V560Z','url(#top)')+L('M-62 158Q-10 330 132 480','#b23f2b',15)+shoHead(t,o)+(o.noNear?'':sArmK(t,[-122,242],...near));}

// ---- Babu, 40: short beard, wavy hair pushed up, printed green shirt, sunglasses in the pocket ----
function babu(t,o={}){const s='#c37d52',ss='#8e4936',h='#1b1a2e';
 return P(BODY,'#3f9e6b')+P(BODYS,'#27704b')+`<clipPath id="bb"><path d="${BODY}"/></clipPath><g clip-path="url(#bb)">`+rep(16,i=>G(-180+(i*97)%380,210+(i*61)%420,1,P('M0 -20Q18 -6 0 20Q-18 -6 0 -20Z',i%2?'#ffd35c':'#c9f0c4'),i*40))+'</g>'+P('M-44 70H58V166Q8 218 -52 166Z',ss)+P('M-86 154L-46 138Q6 214 56 138L90 154L60 236L6 206L-50 238Z','#c9f0c4')
 +E(80,352,28,18,h)+E(134,352,24,18,h)+L('M104 348h10',h,5)
 +`${HEAD4(o.nod??3)}${face4({...t,hair:h},{sk:s,ss,look:o.look||[7,1],lid:.12,brow:o.brow??.6,mouth:o.mouth??5,man:4,plain:1,say:o.say,smile:o.smile})}`
 +`<path d="M-58 20Q-50 84 -10 108Q40 124 82 92Q96 78 98 60Q90 62 84 78Q62 96 40 92Q28 88 30 66Q40 56 58 58Q76 55 88 64L96 52Q76 44 58 50Q34 46 22 62Q6 66 -14 50Q-34 34 -40 10Z" fill="${h}" opacity=".9"/>`+(o.smile||o.say?P('M36 68Q58 78 84 66Q78 88 58 88Q42 86 36 68Z','#8f2c42')+P('M42 72Q58 78 78 70L75 76Q58 82 45 78Z','#fffaf0'):L('M42 78Q58 83 76 77','#a4553f',5))
 +P('M-90 26Q-118 -50 -92 -110Q-70 -150 -30 -142Q-6 -186 44 -164Q104 -170 110 -112Q116 -88 100 -58Q90 -92 58 -96Q10 -86 -20 -96Q-50 -66 -54 -18L-58 24Z',h)+L('M-70 -90Q-50 -124 -14 -122M-14 -112Q14 -142 62 -136',t.hairH,8)+ear(s,ss)+`</g>`;}

// ---- Vishnu, 26: a mop of curls, clean-shaven, blue T-shirt, headphones round the neck ----
function vishnu(t,o={}){const s='#bd7a50',ss='#894632',h='#1b1a2e';
 return P(BODY,'#3f7fe0')+P(BODYS,'#2a58ab')+P('M-44 70H58V166Q8 214 -52 166Z',ss)+L('M-62 158Q6 236 66 156','#cfe2ff',13)+L('M-84 190Q-60 262 6 264Q72 260 90 188','#20233f',16)+E(-86,184,22,34,'#20233f')+E(92,182,20,32,'#20233f')+E(-90,184,10,22,'#ff8a2b')
 +`${HEAD4(o.nod??3)}${face4({...t,hair:h},{sk:s,ss,look:o.look||[6,2],lid:.1,brow:o.brow??.4,mouth:o.mouth??4,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M-88 26Q-112 -60 -70 -108Q0 -140 70 -118Q106 -96 100 -60Q40 -98 -30 -80Q-52 -40 -58 24Z',h)+rep(13,i=>C([-92,-98,-86,-62,-30,6,42,74,98,-54,-16,28,66][i],[-10,-50,-92,-126,-146,-152,-148,-132,-96,-84,-100,-106,-102][i],[24,27,29,30,30,30,29,28,24,24,24,23,22][i],h))+rep(6,i=>L(`M${-78+i*32} ${-98-22*Math.sin(i/5*3.14)}q10 -14 24 -4`,t.hairH,5))+ear(s,ss)+`</g>`;}

// ---- The neighbour: a red checked thorthu tied round the head, white stubble, thin face, lilac shirt ----
function velayudhan(t,o={}){const s='#9a5a3d',ss='#6d3727';
 return P(BODY,'#b9a0dc')+P(BODYS,'#8b70b4')+P('M-44 70H58V166Q8 218 -52 166Z',ss)+P('M-86 154L-46 138Q6 214 56 138L90 154L58 236L6 206L-48 238Z','#efe5ff')
 +`${HEAD4(o.nod??3)}${face4({...t,brow:'#e9ecf5'},{sk:s,ss,look:o.look||[7,1],lid:.14,brow:o.brow??.5,mouth:4,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M-56 40Q-40 100 30 112Q80 108 96 70Q84 88 58 98Q0 100 -40 30Z','#e9ecf5','opacity=".55"')+P('M30 66Q44 53 59 57Q74 53 90 66Q74 69 60 67Q46 69 30 66Z','#e9ecf5')
 +P('M-94 -8Q-120 -96 -58 -136Q0 -168 62 -146Q112 -124 106 -56Q20 -92 -60 -38Z','#fff6ea')+rep(5,i=>L(`M${-86+i*40} ${-60-i*8}Q${-60+i*36} -110 ${-40+i*34} -146`,'#d8433a',6))+L('M-96 -40Q0 -104 106 -84M-92 -74Q-10 -132 92 -122','#d8433a',6)+P('M-88 -30L-140 -4L-112 14L-124 48L-84 10Z','#fff6ea')+L('M-92 -20L-130 4M-88 4L-118 34','#d8433a',5)+ear(s,ss)+`</g>`;}
