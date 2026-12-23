// Round 4, Anees's words. G = husband and wife back to back under one moon, each on the phone, his shore behind him and hers behind her.
// Figures face right, origin at the hip on the ground; he is mirrored. No drawn faces: posture, hands and light carry it.
const limb=(x1,y1,r1,x2,y2,r2,f)=>{const a=Math.atan2(y2-y1,x2-x1),d=Math.hypot(x2-x1,y2-y1),b=Math.acos((r1-r2)/d),p=(x,y,r,t)=>`${(x+r*Math.cos(t)).toFixed(1)} ${(y+r*Math.sin(t)).toFixed(1)}`;
 return P(`M${p(x1,y1,r1,a+b)}A${r1} ${r1} 0 1 1 ${p(x1,y1,r1,a-b)}L${p(x2,y2,r2,a-b)}A${r2} ${r2} 0 0 1 ${p(x2,y2,r2,a+b)}Z`,f)};
const lit=(s,x='')=>`<g filter="url(#rim)" ${x}>${s}</g>`;
const dim=s=>`<g filter="url(#dim)">${s}</g>`;
const phoneAt=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${R(-9,-46,18,92,'#0a0d1c',6)+R(-11,-40,5,80,'#dff3ff',2)}</g>`;
// open palm holding the phone from outside: four fingers wrap towards the viewer
const grip=(x,y,r,f,g)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M-16 34Q-24 4 -14 -20Q-4 -34 12 -28L18 26Q8 44 -16 34Z',f)+[0,1,2,3].map(i=>L(`M${8} ${-24+i*13}Q-6 ${-29+i*13} -15 ${-22+i*13}`,f,12)+L(`M${7} ${-17.500+i*13}Q-4 ${-22+i*13} -12 ${-16+i*13}`,g,1.800,'opacity=".55"')).join('')}</g>`;
const PROFILE_W='M52 -78Q70 -60 73 -38Q74 -28 70 -20Q80 2 96 18Q99 26 84 30Q80 33 82 37Q92 42 90 48Q84 51 82 53Q90 57 87 65Q80 70 80 76Q88 84 82 96Q70 110 46 104Q26 98 12 90L-24 92L-34 40L-30 -60Z';
const PROFILE_M='M50 -82Q70 -66 75 -42Q80 -36 76 -24Q84 0 99 16Q103 25 86 30Q80 33 82 38Q92 43 90 49Q84 52 82 54Q90 58 87 66Q80 72 82 80Q93 92 86 106Q70 120 42 112Q18 104 6 90L-34 96L-44 50L-50 -60Z';
const wifeHead=()=>dim(P(PROFILE_W,'url(#skw)'))+dim(P('M58 -84Q30 -122 -22 -112Q-82 -98 -88 -36Q-92 20 -58 58Q-34 78 -8 74Q14 62 12 34Q10 6 26 -10Q48 -28 60 -62Q64 -76 58 -84Z','#120d22'))
 +[0,1,2,3,4].map(i=>L(`M${50-i*6} ${-84+i*2}Q${-10-i*10} ${-104+i*20} ${-64+i*7} ${-20+i*17}`,'#4a4a86',2.500,'opacity=".6"')).join('')
 +E(16,22,9,14,'#7a4030')+C(15,39,4.500,'#ffd267')+L('M54 -2Q62 7 73 3','#1a0d14',5)+L('M73 3L79 6','#1a0d14',3)+L('M54 -26Q64 -36 73 -31','#1a0d14',4,'opacity=".8"');
const husHead=()=>dim(P(PROFILE_M,'url(#skm)'))+dim(P('M56 -80Q52 -122 -8 -120Q-74 -114 -82 -46Q-84 -6 -66 34Q-56 52 -44 54Q-34 40 -26 20Q-18 8 -6 8Q-4 -14 4 -34Q30 -42 44 -58Q58 -66 56 -80Z','#0f0d20'))
 +L('M44 -92Q0 -112 -44 -84M34 -76Q-4 -92 -48 -52','#46508c',3,'opacity=".6"')+P('M-6 8Q2 14 4 44Q14 84 44 98L46 112Q18 104 0 84Q-8 50 -12 20Z','#0f0d20','opacity=".35"')+P('M68 37Q80 30 90 40Q92 45 84 44Q74 44 66 48Q62 44 68 37Z','#0f0d20')
 +E(-4,16,10,15,'#6a3528')+L('M54 -4H70','#120a12',4.500)+L('M50 -24Q64 -34 76 -28','#120a12',6,'opacity=".85"');
