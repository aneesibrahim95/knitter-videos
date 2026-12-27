// The opening call, h_01 to h_12, as a pure function of time. Scene cuts follow the voice timings in TIM.
const lerp=(a,b,p)=>a+(b-a)*p, cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), sm=p=>p*p*(3-2*p);
const key=(t,ks)=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<ks[i][0]){const [a,u]=ks[i-1],[b,v]=ks[i],p=sm((t-a)/(b-a));return Array.isArray(u)?u.map((x,n)=>lerp(x,v[n],p)):lerp(u,v,p);}return ks[ks.length-1][1];};
const blinks=(T,base,times)=>lerp(base,1,Math.max(0,...times.map(b=>cl(1-Math.abs(T-b)/.11))));
const talk=(T,[a,b])=>T<a||T>b?0:cl(Math.min((T-a)/.08,(b-T)/.1))*cl(.45+.4*Math.sin(T*23)+.3*Math.sin(T*37+1));
const cam=(cx,cy,z,s)=>{const x=cl(cx,640/z,1280-640/z),y=cl(cy,360/z,720-360/z);return `<g transform="translate(${640-x*z} ${360-y*z}) scale(${z})">${s}</g>`;};
const bubble=(x,y,s,w,t,p,tip)=>p<=0?'':`<g opacity="${cl(p)}" transform="translate(0 ${(1-cl(p))*10})">${P(tip,t.card)+card(x,y,s,t,w)}</g>`;
const pop=(T,[a,b],hold=.55)=>Math.min((T-a+.05)/.15,(b+hold-T)/.18);
// Saji's near arm with the phone: Reena's arm in his sleeve and skin, with a watch for the bangle.
const armS=t=>armR({...t,skin:t.sskin,skinS:t.sskinS,trim:t.collar,gold:t.ink}).replaceAll('url(#top)','url(#shirt)');
const breathe=(T,s,ph=0)=>`<g transform="translate(0 ${1.6*Math.sin(T*1.5+ph)})">${s}</g>`;
// Phone light on the face; it goes out when the call ends.
const phoneLight=(x,y,on)=>on<=0?'':C(x,y,210,'url(#pg)',`opacity="${.42*on}" style="mix-blend-mode:screen"`);
const scooterKey=(x,y,k,sw=0)=>G(x,y,k,`<g transform="rotate(${sw})">`+`<circle cx="0" cy="0" r="17" fill="none" stroke="#ffd267" stroke-width="6"/>`+P('M-9 14H9V66L0 74L-9 66Z','#c9d3ee')+P('M-15 12Q0 2 15 12V34H-15Z',N.ink)+L('M16 6L46 26','#ffd267',5)+R(38,20,50,30,'#e4533f',9,'transform="rotate(14 60 34)"')+C(54,38,5,'#fff3dc')+C(74,43,5,'#fff3dc')+'</g>');

function sajiShot(T,span,o={}){const t=o.t||N,say=span?talk(T,span):0,dim=t===N?o.dim??1:0;
 const body=saji(t,{look:key(T,o.look),lid:blinks(T,o.lid??.4,o.blink||[]),brow:Array.isArray(o.brow)?key(T,o.brow):o.brow??-.7,mouth:o.mouth??-7,smile:o.smile,say,nod:key(T,o.nod)});
 return cam(...key(T,o.cam),kuwait(t,G(330,292,.98,breathe(T,body)),o.front??G(330,292,.98,armS(t)))+(o.over||'')+phoneLight(470,560,dim));}
function reenaShot(T,span,o={}){const t=o.t||N,say=span?talk(T,span):0;
 const body=reena(t,{look:key(T,o.look),lid:blinks(T,o.lid??.3,o.blink||[]),brow:Array.isArray(o.brow)?key(T,o.brow):o.brow??-1,mouth:o.mouth??-7,smile:o.smile,say,nod:key(T,o.nod)});
 const drop=o.drop?key(T,o.drop):0;
 return cam(...key(T,o.cam),home(t,G(500,262,.98,breathe(T,body,1)+armR(t,drop))+(o.key===false?'':scooterKey(1112,546,.6,-80))+(o.over||''))+phoneLight(620,520,t===N?(o.light?key(T,o.light):1):0));}

