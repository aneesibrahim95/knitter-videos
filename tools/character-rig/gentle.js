// 70% Knitter, 30% new acting (31 Dec 2026). The drawings, colours, sets, bubbles and cuts are general-22's own. This file only adds acting:
//   o.face  1 = as drawn, 0 = front, -1 = turned to the other side. The features slide over the same face, and a blink hides the change of side.
//   o.tilt  px: minus looks up, plus looks down.   o.swing  px: how far the hair tips trail.   o.gulp 0..1 lifts the throat (Vivek).
// Loaded after general-22's own scenes.js, inside the same scope (see film-gentle.cjs).
const warpHead=(s,o,hair,uid)=>{const a=o.face??1,fl=a<0,A=-(1-Math.min(1,Math.abs(a)))*34,B=o.tilt||0,sw=(o.swing||0)*(fl?-1:1);if(a===1&&!B&&!sw)return s;
 const pt=(x,y,h)=>{const b=Math.max(0,1-((x-8)/110)**2)*Math.max(0,1-((y+3)/128)**2),l=h?Math.max(0,y-10)/170+Math.max(0,-y-110)/170:0;return [x+A*b+sw*l,y+B*b];};
 const path=(d,h)=>d.replace(/([A-Za-z])([^A-Za-z]*)/g,(m,c,r)=>{if(!'MLQCT'.includes(c))return m;const n=(r.match(/-?\d*\.?\d+(?:e-?\d+)?/g)||[]).map(Number);for(let i=0;i+1<n.length;i+=2){const p=pt(n[i],n[i+1],h);n[i]=+p[0].toFixed(2);n[i+1]=+p[1].toFixed(2);}return c+n.join(' ');});
 let r=s.replace(/<(path|ellipse|circle|rect)\b[^>]*>/g,e=>{const h=hair.some(c=>e.includes(c));if(e.startsWith('<path'))return e.replace(/ d="([^"]*)"/,(m,d)=>` d="${path(d,h)}"`);
  if(e.startsWith('<rect'))return e.replace(/ x="([^"]*)" y="([^"]*)" width="([^"]*)" height="([^"]*)"/,(m,x,y,w,q)=>{const p=pt(+x+w/2,+y+q/2);return ` x="${p[0]-w/2}" y="${p[1]-q/2}" width="${w}" height="${q}"`;});
  return e.replace(/ cx="([^"]*)" cy="([^"]*)"/,(m,x,y)=>{const p=pt(+x,+y,h);return ` cx="${p[0]}" cy="${p[1]}"`;});});
 r=r.replace(/f4([01])/g,`f4${uid}$1`);return fl?`<g transform="translate(12 0) scale(-1 1)">${r}</g>`:r;};
