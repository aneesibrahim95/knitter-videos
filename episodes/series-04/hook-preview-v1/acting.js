// Original Series 04 vector rig. Pure, deterministic scene at an audio timestamp.
function frame(t,cues){
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const step=(a,b)=>smooth((t-a)/(b-a))
const cue=n=>cues['h_'+String(n).padStart(2,'0')]
const start=n=>cue(n).start,end=n=>cue(n).end
const voice=n=>{
  const c=cue(n), i=(t-c.start)*60, j=Math.floor(i)
  if(t<c.start||t>=c.end)return 0
  return (c.env[j]||0)*(1-i+j)+(c.env[j+1]||0)*(i-j)
}
const hit=end(1),ask=start(10),answer=end(10),sit=start(6)
const breath=w=>Math.sin(t*(w?2.1:2.55)+(w?1:0))
const settle=step(sit,sit+Math.min(1.45,end(6)-sit))
const recoil=step(hit-.85,hit-.5)-step(hit+.25,hit+1.7)
const look=step(ask-1.05,ask-.52)
const flinch=step(answer-.1,answer+.25)-step(answer+.3,answer+1.3)
const blink=(w)=>Math.max(...(w?[hit+1.03,start(2)+1,sit+.46,ask-1.15,answer+2.7,start(13),start(15)+1]:
 [hit+.3,start(3)+.32,sit-.5,start(7)-.21,answer+.96,start(12),start(14)+.8,start(17)]).map(at=>smooth(1-Math.abs(t-at)/.115)))
const ink='#23184e',hair='#291750',gold='#ffca55',mint='#54edcf',pink='#ff5876',skin='#ff985e',sh='#d45357',cream='#fff1b0'
const rep=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('\n'),g=(t,s)=>'<g transform="'+t+'">'+s+'</g>',at=(x,y,k,s)=>g('translate('+x+' '+y+') scale('+k+')',s),
r=(x,y,w,h,c,a=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+a+'" fill="'+c+'"/>',
e=(x,y,a,b,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'"/>',o=(x,y,a,c)=>e(x,y,a,a,c),
p=(d,c,w=0)=>'<path d="M'+d+'" '+(w?'fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"':'fill="'+c+'"')+'/>',
grad=(id,a,b)=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>',
sky=r(0,0,1280,720,'url(#sky)')+o(770,189,122,'#ffd77c28')+o(770,189,82,'#ffe68945')+o(770,189,58,cream)+rep(48,j=>o(17+j*137%1270,j*j*17%243,1+j%3,'#ffffff88'))+rep(8,j=>r(j*193-97,90+j*47%172,110+j%3*63,9+j%3*6,'#ffc7bc66',12)),
palm=(x,y,k,c)=>at(x,y,k,p('0 0 Q-50 100 -23 370h21Q-40 130 0 0',c)+rep(7,j=>g('rotate('+(j*40-118)+')',p('0 0 Q42 -92 143 -49 Q109 -52 87 -37 L84 -46 79 -35 63 -30 61 -41 54 -25 Q29 -20 0 0',c)))),
town=rep(17,j=>at(j*87-30,360+j*31%90,1,r(0,0,96,300,'#5944a1')+r(17,18,20,26,'#ffac77')+r(46,18,20,26,'#b568a0')+p('-8 0L22 -33H71L104 0','#493383')))+palm(496,290,.91,'#403082')+palm(920,337,.73,'#423284')+palm(1142,199,1.6,ink)+palm(128,218,1.4,ink),
rain=rep(97,j=>p(((j*137+205-((j*71+t*325)%556)*.4)%1310)+' '+(((j*71+t*325)%556))+'l-8 20','#baf8ff60',3)),
face=(woman,mode)=>{

return (woman? r(-124,-105,183,323,hair,90)+o(-109,-25,59,hair)+o(-109,-27,40,'#432071')+r(-107,-3,60,12,gold,6):'')+
r(-47,43,70,119,sh,31)+r(-93,-96,190,201,skin,86)+p('75 -5Q135 28 87 32H68',skin)+
p('-87 -30 Q-34 -36 -29 13 Q-20 94 69 83 Q42 117 -21 109 Q-102 94 -87 -30',sh)+
(woman?p('-92 22 Q-141 -62 -72 -108 Q26 -171 97 -62 Q32 -62 5 -92 Q-4 -38 -55 -23 L-69 15',hair)+o(67,-36,5,'#ad254c'):
p('-89 46Q-140 -19 -92 -91Q-56 -138 -6 -123C42 -152 69 -113 116 -123Q125 -56 57 -61L-27 -68Q-28 -22 -58 -20L-57 27',hair)+p('-62 12Q-8 74 49 44L96 51Q99 116 46 118H8Q-61 113 -62 12',hair)+p('-76 -78Q-43 -124 32 -106Q-17 -102 -31 -82Z','#53308a'))+
o(-66,19,26,skin)+p('-75 20q9 -16 18 0',sh,7)+(woman?o(-68,44,10,gold)+o(-68,56,6,cream):'')+
e(9,32,20,9,'#ff7258')+
acting(woman,mode)
}

const acting=(w,m)=>{
 const down=w?(1-step(hit-1.2,hit-.86)+step(hit+.5,hit+1.7)-look+.58*step(answer+3,answer+5)):
 (step(hit+.13,hit+1)-step(sit-.6,sit+.63)+step(answer+.45,answer+1.95))
 const anger=w?0:1-step(hit-.09,hit+.57)
 const wide=w?recoil:flinch
 const hurt=w?step(hit-.38,hit+1.1):step(hit,hit+1)
 const lip=w?voice(10):Math.max(voice(1),voice(7),.33*flinch)
 const lid=blink(w),dy=3+down*9
 const eyes=[35,80].map((u,j)=>{
  const x=u-6*down+(w?2*look:0), ry=Math.max(1,(13+wide*5-down*4)*(1-lid))
  return lid>.85?p((x-9)+' '+dy+'q9 5 18 0',ink,4):e(x,dy,j?7:8,ry,ink)+(ry>6?o(x+2,dy-ry*.34,2,'white'):'')
 }).join('')
 const y=-22-11*wide, tilt=15*anger-11*hurt
 const brow=p('9 '+(y-tilt*.65)+'Q25 '+(y-4)+' 44 '+(y+tilt*.65)+'M71 '+(y+tilt*.65)+'L89 '+(y-tilt*.4),ink,7)
 const radius=12+14*anger+lip*5,open=lip*(w?10:11+6*anger)+wide*3
 const mouth=open>1.3?e(56,62,radius,open,w?'#a43250':'#b34651')+(open>5?p((58-radius)+' 59q'+(radius-2)+' -4 '+(radius*2-4)+' 0',cream,3):''):
 p('40 65q16 '+(-3-8*hurt)+' 32 -3',w?ink:skin,5)
 return eyes+brow+mouth
}
const person=(w,m)=>p('-161 360L-132 194Q-123 118 -40 115L8 115Q94 119 116 196L147 360',w?'url(#rose)':'url(#shirt)')+
(w?p('-74 118L-34 110Q-21 160 16 114L52 126Q-9 234 -74 118',skin)+p('-112 144L-65 115L124 281L139 374H49',gold)+p('-91 139L115 322',pink,9):
p('-56 114L20 160L-29 184L-83 125M20 160L40 128L14 114','#1793a9')+p('21 159L53 351','#057b99',5)+rep(3,j=>o(28+j*7,200+j*42,5,cream)))+g('rotate('+((w?9*(1-look)*step(hit+.8,hit+2)-4*recoil:9*(1-step(hit,hit+.5))+12*(step(hit+.4,hit+2)-step(sit,sit+1))+8*step(answer+.6,answer+2))+breath(w)*.7)+' 0 100)',face(w,m))

const lamp=x=>at(x,0,1,r(-5,0,10,89,ink)+o(0,117,94,'#ffbf4824')+o(0,117,58,'#ffbf4833')+o(0,116,27,cream)+p('-66 116Q-52 59 0 59Q52 59 66 116',gold)+r(-70,109,140,11,'#ff8c49',5)),
glass=p('-33 -86H33L23 0H-23','#9de3ff')+p('-31 -80L-21 -5H1L-3 -80','#5a73c2')+r(-36,-90,72,9,cream,4)+p('18 -71L13 -25','white',5),
kitchen=sky+town+rain+
rep(2,j=>at(j*1010,0,1,r(0,0,270,600,'#483089')+rep(5,a=>rep(3,b=>r(b*90+2,a*90,86,86,'#553899',8)))+r(0,192,270,20,ink)+rep(3,b=>at(b*80+16,105+b%2*22,1,r(0,0,60,86-b%2*22,['#ff765a','#39c3be',gold][b],14)+r(0,-4,60,14,ink,5)+r(12,23,36,23,cream,8)))))+
r(246,0,32,530,ink)+r(986,0,32,530,ink)+r(264,451,745,26,ink)+lamp(636)+
''
const flip=(x,y,k,s)=>g('translate('+x+' '+y+') scale(-'+k+' '+k+')',s)

const top=r(0,570,1280,150,'#6750bc')+r(0,569,1280,11,'#be8aef')+r(0,675,1280,45,ink)

const spill=rep(9,j=>{
 const elapsed=Math.max(0,t-hit+.99-j*.054)
 const x=754-(6+j*3)*Math.min(3,elapsed*4),y=Math.min(610+j%3*7,488+1050*elapsed*elapsed)
 return elapsed?g('rotate('+((j*47+Math.min(.37,elapsed)*460)%360)+' '+x+' '+y+')',e(x,y,3,6,cream)):''
})
const cup=at(822,505,1,g('rotate(-19)',p('-56 -39H56L47 44H-47','#b6e8ff')+r(-61,-42,122,12,cream,6)+r(-35,-24,23,63,'#6497d9',5)))+
p('1070 513Q1018 576 896 511',skin,45)+p('1078 488L1054 522','#c32769',72)+p('965 521l-9 43',gold,10)+r(850,483,74,52,skin,24)
const table=top+e(443,622,133,14,'#442880')+at(464,611,1,glass)

const after=t>=start(2)
const slide=after?settle*113:0
const hand=after?step(start(14),start(14)+.9)-step(start(15)+.2,start(15)+1.1):.92
const arm=at(0,0,1,p(''+(185+slide)+' 516Q'+(245+slide)+' 613 385 586',skin,53)+
 p((184+slide)+' 489l20 42','#128eaa',74)+r(350,558,82,53,skin,25)+
 rep(3,j=>p('399 '+(566+j*14)+'l'+(37-hand*14)+' '+(hand*6-3),sh,4)))
const meeraArm=after?p('1074 520Q1042 604 865 583',skin,51)+p('1083 503L1060 537','#c32769',73)+p('964 557l-4 48',gold,9)+
 at(763,592,1,p('-47 -71H47L41 0H-41','#b6e8ff')+r(-52,-79,104,12,cream,6)):g('rotate('+(-6*(1-step(hit-1.6,hit-1.05)))+' 1074 520)',cup)
const wide=kitchen+at(327+slide,287+settle*31+breath(false)*3,1.19,person(false))+flip(962+recoil*9,305+breath(true)*3,1.13,person(true))+table+arm+meeraArm+spill
const close=(w,m)=>at(w?-976:-23,-169,1.85,kitchen)+(w?flip(805+recoil*15,343+breath(true)*4,2.82,person(true,m)):at(462-flinch*10,343+breath(false)*4,2.82,g('rotate('+(m==='guilt'?11:0)+')',person(false,m))))+
(w?p('0 0H165Q304 92 255 236L292 302L258 313Q257 427 164 459Q353 502 390 720H0Z',ink):p('1280 0H1091Q1016 49 1034 196Q943 280 1036 351L1042 475Q898 532 863 720H1280Z',ink))

const zoom=(body,x,y,k)=>at(x*(1-k),y*(1-k),k,body)
let image=wide
if(t<hit-.63)image=zoom(wide,360,290,1+.11*step(0,hit))
else if(t<start(2))image=zoom(close(true),726,354,1+.05*step(hit-.6,hit+1.9))
else if(t<start(3))image=wide
else if(t<sit)image=zoom(close(false),495,324,1+.08*step(start(3),sit))
else if(t<end(7))image=zoom(wide,658,390,1+.12*settle)
else if(t<answer)image=zoom(close(true),735,331,1+.055*step(end(7),answer))
else if(t<start(12))image=close(false)
else if(t<start(14))image=wide
else if(t<start(17))image=zoom(wide,432,566,2.8)
else image=zoom(wide,652,343,1.18-.18*step(start(17),end(17)))
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><defs>'+grad('sky','#302281','#fc8293')+grad('rose','#ff4c77','#bc2166')+grad('shirt','#44e0c8','#0980af')+grad('deep','#25134c','#431982')+'</defs>'+image+'</svg>'
}
