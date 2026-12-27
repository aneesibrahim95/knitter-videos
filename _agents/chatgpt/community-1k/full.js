const family=groupK();
const place=(x,y,k,right,body)=>`<g transform="translate(${x} ${y}) scale(${right?-k:k} ${k})">${body}</g>`;
const portrait=(fn,pal,x,y,k,tilt=0,grin=true,reverse=x>540)=>{
 const key=fn.name;
 const pose={nod:tilt,smile:grin,mouth:10,look:[-3,-1],lid:.12,brow:.2,say:0};
 return place(x,y,k,reverse,('<defs>'+lg('top',pal.top)+lg('shirt',pal.shirt)+'</defs>'+fn(pal,pose)).replaceAll('#top)','#top'+key+')').replaceAll('#shirt)','#shirt'+key+')').replace('id="top"','id="top'+key+'"').replace('id="shirt"','id="shirt'+key+'"'));
};
const guest=(name,x,y,k)=>place(x,y,k,x>540,family.person(name,{smile:1},3));
// Combine the original close-up rigs with standing poses. Keep the head at its native aspect ratio.
const cast=[
 [biju,DAY,'#ff8f6b','#b06a45','pants','#36405e'],
 [sister,DAY,'#a24fb0',DAY.skin,'kurta','#ffd7ef'],
 ['lissy',null,'#b8323e','#ef9f6a','sari','#a42c40','#ffd24a'],
 ['jose',null,'#f0e2c8','#ef9f6a','mundu','#fff9eb','#d4a23a'],
 ['alan',null,'#4c8fe0','#ef9f6a','pants','#273650'],
 [relative,DA,'#ffb53e','#c4774f','sari','#6a4bb5','#ffcc79'],
 [vinod,DA,DA.shirt[0],DA.sskin,'pants','#334259'],
 [anju,DA,DA.top[0],DA.skin,'kurta','#76224f'],
 [amma,DA,'#fff0d2','#cf8159','sari','#a5324a','#ffc45b'],
 [ammachi,DAY,'#fffaf0',DAY.skin,'sari','#fffdf4','#e0a93c'],
 [saji,DAY,DAY.shirt[0],DAY.sskin,'pants','#31405c'],
 [reena,DAY,DAY.top[0],DAY.skin,'kurta','#fff5d8'],
 [divyaStand,D3,D3.top[0],D3.skin],
 [pradeepStand,D3,D3.shirt[0],D3.sskin],
 [muthashi,D3,'#5c7f5a','#c47a53','sari','#b9a3dc','#6d549e']
];
function standing(i,x,y,k,gesture){
 const [fn,t,c,skin,style,fabric,trim]=cast[i], id='actor'+i;
 const mirror=x>540, ker=!t;
 const raw=ker?guest(fn,0,0,1):portrait(fn,t,0,0,1,(i%3-1)*4,true,false);
 const legs=rep(2,j=>{
   const a=j?1:-1;
   return L('M'+a*76+' 553L'+a*94+' 1089',style==='sari'||style==='mundu'?skin:fabric,style==='pants'?137:95)
    +E(a*91+18,1130,74,30,style==='pants'?'#4d3340':skin)
    +L('M'+(a*91-48)+' 1150h124','#603c39',17);
 });
 const drape=style==='sari'||style==='mundu'?
    P('M-195 495H191L215 1088Q0 1110 -211 1088Z',fabric)+
    P('M-85 500L-139 1091H-88L-68 524L-56 1092H-18L-44 500Z','#23223c','opacity=".15"')+
    L('M-196 1052Q0 1072 200 1052',trim,21):style==='kurta'?
    P('M-198 500H185L238 851H-235Z',c)+L('M-220 825H222',fabric,13):'';
 const limb=(a,path)=>arm([a*158,235],...path,c,skin,{ws:85,wf:54,h:34,cut:.54});
 const left=gesture===1?[[-229,379],[-274,186]]:gesture===2?[[-223,450],[-14,530]]:[[-204,407],[-182,633]];
 const right=gesture===2?[[209,440],[18,525]]:[[194,412],[168,626]];
 const body=style?legs+drape+(ker?R(-146,320,292,style==='pants'?260:184,c,12):'')+
    '<use href="#'+id+'"/>'+limb(1,right)+limb(-1,left):'<use href="#'+id+'"/>';
 const split=ker?110:142;
 const figure='<defs><g id="'+id+'">'+raw+'</g><clipPath id="h'+i+'">'+R(-400,-300,800,split+300,'white')+'</clipPath><clipPath id="b'+i+'">'+R(-400,split-1,800,1200,'white')+'</clipPath></defs>'+
    '<g transform="translate(0 '+split+') scale(.70 .92) translate(0 -'+split+')" clip-path="url(#b'+i+')">'+body+'</g>'+
    '<use href="#'+id+'" clip-path="url(#h'+i+')"/>';
 return E(x,y,54,9,'#ae633c','opacity=".27"')+place(x,y-1076*k,k,mirror,figure);
}
const title=(x,y,size,color,line)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="K" font-weight="900" font-size="${size}" fill="${color}">${line}</text>`;
const kids=E(469,1025,46,8,'#cf9060')+E(613,1025,46,8,'#cf9060')+
 place(469,765,.32,false,L('M-50 490V790M52 490V790',DA.skin,46)+E(-38,795,46,20,'#c93744')+E(66,795,46,20,'#c93744')+
 malu(DA,{smile:true,look:[3,-6],nod:-4})+L('M-83 306L-69 431',DA.skin,31)+C(-69,431,20,DA.skin)+
 arm([64,209],[140,135],[166,-17],'#ffc845',DA.skin,{ws:52,wf:32,h:23,cut:.55}))+
 place(613,815,.32,true,aadi(D3,{smile:true,look:[4,-7],nod:-7,far:[[157,80],[167,-173]]}))+
 P('M540 781C522 754 471 701 481 667Q504 618 540 663Q586 618 609 667C624 701 574 751 540 781Z','#dc3843')+
 C(522,760,10,DA.skin)+C(560,760,10,D3.skinS)+L('M496 675Q504 657 514 661','#ff9380',7);
document.querySelector('svg').innerHTML='<defs>'+family.colors+lg('sky',['#fff9e6','#ffbc70'])+'</defs>'+
 R(0,0,1080,1080,'url(#sky)')+C(540,517,411,'#fff3ca')+
 family.palm(24,309,1.05,'#f3b061')+family.palm(1062,314,1.07,'#f3b061')+
 title(192,125,65,'#182745','നമ്മൾ')+title(511,135,121,'#c53937','1,000')+title(847,125,62,'#182745','പേരായി!')+
 R(0,453,1080,627,'#ffdfa6')+R(0,584,1080,496,'#ce794e')+R(0,610,1080,470,'#ffd399')+
 R(0,885,1080,195,'#ffdda7')+
 rep(9,i=>standing(i,77+i*116,557,[.279,.267,.27,.281,.29,.266,.285,.271,.256][i],[0,0,2,0,1,0,0,1,2][i]))+
 standing(9,84,1026,.297,2)+standing(10,217,1026,.321,1)+standing(11,346,1026,.308,0)+
 standing(12,733,1026,.309)+standing(13,865,1026,.327)+standing(14,997,1026,.294,1)+kids;