function wife(){const top='url(#tw)',cl='url(#pw)',sk='url(#skw)';
 return dim(limb(18,-34,46,196,-176,33,cl)+limb(196,-176,31,238,-22,19,cl)+P('M150 -170Q160 -60 118 0H-30L0 -40Z',cl)) // far leg and the kurta falling under it
 +dim(P('M222 -22Q250 -30 268 -14Q292 -10 296 0H214Z',sk))
 +dim(limb(34,-222,24,140,-128,18,top)+limb(140,-128,17,214,-190,12,sk)+P('M204 -206Q226 -214 238 -198Q246 -180 236 -166Q224 -162 214 -178Z',sk)) // far arm round the knee
 +dim(P('M-50 0Q-76 -70 -64 -150Q-54 -220 -10 -254Q14 -268 34 -262Q66 -248 72 -206Q78 -150 62 -90Q60 -40 84 0Z',top))
 +dim(P('M6 -252L20 -300L58 -284L48 -244Q24 -232 6 -252Z',sk))
 +dim(limb(10,-40,50,206,-196,35,top)+limb(206,-196,33,206,-20,21,cl)+P('M16 -86Q120 -170 206 -230Q236 -226 240 -192L160 -124Q120 -60 100 0H-40Z',top)) // near leg under the kurta
 +L('M100 -4Q124 -70 166 -122L240 -190','#ffc46b',4,'opacity=".75"')+dim(P('M190 -22Q220 -32 240 -14Q266 -10 270 0H184Z',sk))
 +`<g transform="translate(40 -334) rotate(30) scale(.78)">${wifeHead()}</g>`
 +dim([0,1,2,3,4,5,6].map(i=>`<ellipse cx="${-22-i*7+(i>3?(i-3)*4:0)}" cy="${-296+i*28}" rx="${20-i*1.400}" ry="18" fill="#120d22" transform="rotate(${i%2?22:-22} ${-22-i*6} ${-296+i*28})"/>`).join('')+P('M-62 -100Q-76 -78 -64 -56Q-50 -76 -50 -100Z','#120d22'))
 +P('M-44 -238Q10 -206 62 -236L70 -214Q10 -180 -56 -214Z','#ffd9a6','opacity=".18"')
 +phoneAt(40,-312,14)+dim(limb(16,-220,28,98,-176,20,top)+limb(98,-176,18,58,-270,13,sk))+L('M80 -188Q92 -200 112 -192','#ffc46b',4)+dim(grip(48,-286,8,sk,'#3a1c1c'));}
function hus(){const sh='url(#tm)',cl='#191d3c',sk='url(#skm)';
 return dim(limb(18,-36,50,214,-190,34,cl)+limb(214,-190,32,268,-22,20,cl))+dim(P('M250 -24Q284 -34 304 -14Q330 -10 334 0H244Z','#0d1024'))
 +dim(limb(40,-236,28,150,-150,20,sh)+limb(150,-150,17,226,-206,13,sk)+P('M214 -222Q240 -232 254 -212Q262 -192 250 -178Q236 -176 226 -192Z',sk))
 +dim(P('M-56 0Q-80 -80 -70 -166Q-60 -240 -10 -274Q20 -288 44 -278Q84 -262 86 -214Q92 -150 72 -86Q66 -40 84 0Z',sh))
 +dim(P('M4 -270L10 -322L58 -312L56 -262Q28 -246 4 -270Z',sk))+dim(P('M-8 -278Q6 -298 14 -290Q28 -262 60 -270L64 -252Q22 -240 -8 -278Z','#8fd8cc'))
 +dim(limb(6,-42,54,176,-120,42,cl)+limb(176,-120,40,150,-22,22,cl)+P('M126 -26Q170 -40 206 -16Q226 -10 228 0H120Z','#0d1024'))
 +`<g transform="translate(38 -366) rotate(2) scale(.8)">${husHead()}</g>`
 +phoneAt(32,-352,4)+dim(limb(20,-238,32,112,-196,22,sh)+limb(112,-196,19,58,-304,14,sk))+dim(grip(44,-322,4,sk,'#331a18'));}
