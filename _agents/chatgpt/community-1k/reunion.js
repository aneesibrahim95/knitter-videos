const times=[5,19,5,5,5,5,75,52,24,5,9,2,5];
const photo=(n,x,y,w,h)=>`<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><canvas xmlns="http://www.w3.org/1999/xhtml" width="384" height="216" style="width:100%;height:100%;object-fit:cover" id="film${n}"></canvas></foreignObject>`;
function memories(){
 files.forEach((data,n)=>{
  const canvas=document.getElementById('film'+n);
  if(!canvas)return;
  const bytes=Uint8ClampedArray.from(atob(data),c=>c.charCodeAt(0));
  canvas.getContext('2d').putImageData(new ImageData(bytes,384,216),0,0);
 });
}
const family=groupK();
const place=(x,y,k,right,body)=>`<g transform="translate(${x} ${y}) scale(${right?-k:k} ${k})">${body}</g>`;
const portrait=(fn,pal,x,y,k,tilt=0,grin=true,reverse=x>540)=>{
 const key=fn.name;
 const pose={nod:tilt,smile:grin,mouth:10,look:fn===divyaStand||fn===pradeepKneel||fn===anju?[6,9]:fn===amma||fn===muthashi?[6,-6]:[6,1],lid:fn===saji||fn===jose?.34:.09,brow:.2,say:fn===anju||fn===jose||fn===amma?.5:0,...(fn===divyaStand?{near:[[-195,414],[-38,380]],far:[[178,415],[260,301]]}:fn===nazeeraStand?{near:[[-169,400],[48,357]],far:[[185,428],[260,325]]}:{})};
 return place(x,y,k,reverse,('<defs>'+lg('top',pal.top)+lg('shirt',pal.shirt)+'</defs>'+fn(pal,pose)).replaceAll('#top)','#top'+key+')').replaceAll('#shirt)','#shirt'+key+')').replace('id="top"','id="top'+key+'"').replace('id="shirt"','id="shirt'+key+'"'));
};
const guest=(name,x,y,k)=>place(x,y,k,x>540,family.person(name,{smile:name==='jose'?.6:1,lookX:6,down:name==='alan'?.28:0},name==='alan'?9:1));
// Combine the original close-up rigs with standing poses. Keep the head at its native aspect ratio.
const cast=[
 [vivek,D22,D22.shirt[0],D22.sskin,'pants','#36405e'],
 [jose,D5,D5.shirt[0],D5.sskin,'pants','#263149'],
 ['lissy',null,'#b8323e','#ef9f6a','sari','#a42c40','#ffd24a'],
 ['jose',null,'#f0e2c8','#ef9f6a','mundu','#fff9eb','#d4a23a'],
 ['alan',null,'#4c8fe0','#ef9f6a','pants','#273650'],
 [nazeeraStand,D4,D4.top[0],D4.skin],
 [vinod,DA,DA.shirt[0],DA.sskin,'pants','#334259'],
 [anju,DA,DA.top[0],DA.skin,'kurta','#76224f'],
 [amma,DA,'#fff0d2','#cf8159','sari','#a5324a','#ffc45b'],
 [ammachi,DAY,'#fffaf0',DAY.skin,'sari','#fffdf4','#e0a93c'],
 [saji,DAY,DAY.shirt[0],DAY.sskin,'pants','#31405c'],
 [reena,DAY,DAY.top[0],DAY.skin,'kurta','#fff5d8'],
 [divyaStand,D3,D3.top[0],D3.skin],
 [pradeepKneel,D3,D3.shirt[0],D3.sskin],
 [muthashi,D3,'#5c7f5a','#c47a53','sari','#b9a3dc','#6d549e']
];
function standing(i,x,y,k,gesture,mirror,lean=0){
 const [fn,t,c,skin,style,fabric,trim]=cast[i], id='actor'+i;
 const ker=!t;
 const seated=[2,3,8,9,14].includes(i);
 const floor=seated?898:i===13?862:1076;
 const original=ker?guest(fn,0,0,1):portrait(fn,t,0,0,1,lean*1.65,![0,6,11,14].includes(i),false);
 const raw=original.replaceAll('id="f','id="face'+i+'-').replaceAll('url(#f','url(#face'+i+'-')
   .replaceAll('id="e2','id="eye'+i+'-2').replaceAll('url(#e2','url(#eye'+i+'-2')
   .replaceAll('id="e8','id="eye'+i+'-8').replaceAll('url(#e8','url(#eye'+i+'-8')
   .replaceAll('r="2.6" fill="#fff"','r="3.6" fill="#fff"')
   .replaceAll('stroke-width="5.5"','stroke-width="6.5"');
 const legs=rep(2,j=>{
   const a=j?1:-1;
   return L('M'+a*76+' 553L'+a*(i%2?120:96)+' 1089',style==='sari'||style==='mundu'?skin:fabric,style==='pants'?137:95)
    +E(a*(i%2?120:96)+18,1130,74,30,style==='pants'?'#4d3340':skin)
    +place(a*(i%2?120:96),1120,1,false,style==='pants'?L('M-26 -4L10 5M0 -7L32 2','#f1c79c',8):L('M-28 -10Q18 -8 44 22','#743f30',15))+L('M'+(a*(i%2?120:96)-48)+' 1150h124','#603c39',17);
 });
 const drape=style==='sari'||style==='mundu'?
    P('M-195 495H191L215 1088Q0 1110 -211 1088Z',fabric)+
    P('M-85 500L-139 1091H-88L-68 524L-56 1092H-18L-44 500Z','#23223c','opacity=".15"')+
    L('M-196 1052Q0 1072 200 1052',trim,21):style==='kurta'?
    P('M-198 500H185L238 851H-235Z',c)+L('M-220 825H222',fabric,13):'';
 const limb=(a,path)=>{
   const [[ex,ey],[wx,wy]]=path,ang=Math.atan2(wy-ey,wx-ex)*180/Math.PI;
   const hand=place(wx,wy,1,false,'<g transform="rotate('+ang+')">'+
     E(7,0,44,32,skin)+L('M-18 -19Q5 -49 24 -34',skin,17)+
     L('M21 -11L48 -9M22 4L48 5M17 18L40 20','#6b352e',4,'opacity=".65"')+'</g>');
   return L('M'+a*158+' 235L'+ex+' '+ey+'L'+wx+' '+wy,'#663833',62,'opacity=".65"')+
    arm([a*158,235],...path,c,skin,{ws:85,wf:54,h:25,cut:.54})+
    L('M'+(ex+14)+' '+ey+'L'+(wx+14)+' '+wy,'#883832',11,'opacity=".33"')+hand;
 };
 const left=gesture===5?[[-210,440],[-24,456]]:gesture===3?[[-215,448],[72,382]]:gesture===1?[[-229,379],[-274,186]]:gesture===2?[[-223,450],[-14,530]]:[[-204,407],[-182,633]];
 const cup=L('M80 189Q55 169 87 145M120 190Q105 168 128 153','#fffdf5',8,'opacity=".82"')+R(49,221,112,124,'#fff9df',18)+R(54,244,102,83,'#ac5730',11)+E(105,238,53,11,'#723923')+L('M77 254v52','#ffce96',8);
 const right=gesture===3?[[221,407],[110,323]]:gesture===4?[[201,433],[324,297]]:gesture===5?[[236,400],[253,202]]:gesture===2?[[209,440],[18,525]]:[[194,412],[168,626]];
 const tailoring=style==='pants'?
    L('M-126 581H138','#1a1738',6,'opacity=".25"')+
    rep(2,j=>place(j===0?-82:82,662,1,false,P('M-52 0L-20 35L-47 395L-60 410Z','#11122a','opacity=".24"')+L('M-50 399h93','#ffffff',8,'opacity=".25"'))):'';
 const border=trim?L('M-195 1015Q0 1036 202 1015',trim,7)+L('M144 652L173 1048',trim,13)+
   rep(10,j=>C(j*40-176,1035+8*Math.sin(j*.33),6,trim)):
   style==='kurta'?rep(3,j=>rep(6,n=>flower(-160+n*62+(j%2)*26,660+j*56,10,i===7?'#ffc4d8':'#fff0ce')))+
   L('M-216 797H218',fabric,5):'';
 const cuff=(path,col)=>{let [[ex,ey],[wx,wy]]=path;
   return place(wx,wy,1,false,'<g transform="rotate('+(Math.atan2(ey-wy,ex-wx)*180/Math.PI)+')">'+R(40,-30,17,60,col,6)+R(64,-29,7,58,col,3)+'</g>')};
 const accessory=[1,2,5,7,8,9,11,14].includes(i)?cuff(left,'#ffc34e')+cuff(right,'#ffda74'):cuff(left,'#243045');
 const wood='#783f31',rail='#ad5a37';
 const chair=L('M-178 925L-130 610L-231 184M124 922L182 620',wood,42)+
   L('M-195 600H234',rail,75)+L('M-228 193L-158 507','#bf7344',61)+
   L('M-230 201L-160 511','#e79953',12)+R(-178,540,430,61,'#2e615f',28);
 const seatedLegs=chair+
   rep(2,j=>place(180+j*122,930,1,false,E(20,7,78,24,skin)+L('M-35 21H91M-8 -6L34 17','#5c352c',15)))+
   P('M-174 455H132Q220 446 316 482Q379 492 371 568L396 891Q298 933 116 899L81 649Q-183 667 -174 455Z',fabric)+
   P('M-134 554Q-62 600 148 591L205 897L116 899L81 649Q-127 660 -134 554Z','#552036','opacity=".24"')+
   L('M125 865Q272 897 385 848',trim,18)+L('M138 840Q243 866 378 824',trim,7)+
   L('M170 588L225 849M202 575L255 856M305 571L329 841','#452242',9,'opacity=".22"');
 const chairArm=L('M-197 920L-145 617L-176 428H23L60 576',wood,31)+L('M-189 423H42',rail,40);
 const body=seated?seatedLegs+'<g clip-path="url(#lap'+i+')"><use href="#'+id+'"/></g>'+chairArm+
    (gesture===3?cup:'')+limb(1,right)+limb(-1,gesture===3?left:[[-153,421],[92,490]])+cuff(gesture===3?left:[[-153,421],[92,490]],'#ffc14b'):
    style?legs+drape+(ker?R(-146,320,292,style==='pants'?260:184,c,12)+P('M124 350L145 350V490L114 490Z','#251c3d','opacity=".16"'):'')+
    '<use href="#'+id+'"/>'  +border+tailoring+(gesture===3?cup:'')+limb(1,right)+limb(-1,left)+accessory:'<use href="#'+id+'"/>';
 const split=ker?110:142;
 const folds=style==='sari'||style==='mundu'?P('M134 628Q126 863 88 1046L157 1047Z','#36203d','opacity=".17"')+L('M-22 708L-8 1035M9 738L30 1035','#fff6ca',9,'opacity=".38"'):'';
 const figure='<defs><clipPath id="lap'+i+'">'+R(-300,0,640,523,'white')+'</clipPath><g id="'+id+'">'+raw+'</g><clipPath id="h'+i+'">'+P('M-540 -300H540V93H83L29 122V'+split+'H-30V120L-93 93H-540Z','white')+'</clipPath><clipPath id="b'+i+'">'+R(-540,split-1,1080,1200,'white')+'</clipPath></defs>'+
    '<g transform="translate(0 '+split+') scale(.70 .92) translate(0 -'+split+')" clip-path="url(#b'+i+')">'+body+(seated?'':folds)+'</g>'+
    '<g transform="translate(0 '+split+') scale(1.20) translate(0 -'+split+')"><use href="#'+id+'" clip-path="url(#h'+i+')"/></g>';
 return E(x,y,54,9,'#ae633c','opacity=".27"')+place(x,y-floor*k,k,mirror,'<g filter="url(#inked)"><g id="pose'+i+'" transform="rotate('+lean+' 0 1076)">'+figure+'</g></g><use href="#pose'+i+'" />');
}
const title=(x,y,size,color,line)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="K" font-weight="900" font-size="${size}" fill="${color}">${line}</text>`;
function flower(x,y,r,c){
 return place(x,y,r/10,false,rep(5,j=>E(0,-7,4.6,7,c,'transform="rotate('+j*72+')"'))+C(0,0,4,'#ffbd46'))
}
const kids=E(462,1031,58,10,'#ce8b56')+E(670,1013,55,9,'#ce8b56')+
 '<g filter="url(#smallInk)"><g id="play">'+place(493,788,.31,false,
   L('M-44 482L-63 667L-93 793M54 496L130 624L210 594',DA.skin,48)+
   E(-75,791,50,23,'#c93744')+E(222,594,51,23,'#c93744','transform="rotate(-25 222 594)"')+
   '<g transform="rotate(7 0 510)">'+arm([66,204],[149,225],[191,157],'#ffc845',DA.skin,{ws:48,wf:33,h:22,cut:.42})+
   malu(DA,{smile:true,look:[6,7],nod:7,sway:16})+L('M-83 303L-167 352',DA.skin,32)+C(-167,352,22,DA.skin)+'</g>')+
 place(676,805,.314,true,
   L('M-39 414L-88 522L-161 534',D3.skin,48)+E(-151,544,49,19,D3.skin)+
   L('M46 410L72 513L47 636',D3.skin,47)+E(70,639,48,21,D3.skin)+
   '<g transform="rotate(9 0 407)">'+aadiBust(D3,{smile:true,look:[6,5],nod:8,near:[[-164,235],[-202,163]],far:[[161,276],[220,209]]}).replaceAll('640','426')+
   P('M-105 380H110V465H22L0 439L-16 465H-109Z','#d84a36')+L('M-100 391H104','#b73b32',9)+'</g>')+
 '</g></g><use href="#play"/>'+E(578,1013,33,7,'#db9864')+'<g transform="translate(10 12)">'+C(567,924,35,'#fffbea')+
 P('M536 908Q550 926 592 900Q603 912 602 926Q574 948 540 945Q526 926 536 908','#dc3944')+
 P('M542 949Q576 957 599 938Q579 972 542 949','#178d89')+L('M545 939Q575 934 597 914','#ba273f',3)+E(555,901,10,5,'#ffffff')+'</g>';
const inked=`<filter id="inked" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
 <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="edge"/>
 <feFlood flood-color="#392337" flood-opacity=".92"/><feComposite in2="edge" operator="in" result="ink"/>
 <feOffset in="SourceAlpha" dx="-14" dy="-10" result="dark"/>
 <feComposite in="SourceAlpha" in2="dark" operator="out" result="shade"/>
 <feFlood flood-color="#381535" flood-opacity=".32"/><feComposite in2="shade" operator="in" result="shadow"/>
 <feOffset in="SourceAlpha" dx="7" dy="9" result="lit"/>
 <feComposite in="SourceAlpha" in2="lit" operator="out" result="rim"/>
 <feFlood flood-color="#ffdf98" flood-opacity=".5"/><feComposite in2="rim" operator="in" result="gold"/>
 <feMerge><feMergeNode in="ink"/><feMergeNode in="SourceGraphic"/><feMergeNode in="shadow"/><feMergeNode in="gold"/></feMerge>
