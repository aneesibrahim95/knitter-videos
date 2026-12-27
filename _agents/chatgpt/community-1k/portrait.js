const family=groupK();
const place=(x,y,k,right,body)=>`<g transform="translate(${x} ${y}) scale(${right?-k:k} ${k})">${body}</g>`;
const portrait=(fn,pal,x,y,k,tilt=0,grin=true,reverse=x>540)=>{
 const key=fn.name;
 const pose={nod:tilt,smile:grin,mouth:10,look:[-3,-1],lid:.12,brow:.2,say:0};
 return place(x,y,k,reverse,('<defs>'+lg('top',pal.top)+lg('shirt',pal.shirt)+'</defs>'+fn(pal,pose)).replaceAll('#top)','#top'+key+')').replaceAll('#shirt)','#shirt'+key+')').replace('id="top"','id="top'+key+'"').replace('id="shirt"','id="shirt'+key+'"'));
};
const guest=(name,x,y,k)=>place(x,y,k,x>540,family.person(name,{smile:1},3));
const words=(y,size,color,line)=>`<text x="540" y="${y}" text-anchor="middle" font-family="K" font-weight="900" font-size="${size}" fill="${color}">${line}</text>`;
document.querySelector('svg').innerHTML=
 '<defs>'+family.colors+lg('sky',['#fff8de','#ffba6c'])+'</defs>'+R(0,0,1080,1080,'url(#sky)')+
 C(540,540,439,'#fff4cf')+
 family.palm(18,205,1.43,'#efa656')+family.palm(1060,218,1.53,'#efa656')+
 family.palm(152,345,.88,'#df804e')+family.palm(910,364,.82,'#df804e')+
 words(89,71,'#182745','നമ്മൾ')+words(262,211,'#c53937','1,000')+words(356,87,'#182745','പേരായി!')+
 R(0,585,1080,495,'#274957')+R(356,660,260,205,'#225699')+
 portrait(biju,DAY,66,485,.59,6)+guest('lissy',221,469,.57)+guest('jose',372,481,.62)+
 guest('alan',521,498,.58)+portrait(sister,DAY,694,485,.58,2)+
 portrait(vinod,DA,850,466,.6,-3)+portrait(relative,DA,1008,486,.6,3)+
 portrait(reena,DAY,82,683,.75,6)+portrait(saji,DAY,260,671,.71,-2)+
 portrait(ammachi,DAY,445,673,.69,3)+portrait(amma,DA,635,665,.69,3)+
 portrait(pradeep,D3,823,679,.73,-3)+portrait(anju,DA,1002,688,.76,6)+
 portrait(muthashi,D3,125,918,.98,4)+portrait(divya,D3,946,915,.98,5)+
 portrait(malu,DA,361,821,.84,1)+portrait(aadiBust,D3,717,876,.87,3)+
 L('M418 1033Q440 1037 456 995',DA.skin,29)+L('M661 1034L622 995',D3.skin,30)+
 '<g transform="translate(54 114) scale(.9)">'+P('M540 1060C512 1035 433 990 441 941C447 897 505 884 540 930C578 884 634 897 640 941C648 989 567 1038 540 1060Z','#ed3946','stroke="#fff4cf" stroke-width="9"')+
 L('M468 942Q477 921 501 923','#ff8b80',10)+E(449,978,20,25,DA.skin,'transform="rotate(-30 449 978)"')+E(630,978,20,25,D3.skin,'transform="rotate(30 630 978)"')+'</g>';
