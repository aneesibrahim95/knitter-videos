// Self-contained Knitter flat-vector cast for short-kerala-04_upper-floor-cost

// pravasi-01: palettes, heads, Reena, Saji and the three rooms approved in look round 2.
// Every figure is a pure function of its pose, so any frame can render in any order. more.js adds the rest of the cast and sets.
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`, L=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const R=(x,y,w,h,f,r=0,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`, C=(x,y,r,f,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`, E=(x,y,a,b,f,x2='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${x2}/>`;
const G=(x,y,k,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`, rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const T={
 1:{ink:'#131b3d',wall:['#2b4a86','#1d2f66'],floor:'#16224e',frame:'#0f1a42',sky:['#0f1b4a','#31559b'],hill:'#17306b',moon:'#ffe9b0',palm:'#0f2456',lamp:'#ffc861',shade:'#ffdf95',glow:.55,wood:'#8a4a3c',wood2:'#6b3634',sheet:'#ff7f5c',sheet2:'#e35f4d',pillow:'#fff3dc',pillow2:'#c9d3ee',
  skin:'#d98a5f',skinS:'#a9553f',hair:'#131b3d',hairH:'#33478a',top:['#ffb53e','#f08a2b'],topS:'#c9652a',trim:'#fff3dc',blush:'#e8694c',lip:'#9c2f45',gold:'#ffd267',
  sskin:'#c67a52',sskinS:'#934835',shirt:['#28b5a6','#12827f'],shirtS:'#0c5f66',collar:'#d5fff2',steel:'#8fa8d8',steelS:'#5c76b0',mat:'#e9dcc4',matS:'#c4b8ae',table:'#e79a5f',tableS:'#b8653f',city:'#17306b',cityL:'#ffd27a',card:'#131b3d',cardT:'#fff3dc',eyes:'white'},
 2:{ink:'#121c3b',wall:['#fff4dc','#fbe3c0'],floor:'#e9b48d',frame:'#10486f',sky:['#174a8c','#58a9de'],hill:'#0a706b',moon:'#fff6d8',palm:'#075b5a',lamp:'#ffcc79',shade:'#ff8a5c',glow:.5,wood:'#0f8583',wood2:'#0a6568',sheet:'#59c7d6',sheet2:'#2ea4bd',pillow:'#ffffff',pillow2:'#cfe6ee',
  skin:'#df8a5f',skinS:'#b85941',hair:'#121c3b',hairH:'#2f4578',top:['#ff7a55','#e4533f'],topS:'#b83c3b',trim:'#fff9ea',blush:'#d9583f',lip:'#8f2c42',gold:'#ffc845',
  sskin:'#cd7d53',sskinS:'#9d4b38',shirt:['#2d86ea','#1557bd'],shirtS:'#10418f',collar:'#a9d6ff',steel:'#10486f',steelS:'#0b3452',mat:'#ffffff',matS:'#cfe0e6',table:'#f3b27a',tableS:'#c4644d',city:'#10548f',cityL:'#ffe08a',card:'#10486f',cardT:'#fff9ea',eyes:'white'}};
const lg=(id,a,x2=0,y2=1)=>`<linearGradient id="${id}" x2="${x2}" y2="${y2}"><stop stop-color="${a[0]}"/><stop offset="1" stop-color="${a[1]}"/></linearGradient>`;
const defs=t=>`<defs>${lg('wall',t.wall)}${lg('sky',t.sky)}${lg('top',t.top,.3,1)}${lg('shirt',t.shirt,.3,1)}<radialGradient id="glow"><stop stop-color="${t.lamp}" stop-opacity="${t.glow}"/><stop offset=".5" stop-color="${t.lamp}" stop-opacity="${t.glow*.35}"/><stop offset="1" stop-color="${t.lamp}" stop-opacity="0"/></radialGradient><radialGradient id="pg"><stop stop-color="#dff4ff" stop-opacity=".8"/><stop offset="1" stop-color="#9fd4ff" stop-opacity="0"/></radialGradient></defs>`;
const palm=(x,y,k,c)=>G(x,y,k,L('M0 0Q-26 120 -8 330',c,16)+rep(7,i=>`<g transform="rotate(${i*42-126})">${P('M0 0Q46 -78 138 -34Q100 -44 84 -24L78 -40L66 -20L56 -36L42 -14Q22 -14 0 0Z',c)}</g>`));
// o.face, o.jaw and o.nose replace the outline, jaw shadow and nose line (pravasi-02 uses a rounder face).
// Head turned three quarters to the right. look=[x,y], lid 0..1, brow -1 sad .. 1 glad, mouth curve
function head(t,o){const {sk,ss,look=[3,5],lid=.45,brow=-1,mouth=-8,man,say=0,smile,plain}=o,dot=t.eyes=='dot';
 const FACE=o.face||(dot?'M-84 -40Q-84 -122 8 -122Q92 -122 97 -44L98 -6L116 24Q120 38 100 40L97 62Q88 114 36 116Q-26 114 -54 74Q-84 40 -84 -40Z':'M-80 -50Q-78 -122 10 -122Q94 -120 96 -46L97 -4L118 27Q120 37 101 37L99 68Q94 114 44 118Q-14 118 -46 82Q-80 50 -80 -50Z');
 const eye=(x,w,h)=>dot?E(x+look[0]*.6,4+look[1]*.5,w*.36,h*.86,t.ink)+C(x+look[0]*.6+3,0+look[1]*.5,2.6,'#fff')+L(`M${x-w*.7} ${-5+look[1]*.3}Q${x} ${-13+look[1]*.4} ${x+w*.7} ${-4+look[1]*.3}`,t.ink,5)
  :`<clipPath id="e${x}${man?1:0}"><ellipse cx="${x}" cy="2" rx="${w}" ry="${h}"/></clipPath>`+E(x,2,w,h,'#fffaf0')+`<g clip-path="url(#e${x}${man?1:0})">${E(x+look[0],2+look[1],w*.46,h*.72,t.ink)}${C(x+look[0]+3,-1+look[1],2.6,'#fff')}${R(x-w-2,2-h-4,2*w+4,2*h*lid+4,sk)}</g><ellipse cx="${x}" cy="2" rx="${w+.6}" ry="${h+.6}" fill="none" stroke="${sk}" stroke-width="2"/>`+L(`M${x-w-3} ${2-h+2*h*lid+6}Q${x} ${2-h+2*h*lid-9} ${x+w+3} ${2-h+2*h*lid+2}`,t.ink,5.5)+(man?'':L(`M${x-w-3} ${2-h+2*h*lid+2}l-6 3`,t.ink,4));
 const b=brow<0?brow*7:brow*2,up=brow>0?brow*8:0; // glad brows lift; they do not tilt inward, which reads as anger
 const id='f'+(man?1:0);return `<clipPath id="${id}"><path d="${FACE}"/></clipPath>`+P(FACE,sk)+P(o.jaw||'M-80 -20Q-52 -10 -40 34Q-20 92 60 98L92 92Q78 118 44 118Q-14 118 -46 82Q-82 48 -80 -20Z',ss,`clip-path="url(#${id})"`)
  +E(8,46,17,9,t.blush,'opacity=".75"')+(man?'':E(92,46,8,7,t.blush,'opacity=".6"'))
  +eye(26,19,15)+eye(80,14,14)
  +`<g transform="translate(0 ${-up})">${L(`M2 ${-26-b*.9}Q20 ${-40-b*.2} 41 ${-34+b*.9}`,t.brow||(man?t.hair:t.ink),man?11:7.5)+L(`M67 ${-34+b*.9}Q83 ${-38-b*.2} 96 ${-25-b*.8}`,t.brow||(man?t.hair:t.ink),man?11:7.5)}</g>`
  +L(o.nose||'M62 8Q74 24 66 32L56 31',ss,5)
  +(say>.1||smile?mouthOpen(t,man,say,smile):plain?L(`M38 ${74-mouth*.3}Q58 ${74+mouth*.5} 78 ${73-mouth*.3}`,'#8d3b34',5):man?P('M34 70L43 58Q53 53 63 55.5Q72 53 81 57L90 68Q76 65 63 65.500Q48 66 34 70Z',t.hair)+P('M46 77Q61 73 77 76Q72 85 61 85Q50 85 46 77Z','#a4553f')+L(`M42 77Q60 ${77+mouth*.45} 80 76`,t.ink,4):P(`M34 70Q48 60 58 65Q68 61 80 69Q58 ${74+mouth*.2} 34 70Z`,t.lip)+P(`M36 71Q58 74 78 70Q62 ${87} 50 84Q42 81 36 71Z`,t.blush)+L(`M31 ${72-mouth*.35}Q36 70 57 71T83 ${71-mouth*.35}`,t.lip,4));}
// Talking and smiling mouths. The moustache stays put above a man's mouth.
const mouthOpen=(t,man,say,smile)=>(smile&&say<=.1
  ?P('M34 66Q58 78 84 64Q78 92 58 92Q40 90 34 66Z',t.lip)+P('M39 70Q58 80 79 68L77 76Q58 84 42 77Z','#fffaf0')
  :P(`M38 ${smile?68:72}Q58 ${66-say*3} 80 ${smile?66:71}Q78 ${80+say*20} 59 ${81+say*22}Q42 ${80+say*20} 38 ${smile?68:72}Z`,t.lip)+P(`M46 ${smile?73:74}Q59 ${70-say*2} 73 ${smile?72:73}L72 ${76+say*3}Q59 ${75+say*2} 47 ${77+say*3}Z`,'#fffaf0'))
  +(man==1?P('M34 68L43 56Q53 51 63 53.5Q72 51 81 55L90 66Q76 63 63 63.500Q48 64 34 68Z',t.hair):'');
const HAND=(sk,ss)=>P('M-34 -20Q-38 -52 -8 -54L36 -50Q48 -48 46 -36L44 34Q40 50 16 50Q-24 50 -34 22Z',sk);
const fingers=(sk,ss)=>rep(4,i=>L(`M${18} ${-38+i*23}h${[40,46,42,32][i]}`,sk,20))+rep(3,i=>L(`M${24} ${-27+i*23}h${[34,38,30][i]}`,ss,3,'opacity=".55"'));
function phone(t,sk,ss){return HAND(sk,ss)+`<g transform="rotate(6)">${R(-4,-128,92,186,t.ink,16)}${R(4,-120,76,170,t.eyes=='dot'?'#3a2d7a':'#2f4a88',11)}${R(12,-112,30,44,t.ink,10)}${C(27,-100,6,'#8fc4ff')}${C(27,-81,6,'#8fc4ff')}</g>`+fingers(sk,ss);}
function reena(t,o={}){const s=t.skin,ss=t.skinS;
 return P('M-104 -20Q-130 -140 8 -148Q92 -146 104 -70L60 -70L-20 60L-30 150Q-90 150 -100 96Z',t.hair)
 +P('M-212 620V286Q-206 178 -74 156H66Q186 176 200 292V620Z','url(#top)')+P('M66 156Q186 176 200 292V620H120Q150 330 66 156Z',t.topS)
 +P('M-46 70H56V160Q8 236 -56 160Z',ss)+P('M-10 100H56V160Q30 200 0 196Z',s,'opacity=".55"')
 +P('M-74 156L-46 150Q6 238 56 150L78 157Q14 278 -74 156Z',t.trim)+L('M-44 158Q6 224 54 156',t.gold,4)+P('M2 196h9v26h-9z',t.gold)
 +rep(3,i=>C(4,262+i*44,6,t.trim))+(t.eyes=='dot'?'':rep(12,i=>C(-170+(i*89)%330,330+(i*53)%260,5,t.trim,'opacity=".7"')))
 +`<g transform="rotate(${o.nod??11} 0 100)">${head(t,{sk:s,ss,look:o.look||[4,7],lid:o.lid??.36,brow:o.brow??-1,mouth:o.mouth??-7,say:o.say,smile:o.smile})}`
 +P('M-98 40Q-130 -84 -60 -132Q-20 -156 30 -146Q104 -132 102 -50Q70 -66 40 -104Q8 -58 -46 -42Q-58 -14 -60 18L-66 60Q-92 66 -98 40Z',t.hair)+L('M-86 -52Q-72 -116 -8 -128M-66 -56Q-40 -96 22 -112',t.hairH,8)
 +E(-62,20,20,25,s)+L('M-70 14Q-58 8 -56 26',ss,5)+C(-64,48,8,t.gold)+L('M-52 -16Q-46 20 -52 44',t.hair,7)+`</g>`
 +rep(7,i=>`<g transform="translate(${-104+i*3-(i>3?(i-3)*3:0)} ${118+i*46}) rotate(${i%2?16:-16})">${E(0,0,34-i*2.2,32,t.hair)}${L('M-16 -12Q0 2 16 -10',t.hairH,5)}</g>`)+R(-112,430,34,14,t.gold,6)+P('M-108 444Q-118 486 -94 506Q-76 480 -84 444Z',t.hair);}
function armR(t,drop=0){const f=x=>`<g transform="rotate(${drop*13} -146 500) translate(0 ${drop*26})">${x}</g>`; // near arm, forearm lifts the phone; drop lowers it from the elbow
 return P('M-214 300Q-206 206 -140 200Q-92 214 -92 296L-84 440Q-80 520 -146 524Q-216 520 -216 440Z','url(#top)')+L('M-206 446Q-148 470 -86 440',t.trim,12)+f(L('M-146 500L60 392',t.skin,66)+P('M-146 533L60 425L56 408L-146 506Z',t.skinS,'opacity=".55"'))+P('M-216 420L-84 420Q-78 528 -146 534Q-216 528 -216 420Z','url(#top)')+L('M-122 526L-88 470',t.trim,12)+f(R(14,372,16,72,t.gold,7,'transform="rotate(-28 22 408)"')+G(92,366,1,phone(t,t.skin,t.skinS)));}
function saji(t,o={}){const s=t.sskin,ss=t.sskinS;
 return P('M-222 620V286Q-214 172 -74 152H72Q200 176 212 296V620Z','url(#shirt)')+P('M72 152Q200 176 212 296V620H130Q160 330 72 152Z',t.shirtS)
 +P('M-46 70H60V166Q10 222 -52 166Z',ss)+P('M-88 154L-46 138Q6 214 58 138L92 154L60 236L8 206L-50 238Z',t.collar)+L('M8 208V330',t.shirtS,5)+C(8,240,5,t.collar)+C(8,280,5,t.collar)
 +`<g transform="rotate(${o.nod??4} 0 100)">${head(t,{sk:s,ss,look:[6,2],lid:.36,brow:-.9,mouth:-9,man:1,...o})}`
 +P('M-60 40Q-20 100 60 88L98 66Q92 116 44 119Q-20 119 -52 80Z',t.hair,'opacity=".22"')
 +P('M-92 30Q-124 -66 -78 -116Q-28 -158 44 -146Q112 -130 104 -56Q74 -84 30 -84Q-24 -84 -46 -52L-56 14Z',t.hair)+L('M-76 -84Q-52 -122 0 -128',t.hairH,10)
 +E(-66,20,22,26,s)+L('M-75 14Q-62 8 -60 28',ss,5)+`</g>`;}
const windowR=(x,y,w,h,t,view)=>R(x-16,y-16,w+32,h+32,t.frame,8)+`<clipPath id="wv"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wv)">${view}</g>`;
const card=(x,y,s,t,w)=>R(x,y,w,62,t.card,12)+`<text x="${x+w/2}" y="${y+42}" text-anchor="middle" font-family="KnitterML,sans-serif" font-weight="900" font-size="31" fill="${t.cardT}">${s}</text>`;
// fig replaces the default figures, so a scene can pose its own.
function home(t,fig){
 return R(0,0,1280,720,'url(#wall)')
 +windowR(830,84,250,290,t,R(830,84,250,290,'url(#sky)')+C(1010,160,34,t.moon)+P('M830 374V300Q910 256 980 300T1080 280V374Z',t.hill)+palm(886,206,.62,t.palm))+R(830,168,250,8,t.frame)+R(830,266,250,8,t.frame)+R(909,84,8,290,t.frame)+R(992,84,8,290,t.frame)+R(800,388,310,20,t.frame,5)
 +G(150,170,1,C(0,0,62,t.ink)+C(0,0,51,t.pillow)+rep(12,i=>R(-2.5,-45,5,9,t.sheet2,2,`transform="rotate(${i*30})"`))+L('M0 0L-29 -8',t.ink,8)+L('M0 0L4 38',t.ink,6)+C(0,0,6,t.sheet2))
 +C(1166,430,420,'url(#glow)','style="mix-blend-mode:screen"')
 +R(1096,560,150,160,t.wood,8)+R(1096,560,150,18,t.wood2,6)+R(1112,600,118,52,t.wood2,6)+C(1171,626,7,t.gold)+R(1164,470,12,92,t.wood2)+R(1136,550,68,14,t.wood2,7)+P('M1130 392H1210L1238 486H1102Z',t.shade)+P('M1186 392H1210L1238 486H1200Z',t.lamp)
 +P('M-20 470Q-20 420 40 420H640Q700 420 700 470V720H-20Z',t.wood)+P('M20 500Q20 456 60 456H620Q660 456 660 500V720H20Z',t.wood2)
 +P('M60 560Q60 500 130 500H280Q330 500 330 560V660H60Z',t.pillow)+P('M280 500Q330 500 330 560V660H270Q300 560 280 500Z',t.pillow2)
 +P('M0 650Q400 596 1060 660V720H0Z',t.sheet)+P('M560 634Q860 626 1060 660V720H640Q640 670 560 634Z',t.sheet2)
 +(fig??G(500,262,.98,reena(t)+armR(t))+P('M668 440L612 366L716 420Z',t.card)+card(650,404,'ഒന്നുമില്ല.',t,214));}
function kuwait(t,fig,front){
 const bed=(x,y,w,empty)=>R(x,y-150,14,290,t.steel,5)+R(x+w-14,y-90,14,230,t.steelS,5)+rep(4,i=>R(x+14,y-130+i*28,w>0?70:0,0,t.steel))+L(`M${x+7} ${y-140}H${x+96}M${x+96} ${y-140}V${y}`,t.steel,12)+rep(3,i=>L(`M${x+30+i*22} ${y-134}V${y}`,t.steelS,6))+R(x,y,w,16,t.steelS,5)+R(x+12,y-46,w-24,48,t.mat,14)+R(x+12,y-16,w-24,18,t.matS,8)+rep(5,i=>L(`M${x+80+i*(w-140)/4} ${y-44}v26`,t.matS,5));
 return R(0,0,1280,720,'url(#wall)')+R(0,560,1280,160,t.floor)
 +windowR(500,70,240,200,t,R(500,70,240,200,'url(#sky)')+rep(6,i=>{const h=[70,110,56,90,128,64][i];return R(500+i*42,270-h,36,h,t.city)+rep(4,j=>R(508+i*42+(j%2)*14,278-h+(j>>1)*22,7,10,t.cityL,1,`opacity="${(i+j)%3?1:.25}"`))})+L('M568 270V92',t.city,8)+C(568,138,19,t.lamp,'opacity=".75"')+C(568,184,12,t.lamp,'opacity=".75"'))+R(616,70,8,200,t.frame)
 +R(830,70,250,76,t.pillow,12)+R(830,118,250,28,t.pillow2,10)+L('M850 130H1060',t.steelS,5)+C(1056,92,5,t.sheet)
 +bed(700,520,560,1)
 +L('M770 330H1010',t.steelS,6)+rep(3,i=>L(`M${806+i*80} 330q0 -16 14 -16M${806+i*80} 330l-26 24h52z`,t.steel,5))
 +C(330,60,460,'url(#glow)','style="mix-blend-mode:screen"')+R(326,0,8,56,t.ink)+P('M282 92Q286 52 330 52T378 92Z',t.ink)+E(330,94,30,9,t.moon)
 +(fig??G(330,292,.98,saji(t)))
 +R(-20,640,740,90,t.table)+R(-20,640,740,14,t.tableS)
 +E(420,632,112,20,t.pillow2)+E(420,626,112,19,t.pillow)+E(412,617,60,18,'#fffdf4')+E(462,619,28,10,'#c4512f')+C(452,615,4,'#f5b04a')+C(470,618,4,'#f5b04a')+E(384,616,13,6,'#4d9a4f')
 +R(574,508,50,126,'#bfe9ff',14,'opacity=".9"')+R(588,488,24,24,'#ff7f5c',5)+R(574,552,50,40,t.steel,0,'opacity=".7"')
 +(front??G(330,292,.98,L('M-150 330L-10 338',t.sskin,56)+P('M-34 311Q14 306 34 326Q44 350 20 364Q-10 370 -34 365Z',t.sskin)+L('M4 338h26M2 352h22',t.sskinS,3.5)+P('M-220 304Q-216 214 -146 206Q-90 216 -84 296L-74 372H-200Q-222 350 -220 304Z','url(#shirt)')+L('M-82 300L-73 370',t.collar,11)));}
// Day = look 2 rooms and light; night = look 1. Clothes and skin stay the same in both, so nobody seems to change between shots.
const who=['skin','skinS','hair','hairH','top','topS','trim','blush','lip','gold','sskin','sskinS','shirt','shirtS','collar'];
const DAY={...T[2],...Object.fromEntries(who.map(k=>[k,T[1][k]])),sky:['#4fb4f0','#d8f3ff'],glow:0,moon:'#fff6d8',city:'#5fa3c9',cityL:'#e6f6ff',shirt:['#28b5a6','#12827f']};
const wheel=(x,y,t)=>C(x,y,50,t.ink)+C(x,y,30,'#dfe9ee')+C(x,y,20,'#9fb6c2')+C(x,y,7,t.ink);
function scooter(t){const b='#e4533f',d='#b83c3b';
 return E(170,54,250,14,'#a8613f','opacity=".35"')+wheel(20,0,t)+wheel(330,0,t)
 +L('M330 0L282 -196',t.ink,14)+P('M284 -40Q300 -92 356 -74Q392 -58 392 -22Q352 -56 300 -20Z',b)
 +P('M-44 -22Q-52 -104 24 -118H132Q160 -112 162 -52L176 -22H262L250 -168Q252 -196 284 -194L302 -186L312 -20Q308 10 280 10H92Q86 -52 20 -54Q-20 -52 -34 -18Z',b)
 +P('M-44 -22Q-50 -66 -20 -92Q40 -72 92 10Q86 -52 20 -54Q-20 -52 -34 -18Z',d)+P('M176 -22H262L264 10H150Q170 0 176 -22Z',d)
 +P('M-8 -118Q-14 -146 20 -148H136Q160 -146 158 -122Q156 -112 140 -112H16Q-4 -112 -8 -118Z',t.ink)
 +R(-40,-86,20,16,'#ffb53e',5)+L('M282 -196L240 -212',t.ink,11)+L('M288 -200L300 -216',t.ink,8)+C(304,-236,20,t.ink)+C(304,-236,14,'#bfe9ff')+P('M276 -200Q300 -214 320 -190L312 -160L288 -166Z',b)+C(312,-180,11,'#fff3c4')+L('M120 12L104 48',t.ink,8);}
function yard(t){
 return R(0,0,1280,720,'url(#sky)')+C(1130,96,46,'#fff3c4')+P('M0 420Q160 330 340 390T700 380V560H0Z','#7fcfae')+P('M0 460Q200 390 420 440T760 430V560H0Z','#0f8583')
 +palm(96,120,.95,'#075b5a')+palm(236,196,.7,'#0a706b')
 +R(640,250,640,330,'#fff4dc')+R(640,540,640,40,'#d9775a')+P('M590 262L700 120H1300V262Z','#e4633f')+rep(3,i=>L(`M${612+i*27} ${234-i*35}H1290`,'#b83c3b',5))+R(586,254,710,16,'#8f3d33',6)
 +R(1040,330,130,214,'#0f8583',4)+R(1056,346,44,182,'#0a6568')+R(1110,346,44,182,'#0a6568')+C(1106,440,6,t.gold)
 +R(858,336,128,116,'#10486f',4)+R(868,346,108,96,'#58a9de')+rep(3,i=>R(892+i*27,346,6,96,'#10486f'))
 +R(700,262,24,300,'#fffdf4')+R(692,262,40,14,'#e9b48d')+R(692,540,40,22,'#e9b48d')
 +R(0,560,1280,160,'#eebd8f')+P('M0 560H1280V580Q640 600 0 584Z','#d99e72')
 +G(800,626,1.12,scooter(t))
 +G(400,276,.98,reena(t,{look:[7,2],lid:.16,brow:.6,mouth:20,nod:3})+P('M-214 300Q-206 206 -140 200Q-92 214 -92 296L-84 620H-216Z','url(#top)')+L('M-92 296L-84 620',t.topS,4,'opacity=".6"'));}


// The rest of the cast (Alan, Ammachi, Biju, Saji's sister), the riders, and every remaining set.
const N=T[1], GREY='#d9dcea', GREYS='#a9b0cb';
const TXT=(x,y,s,size,f,x2='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="KnitterML,sans-serif" font-weight="900" font-size="${size}" fill="${f}" ${x2}>${s}</text>`;
const ear=(s,ss)=>E(-64,20,20,25,s)+L('M-72 14Q-60 8 -58 27',ss,5);

// ---- Cast ----
const alanHair=t=>P('M-88 26Q-122 -70 -74 -120Q-20 -160 50 -144Q112 -126 104 -52L84 -78L66 -56L44 -84L20 -58L-6 -82Q-40 -70 -48 -34L-56 16Z',t.hair)+L('M-70 -88Q-46 -122 4 -128',t.hairH,9);
function alanHead(t,o={}){const s=t.skin,ss=t.skinS;
 return `<g transform="rotate(${o.nod??-6} 0 100)">${head(t,{sk:s,ss,look:o.look||[5,-6],lid:o.lid??.08,brow:o.brow??-1.1,mouth:o.mouth??-8,man:2,plain:1,say:o.say,smile:o.smile})}${alanHair(t)}${ear(s,ss)}</g>`;}
function alan(t,o={}){const s=t.skin,ss=t.skinS;
 return P('M-150 620V270Q-146 178 -58 156H56Q140 176 146 276V620Z','#fffdf4')+P('M56 156Q140 176 146 276V620H88Q104 320 56 156Z','#cfdcec')
 +P('M-38 70H48V158Q6 206 -44 158Z',ss)+P('M-66 156L-36 142Q6 200 48 142L74 156L46 214L6 186L-38 214Z','#ffffff')+L('M-66 156L-38 214L6 186L46 214L74 156','#b9c9de',4)
 +P('M-6 190H18L26 214L16 372L6 388L-4 372L-14 214Z','#174a8c')+rep(3,i=>L(`M-10 ${246+i*42}L20 ${232+i*42}`,'#ffc845',7))
 +P('M-118 176Q-92 160 -78 164L-66 420H-112Z','#e4533f')+P('M94 172Q116 176 124 196L112 420H76Z','#b83c3b')
 +alanHead(t,o);}
function ammachi(t,o={}){const s=t.skin,ss=t.skinS;
 return C(-104,-40,46,GREY)+L('M-132 -48Q-104 -72 -76 -44M-128 -26Q-104 -48 -82 -22',GREYS,6)
 +P('M-196 620V296Q-190 190 -70 162H64Q172 182 184 302V620Z','#fffaf0')+P('M64 162Q172 182 184 302V620H112Q140 340 64 162Z','#d9d3dc')
 +P('M-42 74H52V164Q4 222 -52 164Z',ss)+L('M-30 128Q4 148 40 126',s,4,'opacity=".6"')+P('M-70 162L-46 152L4 262L54 152L74 162L6 300Z','#ece4e4')
 +P('M-206 640V292Q-200 200 -128 176Q-60 250 34 620V640Z','#fffdf4')+L('M-128 176Q-60 250 34 620','#e0a93c',14)+L('M-146 188Q-84 262 2 620','#c4594a',5)
 +`<g transform="rotate(${o.nod??6} 0 100)">${head({...t,lip:'#a24a4a',brow:'#8b91ad'},{sk:s,ss,look:o.look||[4,4],lid:o.lid??.34,brow:o.brow??-.3,mouth:o.mouth??4,man:0,say:o.say,smile:o.smile})}`
 +P('M-88 40Q-122 -84 -58 -130Q-14 -154 36 -144Q104 -130 101 -56Q70 -84 32 -112Q-6 -72 -46 -48Q-56 -14 -58 16Z',GREY)+L('M-78 -58Q-62 -112 -4 -126M-58 -62Q-32 -98 20 -116',GREYS,7)
 +L('M2 24Q12 32 28 30M2 34Q14 42 30 38M28 56Q22 66 26 80M-30 74Q-22 84 -8 88',ss,3.5,'opacity=".8"')+L('M16 -66Q42 -74 70 -66M22 -80Q44 -86 66 -80',ss,3.5,'opacity=".6"')
 +ear(s,ss)+`<circle cx="-66" cy="62" r="17" fill="none" stroke="${t.gold}" stroke-width="7"/></g>`;}
function biju(t,o={}){const s='#b06a45',ss='#7e402e',h=t.hair;
 return P('M-228 620V290Q-220 174 -76 154H74Q208 178 220 300V620Z','#ff8f6b')+P('M74 154Q208 178 220 300V620H134Q164 332 74 154Z','#c9553f')
 +rep(4,i=>L(`M-220 ${330+i*74}Q0 ${360+i*74} 214 ${330+i*74}`,'#fff3dc',12,'opacity=".55"'))
 +P('M-48 70H60V170Q8 222 -56 170Z',ss)+L('M-74 156Q4 246 76 154','#fff3dc',15)
 +P('M-150 184L-112 164Q-84 340 -92 620H-146Q-134 340 -150 184Z',t.steel)
 +`<g transform="rotate(${o.nod??3} 0 100)">${head({...t,lip:'#7c2f35'},{sk:s,ss,look:o.look||[6,2],lid:o.lid??.25,brow:o.brow??-.2,mouth:o.mouth??6,man:3,plain:1,say:o.say,smile:o.smile})}`
 +P('M-60 24Q-56 72 -14 78Q14 58 30 58Q58 48 92 60L99 66Q96 118 46 126Q-20 128 -56 84Q-78 58 -60 24ZM40 68Q58 60 82 68Q80 92 60 94Q42 92 40 68Z',h,'fill-rule="evenodd"')
 +P('M-86 20Q-114 -58 -78 -106Q-28 -144 40 -136Q104 -122 101 -60Q70 -98 24 -98Q-26 -96 -46 -60L-58 14Z',h)+L('M-70 -82Q-46 -112 6 -116',t.hairH,9)+ear(s,ss)+`</g>`;}
function sister(t,o={}){const s=t.skin,ss=t.skinS;
 return P('M-100 -30Q-126 -146 6 -150Q110 -146 104 -50L70 40L-10 60Q10 180 -20 300Q-60 330 -128 290Q-96 150 -100 -30Z',t.hair)
 +P('M-206 620V288Q-200 178 -72 156H66Q180 176 194 294V620Z','#a24fb0')+P('M66 156Q180 176 194 294V620H116Q146 330 66 156Z','#74348a')
 +P('M-44 70H54V160Q8 226 -54 160Z',ss)+P('M-72 156L-46 150Q6 228 56 150L76 157Q12 262 -72 156Z','#ffd7ef')
 +P('M-206 640V286Q-196 196 -124 170Q-34 300 24 640Z','#ffb8d9')+rep(6,i=>C(-150+i*22,300+i*52,7,'#a24fb0'))
 +`<g transform="rotate(${o.nod??6} 0 100)">${head(t,{sk:s,ss,look:o.look||[5,5],lid:o.lid??.24,brow:o.brow??.6,mouth:o.mouth??8,say:o.say,smile:o.smile??1})}`
 +P('M-96 80Q-132 -90 -60 -132Q-14 -156 36 -146Q106 -130 102 -46Q96 -92 60 -112Q-10 -96 -44 -40Q-52 0 -56 30L-62 92Z',t.hair)+L('M-84 -46Q-68 -110 -4 -128M-62 -50Q-36 -96 26 -118',t.hairH,8)+ear(s,ss)+C(-66,54,7,'#fff')+`</g>`;}

// ---- Riding. Origin and scale follow scooter(): seat at y -148, handle near (240,-212). ----
const helmet=(c,d)=>P('M-96 34Q-128 -88 -60 -136Q-10 -166 46 -150Q116 -128 108 -40L74 -54Q14 -66 -40 -40L-46 44Z',c)+P('M-96 34Q-118 -52 -86 -110Q-86 -20 -46 44Z',d)+L('M-56 40Q-34 96 20 114',d,9)+L('M-20 -138Q30 -150 74 -118','#fff',9,'opacity=".5"');

// pravasi-02 cast: Anju, Vinod, Malu, Amma, the visiting relative. Uses the head, helpers and palettes of pravasi-01 (base.js, more.js).
const CAST={top:['#e4568f','#b8336f'],topS:'#8c2358',trim:'#ffe3c2',shirt:['#7cc56c','#3f9a55'],shirtS:'#2a7346',collar:'#fff3c4',sskin:'#c98258',sskinS:'#98503a'};
const DA={...DAY,...CAST}, NI={...N,...CAST};
// Rounder face than pravasi-01: full cheeks, soft chin, and one nose (no nose bump on the outline).
const ROUND={face:'M-84 -34Q-84 -122 8 -122Q98 -122 101 -40Q102 -18 106 4Q113 56 82 90Q54 116 14 116Q-36 114 -64 76Q-86 44 -84 -34Z',jaw:'M-90 -20Q-58 -8 -48 28Q-26 92 62 100L84 88L70 130H-100Z',nose:'M59 8Q73 24 66 32Q59 37 51 32'};
const face=(t,o)=>head(t,{...ROUND,...o});
const hairline=(d,t)=>L(d,t.hairH,8);
// Red rims and tears, in head coordinates. cry 0..1; fall 0..1 moves the lower drop.
const tears=(cry,fall=.5)=>cry<=0?'':`<g opacity="${Math.min(1,cry*1.4)}">`+L('M8 14Q26 25 44 13M67 13Q80 22 93 11','#d6453f',5,'opacity=".75"')
 +(cry>.5?P('M18 19Q14 44 21 60Q28 66 32 58Q34 40 30 20Z','#c9efff','opacity=".92"')+P('M78 17Q76 36 82 48Q89 50 89 42Q90 30 87 17Z','#c9efff','opacity=".92"')+P(`M26 ${70+fall*26}q-9 14 0 19q9 -5 0 -19Z`,'#c9efff'):'')+'</g>';

// Anju: loose low bun, stray hair, sandal-paste mark, small ear studs, printed magenta kurta.
function anju(t,o={}){const s=t.skin,ss=t.skinS;
 return E(-116,52,58,54,t.hair)+hairline('M-152 34Q-118 6 -84 34M-158 60Q-120 30 -78 62',t)
 +P('M-206 620V290Q-200 180 -72 156H64Q182 176 196 294V620Z','url(#top)')+P('M64 156Q182 176 196 294V620H118Q148 330 64 156Z',t.topS)
 +rep(13,i=>{const x=-172+(i*83)%300,y=250+(i*67)%330;return x>-60&&x<70&&y<300?'':G(x,y,.8,rep(4,j=>E(0,-8,5,8,t.trim,`transform="rotate(${j*90})" opacity=".75"`))+C(0,0,4,t.gold));})
 +P('M-44 70H54V160Q6 226 -54 160Z',ss)+P('M-8 100H54V158Q28 196 0 192Z',s,'opacity=".55"')+P('M-72 156L-46 150Q-20 200 4 244Q30 200 56 150L76 157Q44 236 4 282Q-40 236 -72 156Z',t.trim)+L('M-40 160Q4 214 50 158',t.gold,3.5)
 +`<g transform="rotate(${o.nod??8} 0 100)">${face(t,{sk:s,ss,look:o.look||[4,6],lid:o.lid??.34,brow:o.brow??-1,mouth:o.mouth??-7,say:o.say,smile:o.smile})}${tears(o.cry||0,o.fall)}`
 +P('M-92 54Q-130 -84 -58 -130Q-16 -156 34 -146Q106 -130 101 -54Q92 -92 56 -108Q34 -66 -30 -46Q-54 -20 -56 16L-64 62Q-86 72 -92 54Z',t.hair)+hairline('M-80 -46Q-66 -110 -4 -128M-62 -46Q-30 -92 34 -118',t)
 +L('M-50 -14Q-40 26 -52 62M56 -108Q88 -96 98 -62',t.hair,5)+ear(s,ss)+C(-65,48,6,t.gold)+L('M54 -62H66','#ffe0a0',5)+C(60,-52,4.5,'#c23a3a')+`</g>`;}
// Near arm holding the phone; the same arm bent up with the palm over the mouth.
const anjuPhone=(t,d=0)=>armR(t,d);
const anjuHush=t=>P('M-208 310Q-202 206 -138 198Q-88 212 -84 300L-58 430Q-60 500 -126 506Q-196 500 -206 420Z','url(#top)')+L('M-116 456L78 222',t.topS,74)+L('M-122 450L40 254',t.top[0],66)+L('M46 250L78 158',t.skin,46)+L('M28 262L66 262',t.gold,9)
 +`<g transform="translate(-22 -92)">${P('M54 236Q46 184 64 164L100 150Q120 150 118 166L118 220Q108 250 80 252Z',t.skin)+rep(4,i=>L(`M${72+i*3} ${166+i*17}L${122-i*2} ${156+i*17}`,t.skin,17))+rep(3,i=>L(`M${84+i*3} ${174+i*17}L${122-i*2} ${165+i*17}`,t.skinS,3,'opacity=".6"'))}</g>`;

// Vinod: clean-shaven, side-parted hair, glasses, green supermarket polo with a name badge.
function vinod(t,o={}){const s=t.sskin,ss=t.sskinS;
 return P('M-214 620V288Q-206 174 -72 152H70Q194 176 206 296V620Z','url(#shirt)')+P('M70 152Q194 176 206 296V620H126Q156 330 70 152Z',t.shirtS)
 +P('M-44 70H58V166Q8 222 -52 166Z',ss)+P('M-86 154L-46 138Q6 214 56 138L90 154L58 236L6 206L-48 238Z',t.collar)+L('M6 208V320',t.shirtS,5)+(o.badge===false?'':R(62,288,70,40,'#fffdf4',6)+R(70,297,54,7,'#e4533f',3)+R(70,311,38,6,'#9fb6c2',3))
 +`<g transform="rotate(${o.nod??4} 0 100)">${face(t,{sk:s,ss,look:o.look||[5,3],lid:o.lid??.28,brow:o.brow??-.6,mouth:o.mouth??-5,man:o.man??4,plain:o.plain??1,say:o.say,smile:o.smile})}`
 +P('M-90 28Q-124 -70 -76 -118Q-20 -162 48 -146Q116 -128 103 -52L88 -84Q40 -78 6 -104Q-14 -66 -48 -52L-56 14Z',t.hair)+L('M-74 -84Q-50 -122 -8 -128M14 -116Q50 -96 84 -100',t.hairH,8)
 +ear(s,ss)+tears(o.cry||0,o.fall)+(o.cap?P('M-98 -44Q-104 -140 4 -146Q104 -142 104 -62Q30 -84 -98 -44Z',o.cap)+P('M30 -78Q104 -84 138 -52Q84 -58 34 -58Z',o.cap,'opacity=".8"'):'')+(o.glasses===false?'':L('M-60 0L0 -3',t.ink,5)+`<rect x="0" y="-19" width="50" height="42" rx="15" fill="#dff4ff" fill-opacity=".16" stroke="${t.ink}" stroke-width="5"/><rect x="62" y="-17" width="37" height="39" rx="13" fill="#dff4ff" fill-opacity=".16" stroke="${t.ink}" stroke-width="5"/>`+L('M50 -1Q56 -6 62 -1',t.ink,5))+`</g>`;}
const vinodPhone=(t,d=0)=>armR({...t,skin:t.sskin,skinS:t.sskinS,trim:t.collar,gold:t.ink},d).replaceAll('url(#top)','url(#shirt)');

// Malu, four: big head on a small body, two bobbing ponytails, yellow frock. asleep closes the eyes.
function maluHead(t,o={}){const s=t.skin,ss=t.skinS,tie='#e4533f',sw=o.sway||0;
 const tail=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r+sw})">${P('M0 0Q-52 -8 -62 44Q-60 84 -34 92Q-36 60 -8 40Q10 20 0 0Z',t.hair)+C(-2,4,13,tie)}</g>`;
 return `<g transform="rotate(${o.nod??-4} 0 100)">${o.boy?'':tail(-84,-86,8)}${o.boy?'':G(82,-100,.82,`<g transform="scale(-1 1)">${tail(0,0,12)}</g>`)}`
 +face(t,{sk:s,ss,look:o.look||[4,-3],lid:o.asleep?1:o.lid??.04,brow:o.brow??0,mouth:o.mouth??2,plain:1,say:o.say,smile:o.smile})+(o.fever?E(14,46,30,16,'#e8483c','opacity=".35"')+E(88,46,12,12,'#e8483c','opacity=".3"'):'')
 +P('M-88 30Q-124 -76 -70 -124Q-14 -160 50 -144Q112 -126 103 -46L92 -62Q80 -52 66 -60Q48 -48 30 -60Q8 -48 -10 -58Q-30 -44 -48 -44L-56 16Z',t.hair)+L('M-68 -84Q-44 -122 6 -128',t.hairH,8)+ear(s,ss)+(o.boy?'':C(-65,48,5,t.gold)+C(56,-34,5,t.ink))+`</g>`;}
