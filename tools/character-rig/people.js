// Vivek and Neethu from general-22, redrawn on rig.js. Same faces, clothes and colours, so they stay Knitter people.
const PP=(()=>{const {cl,mix,sm,spline,solid,F,S,O,T,limb,ik,headSpace,faceHull,features,ear,hand,arm,n1,DEG,R,CY,poly}=RG;
const VIV={skin:'#c98458',skinS:'#a4603f',skinD:'#8a4b32',blush:'#e8674f',line:'#1d1630',brow:'#1b1a2e',lip:'#7d3428',hair:'#1f1c33',hairS:'#14122a',hairH:'#3d3b66',top:'#f0ab35',topS:'#cf8423',topD:'#a96418',cuff:'#ffe9bd',pant:'#3f4a72',pantS:'#2d3557',shoe:'#74452e'};
const NEE={skin:'#e09a70',skinS:'#bd7050',skinD:'#a4573f',blush:'#f0705f',line:'#1f1630',brow:'#2b1e2e',lip:'#b8404f',hair:'#2a1f35',hairS:'#1b1326',hairH:'#54406a',top:'#e2577a',topS:'#b93a5f',topD:'#93284b',cuff:'#ffe3ea',pant:'#f7ead8',pantS:'#dcc6b4',shoe:'#8a4a3a',stole:'#fff6ec',stoleS:'#e6cbd0'};
const RIM={c:'#ffd79a',x:-5,y:2};
// hair points: longitude is limited on screen, so the far side slides along the outline
const hk=(H,lon,lat,k=1,lim=100)=>{const e=cl(lon+(H.yaw||0),-lim,lim);return H.sk(e-(H.yaw||0),lat,k);};
// outline of the hair over the top, from one screen point to the other, raised by lobes [lon,lat,height,width]
const crown=(H,a,b,lobes,base=7)=>{const A=Math.atan2(a[1]-CY,a[0]),B=Math.atan2(b[1]-CY,b[0]);let s=A,e=B;while(s<Math.PI*.5)s+=2*Math.PI;while(e<Math.PI*1.5)e+=2*Math.PI;const o=[];
 const L=lobes.map(l=>{const q=H.sk(l[0],l[1]);return [Math.atan2(q[1]-CY,q[0]),l[2]*(.6+.4*cl(Math.hypot(q[0],q[1]-CY)/R)),l[3]];});
 for(let i=0;i<=26;i++){const t=s+(e-s)*i/26;let r=R+base*Math.sin(Math.PI*cl(i/26*1.0))+1;for(const [c,h,w] of L){let d=Math.abs(((t-c+Math.PI*3)%(2*Math.PI))-Math.PI);r+=h*Math.exp(-d*d/(2*w*w));}o.push([r*Math.cos(t),CY+r*Math.sin(t)]);}return o;};
const strand=(H,ps,c,w,k=1)=>{const q=ps.map(p=>H.sk(p[0],p[1],p[2]||1.05));if(q.some(p=>p[2]<4))return '';return S(spline(q),c,w);};
const rot=(o,s)=>`<g transform="translate(${n1(o.x||0)} ${n1((o.y||0)+16)}) rotate(${n1(o.roll||0)} 0 118)">${s}</g>`;

// ---- Vivek ----
function vivHead(o={}){const c=o.c||VIV,H=headSpace(o);H.yaw=o.yaw||0;const rim=o.rim||RIM,fc=poly(faceHull(H,1)),e=o.e||{},bob=o.bob||0;
 const hl=[[-79,-24],[-77,4],[-68,26],[-52,40],[-30,43],[-8,39],[14,37],[36,38],[54,33],[68,20],[77,0],[79,-24]];
 const back=[[92,-20],[104,-30],[120,-36],[140,-38]];const rB=back.map(p=>hk(H,p[0],p[1])),lB=back.map(p=>hk(H,-p[0],p[1])).reverse();
 const cr=crown(H,lB[0],rB.at(-1),[[30,46,34+bob*1.2,.42],[-18,64,16,.5],[-70,30,6,.3]],8);
 const cap=spline([...cr.filter((_,i)=>i%2==0),...rB.reverse(),...hl.slice().reverse().map(p=>hk(H,p[0],p[1])),...lB.reverse()],1);
 const beard=[[-80,-20],[-70,-34],[-46,-44],[-24,-33],[0,-31],[24,-33],[46,-44],[70,-34],[80,-20]].map(p=>hk(H,p[0],p[1],1.0,96));
 const sN=(H.yaw>=0?-1:1);
 // the quiff: one swept lock that falls over the forehead on the far side
 const q=[[ -26,50],[0,56],[30,56],[56,42],[64,26]].map(p=>H.sk(p[0],p[1],1.13)),q2=[[58,30],[34,36],[8,37],[-20,41]].map(p=>H.sk(p[0],p[1],1.03));q[3][0]+=bob;q[4][0]+=bob*1.6;q[4][1]+=Math.abs(bob)*.5;
 const g=s=>{const p=H.pr(s*38,8,84),k=Math.max(.36,Math.cos((H.yaw+s*18)*DEG));return [p[0],p[1],k];},gl=g(-1),gr=g(1),near=sN<0?gl:gr,ep=H.pr(sN*94,4,4);
 const frame='#1d2036',lens=(p)=>`<rect x="${n1(p[0]-25*p[2])}" y="${n1(p[1]-20)}" width="${n1(50*p[2])}" height="41" rx="${n1(14*p[2])}" fill="#dff0ff" fill-opacity="${.10+.25*(o.glint||0)}" stroke="${frame}" stroke-width="4.8"/>`+S(`M${n1(p[0]-14*p[2])} ${n1(p[1]-9)}l${n1(8*p[2])} -6`,'#fff',3,'opacity=".55"');
 const ch=T(0,0,1,'');
 return rot(o,`<clipPath id="${RG.id()}"/>`.slice(0,0)+F(spline([...cr,[R-4,16],[0,20],[-R+4,16]],1),c.hairS)+ear(H,-sN,c)+solid(fc,c.skin,S(poly(faceHull(H,1)),c.skinS,20,`opacity=".55" transform="translate(${-rim.x*1.2} 6)"`)+F(spline([...beard,[130,210,0],[-130,210,0]],1),c.hair,'opacity=".16"'),rim)
  +features(H,c,e,1)+S(`M${n1(gl[0]+25*gl[2])} ${n1(gl[1]-3)}Q${n1((gl[0]+gr[0])/2)} ${n1((gl[1]+gr[1])/2-9)} ${n1(gr[0]-25*gr[2])} ${n1(gr[1]-3)}`,frame,4.6)+lens(gl)+lens(gr)+S(`M${n1(near[0]+sN*25*near[2])} ${n1(near[1]-5)}L${n1(ep[0])} ${n1(ep[1])}`,frame,4.6)
  +solid(cap,c.hair,F(spline([[-82,-24],[-80,4],[-71,29],[-55,46],[-30,51],[-8,47],[14,46],[36,46],[54,40],[70,24],[80,0],[82,-24],[77,0],[68,20],[54,33],[36,38],[14,37],[-8,39],[-30,43],[-52,40],[-68,26],[-77,4]].map(p=>hk(H,p[0],p[1],1.0)),1),c.hairS),{c:'#6a5f8c',x:rim.x*.7,y:3})
  +F(spline([...q,...q2],1),c.hair)+[0,1,2].map(i=>{const k=i*9,z=[[-30+i*4,45+i*9,1.03],[-8+i*3,50+i*9,1.09],[22,50+i*9,1.12],[50-i*3,43+i*9,1.1]].map(p=>H.sk(...p));z[2][0]+=bob*.6;z[3][0]+=bob;return S(spline(z),c.hairH,5.5-i*.7);}).join('')
  +strand(H,[[-66,34],[-52,58],[-26,72]],c.hairH,4.5)+strand(H,[[-78,16],[-76,36],[-62,56]],c.hairH,4)+strand(H,[[80,14],[78,34],[66,50]],c.hairH,4)+ear(H,sN,c));}

// ---- Neethu ---- swing = how far the hair trails (px at the tips)
function neeHair(H,c,swing,part){const len=o=>o;const out={};
 const side=s=>{const a=hk(H,s*84,20,1.0),b=hk(H,s*88,-14,1.0),j=hk(H,s*96,-40,.98),sc=1,W=s*1;
  const top=hk(H,s*170,34,1.08),o1=hk(H,s*170,4,1.13),tip=[j[0]*.94+swing*1+s*6,176],ot=[j[0]+s*34+swing*1.1,168];
  return {in:[a,b,[j[0]*.98+swing*.25,j[1]+18],[j[0]*.95+swing*.6+s*2,130]],tip,out:[ot,[o1[0]+s*20+swing*.6,104],[o1[0]+s*13+swing*.18,44],o1,top],s};};
 return {l:side(-1),r:side(1)};}
function neeHead(o={}){const c=o.c||NEE,H=headSpace(o);H.yaw=o.yaw||0;const rim=o.rim||RIM,fc=poly(faceHull(H,0)),e=o.e||{},sw=o.swing||0,h=neeHair(H,c,sw),sN=H.yaw>=0?-1:1;
 const hr=[[-14,54],[14,50],[38,40],[58,25],[72,6],[82,-14]],hlft=[[-14,54],[-34,45],[-54,28],[-70,8],[-82,-14]];
 const cr=crown(H,hk(H,-96,4,1.05),hk(H,96,4,1.05),[[-40,62,9,.5],[44,58,10,.5],[-14,80,-5,.1]],10);
 const cap=spline([...cr.filter((_,i)=>i%2==0),hk(H,92,-16,1.05),...hr.slice().reverse().map(p=>hk(H,p[0],p[1])),...hlft.slice(1).map(p=>hk(H,p[0],p[1])),hk(H,-92,-16,1.05)],1);
 const lock=(k)=>spline([...k.in,k.tip,...k.out],1),line=(k,f)=>{const p=[...k.in,k.tip],q=[...k.out].reverse(),g=[0,1,2,3,4].map(i=>mix(p[i].slice(0,2),q[i].slice(0,2),f));return S(spline(g),c.hairH,4,'opacity=".75"');};
 const bk=spline([[0,-60],[-70,-40],[h.l.out[3][0]*.9,h.l.out[3][1]],h.l.out[2],h.l.out[1],h.l.out[0],[-40+sw,186],[20+sw,188],h.r.out[0],h.r.out[1],h.r.out[2],[h.r.out[3][0]*.9,h.r.out[3][1]],[70,-40]],1);
 const fl=hk(H,-14,54,1.02),near=sN<0?h.l:h.r,far=sN<0?h.r:h.l;
 const stud=s=>{const q=H.pr(s*97,40,-2);return q[2]>-46?O(q[0]+s*2,q[1],5.4,5.4,'#ffd35c')+O(q[0]+s*2-1.5,q[1]-1.5,1.8,1.8,'#fff'):'';};
 const back=rot(o,F(bk,c.hairS));
 const front=rot(o,O(0,CY,R+1,R+1,c.hairS)+ear(H,-sN,c)+solid(fc,c.skin,S(fc,c.skinS,18,`opacity=".45" transform="translate(${-rim.x*1.2} 6)"`)+F(cap,c.skinS,'opacity=".55" transform="translate(0 9)"'),rim)+features(H,c,e,0)
  +(()=>{const n=H.pr(-11,34,99);return O(n[0],n[1],2.6,2.6,'#ffe08a');})()+ear(H,sN,c)+stud(-1)+stud(1)
  +[far,near].map(k=>solid(lock(k),c.hair,'',{c:'#7a5f86',x:rim.x*.7,y:1})+line(k,.35)+line(k,.7)).join('')
  +solid(cap,c.hair,'',{c:'#7a5f86',x:rim.x*.6,y:3})
  +strand(H,[[-10,64],[26,58],[54,38],[70,20]],c.hairH,5)+strand(H,[[-8,74],[34,72],[68,46],[78,24]],c.hairH,4)+strand(H,[[-20,62],[-44,48],[-64,26]],c.hairH,4.5)+strand(H,[[-22,74],[-56,62],[-74,36]],c.hairH,4)
  // a few loose hairs over the forehead
  +S(spline([fl,[fl[0]-9+sw*.2,fl[1]+16],[fl[0]-24+sw*.4,fl[1]+30]]),c.hair,4));
 return {back,front};}

// ---- Bodies ---- tw = which way the chest faces, -1..1. All in head units, neck base at y 175.
const sleeve={VIV:{w:[72,50,34],cut:.6,l1:176,l2:158},NEE:{w:[58,42,28],cut:.72,l1:160,l2:146}};
const SH={VIV:[121,238],NEE:[96,232]};
const doArm=(who,c,s,tw,a,rim)=>{const sh=SH[who],A=[s*sh[0]*(1-.14*Math.max(0,tw*s))+tw*10+(a.dx||0),sh[1]+(a.up||0)];return arm(c,A,a.to,{...sleeve[who],bend:s>0?-1:1,...a,rim:a.far?null:rim,shade:a.shade??(s>0?-1:1)});};
const neck=(c,hd,w)=>{const x=hd.x||0,a=Math.sin((hd.roll||0)*DEG)*-30;return solid(poly([[x*.7-w+a,60],[x*.7+w+a,60],[w+3,176],[w+12,206],[-w-12,206],[-w-3,176]]),c.skinS,O(x*.8+a,100,w*1.7,46,c.skinD,'opacity=".55"'));};
function vivek(o={}){const c=o.c||VIV,tw=o.tw||0,hd=o.head||{},rim=o.rim||RIM,br=(o.breath||0)*4,cx=tw*34,L=-150+Math.max(0,-tw)*18,Rr=150-Math.max(0,tw)*18,hem=o.hem||640;
 const d=spline([[-44,166],[-96,186-br],[L,216-br],[L-6,290],[-126,400],[-122,520],[-132,hem],[0,hem+8],[132,hem],[122,520],[126,400],[Rr+6,290],[Rr,216-br],[96,186-br],[44,166]],0)+'Z';
 const shd=tw<=0?spline([[70,170],[86,300],[74,460],[92,hem+20],[190,hem+20],[190,170]],0)+'Z':spline([[-70,170],[-86,300],[-74,460],[-92,hem+20],[-190,hem+20],[-190,170]],0)+'Z';
 const torso=solid(d,c.top,F(shd,c.topS,'opacity=".85"')+S(`M${cx} 226Q${cx+tw*16} 420 ${cx*.8} ${hem+20}`,c.topD,4.5)+[0,1,2,3,4].map(i=>O(cx+tw*(6+i*2),262+i*82,4.6,4.6,c.cuff)).join('')
   +S(`M${-104+tw*20} 312q34 26 66 20M${-112+tw*16} 344q26 16 46 14M${98+tw*18} 330q-24 26 -52 26M${-108} ${hem-120}q30 -8 58 10M${104} ${hem-100}q-26 -12 -52 2`,c.topD,4,'opacity=".6"')+(tw>-.5?`<rect x="${n1(52+cx*.6)}" y="312" width="58" height="60" rx="7" fill="none" stroke="${c.topD}" stroke-width="4" opacity=".7"/>`:''),rim);
 const col=F(`M${-52} 158Q${-62} 186 ${-54+cx*.3} 214L${cx-6} 238L${cx} 206Z`,c.cuff)+F(`M52 158Q62 186 ${54+cx*.3} 214L${cx+8} 238L${cx} 206Z`,c.cuff)+S(`M${-54+cx*.3} 214L${cx-6} 238L${cx} 206L${cx+8} 238L${54+cx*.3} 214`,'#d9b98a',3.5);
 const parts={l:o.la?doArm('VIV',c,-1,tw,o.la,rim):'',r:o.ra?doArm('VIV',c,1,tw,o.ra,rim):''},bk=k=>o[k+'a']&&(o[k+'a'].behind);
 return (o.full?legs(c,o):'')+(bk('l')?parts.l:'')+(bk('r')?parts.r:'')+torso+neck(c,hd,40)+col+(o.preHead||'')+vivHead({...hd,c,rim})+(o.mid||'')+(bk('l')?'':parts.l)+(bk('r')?'':parts.r);}
function legs(c,o){const p=o.legs||{},f=(s,l)=>{const h=[s*50,600],k=l?.k||[s*58,860],a=l?.a||[s*62,1100],far=l?.far,g=limb(h,k,a,[118,92,70]);return F(`M${a[0]-24} ${a[1]-4}h46l${(l?.t||s)*34+8} 34q8 20 -10 22h-68q-14 -30 0 -56Z`,far?'#4f2f22':c.shoe)+solid(g.d,far?c.pantS:c.pant,far?'':S(spline(s>0?g.L:g.R),c.pantS,34,'opacity=".8"')+S(`M${k[0]-20} ${k[1]}q18 8 36 -4`,c.pantS,5));};
 return f(1,p.r)+f(-1,p.l);}
function neethu(o={}){const c=o.c||NEE,tw=o.tw||0,hd=o.head||{},rim=o.rim||RIM,br=(o.breath||0)*4,cx=tw*28,sw=o.sway||0,hem=o.full?800:660,h=neeHead({...hd,c,rim,swing:o.swing||0});
 const L=-118+Math.max(0,-tw)*14,Rr=118-Math.max(0,tw)*14;
 const d=spline([[-38,168],[-78,186-br],[L,212-br],[L-4,280],[-98,370],[-92,440],[-112,560],[-134-sw*.2,hem],[sw*.4,hem+10],[134-sw*.2,hem],[112,560],[92,440],[98,370],[Rr+4,280],[Rr,212-br],[78,186-br],[38,168]],0)+'Z';
 const shd=tw<=0?[[58,170],[70,300],[50,440],[84,hem+20],[190,hem+20],[190,170]]:[[-58,170],[-70,300],[-50,440],[-84,hem+20],[-190,hem+20],[-190,170]];
 const torso=solid(d,c.top,F(spline(shd)+'Z',c.topS,'opacity=".85"')+S(`M${-84+tw*18} 300q26 22 54 16M${84+tw*14} 316q-22 20 -44 18M-78 446q24 12 50 4M76 452q-20 12 -40 6M${-70+sw*.2} 560Q${-60+sw*.2} 620 ${-74+sw*.3} ${hem}M${40+sw*.2} 540Q${50+sw*.2} 620 ${44+sw*.3} ${hem}`,c.topD,4,'opacity=".6"')
  +Array.from({length:16},(_,i)=>O(-110+(i*67)%226,300+(i*97)%(hem-320),4.4,4.4,c.cuff,'opacity=".75"')).join('')+F(`M-160 ${hem-26}Q0 ${hem-10} 160 ${hem-26}V${hem+20}H-160Z`,c.cuff,'opacity=".8"'),rim);
 // stole: a loop round the neck and two ends that swing
 const e1=[[-58+cx*.5,196],[-74+cx*.4,300],[-66+sw*.5,420],[-78+sw,560]],e2=[[44+cx*.5,206],[58+cx*.4,290],[52+sw*.5,360],[60+sw*1.1,440]];
 const band=(p,w)=>{const g=limb(p[0],mix(p[1],p[2],.5),p[3],[w*.8,w,w*1.25],{k:.7});const t=p[3];return solid(g.d,c.stole,S(spline(p.map(q=>[q[0]+w*.16,q[1]])),c.stoleS,5)+S(spline(p.map(q=>[q[0]-w*.2,q[1]])),c.stoleS,4)+S(spline(g.R),c.stoleS,16,'opacity=".8"'),rim)+[-2,-1,0,1,2].map(i=>S(`M${n1(t[0]+i*w*.24)} ${n1(t[1]-2)}l${n1(sw*.12+i)} 20`,c.stole,5)).join('');};
 const loop=solid(`M-66 168Q-88 196 -72 226Q-20 270 ${cx} 266Q44 262 70 224Q84 194 64 166Q46 196 4 204Q-40 200 -66 168Z`,c.stole,S(`M-68 196Q-20 236 ${cx+8} 234Q46 228 72 194M-60 220Q-16 254 ${cx} 250`,c.stoleS,5),rim);
 const parts={l:o.la?doArm('NEE',c,-1,tw,o.la,rim):'',r:o.ra?doArm('NEE',c,1,tw,o.ra,rim):''},bk=k=>o[k+'a']&&o[k+'a'].behind;
 return h.back+(o.full?legs(c,o):'')+(bk('l')?parts.l:'')+(bk('r')?parts.r:'')+torso+neck(c,hd,33)+(o.noEnds?'':band(e2,42)+band(e1,50))+loop+h.front+(o.mid||'')+(bk('l')?'':parts.l)+(bk('r')?'':parts.r);}
// Vivek from behind
function vivBack(o={}){const c=o.c||VIV,rim=o.rim||RIM,hem=o.hem||640,H=headSpace({yaw:0});
 const d=spline([[-44,160],[-96,184],[-150,214],[-156,290],[-128,400],[-124,520],[-134,hem],[0,hem+8],[134,hem],[124,520],[128,400],[156,290],[150,214],[96,184],[44,160]],0)+'Z';
 const cr=crown(H,[-R,20],[R,20],[[30,46,20,.42],[-18,64,14,.5]],8);
 return (o.full?legs(c,o):'')+(o.la?doArm('VIV',c,-1,0,o.la,rim):'')+(o.ra&&!o.raFront?doArm('VIV',c,1,0,o.ra,rim):'')+solid(d,c.top,F(spline([[-60,170],[-84,300],[-70,470],[-96,hem+20],[-190,hem+20],[-190,170]])+'Z',c.topS,'opacity=".85"')+S(`M-112 214Q0 250 112 214M0 246V${hem}M-92 420q30 14 58 4M96 436q-26 12 -50 2`,c.topD,4,'opacity=".6"'),rim)
 +rot(o.head||{},F('M-40 60H40L44 168H-44Z',c.skinS)+[1,-1].map(s=>T(s*100,18,1,F('M-10 -22Q6 -32 12 -10Q12 18 -8 24Z',c.skin),0,s)).join('')+solid(spline([...cr.filter((_,i)=>i%2==0),[92,52],[66,92],[40,112],[0,104],[-40,112],[-66,92],[-92,52]],1),c.hair,S('M-20 -100Q-50 -40 -40 40M20 -104Q40 -40 30 40M-60 -70Q-80 -10 -66 50M60 -76Q82 -20 70 44',c.hairH,4.5,'opacity=".8"'),{c:'#6a5f8c',x:rim.x,y:3}))
 +F('M-60 160Q0 190 60 160L70 200Q0 226 -70 200Z',c.cuff)+(o.raFront?doArm('VIV',c,1,0,o.ra,rim):'');}
return {VIV,NEE,RIM,vivHead,neeHead,vivek,neethu,vivBack,hk,rot,crown};
})();
if(typeof module!=='undefined')module.exports=PP;