function callScreen(T,a,o={}){ // the phone after the call: the clock stops at 01:40. o.time shows a running call instead
 const t=N,p=o.time?0:cl((T-a)/.5),off=o.time?0:sm(cl((T-a-2.6)/.5));
 return R(0,0,1280,720,'url(#wall)')+C(640,330,520,'url(#pg)',`opacity="${.4*(1-off)}"`)+G(640,360+8*Math.sin(T*.8),lerp(1,1.05,cl((T-a)/3.6)),`<g transform="rotate(-3)">`+R(-190,-330,380,700,t.ink,46)+R(-172,-312,344,664,'#23407c',32)
  +C(0,-150,70,'#e79a5f')+`<clipPath id="av"><circle cx="0" cy="-150" r="66"/></clipPath><g clip-path="url(#av)">${R(-70,-220,140,140,'#cfe9e6')+G(-4,-138,.34,saji(DAY,{smile:1,lid:.2,brow:0,look:[3,0]}))}</g>`
  +TXT(0,-34,'സജി',42,'#fff3dc')+TXT(0,40,o.time||'01:40',62,'#ffd267',`opacity="${!o.time&&T-a<1.6&&Math.sin((T-a)*9)<-.35?.25:1}"`)+TXT(0,92,'കോൾ കഴിഞ്ഞു',25,'#c9d3ee',`opacity="${p}"`)
  +C(0,210,46,'#e4533f')+P('M-26 216Q0 196 26 216L22 228L10 224V214Q0 210 -10 214V224L-22 228Z','#fff3dc')
  +R(-172,-312,344,664,'#0b1230',32,`opacity="${off*.93}"`)+'</g>');}
function photo(T,a,t=N){ // the couple on Reena's night table: no quarrel here
 return cam(...key(T,[[a,[640,372,1.02]],[a+4.6,[640,350,1.16]]]),R(0,0,1280,720,'url(#wall)')+R(0,590,1280,130,t.wood)+R(0,590,1280,16,t.wood2)
  +C(1090,330,430,'url(#glow)','style="mix-blend-mode:screen"')+R(1090,430,14,130,t.wood2)+R(1046,556,102,34,t.wood2,12)+P('M1040 300H1156L1196 440H1000Z',t.shade)+P('M1120 300H1156L1196 440H1134Z',t.lamp)
  +R(330,120,560,470,t.wood2,14)+R(350,140,520,430,t.wood,8)+`<clipPath id="pf"><rect x="374" y="164" width="472" height="382"/></clipPath><g clip-path="url(#pf)">${R(374,164,472,382,'#bfe9ff')+P('M374 440Q520 380 640 420T846 400V546H374Z','#7fcfae')+palm(790,260,.62,'#0f8583')+G(700,370,.74,`<g transform="scale(-1 1)">${saji(DAY,{smile:1,lid:blinks(T,.12,[]),brow:.3,look:[5,1],nod:7})}</g>`)+G(510,392,.72,reena(DAY,{smile:1,lid:.12,brow:.5,look:[5,-1],nod:5}))}</g>`
  +P('M374 164H560L430 546H374Z','#ffffff','opacity=".12"'));}
function keyShot(T,a){ // she has kept the scooter key beside her all day
 const t=N,f=key(T,[[a,0],[a+1.2,1],[a+3.4,1]]);
 return cam(...key(T,[[a,[600,350,1.06]],[a+3.9,[760,390,1.14]]]),home(t,G(500,262,.98,breathe(T,reena(t,{look:[lerp(4,9,f),lerp(8,5,f)],lid:blinks(T,lerp(.42,.22,f),[a+.35,a+2.7]),brow:lerp(-1,.1,f),mouth:lerp(-7,3,f),nod:lerp(13,6,f)}),1)+armR(t,1))+scooterKey(1112,546,.6,-80)+C(1140,545,60,'url(#glow)',`opacity="${f}"`)));}
