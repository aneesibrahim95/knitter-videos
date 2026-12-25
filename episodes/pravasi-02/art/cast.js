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
