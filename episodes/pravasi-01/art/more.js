// The rest of the cast (Alan, Ammachi, Biju, Saji's sister), the riders, and every remaining set.
const N=T[1], GREY='#d9dcea', GREYS='#a9b0cb';
const TXT=(x,y,s,size,f,x2='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="K" font-weight="900" font-size="${size}" fill="${f}" ${x2}>${s}</text>`;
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
function riders(t,o={}){const s=t.skin,ss=t.skinS,bob=o.bob||0,both=o.alan!==false,look=o.look||[7,1];
 const kid=both?L('M6 -148L92 -128L84 -36','#3b4f7d',38)+P('M62 -44H100L122 -22H62Z',t.ink)+P('M-40 -140Q-52 -262 6 -272Q58 -266 60 -140Z','#fffdf4')+P('M-84 -150Q-92 -262 -40 -264Q-14 -256 -18 -150Z','#e4533f')+R(-80,-204,54,38,'#b83c3b',7)
  +G(10,-316,.4,`<g transform="rotate(${o.kidNod??-3} 0 100)">${head(t,{sk:s,ss,look:[6,0],lid:.06,brow:-.9,mouth:-6,man:2,plain:1,smile:o.kidSmile})}${helmet('#59c7d6','#2ea4bd')}</g>`):'';
 const mum=L('M84 -152L196 -140L214 -14',t.topS,54)+L('M84 -156L190 -146','#fff3dc',44)+L('M190 -146L208 -30','#fff3dc',36)+L('M208 -34L210 -12',s,24)+P('M192 -14H236Q256 -10 258 4H192Z',t.ink)
  +P('M34 -146Q30 -330 100 -342Q156 -334 152 -236L140 -140Q90 -120 34 -146Z','url(#top)')+P('M30 -150Q90 -118 150 -146L166 -96Q90 -70 26 -98Z','url(#top)')
  +rep(5,i=>`<g transform="translate(${62+i*3} ${-350+i*24}) rotate(${i%2?14:-14})">${E(0,0,14-i,15,t.hair)}${L('M-7 -5Q0 2 7 -4',t.hairH,3)}</g>`)
  +P('M88 -376H126V-336Q106 -318 84 -338Z',ss)+L('M82 -340Q106 -314 132 -338',t.trim,9)
  +G(104,-406,.42,`<g transform="rotate(${o.nod??2} 0 100)">${head(t,{sk:s,ss,look,lid:o.lid??.04,brow:o.brow??-.7,mouth:o.mouth??-5,smile:o.smile})}${helmet('#fff3dc','#e0c9a4')}</g>`)
  +L('M106 -308L156 -244',t.top[1],42)+L('M156 -244L238 -214',s,24)+L('M106 -308L150 -252',t.top[0],34)+C(242,-212,16,s)+R(206,-240,9,28,t.gold,4,'transform="rotate(20 210 -226)"');
 return scooter(t).replace(L('M120 12L104 48',t.ink,8),'')+`<g transform="translate(0 ${bob})">${kid}${mum}${both?L('M22 -240L66 -204L120 -206','#fffdf4',26)+C(126,-206,13,s):''}</g>`;}

// ---- Day sets ----
const sky=(t,sun=[1120,100])=>R(0,0,1280,720,'url(#sky)')+C(sun[0],sun[1],46,'#fff3c4');
const cloud=(x,y,k)=>G(x,y,k,P('M-90 20Q-96 -14 -56 -14Q-44 -54 0 -46Q40 -60 56 -18Q98 -20 92 20Z','#ffffff','opacity=".85"'));
const bush=(x,y,k,c='#0f8583')=>G(x,y,k,P('M-120 40Q-130 -20 -76 -22Q-60 -72 -6 -56Q44 -84 66 -26Q124 -26 118 40Z',c));
function road(t,o={}){const x=o.x||0;
 return sky(t)+cloud(300-x*.05,120,1)+cloud(760-x*.05,80,.7)+P('M0 400Q200 300 460 370T940 340T1280 380V520H0Z','#7fcfae')+P('M0 440Q240 370 520 420T1280 410V560H0Z','#0f8583')
 +`<g transform="translate(${-x*.4} 0)">${palm(120,150,.95,'#075b5a')+palm(1000,170,.86,'#0a706b')+palm(1180,120,1,'#075b5a')
 +R(330,290,250,190,'#fff4dc')+P('M306 300L346 236H566L604 300Z','#e4633f')+R(350,330,130,150,'#0a6568')+R(360,340,110,54,'#ffcc79')+rep(4,i=>C(376+i*26,378,10,['#e4533f','#ffb53e','#4d9a4f','#e4533f'][i]))+R(498,350,60,130,'#174a8c')+R(338,304,234,26,'#174a8c',4)+TXT(455,324,'ചായക്കട',19,'#fff9ea')
 +R(690,320,210,160,'#ffd9b0')+R(676,304,238,20,'#8f3d33',5)+rep(2,i=>R(716+i*88,352,56,62,'#58a9de',3)+R(742+i*88,352,5,62,'#10486f'))}</g>`
 +bush(60,470,1)+bush(640,476,.8)+R(0,478,1280,34,'#e9b48d')+R(0,510,1280,210,'#5c6d86')+R(0,510,1280,8,'#46566e')+rep(9,i=>R(((i*190-x*1.6)%1710+1710)%1710-200,606,104,13,'#fff3c4',4));}
function bus(){return R(0,-190,430,190,'#e4533f',22)+R(0,-84,430,20,'#ffcc79')+rep(4,i=>R(24+i*84,-168,68,62,'#bfe9ff',7))+R(366,-168,48,92,'#bfe9ff',7)+wheelBig(84)+wheelBig(338)+C(418,-36,10,'#fff3c4');}
const wheelBig=x=>C(x,0,38,'#121c3b')+C(x,0,18,'#9fb6c2');
function school(t){
 return sky(t,[150,96])+cloud(520,90,.9)+R(250,190,800,310,'#fff4dc')+R(230,168,840,34,'#e4633f',4)+rep(6,i=>R(290+i*126,240,76,82,'#58a9de',4)+R(325+i*126,240,6,82,'#10486f'))+R(250,350,800,16,'#e9b48d')+rep(6,i=>i==2||i==3?'':R(290+i*126,388,76,82,'#58a9de',4)+R(325+i*126,388,6,82,'#10486f'))+R(560,384,176,116,'#0a6568',4)
 +palm(90,190,.86,'#075b5a')+palm(1180,170,.9,'#0a706b')+R(0,470,1280,90,'#0f8583')
 +R(0,440,420,110,'#ffd9b0')+R(860,440,420,110,'#ffd9b0')+R(0,428,420,18,'#d9775a')+R(860,428,420,18,'#d9775a')
 +R(400,330,48,222,'#d9775a',4)+R(832,330,48,222,'#d9775a',4)+P('M400 340Q640 210 880 340V300Q640 168 400 300Z','#174a8c')+TXT(640,254,'സ്കൂൾ',27,'#fff9ea')
 +R(0,548,1280,172,'#eebd8f')+P('M0 548H1280V566Q640 588 0 570Z','#d99e72');}
function kitchen(t){
 const pot=(x,y,c)=>P(`M${x-46} ${y-52}H${x+46}L${x+36} ${y}H${x-36}Z`,c)+E(x,y-52,50,9,'#cfe0e6');
 return R(0,0,1280,720,'url(#wall)')+rep(4,j=>rep(13,i=>R(i*100+3,300+j*50,94,44,(i+j)%4?'#fff7e6':'#bfe4df',3)))
 +R(770,70,250,210,t.frame,8)+`<clipPath id="kw"><rect x="786" y="86" width="218" height="178"/></clipPath><g clip-path="url(#kw)">${R(786,86,218,178,'url(#sky)')+P('M786 264V210Q880 170 1004 214V264Z','#7fcfae')+palm(900,120,.6,'#075b5a')}</g>`+R(892,86,8,178,t.frame)
 +R(90,196,520,16,t.wood)+pot(160,196,'#cfd9e6')+pot(290,196,'#e0a93c')+R(370,130,44,66,'#ff8a5c',8)+R(370,122,44,14,'#b83c3b',4)+R(430,130,44,66,'#59c7d6',8)+R(430,122,44,14,'#0a6568',4)+R(490,130,44,66,'#ffcc79',8)+R(490,122,44,14,'#b83c3b',4)
 +R(0,500,1280,26,'#8f3d33')+R(0,526,1280,194,t.wood)+rep(4,i=>R(30+i*320,552,280,150,t.wood2,8)+C(290+i*320,626,9,t.gold))
 +R(760,470,330,32,t.ink,8)+C(840,486,7,'#ff8a5c')+C(1010,486,7,'#ff8a5c')+rep(5,i=>P(`M${868+i*26} 470Q${862+i*26} 456 ${874+i*26} 446Q${886+i*26} 458 ${882+i*26} 470Z`,'#58a9de'));}
// Clay pan of fish curry; burnt=1 blackens it and adds smoke. smoke drifts with p (seconds).
function pan(x,y,burnt=0,p=0){
 return G(x,y,1,P('M-116 -40H116Q112 40 50 48H-50Q-112 40 -116 -40Z','#a4503a')+E(0,-40,118,24,'#7c352b')+E(0,-39,104,18,burnt?'#2a1a22':'#d9572f')+(burnt?E(-30,-42,34,7,'#54303a')+E(36,-38,28,6,'#54303a'):'')+P('M-52 -46Q-22 -66 14 -46L34 -58V-32L14 -42Q-22 -28 -52 -46Z',burnt?'#3f2a35':'#ffd9b0')+L('M116 -26q24 0 22 18',"#7c352b",13)
 +(burnt?rep(3,i=>L(`M${-44+i*44} -74q${-26+8*Math.sin(p*2+i)} -34 0 -64t0 -66`,'#8c93a8',17,`opacity="${.42-.06*i}"`)):''));}
function church(t){
 return sky(t,[200,100])+cloud(360,150,.9)+cloud(1080,110,.8)+palm(80,200,.9,'#075b5a')+palm(1210,180,.9,'#0a706b')+P('M0 480Q300 410 640 450T1280 440V590H0Z','#7fcfae')
 +R(430,250,420,300,'#fffdf4')+P('M410 262L640 110L870 262Z','#fffdf4')+L('M410 262L640 110L870 262','#174a8c',14)+R(360,210,86,340,'#fff4dc')+R(834,210,86,340,'#fff4dc')+P('M350 214L403 130L456 214Z','#e4633f')+P('M824 214L877 130L930 214Z','#e4633f')
 +L('M640 104V34M614 58H666','#174a8c',11)+C(640,212,34,'#58a9de')+C(640,212,34,'none','stroke="#174a8c" stroke-width="8"')+L('M640 180V244M608 212H672','#174a8c',5)
 +P('M582 550V400Q640 320 698 400V550Z','#0a6568')+L('M640 366V550','#0f8583',6)+rep(2,i=>P(`M${476+i*262} 430V350Q${501+i*262} 312 ${526+i*262} 350V430Z`,'#58a9de'))+R(386,280,34,60,'#58a9de',16)+R(860,280,34,60,'#58a9de',16)
 +R(560,548,160,16,'#d9d3dc')+R(536,562,208,16,'#c4bfd0')+R(0,574,1280,146,'#eebd8f')+P('M0 574H1280V592Q640 612 0 592Z','#d99e72');}
const tower=(x,y,w,h,c,g)=>R(x,y,w,h,c)+rep(Math.floor(h/34),j=>rep(Math.floor(w/26),i=>R(x+9+i*26,y+12+j*34,13,18,g,2,`opacity="${(i*3+j*5)%4?.75:.3}"`)));
const kuwaitTowers=(x,y,k,c)=>G(x,y,k,P('M-9 0L-4 -330H4L9 0Z',c)+C(0,-140,46,'#4fc3cf')+C(0,-232,25,'#4fc3cf')+E(0,-128,46,14,'#2ea4bd')+P('M88 0L93 -260H99L104 0Z',c)+C(96,-120,34,'#4fc3cf'));
const acUnit=(x,y,k,a=0)=>G(x,y,k,R(-96,-140,192,140,'#f4f7fa',10)+R(-96,-22,192,22,'#c3d1dc',6)+C(-22,-78,52,'#c3d1dc')+C(-22,-78,43,'#33506e')+`<g transform="rotate(${a} -22 -78)">${rep(4,i=>P('M-22 -78Q0 -100 -14 -120Q-36 -116 -22 -78Z','#8fb0c8',`transform="rotate(${i*90} -22 -78)"`))}</g>`+rep(4,i=>R(48,-120+i*20,34,8,'#9fb6c2',3)));
function roof(t){
 return R(0,0,1280,720,'url(#sky)')+C(1030,110,60,'#fff3c4')+C(1030,110,92,'#fff3c4','opacity=".3"')
 +kuwaitTowers(900,480,1,'#dfeaf2')+tower(30,250,130,240,'#9ac6de','#e6f6ff')+tower(180,320,110,170,'#7fb3d2','#e6f6ff')+tower(520,290,120,200,'#9ac6de','#e6f6ff')+tower(1100,270,150,220,'#7fb3d2','#e6f6ff')
 +R(0,462,1280,60,'#e9cfae')+R(0,452,1280,16,'#fff4dc')+R(0,520,1280,200,'#d9b48c')+acUnit(760,600,1.05)+acUnit(1010,600,1.05)+acUnit(1230,590,.9)+L('M860 590Q900 640 960 592','#8f3d33',10);}
function kuwaitStreet(t){
 return R(0,0,1280,720,'url(#sky)')+C(170,110,48,'#fff3c4')+kuwaitTowers(1040,470,.92,'#dfeaf2')+tower(0,190,170,330,'#e9cfae','#58a9de')+tower(190,250,150,270,'#d9b48c','#58a9de')+tower(380,300,130,220,'#e9cfae','#58a9de')
 +tower(560,120,300,400,'#fff4dc','#58a9de')+R(660,410,100,110,'#0a6568',4)+R(640,396,140,18,'#d9775a')
 +R(0,518,1280,26,'#fff4dc')+R(0,542,1280,178,'#5c6d86')+R(0,542,1280,8,'#46566e')+rep(6,i=>R(40+i*230,628,120,13,'#fff3c4',4));}
const taxi=()=>P('M-190 0V-62Q-188 -84 -150 -86L-104 -142Q-96 -152 -78 -152H70Q86 -152 96 -142L140 -88L196 -76Q214 -70 214 -46V0Z','#ffb53e')+P('M-126 -88L-92 -132Q-88 -136 -80 -136H-16V-88ZM0 -136H66Q74 -136 80 -130L114 -88H0Z','#bfe9ff')+R(-190,-40,404,12,'#fffdf4')+R(-40,-172,70,20,t0.ink,5)+wheelBig(-110)+wheelBig(130)+C(206,-54,9,'#fff3c4');
const t0=DAY;
const suitcase=(x,y,k=1)=>G(x,y,k,L('M-24 -128V-172H24V-128',t0.ink,8)+R(-56,-130,112,130,'#174a8c',12)+rep(3,i=>R(-34+i*28,-114,9,98,'#0f3568',4))+C(-36,4,9,t0.ink)+C(36,4,9,t0.ink)+R(-56,-76,112,10,'#ffcc79'));
function hall(t){
 const night=t===N;
 return R(0,0,1280,720,'url(#wall)')+R(0,560,1280,160,t.floor)+R(0,552,1280,12,t.frame,0,'opacity=".6"')
 +R(90,150,190,410,t.frame,6)+(night?R(106,166,158,394,'#ffcf74')+R(106,166,126,394,t.wood):R(106,166,158,394,'#bfe9ff')+`<clipPath id="dr"><rect x="106" y="166" width="158" height="394"/></clipPath><g clip-path="url(#dr)">${palm(190,230,.8,'#0f8583')}</g>`+R(106,470,158,90,'#eebd8f'))
 +G(520,150,1,R(-84,-60,168,130,t.wood,6)+R(-70,-46,140,102,'#fff4dc')+L('M0 -34V34M-20 -14H20','#b8653f',9))+R(476,232,88,9,t.wood)+P('M512 232Q506 214 520 198Q534 214 528 232Z','#ff7f3c')+C(520,200,46,'url(#glow)')
 +R(780,130,300,190,t.frame,8)+rep(3,i=>rep(1,()=>R(798+i*92,150,80,150,['#ffd9b0','#bfe9ff','#cfe9cf'][i],4)+C(838+i*92,206,18,'#a9553f')+P(`M${806+i*92} 300Q${838+i*92} 214 ${870+i*92} 300Z`,['#ffb53e','#28b5a6','#e4533f'][i])))
 +R(700,440,480,130,t.wood,16)+R(720,404,440,100,t.sheet,22)+R(720,470,440,50,t.sheet2,14)+R(690,430,50,140,t.wood2,14)+R(1140,430,50,140,t.wood2,14);}
// ---- Night sets ----
function courtyard(t){
 return R(0,0,1280,720,'url(#sky)')+C(1050,110,40,t.moon)+rep(16,i=>C(40+(i*197)%1200,30+(i*83)%190,2.6,t.moon,`opacity="${.4+(i%3)*.2}"`))+P('M0 440Q200 350 440 400T900 390T1280 420V580H0Z',t.hill)+palm(1130,200,.9,t.palm)+palm(980,270,.62,t.palm)
 +R(0,250,560,340,'#2b4a86')+P('M0 130H470L620 262H0Z','#6b3a55')+rep(3,i=>L(`M0 ${164+i*32}H${508+i*36}`,'#55304c',5))+R(0,254,630,16,'#43264a',6)
 +R(330,340,120,250,'#4a2f3d',4)+R(110,330,150,130,t.ink,5)+R(120,340,130,110,'#ffcf74')+rep(3,i=>R(148+i*30,340,6,110,t.ink))+C(185,395,250,'url(#glow)','style="mix-blend-mode:screen"')
 +R(520,262,24,330,'#c9d3ee')+R(0,580,1280,140,'#24346e')+P('M0 580H1280V600Q640 622 0 602Z','#1b2859')+P('M60 604H320L420 720H-60Z','#ffcf74','opacity=".12"');}

// ---- Phone insert: the family group photo. No app logo or brand is shown. ----
function chat(t){
 return R(0,0,1280,720,'url(#wall)')+G(640,360,1,R(-236,-400,472,900,t.ink,54)+R(-214,-330,428,760,'#e9f4f2',10)+R(-214,-330,428,78,'#0a6568')+C(-168,-291,24,'#ffcc79')+TXT(10,-279,'വീട്ടുകാർ',29,'#fff9ea')
 +R(-190,-226,330,300,'#ffffff',18)+`<clipPath id="ph"><rect x="-178" y="-214" width="306" height="244" rx="10"/></clipPath><g clip-path="url(#ph)"><g transform="translate(-178 -214) scale(.42) translate(-280 -60)">${church(SUN)}${G(560,560,1.02,riders(SUN,{alan:false,smile:1,brow:.6}))}</g></g>`+TXT(96,60,'10:42',17,'#7a8aa0'));}

// Sunday, two weeks later: a different day, so a different kurta. The braid, bangle and scooter keep her recognisable.
const SUN={...DAY,top:['#f0607a','#cf3f62'],topS:'#a42e52'};
const D=DAY, boards={
 family:[D,t=>hall(t)+G(960,330,.8,ammachi(t,{smile:1}))+G(610,300,.92,reena(t,{look:[6,3],lid:.16,brow:.5,smile:1,nod:3})+P('M-214 300Q-206 206 -140 200Q-92 214 -92 296L-84 620H-216Z','url(#top)'))+G(330,430,.7,alan(t,{brow:.4,smile:1,look:[6,-2],nod:0}))],
 late:[D,t=>yard(t).split('<g transform="translate(400 276)')[0]+G(300,250,.95,reena(t,{look:[7,8],lid:.1,brow:-1,mouth:-7,nod:9}))+G(620,420,.72,`<g transform="scale(-1 1)">${alan(t,{say:.8,nod:-12})}</g>`)],
 road:[D,t=>road(t)+G(820,500,1,bus())+G(330,640,1.22,riders(t))],
 school:[D,t=>school(t)+G(130,650,1.12,riders(t,{alan:false,look:[9,3],lid:.16,brow:.6,smile:1}))+G(860,470,.72,`<g transform="scale(-1 1)">${alan(t,{smile:1,brow:.7,look:[5,0],nod:0})}</g>`)],
 biju:[D,t=>kuwaitStreet(t)+G(1060,610,1,taxi())+G(270,300,.95,saji(t,{look:[8,3],lid:.3}))+G(740,300,.95,`<g transform="scale(-1 1)">${biju(t,{smile:1,brow:-.4})}</g>`)+suitcase(990,700,1.05)],
 roof:[D,t=>roof(t)+G(360,300,1,saji(t,{look:[8,6],lid:.2,brow:-.2,mouth:4,nod:8}))],
 kitchen:[D,t=>kitchen(t)+pan(925,440,1,0)+G(400,280,1,reena(t,{look:[8,8],lid:.12,brow:-.3,smile:1,nod:8}))],
 church:[SUN,t=>church(t)+G(700,650,1.08,riders(t,{alan:false,smile:1,brow:.6}))+G(230,330,.92,sister(t))],
 chat:[SUN,chat],
 ammachi:[N,t=>hall(t)+G(420,300,.95,ammachi(t,{look:[7,1],lid:.14,brow:-.3,mouth:0}))],
 courtyard:[N,t=>courtyard(t)+G(790,300,.95,reena(t,{look:[5,6],lid:.2,brow:.5,smile:1,nod:6})+armR(t))],
};
const draw=k=>{const [t,f]=boards[k];document.getElementById('s').innerHTML=defs(t)+f(t)};