function malu(t,o={}){const s=t.skin,ss=t.skinS;
 return `<g transform="translate(0 36) scale(.8)">`+P('M-126 620Q-118 380 -84 230Q-70 162 -40 154H46Q84 166 96 232Q124 380 132 620Z','#ffc845')+P('M46 154Q84 166 96 232Q124 380 132 620H78Q84 360 46 154Z','#e39a2d')
 +rep(9,i=>C(-90+(i*71)%180,300+(i*47)%280,8,'#fff9ea','opacity=".8"'))+P('M-34 80H44V156Q6 192 -40 156Z',ss)+P('M-62 158Q-40 142 -30 152Q6 186 40 150Q60 146 72 164Q50 210 8 204Q-40 206 -62 158Z','#fff9ea')
 +L('M-78 214Q-108 270 -104 330',s,36)+P('M-98 178Q-60 150 -44 190L-62 246Q-100 250 -116 224Z','#ffc845')+'</g>'+G(0,46,1,maluHead(t,o));}
// Both small hands hold a phone that looks huge in them.
const maluPhone=t=>L('M-82 292Q-50 340 20 322',t.skin,30)+G(62,280,.8,`<g transform="rotate(8)">${R(-46,-100,96,190,t.ink,16)}${R(-38,-92,80,174,'#2f4a88',11)}${R(-30,-84,30,42,t.ink,9)}${C(-15,-72,6,'#8fc4ff')}${C(-15,-54,6,'#8fc4ff')}</g>`+rep(3,i=>L(`M-52 ${22+i*19}h36`,t.skin,18)));

