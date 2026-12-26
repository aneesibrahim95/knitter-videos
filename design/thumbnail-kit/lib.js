(()=>{// Shared drawing kit for the lit-scene thumbnails: soft-shaded profile heads, limbs, two-colour rim light, text.
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,s,w,x='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`,C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`,E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const G=(x,y,k,s,r=0,fx=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k*fx} ${k})">${s}</g>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const lin=(id,...s)=>`<linearGradient id="${id}" x2="0" y2="1">${s.map((c,i)=>`<stop offset="${i/(s.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const rad=(id,c,o=1,m=.45)=>`<radialGradient id="${id}"><stop stop-color="${c}" stop-opacity="${o}"/><stop offset="${m}" stop-color="${c}" stop-opacity="${o*.38}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
let uid=0;
// A shape with soft light and shadow painted inside it. s: [path, colour, blur, opacity]
const paint=(d,f,s=[])=>{const i='c'+(++uid);return `<clipPath id="${i}"><path d="${d}"/></clipPath>`+P(d,f)+`<g clip-path="url(#${i})">${s.map(([q,c,b,o=1])=>`<path d="${q}" fill="${c}" opacity="${o}" filter="url(#b${b})"/>`).join('')}</g>`};
// Rim light on the side the light comes from: (dx,dy) points from the light into the figure.
const rim=(id,dx,dy,c1,c2,w=1)=>`<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feComponentTransfer in="SourceAlpha" result="h"><feFuncA type="linear" slope="2" intercept="-1"/></feComponentTransfer><feOffset in="h" dx="${dx*5*w}" dy="${dy*5*w}" result="o1"/><feComposite in="h" in2="o1" operator="out"/><feGaussianBlur stdDeviation="${8*w}" result="w"/><feFlood flood-color="${c1}" flood-opacity=".6"/><feComposite in2="w" operator="in"/><feComposite in2="h" operator="in" result="W"/><feOffset in="h" dx="${dx*1.5}" dy="${dy*1.5}" result="o2"/><feComposite in="h" in2="o2" operator="out"/><feGaussianBlur stdDeviation="1.1" result="n"/><feFlood flood-color="${c2}" flood-opacity=".95"/><feComposite in2="n" operator="in"/><feComposite in2="h" operator="in" result="N"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="W"/><feMergeNode in="N"/></feMerge></filter>`;
const limb=(x1,y1,r1,x2,y2,r2)=>{const a=Math.atan2(y2-y1,x2-x1),d=Math.hypot(x2-x1,y2-y1),b=Math.acos((r1-r2)/d),p=(x,y,r,t)=>`${(x+r*Math.cos(t)).toFixed(1)} ${(y+r*Math.sin(t)).toFixed(1)}`;return `M${p(x1,y1,r1,a+b)}A${r1} ${r1} 0 1 1 ${p(x1,y1,r1,a-b)}L${p(x2,y2,r2,a-b)}A${r2} ${r2} 0 0 1 ${p(x2,y2,r2,a+b)}Z`};
const BASE=()=>`<defs>${[1,2,4,7,12,20,34,60].map(n=>`<filter id="b${n}" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="${n}"/></filter>`).join('')}
${lin('gold','#fff3cf','#ffd27a','#ee9d3c')}
<radialGradient id="vg" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#02030a" stop-opacity="0"/><stop offset="1" stop-color="#02030a" stop-opacity=".68"/></radialGradient>
<filter id="gn" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  .5 0 0 0 -.2"/></filter>
<filter id="ts" x="-10%" y="-30%" width="120%" height="180%"><feGaussianBlur in="SourceAlpha" stdDeviation="8" result="b"/><feFlood flood-color="#02030a" flood-opacity=".95"/><feComposite in2="b" operator="in" result="s"/><feOffset in="SourceAlpha" dy="4" result="q"/><feGaussianBlur in="q" stdDeviation="1.5" result="q2"/><feFlood flood-color="#02030a"/><feComposite in2="q2" operator="in" result="t"/><feMerge><feMergeNode in="s"/><feMergeNode in="s"/><feMergeNode in="t"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
const GRADE=()=>R(0,0,1280,720,'url(#vg)')+R(0,0,1280,720,'#000',0,'filter="url(#gn)" opacity=".06"');
const fit=(s,w,m=400)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px AK';return Math.min(m,100*w/c.measureText(s).width)};
const T=(x,y,s,q,f='#fff',a='start',e='filter="url(#ts)"')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="AK, LT" font-weight="800" font-size="${q}" fill="${f}" ${e}>${s}</text>`;
// ---- heads, facing right, about 330 tall, neck joint near (120,300)
const FW='M168 40C204 58 217 92 216 128C215 138 212 144 214 151C221 168 235 186 244 198C249 206 246 214 236 216C228 217 222 217 219 221C218 227 221 232 224 236C233 238 239 243 238 248C234 252 229 252 226 253C232 255 236 260 233 266C230 272 222 273 220 278C219 285 228 291 226 302C223 315 207 321 190 318C168 313 146 302 130 290L128 400L40 420L52 250L60 90Z';
const FM='M166 40C202 56 214 86 214 122C218 128 219 138 215 147C224 166 240 184 250 199C255 208 250 217 239 219C230 220 223 221 220 226C219 232 222 237 225 241C234 243 239 248 238 253C234 257 229 257 226 258C232 261 236 266 233 272C230 278 223 280 222 285C222 292 234 300 231 313C227 328 208 334 188 331C162 325 142 312 128 296L132 400L34 420L48 250L60 90Z';
// Painted face. o: skin, shade, cool (front light), warm (back light), man, old, tear, mouth
const face=o=>{const F=o.man?FM:FW,sk=o.skin,sh=o.shade,lip=o.lip||'#8c3440';
 return paint(F,sk,[
  ['M20 60L130 60Q150 180 128 250Q150 300 200 326L190 430H0Z',sh,20,.75],            // back of the cheek and neck fall into shade
  ['M112 282Q150 312 200 322L176 440H20V300Z',sh,12,.95],                                // under the jaw
  ['M176 40L230 40V340H196Q214 300 212 270Q190 250 200 214Q196 170 200 130Z',o.front,12,o.fo??.75],
  ['M205 176Q226 184 244 200L236 216Q216 212 206 200Z',o.front,4,o.no??.6],
  ['M176 140Q196 132 212 144Q206 172 184 176Q168 166 176 140Z',sh,7,.75],            // eye socket
  ['M150 214Q182 200 200 222Q196 250 168 252Q146 240 150 214Z',o.blush||'#d8573f',12,.38],
  ['M206 214Q222 212 238 217Q226 226 214 224Z',sh,4,.8],
  ['M204 262Q222 270 234 268Q222 282 208 280Z',sh,4,.6],...(o.old?[['M176 186Q190 222 212 238Q200 246 186 236Q170 210 176 186Z',sh,4,.55]]:[])])};
// Tired, half-lowered eye that still looks at something; brow raised at its inner (front) end = worry, not anger.
const eyeDown=(o={})=>{const i='y'+(++uid);return `<clipPath id="${i}"><path d="M177 163Q192 150 211 158Q212 166 207 171Q191 176 177 163Z"/></clipPath>`+P('M177 163Q192 150 211 158Q212 166 207 171Q191 176 177 163Z','#e9e2e4')+`<g clip-path="url(#${i})">${E(204+(o.lx||0),165+(o.ly||0),7.5,10,'#1a0d10')+C(207+(o.lx||0),162,2,'#fff')+P('M170 150H216V160Q192 153 172 166Z','#120a12','opacity=".45"')}</g>`
 +(o.low?P('M170 163Q190 140 214 155L213 164Q194 160 177 169Z',o.low)+L('M176 158Q194 148 212 156','#4a1f22',2.2,'opacity=".5"')+`<g transform="translate(0 5)">`:'<g>')+P(o.man?'M173 164Q191 146 213 157L212 161Q192 153 176 166Z':'M168 164Q190 143 214 156L220 154L213 162Q192 152 176 167L166 169Z','#140910')+'</g>'+L('M178 172Q192 180 206 174','#4a1f22',2.2,'opacity=".6"')+L('M176 153Q192 140 211 149','#4a1f22',2.4,'opacity=".6"')
 +`<g transform="rotate(${o.br||0} 186 128)">`+P(o.man?'M156 136Q182 110 214 106Q220 110 217 119Q190 121 162 146Z':'M160 138Q184 116 212 111Q217 113 215 119Q190 121 163 142Z',o.brow||'#170c14')+`</g>`
 +(o.tear?L('M202 176Q209 192 207 210Q205 224 210 238','#dff3ff',2.6,'opacity=".6"')+E(209.500,239,3.4,5.6,'#f2fbff','opacity=".9"'):'')};
const lips=(c='#8c3440',c2='#b14f50')=>P('M222 236C233 238 239 243 238 248L226 253Q212 252 203 258Q208 244 222 236Z',c)+P('M203 258Q214 252 226 253C232 255 236 260 233 266Q216 270 203 258Z',c2)+L('M200 262Q210 252 230 252','#3a0f1a',3);
const ear=(x,y,s,sh)=>paint(`M${x-18} ${y-22}Q${x-10} ${y-42} ${x+10} ${y-34}Q${x+22} ${y-22} ${x+14} ${y+2}Q${x+8} ${y+26} ${x-4} ${y+28}Q${x-14} ${y+22} ${x-18} ${y-22}Z`,s,[[`M${x-8} ${y-24}Q${x+6} ${y-30} ${x+8} ${y-12}Q${x+2} ${y+10} ${x-4} ${y+14}Z`,sh,2,.7]]);
const strands=(n,f,c,w=2.5,o=.5)=>rep(n,i=>L(f(i/(n-1)),c,w,`opacity="${o}"`));

const smirk=(c='#5a1c2c',open=0)=>open?P('M222 236C233 238 239 243 236 247L224 251Q210 250 198 242Q206 262 222 268Q232 270 233 262Q230 256 224 253L236 247Z',c)+P('M200 244Q212 251 226 251L222 258Q208 256 200 244Z','#f4e6dc'):P('M222 236C233 238 239 243 238 248L226 253Q210 254 196 242Q208 242 222 236Z',c)+P('M200 246Q214 254 226 253C232 255 236 260 233 266Q212 270 200 246Z',c)+L('M194 238Q206 252 230 252','#1c0810',3.5);
const stache=c=>paint('M222 224C232 230 240 240 236 246C222 240 208 246 192 258C186 250 194 234 208 226Q216 221 222 224Z',c,[['M200 232Q216 224 230 236L222 238Q208 236 196 248Z','#fff',2,.35]]);

// The video's own character, unchanged in shape and colour, lit by the scene. washes: [gradient id, blend mode, opacity], clipped to the figure.
const lit=(s,rimId,washes=[])=>{const i='m'+(++uid);return `<mask id="${i}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1700" height="1200"><g filter="url(#white)">${s}</g></mask><g style="isolation:isolate"><g filter="url(#${rimId})">${s}</g>${washes.map(([g,m,o=1])=>`<g mask="url(#${i})" style="mix-blend-mode:${m}">${R(-200,-200,1700,1200,`url(#${g})`,0,`opacity="${o}"`)}</g>`).join('')}</g>`};
const pt=(id,cx,cy,r,...st)=>`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${r}">${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const ln=(id,x1,y1,x2,y2,...st)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const WHITE='<filter id="white" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter>';
window.K={P,L,R,C,E,G,rep,lin,rad,rim,paint,BASE,GRADE,fit,T,lit,pt,ln,WHITE};})();