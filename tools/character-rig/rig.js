// Knitter character rig v3 (30 Dec 2026). Plain JavaScript that returns SVG, like every current episode.
// What is new against face4/arm: one head that really turns (yaw, pitch, roll), hair and cloth that lag behind the head,
// tapered two-bone arms, hands with fingers, and light that comes from a direction.
// Head units: the origin is the middle of the head, chin at about y 112, base of the neck y 175, feet about y 1150.
// Everything is a pure function of its inputs, so frames can be drawn in any order.
const RG=(()=>{
const {sin,cos,abs,min,max,PI,hypot,sqrt,exp,atan2}=Math;
const cl=(v,a=0,b=1)=>min(b,max(a,v)), mix=(a,b,p)=>Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*p):a+(b-a)*p, sm=p=>(p=cl(p))*p*(3-2*p);
const n1=v=>v.toFixed(1);
let uid=0; const id=()=>'g'+(uid++); const reset=()=>{uid=0};
// ---- timing ----
const ez={io:sm, out:p=>1-(1-cl(p))**3, in:p=>cl(p)**3, back:p=>{p=cl(p);const c=1.5;return 1+(c+1)*(p-1)**3+c*(p-1)**2;}, lin:cl};
// key(t,[[time,value,ease?],...]): the ease belongs to the move that ENDS at that key.
const key=(t,ks)=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<ks[i][0]){const a=ks[i-1],b=ks[i];return mix(a[1],b[1],(ez[b[2]]||sm)((t-a[0])/(b[0]-a[0])));}return ks.at(-1)[1];};
// drag(f,t): how far a soft thing trails behind f(t), with overshoot. Damped spring answering f's velocity.
const drag=(f,t,{hz=1.5,damp=3.6,len=1.6,dt=1/30}={})=>{let s=0;for(let k=0;k<len/dt;k++){const u=k*dt,v=f(t-u)-f(t-u-dt);s-=v*exp(-damp*u)*cos(2*PI*hz*u);}return s;};
const blink=(t,times,w=.09)=>max(0,...times.map(b=>{const d=t-b;return d<-w?0:d<0?1+d/w:d<.05?1:d<.05+w*1.6?1-(d-.05)/(w*1.6):0;}),0);
// ---- shapes ----
const poly=(p,close=1)=>'M'+p.map(a=>n1(a[0])+' '+n1(a[1])).join('L')+(close?'Z':'');
const spline=(p,close=0,k=1/6)=>{const n=p.length,g=i=>close?p[(i+n)%n]:p[cl(i,0,n-1)];let d='M'+n1(p[0][0])+' '+n1(p[0][1]);
 for(let i=0;i<(close?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${n1(b[0]+(c[0]-a[0])*k)} ${n1(b[1]+(c[1]-a[1])*k)} ${n1(c[0]-(e[0]-b[0])*k)} ${n1(c[1]-(e[1]-b[1])*k)} ${n1(c[0])} ${n1(c[1])}`;}return d+(close?'Z':'');};
const F=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`, S=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const O=(x,y,a,b,c,ex='')=>`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(max(0,a))}" ry="${n1(max(0,b))}" fill="${c}" ${ex}/>`;
const T=(x,y,k,s,r=0,kx=k)=>`<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(r)}) scale(${kx} ${k})">${s}</g>`;
// A filled shape with things drawn only inside it, and a rim of light on the side the lamp is.
const solid=(d,c,inside='',rim)=>{const i=id();return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">`+(rim?F(d,rim.c)+F(d,c,`transform="translate(${rim.x} ${rim.y||0})"`):F(d,c))+inside+(rim&&inside?'':'')+'</g>';};
const hull=cs=>{const q=[];for(const [x,y,r] of cs)for(let i=0;i<44;i++)q.push([x+r*cos(i*PI/22),y+r*sin(i*PI/22)]);q.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),h=[];
 for(const s of [q,[...q].reverse()]){const l=[];for(const p of s){while(l.length>1&&cr(l.at(-2),l.at(-1),p)<=0)l.pop();l.push(p);}l.pop();h.push(...l);}return h;};
// Tapered limb through three joints. w = widths at start, middle, end. cut = draw only this part (for sleeves).
const limbPts=(A,B,C,k=.55)=>{const o=[],P1=mix(A,B,k),P2=mix(C,B,k);for(let i=0;i<=22;i++){const t=i/22;if(t<.38)o.push(mix(A,P1,t/.38));else if(t>.62)o.push(mix(P2,C,(t-.62)/.38));else{const u=(t-.38)/.24;o.push(mix(mix(P1,B,u),mix(B,P2,u),u));}}return o;};
const limb=(A,B,C,w,{from=0,to=1,k=.55,bulge=0,cap=0}={})=>{const p=limbPts(A,B,C,k),L=[],R=[];for(let i=0;i<=22;i++){const t=i/22;if(t<from-.001||t>to+.001)continue;const a=p[max(0,i-1)],b=p[min(22,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,ww=(t<.5?mix(w[0],w[1],sm(t*2)):mix(w[1],w[2],sm(t*2-1)))/2+bulge*sin(t*PI);L.push([p[i][0]+nx*ww,p[i][1]+ny*ww]);R.unshift([p[i][0]-nx*ww,p[i][1]-ny*ww]);}
 const a0=atan2(L[0][1]-p[0][1],L[0][0]-p[0][0]),r0=w[0]/2,C0=cap?[1,2,3,4,5].map(i=>[p[0][0]+r0*cos(a0+PI-i*PI/6),p[0][1]+r0*sin(a0+PI-i*PI/6)]):[];
 return {d:spline([...L,...R,...C0],1,.15),L,R,p};};
// Elbow for a shoulder and a wrist. bend=1 or -1 says which side it points to.
const ik=(A,C,l1,l2,bend=1)=>{const dx=C[0]-A[0],dy=C[1]-A[1],D=min(hypot(dx,dy)||1,l1+l2-.5),a=(l1*l1-l2*l2+D*D)/(2*D),h=sqrt(max(0,l1*l1-a*a)),ux=dx/(hypot(dx,dy)||1),uy=dy/(hypot(dx,dy)||1);return [A[0]+ux*a-uy*h*bend,A[1]+uy*a+ux*h*bend];};

// ---- the head ----
const R=101, CY=-12, DEG=PI/180;
const headSpace=o=>{const y=(o.yaw||0)*DEG,p=(o.pitch||0)*DEG,cy=cos(y),sy=sin(y),cp=cos(p),sp=sin(p);
 const pr=(x,Y,z)=>{const X=x*cy+z*sy,Z=-x*sy+z*cy,v=Y-CY;return [X,CY+v*cp+Z*sp,-v*sp+Z*cp];};
 // a point on the skull by longitude and latitude; hidden points slide to the outline
 const sk=(lon,lat,k=1)=>{const a=lon*DEG,b=lat*DEG,r=R*k,q=pr(r*sin(a)*cos(b),CY-r*sin(b),r*cos(a)*cos(b));if(q[2]<0){const v=q[1]-CY,h=hypot(q[0],v)||1;return [q[0]*r/h,CY+v*r/h,q[2]];}return q;};
 const ci=(x,Y,z,r)=>{const q=pr(x,Y,z);return [q[0],q[1],r];};
 return {pr,sk,ci,cy,sy};};
const round=(p,n=64,it=10)=>{const L=[0];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];L.push(L[i]+hypot(b[0]-a[0],b[1]-a[1]));}let q=[],j=0;for(let i=0;i<n;i++){const d=L.at(-1)*i/n;while(L[j+1]<d)j++;const a=p[j],b=p[(j+1)%p.length],u=(d-L[j])/((L[j+1]-L[j])||1);q.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]);}
 for(let k=0;k<it;k++)q=q.map((v,i)=>{const a=q[(i+n-1)%n],b=q[(i+1)%n];return [v[0]*.5+(a[0]+b[0])*.25,v[1]*.5+(a[1]+b[1])*.25];});return q;};
const faceHull=(H,m)=>round(hull([[0,CY,R-3],H.ci(-46,34,36,m?47:45),H.ci(46,34,36,m?47:45),H.ci(-36,64,28,m?42:38),H.ci(36,64,28,m?42:38),H.ci(0,m?86:83,52,m?32:29)]));

// face(H,c,e): c = colours, e = expression.
// e: look [x,y] -1..1, lid 0..1 (1 shut), squint, browIn / browOut / browY (up is +), mouth {w,open,up,skew,teeth}, wet, tear 0..1, blush
const eyeAt=(H,s)=>H.pr(s*37,6,76), par=(H,s)=>max(.4,cos(((H.yaw||0)+s*20)*DEG));
function features(H,c,e,man){const out=[];const lk=e.look||[0,0],yaw=H.yaw||0;
 const nz=H.pr(0,33,100),nb=H.pr(0,8,88),side=yaw>=0?1:-1;
 for(const s of [-1,1]){const b=H.pr(s*52,44,72),v=cl((b[2]-6)/30);if(v>0)out.push(O(b[0],b[1],19*par(H,s),12,c.blush,`opacity="${(.5*v*(e.blush??1)).toFixed(2)}"`));}
 for(const s of [-1,1]){const q=eyeAt(H,s),k=par(H,s),v=cl((q[2]-8)/18);if(v<=0)continue;const lid=cl(e.lid||0),sq=e.squint||0,x=q[0]+lk[0]*6*k,y=q[1]+lk[1]*4.5,h=15*(1-lid*.86)*(1-sq*.28),w=(man?9.2:10)*k;
  let g='';if(lid>.8)g+=S(`M${n1(q[0]-13*k)} ${n1(q[1]+3)}Q${n1(q[0])} ${n1(q[1]+(e.smileEyes?-6:12))} ${n1(q[0]+13*k)} ${n1(q[1]+3)}`,c.line,5.4);
  else{g+=O(x,y+lid*5,w,h,c.line)+O(x+2.8*k,y+lid*5-h*.38,3.4*k,min(3.8,h*.3),'#fff')+O(x-2.6*k,y+lid*5+h*.42,1.9*k,1.9,'#fff','opacity=".55"');
   const ty=y+lid*5-h-1.5;g+=S(`M${n1(x-(s<0?16:12)*k)} ${n1(ty+(s<0?7:4))}Q${n1(x-2*k)} ${n1(ty-4)} ${n1(x+(s<0?12:16)*k)} ${n1(ty+(s<0?4:7))}`,man?c.skinD:c.line,man?4:4.8);
   if(!man)g+=S(`M${n1(x+s*15*k)} ${n1(ty+6)}l${n1(s*7*k)} -5`,c.line,4);
   if(sq>.15)g+=S(`M${n1(x-10*k)} ${n1(y+h+5)}Q${n1(x)} ${n1(y+h+8)} ${n1(x+10*k)} ${n1(y+h+5)}`,c.skinD,3,`opacity="${n1(sq)}"`);}
  if(e.wet>0)g+=S(`M${n1(q[0]-11*k)} ${n1(q[1]+15)}Q${n1(q[0])} ${n1(q[1]+21)} ${n1(q[0]+11*k)} ${n1(q[1]+14)}`,'#d8f1ff',4.6*e.wet,`opacity="${(.95*e.wet).toFixed(2)}"`);
  // brow: thick in the middle of the face, thin outside
  const bi=(e.browIn||0),bo=(e.browOut||0),by=(e.browY||0)+(e.browSkew||0)*s, i=H.pr(s*17,-26-bi*17-by*9,90),m=H.pr(s*37,-37-by*9-bi*3-bo*2,82),o=H.pr(s*59,-25-bo*12-by*8+bi*3,62);
  const bw=man?6:4.2;g+=F(`M${n1(i[0])} ${n1(i[1]-bw)}Q${n1(m[0])} ${n1(m[1]-bw)} ${n1(o[0])} ${n1(o[1])}Q${n1(m[0])} ${n1(m[1]+bw*.9)} ${n1(i[0])} ${n1(i[1]+bw)}Q${n1(i[0]-s*4)} ${n1(i[1])} ${n1(i[0])} ${n1(i[1]-bw)}Z`,c.brow);
  out.push(`<g opacity="${v.toFixed(2)}">${g}</g>`);}
 // nose: one line, on the side the head is turned to
 const ns=cl(yaw/14,-1,1);out.push(S(`M${n1(nb[0]+ns*3)} ${n1(nb[1]+6)}Q${n1(nz[0]+ns*5)} ${n1(nz[1]-6)} ${n1(nz[0]+ns*5)} ${n1(nz[1]+2)}Q${n1(nz[0])} ${n1(nz[1]+8)} ${n1(nz[0]-(ns||1)*8)} ${n1(nz[1]+5)}`,c.skinD,4.4));
 // mouth
 const mo={w:17,open:0,up:0,skew:0,...(e.mouth||{})},my=62;const ml=H.pr(-mo.w,my-mo.up*8+mo.skew*4,80-mo.w*.35),mr=H.pr(mo.w,my-mo.up*8-mo.skew*4,80-mo.w*.35),mc=H.pr(0,my+mo.up*6,88),lip=man?c.lip:c.lip;
 if(mo.open>.06){const up=[mc[0],mc[1]-3-mo.up*5+mo.open*-2],lo=[mc[0],mc[1]+6+mo.open*23];const d=`M${n1(ml[0])} ${n1(ml[1])}Q${n1(up[0])} ${n1(up[1])} ${n1(mr[0])} ${n1(mr[1])}Q${n1(mix(mr[0],lo[0],.35))} ${n1(lo[1])} ${n1(lo[0])} ${n1(lo[1])}Q${n1(mix(ml[0],lo[0],.35))} ${n1(lo[1])} ${n1(ml[0])} ${n1(ml[1])}Z`;
  out.push(solid(d,c.mouthIn||'#6d1f2c',O(lo[0],lo[1]+1,mo.w*.62,8+mo.open*3,'#d9656a')+((mo.teeth??1)?F(`M${n1(ml[0]-4)} ${n1(ml[1]-12)}L${n1(mr[0]+4)} ${n1(mr[1]-12)}V${n1(up[1]+5+mo.open*3)}Q${n1(up[0])} ${n1(up[1]+8+mo.open*4)} ${n1(ml[0]-4)} ${n1(up[1]+5+mo.open*3)}Z`,'#fffaf0'):''))+S(d,lip,man?3:4.6));}
 else out.push(S(`M${n1(ml[0])} ${n1(ml[1])}Q${n1(mc[0])} ${n1(mc[1]+2)} ${n1(mr[0])} ${n1(mr[1])}`,lip,man?4.6:5.6)+(man?'':S(`M${n1(mc[0]-6)} ${n1(mc[1]+8-mo.up*2)}q6 3 12 0`,c.lip,3,'opacity=".35"')));
 if(man?abs(mo.up)>.3:mo.up>.5)for(const [q,s] of [[ml,-1],[mr,1]])if(q[2]>20)out.push(S(`M${n1(q[0]+s*6)} ${n1(q[1]-5)}q${n1(s*4)} ${mo.up>0?5:7} ${n1(s*(mo.up>0?1:3))} ${mo.up>0?9:11}`,c.skinD,3,'opacity=".7"'));
 if(e.tear>0&&e.tear<1){const s=yaw>=0?-1:1,a=H.pr(s*40,24,80),b=H.pr(s*50,80,54),p=e.tear,x=mix(a[0],b[0],p),y=mix(a[1],b[1],p*p*.6+p*.4);out.push(S(`M${n1(a[0])} ${n1(a[1])}Q${n1(mix(a[0],b[0],.6))} ${n1(mix(a[1],b[1],.4))} ${n1(x)} ${n1(y)}`,'#d8f1ff',3,'opacity=".45"')+F(`M${n1(x)} ${n1(y-12)}q-8 13 0 18q9 -4 0 -18Z`,'#d8f1ff'));}
 return out.join('');}
function ear(H,s,c,rim){const q=H.pr(s*95,14,-4),k=max(.25,abs(sin((s*86+(H.yaw||0))*DEG)))*0+cl(.72+s*(H.yaw||0)*-.008,.35,1.1);const vis=q[2]+58;if(vis<0)return '';return T(q[0]+s*4*cl(1-abs(H.yaw||0)/60),q[1],1,F('M-14 -20Q-6 -34 8 -26Q20 -14 12 8Q6 26 -6 24Q-14 14 -14 -20Z',c.skin)+S('M-4 -14Q8 -18 6 -4Q2 6 -4 8',c.skinD,4),s*4,(s>0?1:-1)*k);}

// ---- hands: five fingers from strokes. o.f = curl 0..1 for index..little, o.th = thumb angle, o.sp = spread ----
// The wrist is at 0,0 and the hand points to +x. m=-1 mirrors it.
function hand(c,o={}){const {f=[.2,.25,.3,.35],sp=.12,th=.7,thc=.3,m=1,w=1,back=0}=o;const fin=(x,y,a,cu,l,wd)=>{const a2=a+cu*1.5,a3=a2+cu*1.3,p=[[x,y],[x+cos(a)*l*.45,y+sin(a)*l*.45],[x+cos(a)*l*.45+cos(a2)*l*.33,y+sin(a)*l*.45+sin(a2)*l*.33]];p.push([p[2][0]+cos(a3)*l*.24,p[2][1]+sin(a3)*l*.24]);return [spline(p),wd];};
 const fs=[0,1,2,3].map(i=>fin(35-abs(i-1.2)*2.2,-14.5+i*9.6,(i-1.4)*sp,f[i]??f[0],[38,42,39,31][i],[11.5,12,11.5,10.5][i]*w));
 const tb=fin(9,-13,-th,thc,33,12.5*w);
 const palm='M-6 -12Q4 -19 20 -20Q38 -20 41 -6Q44 12 36 19Q18 25 2 17Q-6 12 -6 -12Z';
 return `<g transform="scale(1 ${m})">`+(back?S(tb[0],c.skin,tb[1]):'')+F(palm,c.skin)+[3,2,1,0].map(i=>S(fs[i][0],c.skinD,fs[i][1]+3.4)+S(fs[i][0],c.skin,fs[i][1])).join('')+F('M2 -10Q20 -16 33 -12L35 12Q18 20 4 12Z',c.skin)+(back?'':S(tb[0],c.skinD,tb[1]+3)+S(tb[0],c.skin,tb[1])+F('M4 -13Q14 -12 20 -4Q12 4 2 2Z',c.skin))+'</g>';}
// Arm from shoulder to wrist with sleeve, cuff, folds and hand.
function arm(c,A,C,o={}){const l1=o.l1||168,l2=o.l2||150,B=o.elbow||ik(A,C,l1,l2,o.bend??1),w=o.w||[74,54,34],cut=o.cut??.6,sl=limb(A,B,C,[w[0]+6,w[1]+12,w[2]+16],{to:cut,cap:1}),sk=limb(A,B,C,w,{from:max(0,cut-.1)}),e=sl.p,q=sl.L.at(-1),r=sl.R[0];const ang=o.ha??atan2(C[1]-B[1],C[0]-B[0])/DEG;const dir=o.shade??1;
 const sh=dir>0?sl.R:sl.L;
 return (o.handBehind?T(C[0],C[1],o.hs||1,hand(c,o.hand),ang):'')+solid(sk.d,o.far?c.skinS:c.skin,o.far?'':S(spline(dir>0?sk.R:sk.L),c.skinS,14,'opacity=".75"'))+(o.handBehind?'':T(C[0],C[1],o.hs||1,hand(o.far?{skin:c.skinS,skinD:c.skinD}:c,o.hand),ang))+(o.hold?T(C[0],C[1],1,o.hold,ang):'')
  +solid(sl.d,o.far?c.topS:c.top,(o.far?'':S(spline(sh),c.topS,24,'opacity=".8"'))+S(`M${n1(B[0]-14)} ${n1(B[1]-8)}q12 4 22 -2M${n1(B[0]-10)} ${n1(B[1]+8)}q10 2 18 -5`,o.far?c.topD:c.topS,4),o.rim)+S(`M${n1(q[0])} ${n1(q[1])}L${n1(r[0])} ${n1(r[1])}`,c.cuff||c.topD,6);}
return {cl,mix,sm,ez,key,drag,blink,spline,poly,hull,solid,F,S,O,T,limb,limbPts,ik,headSpace,faceHull,features,ear,hand,arm,n1,DEG,R,CY,reset,id};
})();
if(typeof module!=='undefined')module.exports=RG;