function outside(T,a,end){
 const t=N,z=key(T,[[a,1.5],[end,1.02]]),off=T>end-.55;let s=courtyard(t);
 if(off)s=s.replace(R(120,340,130,110,'#ffcf74'),R(120,340,130,110,'#35508c')).replace(/<circle cx="185" cy="395" r="250"[^>]*>/,'').replace(/<path d="M60 604H320[^>]*>/,'');
 return cam(key(T,[[a,300],[end,640]]),key(T,[[a,400],[end,360]]),z,s+G(720,640,.62,scooter({...DAY}))+R(0,0,1280,720,'#16224e',0,'opacity=".22"'));}

function hookFrame(T,q){const e=k=>q[k][1], s=k=>q[k][0], bed='M668 440L612 366L716 420Z';
 if(T<s('h_02')-.35)return sajiShot(T,q.h_01,{look:[[0,[8,7]],[.9,[8,7]],[1.5,[9,0]]],nod:[[0,7],[1.2,4]],blink:[1.75],cam:[[0,[400,330,1.32]],[2.2,[410,330,1.36]]]})+bubble(690,150,'പിന്നെന്താ?',220,N,pop(T,q.h_01),'M720 208L640 268L770 208Z');
 if(T<s('h_03')-.3)return reenaShot(T,q.h_02,{look:[[1.4,[4,8]],[1.7,[4,8]],[2.4,[7,3]]],nod:[[1.4,12],[2.6,9]],blink:[1.55,2.6],cam:[[1.4,[600,330,1.2]],[2.8,[605,330,1.22]]]})+bubble(800,400,'ഒന്നുമില്ല.',214,N,pop(T,q.h_02,.3),'M812 436L728 392L850 412Z');
 if(T<s('h_04')-.4)return sajiShot(T,q.h_03,{look:[[2.7,[-6,3]],[3.1,[-6,3]],[3.6,[7,6]]],nod:[[2.7,1],[3.7,7]],lid:.5,blink:[3.4],cam:[[2.7,[400,330,1.42]],[4.2,[405,330,1.46]]]})+bubble(715,150,'വേറെന്താ?',214,N,pop(T,q.h_03),'M745 208L670 268L795 208Z');
 if(T<s('h_05')-.3)return reenaShot(T,q.h_04,{look:[[4.2,[8,1]],[4.7,[8,1]],[5.4,[4,9]]],brow:[[4.2,-.6],[5.4,-1.3]],nod:[[4.2,6],[5.5,14]],blink:[4.4,5.6],cam:[[4.2,[590,310,1.42]],[5.9,[590,310,1.52]]]})+bubble(880,430,'ഒന്നുമില്ല.',214,N,pop(T,q.h_04,.35),'M892 466L800 430L930 440Z');
 if(T<e('h_05')+.45)return sajiShot(T,q.h_05,{look:[[5.9,[6,8]],[7.4,[8,9]]],nod:[[5.9,5],[7.6,10]],lid:.52,blink:[6.1,7.2],dim:key(T,[[7.45,1],[7.65,0]]),cam:[[5.9,[400,330,1.32]],[7.8,[400,330,1.26]]]})+bubble(660,150,'എന്നാ ശരി, വെക്കട്ടെ.',410,N,pop(T,q.h_05,.3),'M700 208L640 268L760 208Z');
 if(T<s('h_07')-.25)return callScreen(T,e('h_05')+.45);
 if(T<s('h_08')-.25)return photo(T,s('h_07')-.25);
 if(T<s('h_09')-.4){const a=s('h_08')-.25;return reenaShot(T,null,{look:[[a,[4,9]]],nod:[[a,12],[a+4.5,15]],lid:.4,blink:[a+1.2,a+3.4],brow:[[a,-1],[a+4,-1.3]],light:[[a,.8],[a+1.4,.8],[a+1.9,0]],cam:[[a,[640,360,1]],[a+4.7,[590,340,1.24]]]});}
 if(T<s('h_10')-.3)return keyShot(T,s('h_09')-.4);
 if(T<s('h_11')-.4){const a=s('h_10')-.3;return reenaShot(T,null,{look:[[a,[8,4]],[a+1.2,[3,9]]],nod:[[a,7],[a+1.8,15]],lid:.4,blink:[a+1.1,a+3],light:[[a,0]],drop:[[a+1.2,0],[a+2.8,1]],cam:[[a,[590,300,1.5]],[a+3.6,[590,310,1.6]]]})+bubble(880,430,'ഒന്നുമില്ല.',214,N,.62*cl(Math.min((T-a-2)/.4,(a+3.7-T)/.3)),'M892 466L800 430L930 440Z');}
 if(T<s('h_12')-.4){const a=s('h_11')-.4;return reenaShot(T,null,{look:[[a,[3,9]],[a+.5,[3,9]],[a+1,[-2,2]]],nod:[[a,14],[a+1.1,3]],lid:.24,blink:[a+.7,a+2.6],brow:[[a,-1.2],[a+1.2,-.6]],mouth:-3,light:[[a,0]],drop:[[a,1]],cam:[[a,[580,310,1.5]],[a+3.4,[580,310,1.58]]]});}
 return outside(T,s('h_12')-.4,e('h_12')+.33);}
