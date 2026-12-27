// general-22 cast: Vivek, Neethu, Joby, Vivek's father, Shahana and Neethu's sister. Faces are look v2 (face4 in pravasi-04/art/cast.js).
// Same coordinates as before: chin at y 118, adult feet at y 1150.
const CAST22={skin:'#d98f66',skinS:'#a95c45',sskin:'#bd7850',sskinS:'#874632',top:['#f0647e','#cf4264'],topS:'#a02c4e',trim:'#ffe3ea',shirt:['#f6b73c','#e2962a'],shirtS:'#b56c1c',collar:'#ffe9bd'};
// Rain-washed Thrissur: mint and cream by day, violet-blue at night, amber wherever somebody is listening.
const D22={...DAY,...CAST22,wall:['#d9f0ea','#b5dcd6'],floor:'#c58a68',frame:'#7a4a3a'}, N22={...N,...CAST22,wall:['#3a3f7d','#252a5c'],floor:'#1b1f47',frame:'#151838',sky:['#171c4a','#4a4f96']};
const E22={...D22,wall:['#ffd9a8','#f3a978'],floor:'#8f5a4c',sky:['#5b4a9c','#ff9f6b'],glow:.5,lamp:'#ffd27a'};
const BODY22='M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z', SIDE22='M70 152Q194 176 206 296V640H126Q156 330 70 152Z';
const neck22=c=>P('M-44 70H58V166Q8 218 -52 166Z',c);