// Amma, Vinod's mother: salt-and-pepper bun with jasmine, cream blouse, maroon saree.
function amma(t,o={}){const s='#cf8159',ss='#9b4f3a',h='#4a4f6d',hl='#c5cadd';
 return C(-112,0,48,h)+L('M-144 -6Q-112 -34 -82 -2M-142 18Q-112 -6 -84 20',hl,6)+rep(7,i=>C(-150+i*11,-38-18*Math.sin(i/6*3.14),9,'#fffdf4'))
 +P('M-204 620V294Q-198 186 -72 160H64Q180 180 192 300V620Z','#fff0d2')+P('M64 160Q180 180 192 300V620H116Q144 338 64 160Z','#dcc7a4')
 +P('M-42 74H52V164Q4 224 -52 164Z',ss)+L('M-46 170Q4 250 58 166',t.gold,6)
 +P('M-214 640V290Q-206 194 -132 172Q-50 270 60 640Z','#a5324a')+L('M-132 172Q-50 270 60 640',t.gold,13)+rep(6,i=>C(-168+i*20,290+i*56,7,t.gold,'opacity=".8"'))
 +`<g transform="rotate(${o.nod??5} 0 100)">${face({...t,lip:'#94404a',brow:'#3c405c'},{sk:s,ss,look:o.look||[5,3],lid:o.lid??.28,brow:o.brow??-.2,mouth:o.mouth??3,say:o.say,smile:o.smile})}`
 +P('M-88 40Q-124 -84 -58 -130Q-14 -154 36 -144Q104 -130 101 -54Q74 -92 38 -112Q-4 -72 -46 -48Q-56 -14 -58 16Z',h)+L('M-78 -56Q-62 -112 -4 -126M36 -112Q70 -92 90 -70',hl,8)+L('M-56 -60Q-30 -98 22 -116',hl,5)
 +L('M4 26Q14 34 30 31M28 56Q22 66 26 80',ss,3.5,'opacity=".75"')+ear(s,ss)+C(-65,50,8,t.gold)+L('M52 -64H70M52 -57H70','#ffe0a0',4)+`</g>`;}

