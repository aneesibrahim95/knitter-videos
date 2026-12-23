// Two treatments of the same beat: h_08, Reena keeps looking at the phone after the call.
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`, L=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const G=(x,y,k,s,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const FACE='M-88 -50C-94 10 -84 62 -56 100C-36 126 -8 140 14 139C40 137 62 116 77 84C90 54 95 4 90 -48C84 -128 -80 -130 -88 -50Z';
const HAIRB='M-118 -40C-128 -150 -60 -176 6 -174C82 -172 124 -122 114 -34C116 20 108 70 78 112C60 136 40 150 10 156C-40 160 -80 146 -100 118C-120 70 -112 10 -118 -40Z';
const HAIRF='M-98 40C-116 -30 -112 -160 10 -160C110 -160 118 -60 100 30C98 -30 84 -84 30 -116C-6 -78 -74 -60 -84 -14C-88 6 -90 24 -98 40Z';
const BRAID=[...Array(8)].map((_,i)=>[ -96+i*5-(i>4?(i-4)*6:0), 116+i*47, 34-i*1.7]);
function face(s){ // s: colours
  const lid=(x,w,d)=>P(`M${x-w} 8Q${x} -16 ${x+w} 8Q${x} 32 ${x-w} 8Z`,'#fff4e2')+`<ellipse cx="${x+d}" cy="19" rx="${w*.42}" ry="9" fill="${s.ink}"/>`+P(`M${x-w-1} 9Q${x} -26 ${x+w+1} 9Q${x+w*.4} 17 ${x} 16Q${x-w*.5} 16 ${x-w-1} 9Z`,s.lid)+L(`M${x-w-3} 9Q${x-w*.3} 18 ${x+w*.3} 16T${x+w+3} 8`,s.ink,6)+L(`M${x-w+5} 21Q${x} 30 ${x+w-6} 19`,s.crease,2.5)+L(`M${x-w-2} 9l-7 5`,s.ink,4)+L(`M${x-w+2} -7Q${x} -25 ${x+w-2} -8`,s.crease,3);
  return lid(-34,26,5)+lid(50,21,3)
   +P('M-68 -26Q-44 -48 -8 -52Q-10 -44 -14 -43Q-44 -40 -66 -20Z',s.brow)+P('M27 -52Q56 -50 77 -26L75 -20Q54 -40 32 -43Q28 -46 27 -52Z',s.brow)
   +P('M16 -8C22 18 34 38 31 48C26 58 8 58 0 50C12 52 22 50 22 44C20 30 14 12 16 -8Z',s.nose)
   +L('M4 51q6 4 11 2',s.crease,3)
   +P('M-16 86Q0 77 12 81Q24 76 40 85Q26 91 12 90Q-2 92 -16 86Z',s.lip1)+P('M-13 88Q12 93 37 87Q26 105 11 105Q-4 105 -13 88Z',s.lip2)+L('M-20 92Q-14 86 12 88T43 90',s.lipline,3);
}
const BODY='M-52 150C-70 196 -190 200 -232 258C-268 310 -286 470 -290 640H292C290 480 272 320 236 262C196 206 84 200 66 146Z';
const NECK='M-44 86C-42 140 -46 168 -86 196C-50 250 70 246 104 192C66 170 58 140 60 84Z';
const NECKLINE='M-90 197C-60 268 80 268 108 193';
// phone held low in front of the chest, seen from behind; four fingers wrap the near edge
function phone(s){const f=[0,1,2,3].map(i=>`<rect x="${-66}" y="${-58+i*31}" width="${[66,72,68,54][i]}" height="28" rx="14" fill="${s.skin}"/>`+L(`M${-58} ${-32+i*31}h${[46,52,48,36][i]}`,s.crease,2.5)).join('');
 return P('M-120 210C-128 120 -110 20 -74 -40C-52 -64 -40 -40 -44 -8L-34 74C-30 130 -36 180 -34 220Z',s.skin)+`<rect x="-52" y="-120" width="116" height="224" rx="18" fill="${s.phone}"/><rect x="-40" y="-108" width="36" height="52" rx="12" fill="${s.phone2}"/><circle cx="-22" cy="-93" r="8" fill="${s.ink}"/><circle cx="-22" cy="-71" r="8" fill="${s.ink}"/>`+f+P('M-120 210C-128 150 -118 120 -96 100L-40 120C-32 160 -36 190 -34 220Z',s.skin);}
const defsA=`<linearGradient id="wall" x2="1" y2=".6"><stop stop-color="#c77b4e"/><stop offset=".45" stop-color="#7a4a58"/><stop offset="1" stop-color="#29284d"/></linearGradient>
<radialGradient id="lamp"><stop stop-color="#ffdf9a" stop-opacity=".95"/><stop offset=".3" stop-color="#ffb765" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a4a" stop-opacity="0"/></radialGradient>
<radialGradient id="cool"><stop stop-color="#d5f1ff" stop-opacity=".95"/><stop offset=".45" stop-color="#7fc4ec" stop-opacity=".45"/><stop offset="1" stop-color="#6bb0e0" stop-opacity="0"/></radialGradient>
<linearGradient id="skin" x1="0" x2="1"><stop stop-color="#eda06d"/><stop offset=".55" stop-color="#cf7f56"/><stop offset="1" stop-color="#985348"/></linearGradient>
<linearGradient id="top" x2="1" y2=".5"><stop stop-color="#c94f45"/><stop offset=".6" stop-color="#93324a"/><stop offset="1" stop-color="#4f2348"/></linearGradient>
<linearGradient id="hair" x2="1"><stop stop-color="#6b3a35"/><stop offset=".35" stop-color="#35202f"/><stop offset="1" stop-color="#1d1730"/></linearGradient>
<filter id="b6"><feGaussianBlur stdDeviation="6"/></filter><filter id="b14"><feGaussianBlur stdDeviation="14"/></filter><filter id="b30"><feGaussianBlur stdDeviation="30"/></filter><filter id="b4"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="paint" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".018 .03" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
<filter id="canvas"><feTurbulence type="fractalNoise" baseFrequency=".5 .9" numOctaves="2" seed="8"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  .9 0 0 0 -.28"/></filter>
<filter id="dabs"><feTurbulence type="fractalNoise" baseFrequency=".006 .022" numOctaves="4" seed="21"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .8  0 0 0 0 .6  1.6 0 0 0 -.72"/></filter>
<clipPath id="cf"><path d="${FACE}"/></clipPath><clipPath id="cb"><path d="${BODY}"/></clipPath><clipPath id="cn"><path d="${NECK}"/></clipPath>
<radialGradient id="vig" r=".75"><stop offset=".55" stop-color="#0d0a22" stop-opacity="0"/><stop offset="1" stop-color="#0d0a22" stop-opacity=".62"/></radialGradient>`;
function A(){
 const s={ink:'#2a1524',lid:'#d58a62',crease:'#9a4f45',brow:'#33202a',nose:'#a85a48',lip1:'#9c3a44',lip2:'#c25a56',lipline:'#6d2436',skin:'url(#skin)',phone:'#1d2140',phone2:'#343a66'};
 const room=`<rect width="1920" height="1080" fill="url(#wall)"/><rect width="1920" height="1080" filter="url(#dabs)" opacity=".16"/>
 <g filter="url(#b4)"><rect x="1330" y="90" width="420" height="500" fill="#4a3140"/><rect x="1352" y="112" width="376" height="456" fill="#16224a"/><circle cx="1610" cy="230" r="46" fill="#f5e3b4"/><circle cx="1610" cy="230" r="150" fill="url(#lamp)" opacity=".5"/>${P('M1352 568V430Q1450 380 1540 440T1728 400V568Z','#0f1836')}${[1446,1540,1634].map(x=>`<rect x="${x}" y="112" width="12" height="456" fill="#4a3140"/>`).join('')}<rect x="1310" y="582" width="460" height="24" fill="#5b3b45"/></g>
 <g filter="url(#b6)">${P('M0 760Q500 700 1920 790V1080H0Z','#5d3a5c')}<rect x="90" y="690" width="310" height="390" fill="#6b3d38"/><rect x="120" y="740" width="250" height="110" rx="6" fill="#7d4a3e"/><circle cx="245" cy="795" r="9" fill="#e9b04a"/></g>
 <g filter="url(#b4)"><rect x="236" y="520" width="16" height="150" fill="#5a3324"/>${P('M160 520L200 350H290L330 520Z','#ffe0a0')}<rect x="120" y="668" width="250" height="26" rx="6" fill="#4b2a2c"/></g><circle cx="245" cy="450" r="640" fill="url(#lamp)"/>`;
 const hair=P(HAIRB,'url(#hair)');
 const braid=BRAID.map(([x,y,r],i)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="33" transform="rotate(${i%2?18:-18} ${x} ${y})" fill="url(#hair)"/>`+L(`M${x-r*.6} ${y-14}Q${x} ${y+4} ${x+r*.6} ${y-10}`,'#8a5044',2.5,'opacity=".6"')).join('')+`<rect x="-84" y="474" width="26" height="16" rx="6" fill="#e9b04a"/>`;
 const fig=P(BODY,'url(#top)')+`<g clip-path="url(#cb)">${P('M-290 640C-280 420 -262 320 -222 262L-150 226C-210 330 -210 480 -214 640Z','#ff9a62','filter="url(#b14)" opacity=".55"')}${P('M60 260C110 380 90 520 120 640H292V240Z','#2d1a45','filter="url(#b30)" opacity=".6"')}${L('M-150 330Q-120 450 -140 640M150 330Q120 450 150 640M-40 420Q-20 520 -40 640','#5c203e',9,'filter="url(#b6)" opacity=".7"')}${[...Array(26)].map((_,i)=>`<circle cx="${-240+(i*97)%480}" cy="${300+(i*61)%330}" r="5" fill="#ffc98c" opacity=".55"/>`).join('')}</g>`
  +P(NECK,'url(#skin)')+`<g clip-path="url(#cn)">${P('M-60 80C-20 170 60 160 80 90V60H-60Z','#7a3b3c','filter="url(#b14)" opacity=".85"')}</g>`+L(NECKLINE,'#f0b45c',9)+L('M-72 180Q12 262 88 180','#ffd98a',3.5)+`<path d="M4 214h12v34h-12z" fill="#ffd98a"/>`;
 const head=P(FACE,'url(#skin)')+`<g clip-path="url(#cf)">
  ${P('M20 -130H110V150H40C86 90 70 -20 20 -130Z','#7c3f49','filter="url(#b14)" opacity=".62"')}
  ${P('M-100 -130H100V-74Q0 -40 -100 -30Z','#7a3f42','filter="url(#b14)" opacity=".5"')}
  <ellipse cx="-48" cy="50" rx="30" ry="18" fill="#e8604c" filter="url(#b14)" opacity=".8"/><ellipse cx="62" cy="50" rx="22" ry="16" fill="#c44c50" filter="url(#b14)" opacity=".7"/>
  <ellipse cx="14" cy="96" rx="44" ry="26" fill="#ffd0b0" filter="url(#b14)" opacity=".3"/>
  ${L('M-88 -40C-94 10 -84 62 -56 100','#ffd79a',12,'filter="url(#b6)" opacity=".95"')}</g>`+face(s)
  +L('M-30 24Q-34 30 -48 28','#8b4642',3,'opacity=".5"')+P('M-10 97Q11 103 32 96Q22 101 11 101Z','#f0a49a','opacity=".7"')+L('M13 0C17 18 25 32 25 42','#ffcf9c',5,'filter="url(#b4)" opacity=".8"')
  +P(HAIRF,'url(#hair)')+L('M-94 10C-108 -50 -92 -134 -10 -152M-88 -30C-70 -80 -20 -90 14 -128','#b06a4a',4,'opacity=".65"')+L('M-78 -18Q-104 60 -86 118M92 10Q104 60 88 104','#35202f',5)+`<circle cx="-92" cy="62" r="8" fill="#ffd98a"/>`;
 const F=hair+fig+`<g transform="rotate(5 0 120) translate(0 6)">${head}</g>`+braid;
 return `<defs>${defsA}</defs>${room}<g filter="url(#paint)">${G(960,410,1.36,F)}</g>
 <circle cx="1010" cy="830" r="300" fill="url(#cool)" opacity=".4"/><g filter="url(#paint)">${G(1010,850,1.32,phone(s),7)}</g>
 <rect width="1920" height="1080" fill="url(#vig)"/><rect width="1920" height="1080" filter="url(#canvas)" opacity=".13"/>`;
}
const I='#24305e',M='#f2a33a',R='#e0563f',C='#fbf0d9';
const defsB=`<pattern id="dot" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="5.5" cy="5.5" r="3" fill="${I}"/></pattern>
<pattern id="dotr" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(62)"><circle cx="6" cy="6" r="3.1" fill="${R}"/></pattern>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .98  0 0 0 0 .94  0 0 0 0 .85  2.6 0 0 0 -1.5"/></filter>
<filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
<clipPath id="cf2"><path d="${FACE}"/></clipPath><clipPath id="cb2"><path d="${BODY}"/></clipPath><clipPath id="cn2"><path d="${NECK}"/></clipPath>`;
function B(){
 const K='#f6bd84';
 const s={ink:I,lid:'#eda56c',crease:R,brow:I,nose:R,lip1:'#b93a3f',lip2:R,lipline:I,skin:K,phone:I,phone2:'#3d4b85'};
 const room=`<rect width="1920" height="1080" fill="${C}"/><rect width="1920" height="1080" fill="${M}" opacity=".9"/><rect y="800" width="1920" height="280" fill="${R}"/>
 ${P("M1236 150L860 800H1700L1344 150Z",C)}${L("M1290 0V100",I,8)}${P("M1210 160Q1220 92 1290 92T1370 160Z",I)}
 ${P('M150 150H560V640H150Z',I)}${P('M174 174H536V616H174Z','#35457f')}<circle cx="300" cy="290" r="46" fill="${C}"/>${P('M174 616V500Q280 440 380 510T536 480V616Z',I)}${[262,350,438].map(x=>`<rect x="${x}" y="174" width="12" height="442" fill="${I}"/>`).join('')}
 <rect x="110" y="640" width="490" height="26" fill="${I}"/>
 ${P('M1500 700Q1700 650 1880 716Q1896 830 1840 850H1520Q1480 780 1500 700Z',C)}${P('M1500 700Q1700 650 1880 716Q1896 830 1840 850H1700Q1800 760 1500 700Z','url(#dot)','opacity=".55"')}
 ${P('M0 880Q700 820 1920 900V1080H0Z','#c94433')}${[...Array(22)].map((_,i)=>`<path d="M${i*92} 1080L${i*92+44} 940L${i*92+88} 1080Z" fill="${M}" opacity=".55"/>`).join('')}`;
 const braid=BRAID.map(([x,y,r],i)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="33" transform="rotate(${i%2?18:-18} ${x} ${y})" fill="${I}"/>`+L(`M${x-r*.6} ${y-14}Q${x} ${y+4} ${x+r*.6} ${y-10}`,'#6f80bd',4)).join('')+`<rect x="-84" y="474" width="26" height="16" rx="6" fill="${M}"/>`;
 const fig=P(BODY,'#2f8f86')+`<g clip-path="url(#cb2)">${P('M50 200C120 340 80 500 110 640H300V180Z','url(#dot)','opacity=".8"')}${P('M-290 640C-280 420 -262 320 -222 262L-170 232C-240 330 -236 480 -240 640Z',C,'opacity=".85"')}${[...Array(20)].map((_,i)=>G(-220+(i*113)%460,310+(i*71)%320,1,P('M0 -11L9 0L0 11L-9 0Z',C))).join('')}</g>`
  +P(NECK,K)+`<g clip-path="url(#cn2)">${P('M-60 80C-30 200 70 186 90 90V60H-60Z','url(#dotr)')}</g>`+L(NECKLINE,C,12)+L('M-72 180Q12 262 88 180',I,4)+`<path d="M4 214h12v34h-12z" fill="${I}"/>`;
 const head=P(FACE,K)+`<g clip-path="url(#cf2)">${P('M36 -130H110V150H34C96 80 84 -20 36 -130Z','url(#dotr)')}<ellipse cx="-50" cy="52" rx="26" ry="15" fill="${R}" opacity=".55"/><ellipse cx="66" cy="52" rx="18" ry="13" fill="${R}" opacity=".55"/>${P('M-60 100Q10 60 80 90V150H-60Z',C,'opacity=".0"')}</g>`+face(s)
  +P(HAIRF,I)+L('M-88 -40C-80 -96 -40 -128 0 -136M-62 -56C-40 -80 -10 -92 12 -112','#6f80bd',5)+L('M-78 -18Q-104 60 -86 118',I,6)+`<circle cx="-92" cy="62" r="9" fill="${M}"/>`;
 const F=P(HAIRB,I)+fig+`<g transform="rotate(5 0 120) translate(0 6)">${head}</g>`+braid;
 return `<defs>${defsB}</defs>${room}<g filter="url(#rough)">${G(1240,410,1.36,F)}${G(1290,850,1.32,phone(s),7)}</g><rect width="1920" height="1080" filter="url(#grain)" opacity=".5"/>`;
}
window.draw=k=>document.getElementById('s').innerHTML=({A,B})[k]();
