// Portraits for the album. All coordinates relative to the bridge of the nose.
const CAPTION=false, PHRASES={};
function albumArt(ink){
 const black=ink?'#122f56':'#34202a', dark=ink?'#224974':'#133f40', white=ink?'#fff7df':'#fff2ce',
 gold=ink?'#ce4936':'#efa72b', red=ink?'#c5372a':'#b62e37', skin=ink?'#ffe6bf':'#c97846',
 light=ink?'#fff5da':'#f6ab66', rose=ink?'#e86653':'#dc6440', leaf=ink?'#476f93':'#297467';
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const g=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${b}</g>`;
 const shape=(el,c,sw=0)=>`<${el} fill="${c}" stroke="${sw||ink&&c!='none'?black:'none'}" stroke-width="${sw|| (ink?2.6:0)}" stroke-linejoin="round"/>`;
 const p=(d,c,sw)=>shape('path d="'+d+'"',c,sw), e=(x,y,rx,ry,c,sw)=>shape(`ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`,c,sw);
 const line=(d,c=black,w=5)=>`<path d="${d}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" fill="none"/>`;
 const lift=b=>ink?b:`<g filter="url(#lift)">${b}</g>`;
 const hatch=(d)=>ink?p(d,'url(#hatch)'):'';
 const defs=`<defs>
 <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 0V7" stroke="${black}" stroke-width="2.4"/></pattern>
 <filter id="lift" x="-30%" y="-30%" width="170%" height="175%"><feDropShadow dx="4" dy="9" stdDeviation="5" flood-color="#301319" flood-opacity=".34"/></filter>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".43" numOctaves="3" stitchTiles="stitch"/></filter>
 <clipPath id="photo"><rect x="80" y="321" width="920" height="915"/></clipPath></defs>`;
 function bloom(x,y,s,c,n=10){
  return g(x,y,s,0,repeat(n,i=>g(0,0,1,i*360/n,e(0,-16,6,16,c)))+e(0,0,9,9,gold));
 }
 function face(kind,fun,s){
  const dad=kind=='dad', mom=kind=='mom', kid=kind=='kid', adult=!kid, hair=black;
  const shade=mom||dad?skin:light;
  let b='';
  if(!dad) b+=mom?e(83,-61,60,65,hair):kid?repeat(2,i=>g(i?97:-97,-44,1,i?12:-12,e(0,0,43,45,hair)+p('M-30 -20L28 12L36 -28L-32 13Z',red))):p('M-111 -22 Q-133 100 -160 243 L-95 242 L-75 66 L73 66 L108 190 L137 242 Q115 119 109 -38Z',hair);
  b+=p('M-110 8 C-154 -211 136 -222 108 11Z',hair);
  b+=p('M-39 58L-44 137Q0 180 44 137L37 51Z',shade)+p('M-40 80L-41 121L38 97L37 66Z',ink?'url(#hatch)':'#aa5036');
  for(const side of [-1,1]){
   b+=g(0,0,side===1?'1 1':'-1 1',0,e(98,13,19,30,shade)+line('M103 7Q113 -2 105 19',rose,4)+(!dad?e(102,42,8,9,gold)+e(102,56,kid?6:12,kid?7:10,gold):''));
  }
  b+=p('M-99 -32Q-101 -115 0 -118Q104 -115 99 -26L93 29C87 81 32 111 4 112Q-22 115 -63 77Q-101 53 -99 -32Z',shade,ink?4:0);
  const edge='M-94 -48 Q-85 80 13 111 Q-96 96 -99 9Z';
  b+=ink?hatch(edge):p(edge,mom||dad?'#b4603e':'#df8751');
  b+=p(mom?'M-104 0 Q-77 -22 -18 -94Q13 -54 69 -49L100 5Q135 -135 0 -138Q-135 -132 -104 0Z':
   dad?'M-102 6L-89 -74Q-65 -59 37 -89Q92 -105 96 7Q137 -115 69 -122Q14 -177 -79 -117Q-120 -89 -102 6Z':
   'M-103 -1Q-86 -60 -70 -56Q-11 -53 41 -98Q47 -68 96 -39L99 5Q146 -126 11 -145Q-116 -158 -103 -1Z',hair);
  b+=line(mom?'M-25 -99Q-58 -57 -82 -49 M-18 -110Q34 -64 70 -64':'M-81 -84Q-43 -83 10 -120 M-68 -75Q-32 -78 -10 -93',mom||dad&&s<1.2?'#b7a8a1':ink?'#7091a6':'#694044',4);
  if(!dad)b+=e(0,-43,mom?9:5,mom?9:5,red);
  for(const sign of ['1 1','-1 1']){
   const wink=mom&&fun&&sign=='1 1';
   b+=g(0,0,sign,0,line('M19 -27Q42 -43 72 -29',hair,dad?10:7)+
   (wink||(!mom&&!dad&&fun)?line('M21 6Q44 -15 68 3',hair,7):
   p('M20 3Q39 -19 69 -2Q48 13 20 3Z',white)+e(42,0,10,11,hair)+e(39,-4,3,3,white)+line('M20 3Q39 -19 71 -4',hair,5))+
   (ink?repeat(6,i=>line(`M${50+i*5} 18l-5 9`,red,2)):e(64,26,17,8,rose)));
  }
  b+=line('M-4 6L-10 24Q-5 29 6 26',ink?black:'#a44a35',4);
  if(mom)b+=e(14,24,4,4,white);
  b+=p('M-48 43Q0 55 48 41Q36 83 0 84Q-35 84 -48 43Z',black);
  b+=p(kid?'M-41 47L-13 51L-13 63L-30 60ZM12 50L40 46L29 60L12 63Z':'M-41 47Q0 56 41 45Q15 73 -28 59Z',white);
  b+=mom&&fun?p('M-20 71Q-2 57 24 68Q26 98 5 98Q-17 97 -20 71Z',rose)+line('M4 69L6 82',red,3):p('M-22 74Q-3 62 20 75Q0 88 -22 74Z',rose);
  if(dad)b+=p('M0 34C-20 24 -45 48 -62 40Q-41 64 0 45Q39 62 61 39Q48 47 22 34Q8 29 0 34Z',hair);
  return b;
 }
 function person(x,y,s,k,a,fun=true){
  const dad=k=='dad', kid=k=='kid', mom=k=='mom', cloth=dad?leaf:mom?red:dark;
  let body=p('M-42 118L-135 155Q-190 168 -200 360L-214 569H205L197 325Q186 174 141 155L40 118Q0 172 -42 118Z',cloth);
  body+=hatch('M-139 168Q-53 383 145 422L191 556H-193Z');
  if(dad)body+=p('M-45 110L0 150L-45 195L-86 133ZM45 110L0 150L45 195L86 133Z',white)+line('M0 152V450',dark,4)+repeat(4,i=>e(10,199+i*53,5,5,white));
  else {
   body+=line('M-54 122Q0 259 54 122',gold,6)+e(0,193,10,14,gold);
   body+=kid?p('M-129 152Q0 313 129 152L137 560H-137Z',white)+repeat(5,i=>bloom(0,270+i*58,.54,red)):
   lift(p('M65 128L153 157Q119 305 -147 402L-164 283Q-12 240 65 128Z',white)+line('M90 144Q57 247 -146 315',gold,21)+line('M110 151Q79 258 -144 334',gold,5));
  }
  return g(x,y,s,a,body+lift(face(k,fun,s))+(!dad&&!kid?repeat(6,i=>bloom(116+10*Math.sin(i),-69+i*17,.42,white,6)):''));
 }
 return {black,dark,white,gold,red,leaf,rose,repeat,g,p,e,line,lift,hatch,defs,bloom,person};
}