Object.assign(thumbs,{G:()=>`<defs>${lin('sk','#0b1238','#2c3f92')}<linearGradient id="hz" x2="0" y2="1"><stop stop-color="#ff9a5c" stop-opacity="0"/><stop offset="1" stop-color="#ff9a5c" stop-opacity=".75"/></linearGradient>
 <radialGradient id="mg"><stop offset=".42" stop-color="#ffe7b4" stop-opacity=".7"/><stop offset="1" stop-color="#ffb86b" stop-opacity="0"/></radialGradient><radialGradient id="mo" cx=".45" cy=".4"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#ffdf9e"/></radialGradient>
 <radialGradient id="pl"><stop stop-color="#d9f1ff" stop-opacity=".85"/><stop offset="1" stop-color="#8fcfff" stop-opacity="0"/></radialGradient>
 ${lin('tw','#b8561f','#4a1a1c')+lin('pw','#5c2a35','#24122a')+lin('tm','#14807a','#0b3345')+lin('skw','#b06a45','#6a3528')+lin('skm','#96573a','#542a22')}
 <filter id="rim" x="-20%" y="-20%" width="140%" height="140%"><feComponentTransfer in="SourceAlpha" result="hard"><feFuncA type="linear" slope="6" intercept="-5"/></feComponentTransfer><feOffset in="hard" dx="4" dy="3.500" result="o"/><feComposite in="hard" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation=".9" result="eb"/><feFlood flood-color="#ffe2a8" flood-opacity=".95"/><feComposite in2="eb" operator="in" result="r"/><feComposite in="r" in2="SourceAlpha" operator="in" result="rr"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="rr"/></feMerge></filter>
 <filter id="dim" x="-20%" y="-20%" width="140%" height="140%"><feOffset in="SourceAlpha" dx="4" dy="3" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation="3" result="eb"/><feFlood flood-color="#ffcf9a" flood-opacity=".26"/><feComposite in2="eb" operator="in" result="r"/><feComposite in="r" in2="SourceAlpha" operator="in" result="rr"/><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="sb"/><feFlood flood-color="#05060f" flood-opacity=".34"/><feComposite in2="sb" operator="in" result="sh"/><feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/><feMergeNode in="rr"/></feMerge></filter><clipPath id="gd"><rect x="-300" y="-600" width="900" height="601"/></clipPath><filter id="soft3"><feGaussianBlur stdDeviation="2.500"/></filter><linearGradient id="gr" x2="0" y2="1"><stop stop-color="#141a3a"/><stop offset="1" stop-color="#070a1a"/></linearGradient></defs>`
 +R(0,0,1280,720,'url(#sk)')+R(0,330,1280,260,'url(#hz)')+rep(60,i=>C((i*211)%1280,(i*89)%330,1+(i%3)*.7,'#fff',`opacity="${.3+(i%4)*.15}"`))
 +C(640,290,470,'url(#mg)')+C(640,290,236,'url(#mo)')+C(570,250,34,'#f2cf8f','opacity=".45"')+C(720,380,50,'#f2cf8f','opacity=".35"')+C(690,210,20,'#f2cf8f','opacity=".4"')
 +`<g filter="url(#soft3)">${R(0,566,1280,60,'#27357c')+rep(16,i=>R(520+(i*47)%230,570+(i*7)%46,60+(i*13)%50,3,'#ffe2a8',2,'opacity=".6"'))
 +G(130,570,.86,P('M-9 0L-4 -330H4L9 0Z','#1a2458')+C(0,-140,46,'#1a2458')+C(0,-232,25,'#1a2458')+P('M88 0L93 -260H99L104 0Z','#1a2458')+C(96,-120,34,'#1a2458'))+rep(8,i=>R(-10+i*42,570-[60,110,76,40,54,90,48,30][i],36,[60,110,76,40,54,90,48,30][i],'#1a2458')+R(i*42,582-[60,110,76,40,54,90,48,30][i],6,8,'#ffcf7a'))
 +palm(1190,330,.8,'#1a2458')+palm(1090,400,.56,'#1a2458')+P('M1000 540L1040 500H1140L1180 540V572H1000Z','#1a2458')+R(1070,546,22,20,'#ffcf7a')}</g>`
 +P('M-10 622Q640 596 1290 622V730H-10Z','url(#gr)')+L('M0 622Q640 597 1280 622','#ffcf8a',3,'opacity=".55"')
 +G(562,634,1.12,flip(lit(`<g clip-path="url(#gd)">${hus()}</g>`)))+G(722,634,1.12,lit(`<g clip-path="url(#gd)">${wife()}</g>`))
 +C(505,270,110,'url(#pl)','style="mix-blend-mode:screen" opacity=".55"')+C(780,300,110,'url(#pl)','style="mix-blend-mode:screen" opacity=".55"')
 +big(28,70,'ഭർത്താവ്:',50,'#ffffff')+big(26,178,'പിന്നെന്താ?',fit('പിന്നെന്താ?',400,100),'#ffffff')
 +big(1252,70,'ഭാര്യ:',50,'#ffd23f','end')+big(1254,178,'ഒന്നുമില്ല',fit('ഒന്നുമില്ല',400,100),'#ffd23f','end')
 +P('M0 574L1280 550V720H0Z','#07091a','opacity=".5"')+P('M0 586L1280 562V720H0Z','#d3202a')+L('M0 586L1280 562','#ffd23f',7)+`<g transform="rotate(-1.07 0 690)">${big(34,687,'പ്രവാസി ദാമ്പത്യം',fit('പ്രവാസി ദാമ്പത്യം',1000,130),'#ffffff')}</g>`});