// The visiting relative: big curls, heavy gold, violet saree. She means well.
function relative(t,o={}){const s='#c4774f',ss='#8f4735',h=t.hair;
 return rep(6,i=>C(-96-14*Math.sin(i),-60+i*42,46-i*2,h))
 +P('M-216 620V290Q-208 178 -74 156H66Q196 176 208 296V620Z','#ffb53e')+P('M66 156Q196 176 208 296V620H124Q154 330 66 156Z','#d98526')
 +P('M-44 70H56V164Q6 224 -54 164Z',ss)+L('M-54 162Q4 244 62 160',t.gold,9)+L('M-66 164Q4 300 74 162',t.gold,7)+C(4,232,12,'#e4533f')
 +P('M-226 640V286Q-216 190 -138 168Q-40 290 90 640Z','#6a4bb5')+L('M-138 168Q-40 290 90 640','#ffcc79',18)+L('M-160 180Q-66 300 50 640','#8f72d6',6)
 +`<g transform="rotate(${o.nod??-3} 0 100)">${face({...t,lip:'#a82d48'},{sk:s,ss,look:o.look||[7,0],lid:o.lid??.18,brow:o.brow??.7,mouth:o.mouth??8,say:o.say,smile:o.smile})}`
 +P('M-86 44Q-136 -76 -66 -132Q-16 -164 44 -146Q108 -128 102 -48Q82 -86 44 -102Q14 -118 -10 -80Q-40 -60 -50 -20L-58 20Z',h)+L('M-84 -50Q-68 -112 -4 -130M-54 -58Q-36 -92 -6 -104',t.hairH,8)
 +ear(s,ss)+C(-65,48,9,t.gold)+P('M-76 58H-54L-65 82Z',t.gold)+C(58,-54,7,'#c23a3a')+`</g>`;}