let hid=0;const nee0=neeHead,viv0=vivHead;
// the eyes stay shut while the head changes side
const shutMid=o=>o.face!==undefined&&Math.abs(o.face)<.7?{...o,lid:1}:o;
neeHead=(t,o={})=>warpHead(nee0(t,shutMid(o)),o,['#231a2c','#5a4668','#372840'],'n'+hid++);
vivHead=(t,o={})=>(o.gulp!==undefined?L(`M20 ${150-o.gulp*16}q9 7 0 14`,'#5f2c22',5,`opacity="${(.8*o.gulp).toFixed(2)}"`):'')+warpHead(viv0(t,shutMid(o)),o,['#1b1a2e','#2b2a48'],'v'+hid++);
// timing helpers
const trail=(f,u)=>{let s=0;for(let k=0;k<45;k++){const w=k/30;s-=(f(u-w)-f(u-w-1/30))*Math.exp(-3.8*w)*Math.cos(9*w);}return s;};
const turn=ks=>u=>key(u,ks);
const V70=T=>{const i=Math.max(0,(T-61.4)*30),a=VOICE[Math.floor(i)]||0,b=VOICE[Math.floor(i)+1]||0;return a+(b-a)*(i%1);};
const said=(u,sp)=>u<sp[0]||u>sp[1]?0:Math.min(1,.15+.85*V70(NOW70));
let NOW70=0;
// Hands stay the simple round Knitter hands, with a thumb and finger lines so a gesture reads.
const paw=(x,y,a,c,s,k=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">`+P('M-30 -20Q-26 -31 0 -31Q46 -35 60 -24Q70 -8 62 10Q54 27 20 29Q-14 30 -28 20Z',c)+L('M4 -22Q16 -52 38 -48',c,17)+L('M34 -11L60 -12M34 5L60 6',s,4)+'</g>';
// Only the forearm shows, rising from below the picture; h=0 hides it.
const mitN=(t,E,W,a)=>arm(E,E,W,t.top[0],t.skin,{ws:72,wf:44,h:20,cut:0})+L(`M${E}L${mixP(E,W,.32)}`,t.top[0],62,'style="stroke-linecap:butt"')+paw(W[0],W[1],a,t.skin,t.skinS,.86);
const mitV=(t,E,W,a)=>arm(E,E,W,t.shirt[0],t.sskin,{ws:82,wf:50,h:22,cut:0})+L(`M${E}L${mixP(E,W,.3)}`,t.shirt[0],72,'style="stroke-linecap:butt"')+paw(W[0],W[1],a,t.sskin,t.sskinS,1);
const mixP=(a,b,p)=>a.map((x,i)=>x+(b[i]-x)*p);
const stn=t=>platform(t,{sign:false});

// She hears the announcement: eyes, blink and turn, then her face falls and her hand finds the stole.
S22.announce=(u,d)=>{const f=turn([[.62,-1],[.98,1]]),up=key(u,[[.7,0],[1.05,-9],[1.9,-8],[2.7,5]]),h=sm(cl((u-2.05)/.6)),sw=trail(f,u)*16+1.5*Math.sin(u*1.6);
 return cam(...key(u,[[0,[560,250,1.2]],[d*.4,[470,330,1.35]],[d,[440,340,1.5]]]),stn(N22)+G(690,150,1,P('M-30 -14H0L44 -40V40L0 14H-30Z','#c3cbdc')+rep(3,i=>L(`M${62+i*20} ${-20-i*8}Q${76+i*22} 0 ${62+i*20} ${20+i*8}`,'#ffcf6e',6,`opacity="${.3+.7*Math.max(0,Math.sin(u*7-i))}"`)))
 +G(410,310,1.05,breathe(u,neethu(N22,deco({face:f(u),tilt:up,swing:sw,look:[[0,[7,6]],[.45,[7,6]],[.6,[-4,-4]],[.95,[8,-6]],[2,[8,-5]],[2.5,[7,5]]],blink:[.8,2.3,3.4],brow:[[.8,-.3],[1.1,.3],[1.8,.1],[2.5,-1.5]],mouth:[[1.6,-2],[2.4,-7]],cry:[[1.5,0],[2.6,1]],nod:[[.6,6],[1,-5],[1.9,-4],[2.8,7]]},u))+mitN(N22,mixP([-190,900],[-190,560],h),mixP([-150,760],[-46,236],h),mixP([80],[-38],h)[0]))));};
// The question. Her head comes up to him; he cannot hold her eyes and turns away.
S22.askSad=(u,d,v)=>{const q=v('d_08'),e=q[1],fv=turn([[e-.12,1],[e+.22,-1]]),ln=key(u,[[0,0],[.45,1],[e,1],[e+.6,.4]]),sw=trail(x=>key(x,[[0,0],[.45,1],[e,1],[e+.5,0]]),u)*26+1.5*Math.sin(u*1.7),sp=said(u,q);
 return duo22(u,d,v,{bg:stn,cx:480,z:[1.08,1.2],hold:.7,
 l:[neethu,390+ln*9,310,{face:1,tilt:key(u,[[0,9],[.4,-3],[e,-3],[e+.7,4]]),swing:sw,say:sp,look:[[0,[5,9]],[.3,[9,-1]],[e,[9,-1]],[e+.7,[8,2]]],blink:[.18,1.35,e+.45],brow:[[0,-1],[.4,-1.6]],mouth:-7,cry:1,nod:key(u,[[0,10],[.4,-1],[1,2],[e,-3],[e+.6,4]])}],
 r:[vivek,900,310,{face:fv(u),tilt:key(u,[[.4,6],[.9,0],[e,0],[e+.4,7]]),look:[[0,[3,9]],[.6,[3,9]],[.85,[8,1]],[e-.25,[8,1]],[e-.1,[-3,5]],[e+.25,[6,8]]],blink:[.7,e+.04],brow:-1.2,mouth:-5,nod:[[0,10],[.9,3],[e,3],[e+.4,10]]}],lines:[[0,'നിനക്ക് സങ്കടമില്ലേ വിവേകേ?','d_08',800]]});};
// The lump in his throat: turned away, he swallows with a hand at his neck, then comes back wearing a smile.
S22.throat=(u,d)=>{const s=3.12,f=turn([[s-.16,-1],[s+.18,1]]),g=Math.max(0,Math.sin(Math.PI*cl((u-1.75)/.5)))+.6*Math.max(0,Math.sin(Math.PI*cl((u-2.45)/.4))),h=key(u,[[.5,0],[1.15,1],[2.75,1],[3.3,0]]);
 return cam(...M(u,d,860,340,1.35,1.55),stn(N22)+G(880,310,1.05,flipX(breathe(u,vivek(N22,deco({face:f(u),gulp:Math.min(1,g),tilt:key(u,[[0,4],[1,9],[s-.2,8],[s+.25,-2]]),look:[[0,[6,6]],[1,[4,9]],[s-.35,[4,9]],[s-.18,[-4,2]],[s+.2,[8,1]]],blink:[1.2,s+.01,4.2],brow:[[0,-1.2],[1.9,-1.7],[s-.1,-1.4],[s+.25,-.3]],mouth:-7,smile:u>s?1:0,cry:[[.9,0],[1.8,.7],[s+.4,.35]],nod:[[0,6],[1.1,12],[s-.2,12],[s+.25,-1],[d,2]]},u))
 +mitV(N22,mixP([-190,900],[-206,520],h),mixP([-160,760],[-52,206],h),mixP([80],[-52],h)[0])))));};
// "I'm fine. Go in peace." The hand is too cheerful; when she looks down, his smile goes.
S22.saysFine=(u,d,v)=>{const a=v('d_10a'),b=v('d_10b'),e=b[1],sp=said(u,a)+said(u,b),h=key(u,[[a[0]-.1,0],[a[0]+.4,1],[a[1],1],[a[1]+.35,.3],[b[0]+.3,1],[e,1],[e+.5,0]]),w=Math.sin(u*8)*7*h,fv=turn([[e+.22,1],[e+.55,-1]]),sw=trail(x=>key(x,[[0,0],[a[1]+.2,0],[a[1]+.6,1],[e,1],[e+.5,2]]),u)*20+1.5*Math.sin(u*1.7);
 return duo22(u,d,v,{bg:stn,cx:760,z:[1.08,1.18],hold:.55,
 l:[neethu,380,310,{swing:sw,tilt:key(u,[[a[1]+.2,-2],[a[1]+.7,1],[e,1],[e+.5,9]]),look:[[0,[9,-1]],[e-.1,[9,-1]],[e+.4,[4,9]]],blink:[.9,a[1]+.35,e+.12],brow:[[0,-1.3],[a[1]+.2,-1.3],[a[1]+.6,-1.7]],mouth:-7,cry:1,nod:[[0,1],[a[1]+.6,5],[e,3],[e+.55,12]]}],
 r:[(t,o)=>vivek(t,o)+mitV(t,mixP([-150,900],[-120,560],h),mixP([-140,760],[-150,322],h).map((z,i)=>i?z:z+w),mixP([80],[-84],h)[0]+w),900,310,{face:fv(u),say:sp,tilt:key(u,[[e+.2,-2],[e+.7,8]]),look:[[0,[8,1]],[e+.1,[8,1]],[e+.2,[-3,3]],[e+.6,[5,9]]],smile:u<e+.36?1:0,blink:[1.1,a[1]+.2,e+.38],brow:[[0,.2],[e+.2,.1],[e+.6,-1.4]],mouth:-6,nod:[[0,-1],[a[0]+.3,4],[a[1],-2],[b[0]+.4,5],[e,1],[e+.7,11]]}],
 lines:[[1,FINE,'d_10a',420],[1,'നീ സമാധാനമായിട്ട് പോ.','d_10b',420]]});};
// Why he said it.
S22.whyHeSaid=(u,d)=>{const c=M(u,d,560,350,1.08,1.18),f=turn([[.3,-1],[.64,1]]);return cam(...c,stn(N22)+G(400,320,1.04,breathe(u,vivek(N22,deco({face:f(u),tilt:key(u,[[.3,8],[.7,-4],[2,-3],[2.8,6]]),look:[[.1,[6,8]],[.3,[-4,2]],[.64,[8,-3]],[1.9,[8,-3]],[2.5,[6,8]]],blink:[.47,2.2],brow:-1.3,mouth:[[.8,-3],[2.5,-7]],nod:[[.3,10],[.7,-2],[1.9,0],[2.9,10]],cry:[[.8,.2],[2.4,.7]]},u)))))
 +think(930,250,175,R(-200,-200,400,400,'#6f78b8')+G(0,20,.86,neethu(N22,{look:[4,8],swing:4*Math.sin(u*2.4),brow:-1.6,mouth:-8,cry:1,fall:(u*.45)%1,nod:12+2*Math.sin(u*5)})),(u-.7)/.4,pt(c,540,230),N22,'wy');};
// What she took from it: hope, then she turns from the window and wipes her cheek.
S22.sheHeard=(u,d)=>{const m=-sm(cl((u-d*.6)/(d*.4)))*190,k=2.75,f=turn([[k-.17,1],[k+.17,-1]]),sw=trail(f,u)*16+2.5*Math.sin(u*2.1),h=key(u,[[k+.5,0],[k+1,1],[k+1.9,1],[k+2.4,.2]]),wp=6*Math.sin(u*9)*h;
 return cam(...M(u,d,640,330,1.06,1.12),R(0,0,1280,720,'#1a2052')+train22(m,G(600,310,.8,breathe(u,neethu(N22,deco({face:f(u),swing:sw,tilt:key(u,[[0,-3],[1.4,-2],[2.3,5],[k+.3,8]]),look:[[0,[8,-1]],[1.3,[8,-1]],[2,[6,8]],[k-.25,[6,8]],[k-.12,[-4,4]],[k+.3,[5,9]]],blink:[.6,1.7,k,k+1.2],brow:[[0,-.3],[1.2,-.4],[2.1,-1.7]],smile:u<1.15?1:0,mouth:[[1.15,-1],[2.2,-8]],lid:[[1.4,.2],[2.3,.42]],cry:[[.9,.3],[2,1]],nod:[[0,0],[1.4,1],[2.3,9],[k+.3,7],[d,12]]},u))
 +(h>.02?mitN(N22,mixP([-190,800],[-200,420],h),mixP([-150,700],[-84,58],h).map((z,i)=>z+(i?wp:0)),mixP([80],[-62],h)[0]):''))))+rep(3,i=>R(424+m,210+i*70,432,7,'#9db6dc'))+R(0,570,1280,150,'#4b4676')+R(0,570,1280,12,'#ffcf6e'))
 +think(1070+m*.4,150,118,R(-200,-200,400,400,'#8c93bd')+G(0,10,.6,flipX(vivek(N22,{smile:1,look:[5,2],brow:.3,nod:3+3*Math.sin(u*3)}))),(u-.5)/.4,[760+m,250],N22,'sh');};
// The call.
S22.callsHer=(u,d)=>{const sway=3*Math.sin(u*2.3),sob=2.2*Math.max(0,Math.sin(u*7.5))*cl((u-1.2)/.6);return cam(...M(u,d,600,360,1.05,1.12),coach(N22)+G(380,300-sob,1.05,F(neethu,N22,u,{swing:sway+sob*2,tilt:key(u,[[0,2],[1.2,9]]),look:[[0,[7,4]],[1,[4,9]]],brow:-1.6,mouth:-8,lid:[[0,.28],[1.2,.45]],cry:1,nod:[[0,6],[1.3,13],[d,15]]})+breathe(u,nPhone22(N22)))+mf(960,290,140,(u-d*.55)/.4,'ch','#ffcf9a',shahana,N22,u,{nod:4,mouth:1,brow:.4}));};
const frame70=(t,q)=>{plan22(q).find(s=>s.id==='d_07').dis=0;plan22(q).find(s=>s.id==='l_02').a=99;plan22(q).find(s=>s.id==='l_01').b=91;hid=0;NOW70=61.4+t;return frame22(NOW70,q)+(t>28.7?R(0,0,1280,720,'#10143a',0,`opacity="${cl((t-28.7)/.6)}"`):'');};