// ---- Vivek, 28: thin black glasses, side-swept hair, light stubble, ochre shirt ----
function vivHead(t,o={}){const s=t.sskin,ss=t.sskinS,h='#1b1a2e',f='#20233f';
 return `${HEAD4(o.nod??4)}${face4({...t,hair:h},{sk:s,ss,look:o.look||[5,3],lid:o.lid??.18,brow:o.brow??-.4,mouth:o.mouth??-3,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M-88 28Q-116 -52 -88 -104Q-44 -164 36 -152Q92 -146 112 -98Q118 -72 104 -48Q86 -92 44 -98Q22 -70 -26 -62Q-48 -46 -54 -14L-58 22Z',h)+P('M-30 -140Q20 -178 84 -150Q116 -132 112 -98Q70 -126 10 -112Z',h)
 +L('M-70 -84Q-44 -124 6 -130M-20 -92Q30 -100 60 -120',t.hairH,7)
 +rep(2,i=>`<rect x="${[4,60][i]}" y="${-17}" width="${[52,42][i]}" height="42" rx="12" fill="#fff" fill-opacity=".12" stroke="${f}" stroke-width="5"/>`)+L('M56 -2H60M4 -2L-58 6',f,5)
 +ear(s,ss)+tears4(o.cry||0,o.fall)+`</g>`;}
function vivek(t,o={}){return P(BODY22,'url(#shirt)')+P(SIDE22,t.shirtS,'opacity=".8"')+neck22(t.sskinS)+P('M-86 154L-46 138Q6 214 56 138L90 154L60 238L6 208L-50 240Z',t.collar)+L('M6 210V640',t.shirtS,5)+rep(5,i=>C(6,256+i*64,5,t.collar))+R(66,330,72,70,t.shirtS,8,'opacity=".45"')+vivHead(t,o);}
const vArm=(t,S,E,W,far)=>arm(S,E,W,far?t.shirtS:t.shirt[0],far?t.sskinS:t.sskin,{cut:.7});
const vPhone22=t=>armR({...t,skin:t.sskin,skinS:t.sskinS,trim:t.collar,gold:t.ink}).replaceAll('url(#top)','url(#shirt)');
function vivStand(t,o={}){const near=o.near||[[-186,430],[-150,590]],far=o.far||[[190,420],[170,580]],d='M-176 260Q-170 172 -72 152H70Q168 172 172 260L150 690H-150Z';
 return vArm(t,[140,238],...far,1)+L('M58 640L70 1110','#2b3252',112)+L('M-62 640L-66 1110','#3b4468',118)+shoe(66,1160,'#5b3426')+shoe(-70,1164,'#74452e')
 +P(d,'url(#shirt)')+P('M70 152Q168 172 172 260L150 690H86Q130 330 70 152Z',t.shirtS,'opacity=".8"')+neck22(t.sskinS)+P('M-86 154L-46 138Q6 214 56 138L90 154L60 238L6 208L-50 240Z',t.collar)+L('M6 210V680',t.shirtS,5)+vivHead(t,o)+(o.noNear?'':vArm(t,[-138,242],...near));}

// ---- Neethu, 27: loose shoulder-length hair with a side parting, small nose stud, rose kurti, white stole. o.coat: grey-blue winter coat ----
function neeHead(t,o={}){const s=t.skin,ss=t.skinS,h='#231a2c',H='#5a4668';
 return `${HEAD4(o.nod??5)}`+P('M-84 -60Q-140 40 -126 176Q-70 206 -30 176L-20 60Z',h)+P('M70 40Q128 60 116 160Q90 186 60 172Z',h)
 +face4({...t,hair:h},{sk:s,ss,look:o.look||[4,4],lid:o.lid??.18,brow:o.brow??-.5,mouth:o.mouth??-3,say:o.say,smile:o.smile})+tears4(o.cry||0,o.fall)
 +P('M-60 170Q-140 150 -118 0Q-116 -110 -40 -144Q40 -172 94 -116Q126 -74 114 0Q122 70 112 120Q98 60 100 -10Q92 -72 40 -106Q0 -60 -44 -44Q-66 -10 -62 40Q-56 110 -28 168Z',h)
 +L('M-92 -20Q-92 -92 -24 -122M-100 40Q-108 100 -90 150M-74 60Q-80 110 -58 156M60 -118Q94 -96 100 -48',H,6)+C(o.stud||88,26,3.5,'#ffe08a')+`</g>`;}
const kurti=(t,b)=>P(`M-204 ${b}V294Q-198 184 -72 158H64Q180 178 192 298V${b}Z`,'url(#top)')+P(`M64 158Q180 178 192 298V${b}H116Q144 336 64 158Z`,t.topS);
const coat=b=>P(`M-218 ${b}V292Q-208 176 -80 152H74Q196 176 208 300V${b}Z`,'#6f86ad')+P(`M74 152Q196 176 208 300V${b}H124Q152 336 74 152Z`,'#4c608a')+L(`M6 230V${b}`,'#3c4d72',6)+rep(4,i=>C(-20,300+i*80,8,'#2c3957'));
function neethu(t,o={}){return (o.coat?coat(640):kurti(t,640)+rep(9,i=>C(-150+(i*73)%310,330+(i*59)%280,6,t.trim,'opacity=".7"')))+P('M-42 70H54V158Q6 214 -52 158Z',t.skinS)
 +(o.coat?P('M-84 128Q0 196 84 124L98 176Q6 256 -100 186Z','#e8b04a')+P('M40 180L104 172L96 380L40 372Z','#d99a30'):P('M-100 172Q-60 142 -46 150Q0 250 60 148L96 166Q70 260 6 268Q-30 268 -44 246L-60 640H-160Z','#fff8f4')+L('M-88 214L-100 636','#e6cfd6',6))+neeHead(t,o);}
const nArm22=(t,S,E,W,far,coatOn)=>arm(S,E,W,coatOn?(far?'#4c608a':'#6f86ad'):far?t.topS:t.top[0],far?t.skinS:t.skin,{ws:72,wf:44,h:27,cut:coatOn?1:.75});
const nPhone22=(t,c)=>armR(t).replaceAll('url(#top)',c?'#6f86ad':'url(#top)');

// ---- Joby, 29: broad, round face, very short hair, full moustache with a small chin beard, sky-blue and white football jersey ----
function jobHead(t,o={}){const s='#a9643f',ss='#74402a',h='#1b1a2e';
 return `${HEAD4(o.nod??3)}<g transform="translate(6 0) scale(1.07 1)">${face4({...t,hair:h},{sk:s,ss,look:o.look||[6,2],lid:o.lid??.14,brow:o.brow??0,mouth:o.mouth??0,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M28 66Q42 50 59 55Q76 50 92 66Q74 68 60 65Q46 68 28 66Z',h)+P('M34 96Q58 88 82 95Q80 122 52 122Q36 118 34 96Z',h)
 +P('M-88 22Q-104 -52 -84 -96Q-42 -146 30 -138Q92 -130 102 -62Q70 -98 14 -98Q-32 -90 -50 -52L-58 16Z',h)+L('M-70 -74Q-44 -112 8 -118',t.hairH,7)+ear(s,ss)+tears4(o.cry||0,o.fall)+`</g></g>`;}
function joby(t,o={}){const d='M-232 640V292Q-222 172 -76 150H76Q214 174 226 300V640Z';
 return P(d,'#f7fbff')+`<clipPath id="jj"><path d="${d}"/></clipPath><g clip-path="url(#jj)">${rep(6,i=>R(-222+i*80,140,40,500,'#58b4e6'))}${P('M76 150Q214 174 226 300V640H140Q170 330 76 150Z','#1d3f6e','opacity=".28"')}</g>`+neck22('#74402a')+L('M-66 152Q6 240 70 150','#1d3f6e',15)+TXT(-70,330,'10',64,'#1d3f6e')+jobHead(t,o);}
const jArm22=(t,S,E,W,far)=>arm(S,E,W,far?'#4a93c4':'#58b4e6',far?'#74402a':'#a9643f',{ws:88,wf:56,h:32,cut:.6});

function jobStand(t,o={}){const d='M-196 260Q-188 172 -76 150H76Q186 172 194 260L166 690H-166Z',c=(a,b,e,f)=>jArm22(t,a,b,e,f);
 return c([150,240],...(o.far||[[200,420],[180,590]]),1)+L('M62 640L76 1110','#22315a',122)+L('M-66 640L-72 1110','#2c4074',128)+shoe(72,1160,'#e6ebf5')+shoe(-76,1164,'#ffffff')
 +P(d,'#f7fbff')+`<clipPath id="js"><path d="${d}"/></clipPath><g clip-path="url(#js)">${rep(6,i=>R(-222+i*80,140,40,560,'#58b4e6'))}${P('M76 150Q186 172 194 260L166 690H92Q140 330 76 150Z','#1d3f6e','opacity=".28"')}</g>`+neck22('#74402a')+L('M-66 152Q6 240 70 150','#1d3f6e',15)+G(-60,380,1,`<g transform="scale(${o.flip?-1:1} 1)">${TXT(0,0,'10',72,'#1d3f6e')}</g>`)+jobHead(t,o)+c([-152,244],...(o.near||[[-206,430],[-176,600]]));}

// ---- Vivek's father: thin, white hair, hollow cheeks, a brown shawl over a white vest ----
function achan22(t,o={}){const s='#b27350',ss='#7f4632',h='#e9ecf5';
 return P('M-196 640V300Q-188 188 -66 158H62Q172 186 184 306V640Z','#f7f3ea')+neck22(ss)+P('M-206 640V306Q-196 190 -92 160L-52 150Q-70 330 -40 640Z','#8a5a44')+P('M194 640V312Q184 196 100 164L64 150Q92 330 70 640Z','#6b4233')+L('M-64 168Q-80 340 -52 636','#c99a6a',7)
 +`${HEAD4(o.nod??7)}${face4({...t,brow:h},{sk:s,ss,look:o.look||[4,5],lid:o.lid??.3,brow:o.brow??-.2,mouth:o.mouth??1,man:4,plain:1,say:o.say,smile:o.smile})}`
 +P('M-50 40Q-34 74 -8 82Q-26 52 -50 40Z',ss,'opacity=".6"')+L('M22 25Q32 31 44 27M28 60Q22 70 28 80M28 -66Q50 -72 72 -66M34 -52Q52 -57 68 -52',ss,3.5,'opacity=".6"')+P('M-40 60Q-14 112 40 114Q84 106 94 78Q70 98 40 98Q0 96 -40 60Z',h,'opacity=".5"')
 +P('M-90 28Q-114 -40 -84 -100Q-40 -146 24 -138Q84 -130 96 -84Q50 -106 0 -92Q-44 -72 -54 -18L-58 24Z',h)+L('M-74 -60Q-50 -106 4 -118','#b9c1d8',6)+ear(s,ss)+`</g>`;}

// ---- Shahana: lilac headscarf, round glasses-free face. The sister: one long plait, green nightdress ----
const shahana=(t,o={})=>nazeera({...t,shawl:'#b79bea',shawlS:'#8a6cc4',shawlH:'#d9c8fa',top:['#2f8f8a','#1f6d6c'],topS:'#174f52'},{brow:-.6,look:[4,4],...o}).replaceAll('url(#top)','#2f8f8a');
function chechi(t,o={}){const s='#cf855c',ss='#9e533d',h='#1b1a2e';
 return P('M-204 640V294Q-198 184 -72 158H64Q180 178 192 298V640Z','#7fbf8a')+P('M64 158Q180 178 192 298V640H116Q144 336 64 158Z','#4f8f62')+rep(12,i=>C(-160+(i*67)%330,290+(i*53)%320,7,'#e9f7d8','opacity=".8"'))+P('M-42 70H54V158Q6 214 -52 158Z',ss)+L('M-58 158Q6 236 62 156','#e9f7d8',10)
 +`${HEAD4(o.nod??8)}`+face4({...t,hair:h},{sk:s,ss,look:o.look||[4,6],lid:o.lid??.3,brow:o.brow??-.8,mouth:o.mouth??-2,say:o.say,smile:o.smile})
 +P('M-88 44Q-126 -60 -76 -118Q-20 -160 46 -144Q108 -126 108 -46Q92 -88 44 -104Q0 -70 -46 -50Q-58 -20 -58 18Z',h)+L('M-74 -50Q-58 -108 0 -124',t.hairH,7)+ear(s,ss)+C(-65,50,6,t.gold)+rep(6,i=>E(-104-i*3,40+i*40,24-i*2,27,h)+L(`M${-116-i*3} ${32+i*40}q14 12 26 0`,t.hairH,4))+`</g>`;}