// Vinod's father: grey hair and moustache, white shirt. The soldier and the next story's father reuse Vinod's drawing in other clothes.
const greyT=t=>({...t,hair:'#c5cadd',hairH:'#ffffff',sskin:'#bd764f',sskinS:'#8a4630',shirtS:'#cdd3e2',collar:'#ffffff'});
const achan=(t,o={})=>vinod(greyT(t),{badge:false,man:1,plain:0,...o}).replaceAll('url(#shirt)','#fffaf0');
const soldier=(t,o={})=>vinod({...t,shirtS:'#4c5a34',collar:'#8d9c66',sskin:'#b5714a',sskinS:'#844430'},{badge:false,glasses:false,cap:'#5d6d3e',...o}).replaceAll('url(#shirt)','#71824c');
// A second couple, for the studies: never the people of the story.
const anjuB=(t,o)=>anju({...t,topS:'#0a6568',trim:'#fff3c4',hair:'#3a2430',hairH:'#6b4a55'},o).replaceAll('url(#top)','#1f9c94');
const vinodB=(t,o)=>vinod({...t,shirtS:'#a35b1e',collar:'#fff3dc',sskin:'#b5714a',sskinS:'#844430'},{badge:false,glasses:false,man:1,plain:0,...o}).replaceAll('url(#shirt)','#e08a36');
// Doctor: white coat over blue, stethoscope.
const doctor=(t,o)=>vinodless(anju({...t,topS:'#ccd6e6',trim:'#59a6d8',hair:'#2a2f4d'},o).replaceAll('url(#top)','#ffffff'));
const vinodless=s=>s+L('M-52 176Q-50 300 10 330Q66 300 62 176','#33506e',9)+C(10,338,15,'#8fa8c8');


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


