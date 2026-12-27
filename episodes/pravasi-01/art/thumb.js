// Thumbnails, drawn from the film's own figures. A = the question she hears every night. B = how short the call was.
const big=(x,y,s,size,f,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="K" font-weight="900" font-size="${size}" fill="${f}" stroke="#0b1230" stroke-width="${size*.17}" stroke-linejoin="round" paint-order="stroke">${s}</text>`;
const fit=(s,w,max)=>Math.min(max,100*w/tw(s,100)); // largest size that keeps the line inside w
const grad=`<defs><radialGradient id="bg" cx=".68" cy=".5" r=".8"><stop stop-color="#5f8fe0"/><stop offset=".5" stop-color="#2f559f"/><stop offset="1" stop-color="#1a2f6b"/></radialGradient><linearGradient id="warm" x1="1" x2="0"><stop stop-color="#ffb24a" stop-opacity=".55"/><stop offset=".45" stop-color="#ffb24a" stop-opacity="0"/></linearGradient><radialGradient id="cold"><stop stop-color="#bfe4ff" stop-opacity=".75"/><stop offset="1" stop-color="#9fd4ff" stop-opacity="0"/></radialGradient></defs>`;
const thumbs={
 A:()=>grad+R(0,0,1280,720,'url(#bg)')+rep(9,i=>C(90+(i*331)%1200,60+(i*157)%300,18+(i*7)%26,i%2?'#ffc861':'#bfe4ff','opacity=".13"'))
  +C(720,560,300,'url(#cold)')
  +G(1030,330,1.55,flip(reena(N,{look:[7,7],lid:.36,brow:-1.5,mouth:-13,nod:8})+arm(N,0,178,205,phone(N,N.skin,N.skinS))))
  +big(44,235,'പിന്നെന്താ?',fit('പിന്നെന്താ?',640,150),'#ffffff')+big(44,430,'വേറെന്താ?',fit('വേറെന്താ?',640,150),'#ffd23f'),
 B:()=>grad+R(0,0,1280,720,'url(#bg)')+C(330,360,430,'url(#cold)')
  +G(300,392,1,`<g transform="rotate(-6)">${R(-206,-350,412,740,N.ink,50)+R(-186,-330,372,700,'#23407c',36)+C(0,-168,92,'#ffcc79')}<clipPath id="av"><circle cx="0" cy="-168" r="86"/></clipPath><g clip-path="url(#av)">${R(-90,-260,180,180,'#cfe9e6')+G(-4,-152,.44,saji(DAY,{lid:.44,brow:-.9,mouth:-7}))}</g>${TXT(0,60,'01:40',116,'#ffd23f')+C(0,220,58,'#e4533f')+P('M-34 228Q0 202 34 228L29 243L13 238V225Q0 220 -13 225V238L-29 243Z','#fff')}</g>`)
  +G(1010,418,1.42,flip(reena(N,{look:[8,6],lid:.38,brow:-1.5,mouth:-13,nod:6})+armDown(N)))
  +big(520,150,'കോൾ കഴിഞ്ഞു!',fit('കോൾ കഴിഞ്ഞു!',650,130),'#ffffff')};