</filter>`;
const house=R(136,269,792,149,'#fff0c8')+
 rep(5,i=>R(186+152*i,313,93,114,'#986142',3)+R(195+152*i,321,75,95,'#4e554d')+
 rep(4,j=>R(200+152*i,331+20*j,68,6,'#906c53')))+
 R(105,267,846,37,'#633b35')+P('M96 272L221 186H844L971 272Z','#b95b40')+
 rep(42,i=>L('M'+(217+i*15.4)+' 191L'+(109+i*20.6)+' 272','#d87950',12))+
 rep(3,i=>L('M'+(188-i*30)+' '+(208+i*22)+'H'+(877+i*30),'#914436',5,'opacity=".48"'))+
 L('M218 187H848','#8d4337',12)+L('M99 276H967','#813d33',13)+
 rep(7,i=>R(142+i*128,299,16,134,'#8d513c')+R(135+i*128,297,30,14,'#ab6643'));
const trees=rep(27,i=>C(i*44,396+17*Math.sin(i*2),57+(i%3)*10,i%2?'#92ac77':'#aac17d'))+
 rep(32,i=>C(i*36,420+10*Math.cos(i*4),56,i%2?'#598e71':'#619879'));
const pot=(x,y,k)=>place(x,y,k,false,
 E(0,0,55,9,'#d99357')+rep(7,i=>`<g transform="translate(0 -58) rotate(${i*22-66})">`+E(0,-46,15,61,i%2?'#397965':'#21584c')+'</g>')+
 flower(-34,-130,15,'#fd714c')+flower(11,-144,12,'#fff4b5')+flower(43,-123,12,'#fe9465')+P('M-43 -69H43L30 -4Q0 5 -30 -4Z','#b55038')+R(-48,-76,96,19,'#e87747',6)+L('M-31 -36H31','#ef9b64',6));
const garland=L('M0 122Q540 191 1080 122','#78402c',3)+files.map((_,n)=>{
 const x=52+n*81.3,y=122+138*(x/1080)*(1-x/1080);
 return `<g transform="translate(${x} ${y}) rotate(${[5,-4,3,-5][n%4]})">`+
 R(-37,5,76,56,'#94402f',2,'opacity=".32"')+R(-38,2,76,55,'#fffdf4',2)+photo(n,-35,6,70,44)+R(-4,-6,8,18,'#a55437',1)+'</g>';
}).join('');
function table(x,y,k){
 return place(x,y,k,false,E(0,5,69,9,'#b86141','opacity=".28"')+
 L('M-45 0L-38 -65M45 0L38 -65M0 -8V-60','#834229',10)+
 R(-61,-70,122,14,'#924434',6)+E(0,-70,61,12,'#da8750')+
 E(-12,-73,32,7,'#fff4d8')+rep(4,j=>E(-32+12*j,-78-j%2*5,9,5,'#c16a22'))+
 R(28,-98,16,26,'#ffefcc',3)+R(30,-94,12,19,'#994725',2));
}
document.querySelector('svg').innerHTML='<style>g[id^="actor"] path:not([stroke]), #play path:not([stroke]) {stroke:#3b203947;stroke-width:3;stroke-linejoin:round;paint-order:stroke fill} clipPath path {stroke:none!important}</style><defs>'+inked+inked.replace('inked','smallInk').replace('radius="5"','radius="1.5"').replace('-14','-4').replace('-10','-3').replace('dx="7" dy="9"','dx="2" dy="3"')+family.colors+lg('sky',['#fffae6','#ffc47e'])+'</defs>'+
 R(0,0,1080,1080,'url(#sky)')+C(544,448,320,'#fff4cb')+
 family.palm(8,275,1.06,'#ebab61')+family.palm(1076,276,1.09,'#ebab61')+
 title(192,95,60,'#182745','നമ്മൾ')+title(511,103,111,'#c53937','1,000')+title(847,95,59,'#182745','പേരായി!')+
 '<g opacity=".40">'+house+'</g>'+trees+R(0,418,1080,662,'#ffddac')+
 P('M0 639Q378 537 658 620T1080 600V1080H0Z','#ffd39b')+
 P('M0 846Q523 718 1080 916V1080H0Z','#ffe3b6')+
 rep(42,j=>E((j*163)%1080,460+(j*131)%610,8+j%14,2.5,'#da9a62','opacity=".28"'))+
 rep(22,j=>flower((j*151)%1080,394+17*Math.sin(j),6,j%2?'#fff6cc':'#f4875f'))+
 garland+pot(391,498,.49)+pot(1070,775,.58)+
 standing(2,64,551,.237,4,false,3)+standing(3,231,554,.222,3,true,3)+table(153,627,.72)+
 standing(4,346,542,.214,5,true,2)+
 standing(0,460,544,.224,3,false,2)+standing(1,611,563,.24,4,true,1)+
 standing(9,732,548,.217,4,false,2)+standing(10,871,540,.223,3,true,3)+standing(11,991,601,.246,4,true,3)+
 standing(5,60,939,.247,0,false,2)+standing(8,173,955,.245,4,false,1)+
 standing(6,301,983,.269,3,true,2)+standing(7,408,855,.217,4,false,1)+
 L('M460 683Q518 755 572 701','#965f4a',2.5)+'<g transform="translate(46 162)">'+P('M526 535C494 511 435 456 466 426Q496 397 526 435Q562 398 589 430C618 467 553 521 526 535','#e33b46')+P('M526 527l-8 15h16Z','#bc2a42')+L('M477 451Q478 431 498 432','#ff9194',8)+'</g>'+
 standing(12,752,835,.21,0,false,4)+standing(14,1005,928,.257,3,true,2)+
 standing(13,870,1021,.243,0,true,4)+kids;
memories();