// pravasi-04 cast: Nazeera, Shafeek, Minnu and Umma (Shafeek's mother). Uses base.js, more.js and the cast files of pravasi-02 and 03.
// Same coordinates as before: chin at y 118, adult feet at y 1150.
const CAST4={top:['#c23f5e','#8f2746'],topS:'#6b1c3a',trim:'#ffd98a',shirt:['#f0803f','#d05a2c'],shirtS:'#9c3f28',collar:'#ffe3b8',sskin:'#c07a50',sskinS:'#8d4934',skin:'#dc9268',skinS:'#ad5d44',wall:['#eaf7e8','#c3e6d3'],shawl:'#ffd471',shawlS:'#e3a63c',shawlH:'#ffecb4'};
const D4={...DAY,...CAST4}, N4={...N,...CAST4,wall:N.wall};

// ---- Faces, look v2 (Anees, 25 Dec 2026: "somewhere in the middle" between this series and Kerala 02) ----
// From Kerala 02: solid dark eyes, one small nose on the outline, a small mouth, a rounder and larger head.
// From this series: skin, clothes, shading, lashes and lip colour. Same options as head() in base.js.
const FACE4='M-86 -34Q-86 -124 8 -124Q96 -124 100 -40L101 -2Q113 5 113 15Q112 25 101 26Q101 62 80 90Q56 118 14 118Q-36 116 -66 78Q-88 46 -86 -34Z';
function face4(t,o){const {sk,ss,look=[4,4],lid=.2,brow=-.5,mouth=-4,man,plain,say=0,smile}=o,lx=look[0]*.75-3,ly=look[1]*.55,ink=t.ink,line=o.line||ink;
 const shut=lid>.85,h=14.5*(1-Math.max(0,lid-.1)*.55);
 const eye=(x,k)=>shut?L(`M${x-11*k} 4Q${x} 14 ${x+11*k} 4`,line,5.5):E(x+lx,3+ly,9*k,h,line)+C(x+lx+3*k,-2+ly-(14.5-h)*-.3,3.2,'#fff')+C(x+lx-2.5*k,9+ly-(14.5-h)*.5,1.6,'#fff','opacity=".7"')
  +(man?(lid>.3?L(`M${x+lx-12*k} ${3+ly-h}Q${x+lx} ${-1+ly-h} ${x+lx+12*k} ${4+ly-h}`,ss,4):''):L(`M${x+lx-15*k} ${2+ly-h*.55}Q${x+lx-6*k} ${-3+ly-h} ${x+lx+11*k} ${0+ly-h*.85}`,ink,4.5));
 const b=brow<0?brow*7:brow*2,up=brow>0?brow*7:0,bc=t.brow||(man==4?t.hair:ink),bw=man==4?10:7;
 return `<clipPath id="f4${man?1:0}"><path d="${FACE4}"/></clipPath>`+P(FACE4,sk)+P('M-92 -24Q-60 -10 -50 28Q-28 94 60 101L86 88L70 130H-104Z',ss,`clip-path="url(#f4${man?1:0})"`)
  +E(6,40,18,11,t.blush,'opacity=".55"')+E(91,42,8,8,t.blush,'opacity=".4"')
  +(man==4?P('M-52 40Q-20 60 30 58Q60 50 99 56Q92 92 58 110Q14 124 -36 104Q-60 84 -66 60Z',t.hair,`opacity=".13" clip-path="url(#f41)"`):'')
  +eye(32,1)+eye(80,.88)+`<g transform="translate(0 ${-up})">${L(`M10 ${-29-b*.9}Q26 ${-41-b*.2} 45 ${-35+b*.8}`,bc,bw)+L(`M70 ${-35+b*.8}Q82 ${-39-b*.2} 94 ${-28-b*.8}`,bc,bw)}</g>`
  +mouth4(t,man,say,smile,mouth,plain);}
const mouth4=(t,man,say,smile,m,plain)=>{const c=man||plain?'#8d3b34':t.lip;
 if(smile&&say<=.1)return P('M36 67Q58 75 82 66Q78 89 58 90Q41 88 36 67Z',c)+P('M41 70Q58 77 77 69L75 75Q58 82 44 76Z','#fffaf0');
 if(say>.1)return P(`M42 70Q58 ${66-say*2} 77 70Q77 ${78+say*16} 59 ${79+say*18}Q43 ${78+say*16} 42 70Z`,c)+P(`M48 ${72}Q59 ${69-say} 71 72L69 ${74+say*3}Q59 ${73+say*2} 50 ${74+say*3}Z`,'#fffaf0');
 return L(`M42 ${73-m*.35}Q59 ${73+m*.75} 76 ${72-m*.35}`,c,man?5:6.5);};
// cry 0..1: wet lower lids and one tear running down the near cheek
const tears4=(cry,fall=.5)=>cry<=0?'':`<g opacity="${Math.min(1,cry*1.8)}">`+L('M22 21Q33 26 44 20M72 20Q81 25 89 19','#bfe6ff',4.5)+P(`M${24-fall*6} ${24+fall*34}q-9 15 0 20q10 -4 0 -20Z`,'#bfe6ff')+'</g>';
// The head is drawn 12% larger than in videos 1 to 3, from the base of the neck.
const HEAD4=nod=>`<g transform="rotate(${nod} 0 100) translate(0 112) scale(1.13) translate(0 -112)">`;

// ---- Nazeera: yellow shawl over the head, a little hair showing, wine-red kurta ----
const nHead=(t,o={})=>{const s=t.skin,ss=t.skinS;
 return `${HEAD4(o.nod??6)}`+P('M-92 96Q-144 -40 -92 -122Q-44 -178 32 -168Q116 -152 116 -58L106 -20L60 -60L-40 -20L-52 120Z',t.shawlS)
 +face4(t,{sk:s,ss,look:o.look||[4,5],lid:o.lid??.24,brow:o.brow??-.7,mouth:o.mouth??-4,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-70 6Q-84 -100 6 -138Q96 -134 106 -46Q82 -84 44 -98Q-20 -80 -46 -30Q-54 -8 -56 20Z',t.hair)+L('M-48 -40Q-24 -80 24 -98',t.hairH,6)
 +P('M-70 128Q-112 60 -108 -40Q-96 -156 14 -168Q112 -166 118 -58Q108 -108 62 -124Q10 -138 -34 -104Q-68 -72 -66 -10Q-66 60 -26 112L-10 140Z',t.shawl)+L('M-92 -34Q-84 -128 6 -148M-88 10Q-84 60 -56 104',t.shawlH,7)+L('M54 -147Q104 -132 112 -78',t.shawlS,6)+`</g>`;};
const shawlFront=(t,b)=>P(`M-96 120Q-60 92 -28 104Q40 170 62 132L92 168Q60 238 -8 226Q20 330 6 ${b}H-112Q-80 340 -150 206Q-140 150 -96 120Z`,t.shawl)+P(`M-28 104Q40 170 62 132L92 168Q60 238 -8 226Q-46 190 -58 134Z`,t.shawlS,'opacity=".55"')+L(`M-104 190Q-54 330 -64 ${b-8}`,t.shawlS,6)+L('M-60 150Q-20 200 40 206',t.shawlH,6);
function nazeera(t,o={}){return P('M-202 640V290Q-196 180 -72 156H64Q180 176 194 294V640Z','url(#top)')+P('M64 156Q180 176 194 294V640H116Q146 330 64 156Z',t.topS)
 +rep(12,i=>{const x=30+(i*61)%140,y=300+(i*83)%310;return C(x,y,5,t.trim,'opacity=".75"')+C(x-9,y+7,3,t.trim,'opacity=".5"');})+P('M-42 70H54V150Q6 200 -52 150Z',t.skinS)+shawlFront(t,640)+nHead(t,o);}
const nArm=(t,S,E,W,far)=>arm(S,E,W,far?t.topS:t.top[0],far?t.skinS:t.skin,{ws:72,wf:44,h:27,cut:.95});
// strap 0 = whole, 1 = snapped, 2 = held by a safety pin
const chappal=(x,y,k,o={})=>G(x,y,k,P('M-84 0Q-92 -20 -60 -22Q0 -18 58 -24Q92 -22 90 0Z',o.c||'#7a4a34')+P('M-84 0H90L86 10H-80Z',o.d||'#4d2d24')+(o.strap===1?L('M56 -22Q40 -58 10 -62',o.s||'#c9853f',11):L('M56 -22Q26 -66 -30 -22M56 -22Q40 -50 6 -52',o.s||'#c9853f',11)));
function nazeeraStand(t,o={}){const near=o.near||[[-176,420],[-60,500]],far=o.far||[[178,420],[60,510]];
 return nArm(t,[122,236],...far,1)+L('M44 900L50 1112','#d9c3a0',72)+L('M-46 900L-48 1112','#fff0d2',76)+E(68,1140,52,16,t.skinS)+E(-32,1146,54,16,t.skin)+L('M30 1150H116M-74 1158H18','#7a4a34',9)
 +P('M-148 256Q-144 178 -72 156H64Q138 176 148 256L126 520Q168 720 182 930H-180Q-166 700 -126 520Z','url(#top)')+P('M64 156Q138 176 148 256L126 520Q168 720 182 930H100Q114 500 64 156Z',t.topS)+L('M-178 916H180',t.trim,13)
 +rep(12,i=>C(14+(i*47)%100,330+i*48,5,t.trim,'opacity=".75"'))+P('M-42 70H54V150Q6 200 -52 150Z',t.skinS)+shawlFront(t,560)+nHead(t,o)+(o.noNear?'':nArm(t,[-118,240],...near));}

// ---- Shafeek: tight curls, clean chin with a short trimmed moustache, orange polo ----
function shafeekHead(t,o={}){const s=t.sskin,ss=t.sskinS,h=t.hair;
 return `${HEAD4(o.nod??4)}${face4(t,{sk:s,ss,look:o.look||[5,3],lid:o.lid??.22,brow:o.brow??-.5,mouth:o.mouth??-4,man:4,plain:1,say:o.say,smile:o.smile})}`
 +(o.young?'':P('M36 64Q46 55 59 58Q72 55 84 63Q72 66 60 65Q48 66 36 64Z',h))
 +(o.cap?P('M-96 -34Q-104 -84 -60 -92L-66 -146Q-40 -190 10 -178Q60 -200 92 -160L88 -98Q110 -84 104 -44Q10 -78 -96 -34Z','#fffdf4')+P('M-96 -34Q-104 -84 -60 -92Q20 -112 88 -98Q110 -84 104 -44Q10 -78 -96 -34Z','#e3e8f2')+P('M-94 18L-90 -30L-52 -40L-56 20Z',h)
  :P('M-92 24Q-116 -56 -84 -106Q-30 -150 44 -138Q104 -116 100 -56Q60 -84 10 -80Q-34 -70 -50 -40L-58 20Z',h)+rep(10,i=>{const a=(200+i*15)*Math.PI/180;return C(4+100*Math.cos(a),-36+100*Math.sin(a)*1.02,25,h);})+rep(5,i=>L(`M${-66+i*32} ${-104-14*Math.sin(i/4*3.14)}q10 -14 22 -4`,t.hairH,6))+rep(4,i=>C(-26+i*36,-78-6*Math.sin(i),17,h)))
 +ear(s,ss)+tears4(o.cry||0,o.fall)+`</g>`;}
const sNeck=t=>P('M-44 70H58V166Q8 218 -52 166Z',t.sskinS);
function shafeek(t,o={}){return P('M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z','url(#shirt)')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z',t.shirtS)+sNeck(t)
 +P('M-86 154L-46 138Q6 214 56 138L90 154L58 236L6 206L-48 238Z',t.collar)+L('M6 208V316',t.shirtS,5)+C(6,244,5,t.collar)+C(6,284,5,t.collar)+shafeekHead(t,o);}
const baker=(t,o={})=>P('M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z','#fffdf4')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z','#d3dae8')+sNeck(t)+P('M-60 150Q4 226 70 148L82 172Q10 262 -72 176Z','#e4633f')+rep(3,i=>C(-32,330+i*72,8,'#9fb0c9')+C(44,330+i*72,8,'#9fb0c9'))+shafeekHead(t,{cap:1,...o});
const sArm=(t,S,E,W,far)=>arm(S,E,W,far?t.shirtS:t.shirt[0],far?t.sskinS:t.sskin,{cut:.7});
const sPhone=(t,d=0)=>armR({...t,skin:t.sskin,skinS:t.sskinS,trim:t.collar,gold:t.ink},d).replaceAll('url(#top)','url(#shirt)');

// ---- Minnu, four: a round bob with a red clip, lilac frock ----
function minnuHead(t,o={}){const s=t.skin,ss=t.skinS;
 return `${HEAD4(o.nod??-4)}${P('M-96 78Q-142 -60 -78 -128Q-10 -172 64 -148Q128 -118 112 -20L96 -30L-30 -40L-44 84Z',t.hair)}${face4(t,{sk:s,ss,look:o.look||[4,-3],lid:o.lid??.06,brow:o.brow??0,mouth:o.mouth??2,man:2,plain:1,say:o.say,smile:o.smile})}`
 +P('M-92 84Q-134 -52 -78 -122Q-14 -166 58 -146Q122 -122 108 -36Q60 -64 6 -54Q-34 -48 -52 -30Q-62 30 -52 86Q-74 98 -92 84Z',t.hair)+L('M-76 -72Q-46 -124 12 -130M-88 10Q-88 48 -80 70',t.hairH,8)+R(-34,-98,44,15,'#e4533f',7,'transform="rotate(-24 -12 -90)"')+`</g>`;}
const minnu=(t,o={})=>`<g transform="translate(0 36) scale(.8)">`+P('M-126 640Q-118 380 -84 230Q-70 162 -40 154H46Q84 166 96 232Q124 380 132 640Z','#b48be6')+P('M46 154Q84 166 96 232Q124 380 132 640H78Q84 360 46 154Z','#8560c0')+rep(9,i=>C(-90+(i*71)%180,300+(i*47)%280,8,'#fff1c9','opacity=".85"'))+P('M-34 80H44V156Q6 192 -40 156Z',t.skinS)+P('M-62 158Q-40 142 -30 152Q6 186 40 150Q60 146 72 164Q50 210 8 204Q-40 206 -62 158Z','#fff1c9')
 +L('M-78 214Q-108 270 -104 330',t.skin,36)+P('M-98 178Q-60 150 -44 190L-62 246Q-100 250 -116 224Z','#b48be6')+'</g>'+G(0,46,1,minnuHead(t,o));

// ---- Umma: white thattam with a lace edge, sea-green blouse, a tape measure round the neck when she sews ----
const uSkin='#cb8059',uSkinS='#96503b';
const uHead=(t,o={})=>{const s=uSkin,ss=uSkinS;
 return `${HEAD4(o.nod??5)}`+P('M-90 110Q-140 -40 -90 -122Q-40 -172 34 -162Q114 -146 114 -54L100 -20L-40 -20Z','#cfd6e6')
 +face4({...t,lip:'#94404a',brow:'#6a7090'},{sk:s,ss,look:o.look||[5,3],lid:o.lid??.28,brow:o.brow??-.3,mouth:o.mouth??1,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-64 -20Q-50 -112 28 -132Q92 -122 106 -52Q70 -86 30 -90Q-20 -78 -58 -20Z','#aab0c9')
 +P('M-68 132Q-112 60 -108 -40Q-96 -152 14 -164Q112 -160 116 -56Q104 -104 58 -116Q8 -126 -34 -96Q-66 -68 -64 -8Q-62 62 -22 114L-8 140Z','#fffdf6')+L('M108 -72Q92 -110 54 -118Q8 -126 -36 -96Q-66 -66 -64 -8Q-62 60 -24 110','#dfe5f0',6,'stroke-dasharray="1 12"')+L('M-90 -34Q-82 -122 4 -142','#ffffff',7)
 +L('M18 26Q26 31 36 29M30 62Q25 70 28 80',ss,3.5,'opacity=".7"')+L('M26 -70Q46 -76 66 -70',ss,3.5,'opacity=".55"')+`</g>`;};
const thattam=b=>P(`M-98 122Q-60 94 -26 106Q40 172 64 134L112 190Q150 260 128 330Q40 280 -4 250Q-10 340 -60 ${b}H-150Q-190 320 -150 200Q-138 150 -98 122Z`,'#fffdf6')+P('M-26 106Q40 172 64 134L112 190Q70 250 -4 250Q-46 196 -58 136Z','#dfe5f0','opacity=".8"')+L(`M-60 ${b-6}Q-10 340 -4 250Q40 280 126 328`,'#cfd6e6',6,'stroke-dasharray="1 13"');
function umma(t,o={}){return P('M-204 640V294Q-198 186 -72 160H64Q180 180 192 300V640Z','#3f9d90')+P('M64 160Q180 180 192 300V640H116Q144 338 64 160Z','#22695f')+rep(10,i=>G(-150+(i*89)%320,360+(i*61)%250,.7,rep(4,j=>E(0,-8,5,8,'#d5f3dc',`transform="rotate(${j*90})" opacity=".6"`))))
 +P('M-42 74H52V164Q4 214 -52 164Z',uSkinS)+thattam(430)+(o.tape?L('M-92 200Q-104 330 -96 470','#ffc845',15)+rep(6,i=>L(`M-101 ${250+i*36}h11`,'#8a5a20',4)):'')+uHead(t,o);}
const uArm=(t,S,E,W,far)=>arm(S,E,W,far?'#22695f':'#3f9d90',far?uSkinS:uSkin,{ws:78,wf:48,h:28,cut:.9});
// Sitting on the edge of the bed, side on. The seat is at y 640.
const ummaSit=(t,o={})=>uArm(t,[126,250],...(o.far||[[190,420],[250,500]]),1)+L('M60 640L250 660L246 1080','#f2ead8',112)+L('M-10 650L186 676L180 1096','#fffaf0',118)+L('M130 1072H236','#c94f4a',12)+E(206,1130,60,18,uSkin)
 +P('M-170 290Q-160 180 -72 160H64Q150 180 160 290L170 660H-190Z','#3f9d90')+P('M64 160Q150 180 160 290L170 660H100Q130 330 64 160Z','#22695f')+P('M-42 74H52V164Q4 214 -52 164Z',uSkinS)+thattam(430)+uHead(t,o)+uArm(t,[-126,256],...(o.near||[[-120,450],[90,520]]));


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


const K4_A={...SD,sky:['#f29b5b','#ffe3b4'],wall:['#ffe2c8','#e8b38c']}, K4_B={...HN4,wall:['#244052','#152736']};


const panProp=(x,y,burnt=0,p=0)=>G(x,y,1,P('M-116 -40H116Q112 40 50 48H-50Q-112 40 -116 -40Z','#a4503a')+E(0,-40,118,24,'#7c352b')+E(0,-39,104,18,burnt?'#2a1a22':'#d9572f')+L('M116 -26q24 0 22 18','#7c352b',13)+(burnt?rep(3,i=>L(`M${-44+i*44} -74q${-26+8*Math.sin(p*2+i)} -34 0 -64t0 -66`,'#9aa3b8',18,`opacity="${.46-.08*i}"`)):''));
const suitcaseProp=(x,y,k=1)=>G(x,y,k,L('M-24 -128V-172H24V-128','#131b3d',8)+R(-56,-130,112,130,'#174a8c',12)+rep(3,i=>R(-34+i*28,-114,9,98,'#0f3568',4))+C(-36,4,9,'#131b3d')+C(36,4,9,'#131b3d')+R(-56,-76,112,10,'#ffcc79'));
const nsIds=(pfx,s)=>s.replace(/id="([^"]+)"/g,(_,id)=>`id="${pfx}_${id}"`).replace(/url\(#([^)]+)\)/g,(_,id)=>`url(#${pfx}_${id})`);
const wrapScene=(pfx,fn)=>(...args)=>nsIds(pfx,fn(...args));
const makeComparison=keys=>()=>keys.map((key,i)=>{const x=(i%2)*540,y=Math.floor(i/2)*960;return `<g transform="translate(${x} ${y}) scale(.5)">`+nsIds(key,BOARDS[key]())+'</g>'+`<rect x="${x+14}" y="${y+14}" width="210" height="44" rx="10" fill="#131b3d" fill-opacity=".86"/>`+`<text x="${x+119}" y="${y+44}" text-anchor="middle" font-family="KnitterML,sans-serif" font-weight="900" font-size="25" fill="#ffe9a8">${key}</text>`;}).join('')+'<path d="M540 0V1920M0 960H1080" stroke="#ffffff" stroke-width="4" opacity=".65"/>';
const bubbleBox=(x,y,s,bg='#fff6df',fg='#131b3d',sz=38)=>{const w=Math.max(220,K.width(s,sz)+68);const bx=Math.max(76,Math.min(912-w,x-w/2));return R(bx,y,w,sz*1.9,bg,sz*.9)+TXT(bx+w/2,y+sz*1.22,s,sz,fg);};


const CAPTION = { x: 495, y: 1410, size: 50, color: '#131b3d', plate: '#fff6e0', round: 14, max: 790 };
const PHRASES = {};
