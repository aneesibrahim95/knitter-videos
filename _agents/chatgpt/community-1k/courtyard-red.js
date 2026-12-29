(()=>{
const pair=s=>s+place(1080,0,1,true,s);
const opacity=a=>'opacity="'+a+'"';
const sky='<defs>'+lg('blueHour',['#d9eaf0','#ffedc6','#ffba78'])+lg('court',['#f1b579','#e1986a','#ae6258'])+lg('cakeSide',['#fff6de','#f3b880'])+lg('foil',['#fff1b7','#ffbf57'])+
'<radialGradient id="lit"><stop stop-color="#ffda86" stop-opacity=".9"/><stop offset="1" stop-color="#ffae50" stop-opacity="0"/></radialGradient></defs>'+
R(0,0,1080,460,'url(#blueHour)')+C(93,269,132,'url(#lit)')+C(93,269,43,'#fffada');
const foliage=pair(place(0,430,1,false,rep(10,i=>wrap('rotate('+(-45+i*11)+' 0 0)',P('M0 0Q-48 -55 -6 -125Q24 -88 0 0',i%2?'#486150':'#274948')+L('M0 0L-5 -106','#52606b',2))))+
 place(6,1088,.64,false,rep(8,i=>wrap('rotate('+(-14+i*14)+' 0 0)',P('M0 0Q-42 -70 -6 -164Q30 -96 0 0',i%2?'#203940':'#395251')+L('M0 0L-5 -128','#464066',2)))));
const ink='#1d2948',red='#bd3d23';
const word=(x,y,size,color,text)=>title(x,y,size,color,text);
const brand=logo(415,10,100)+'<text x="518" y="74" font-size="49" fill="'+ink+'" font-family="Georgia,serif" font-weight="bold" letter-spacing="-2">Knitter</text>';
const glints=pair(place(107,119,1,false,L('M0 0l-27 -2M8 -24l-19 -17M7 24l-20 14','#da8543',6)));
const hA=brand+word(540,184,75,ink,'നമ്മൾ 1,000 പേരായി!').replace('1,000','<tspan fill="'+red+'">1,000</tspan>');
const hB=logo(166,16,190)+L('M365 57V179','#b97650',2)+
 word(496,91,54,ink,'നമ്മൾ')+
 '<text x="402" y="182" font-family="K" font-weight="900" font-size="95" fill="'+red+'">1,000<tspan font-size="56" fill="'+ink+'"> പേരായി!</tspan></text>';
const hC=glints+word(540,151,54,ink,'നമ്മൾ 1,000 പേരായി!').replace('1,000','<tspan font-size="111" fill="'+red+'">1,000</tspan>');
const head=({A:hA,B:hB,C:hC})[index];
const home=family.palm(14,333,.76,'#586d59')+family.palm(1046,318,.82,'#405754')+family.palm(938,351,.56,'#657763')+
 rep(36,i=>C(i*32,360+Math.sin(i*5)*21,48+i%7,'#405d54'))+
 R(134,311,812,107,'#edb077')+
 rep(7,i=>place(164+114*i,327,1,false,R(0,0,67,93,'#6b3942',2)+R(6,6,55,80,'#ffe6a7')+L('M33 5V88M6 34H61','#995049',5)))+
 P('M90 320L230 249H850L990 320Z','#733640')+rep(47,i=>L('M'+(234+i*13.3)+' 252L'+(109+i*18.7)+' 316','#b4543a',10))+
 L('M215 252H865M98 319H982','#703634',12)+L('M222 245H858','#f89358',4)+
 rep(39,i=>C(110+i*22.6,323,2.4,'#ffda95'));
const yard=R(0,410,1080,670,'url(#court)')+
 rep(13,i=>L('M'+(540+(i-6)*104)+' 410L'+(540+(i-6)*340)+' 1080','#fec497',1.6,opacity(.14)))+
 [453,511,591,701,863,1071].map(y=>L('M0 '+y+'H1080','#fec497',1.7,opacity(.16))).join('')+
 E(545,707,477,285,'url(#lit)',opacity(.54))+
 rep(80,i=>E((i*371)%1080,422+(i*199)%650,2+i%4,1.7,i%2?'#ffbb54':'#f58b76','transform="rotate('+(i%60-30)+' '+(i*371%1080)+' '+(422+i*199%650)+')" opacity=".55"'));
function dessert(){
 return E(0,2,142,17,'#301b39',opacity(.42))+P('M-46 -83H46L26 -22L83 -9V0H-83V-9L-26 -22Z','#703548')+
 E(0,-89,124,21,'#713545')+R(-124,-107,248,20,'#974953',7)+E(0,-107,124,20,'#ffbe71')+
 E(0,-111,97,16,'#fff6d9')+R(-77,-180,154,65,'url(#cakeSide)',5)+E(0,-116,77,11,'#ecac72')+
 L('M-76 -137Q0 -117 76 -137','#b45845',8)+R(-77,-181,154,17,'#fff9df',6)+
 rep(11,i=>E(i*14-70,-165,7,8+i%3*6,'#fff9df'))+E(0,-181,77,14,'#fffbee')+
 rep(7,i=>C(i*21-63,-179-9*Math.sin(i*.52),7,'#c73448')+C(i*21-65,-182-9*Math.sin(i*.52),2,'#ffada0'))+
 rep(3,i=>place((i-1)*29,-187,1,false,R(-4,-29,8,32,'#f5814d',2)+L('M-3 -21l6 -4M-3 -10l6 -4','#fff1bc',3)+C(0,-41,35,'url(#lit)')+P('M0 -32Q-11 -35 2 -56Q13 -33 0 -32','#fffbc1')));
}
const castShadows=[];
function lateShadow(x,y,h){
 return wrap('translate('+x+' '+y+') skewX(65)',P('M-19 0L-14 '+h*.46+' Q-27 '+h*.83+' -8 '+h*.86+'Q-11 '+h*1.1+' 1 '+h+'Q13 '+h+' 8 '+h*.84+'Q26 '+h*.8+' 16 '+h*.44+'L18 0Z','#552e49',opacity(.18)));
}
const seen=new Set(['prad','aadi','malu','ashaSpecial']);
function w(id,...pose){
 if(seen.has(id))throw Error('Repeated guest '+id);
 seen.add(id);
 const [x,y,k,,,,seated]=pose;
 castShadows.push(lateShadow(x,y,k*(seated?165:250)));
 return gather(id,...pose).replace('#ae633c','#301932');
}
lady('ram7','രമ്യ',remya,D7);
male('anil7','അനിൽ',anil,D7);
lady('sr6','ശ്രീജ',sreeja,D6);

castShadows.push(lateShadow(795,458,38),lateShadow(484,1052,30),lateShadow(624,1031,30),lateShadow(887,1050,35));
const guests=
 w('ram7',64,492,.17,2,false,3)+w('anil7',176,463,.153,4,true,5)+
 w('leela',301,446,.161,4,false,4,true)+w('raj',414,437,.168,4,true,3,true)+
 w('bindu',562,452,.158,2,false,2)+w('sur',667,468,.164,1,true,4)+
 w('fai',946,469,.172,2,true,4)+

 w('kl',62,717,.198,4,false,1,true)+w('kj',192,730,.205,3,true,4,true)+table(121,760,.38)+
 w('viv',321,691,.174,4,false,3)+w('nee',436,623,.135,2,true,3)+
 w('meera',674,647,.165,2,false,2,true)+w('manu',792,686,.18,4,true,2,true)+
 place(797,459,.48,false,ashaArt.replace('#9cb3aa','#d09d69'))+
 w('shaf',910,730,.19,4,false,1)+w('sr6',1021,689,.17,2,true,6)+
 w('naz',62,1037,.219,4,false,2)+w('mother',196,985,.195,2,true,4,true)+
 w('vin',278,1032,.223,3,false,3)+w('anj',393,955,.194,4,true,4)+
 w('div',758,958,.202,2,true,3)+w('mut',1008,1014,.225,4,true,2,true)+
 standing(13,882,1054,.225,0,true,3).replace('filter="url(#inked)"','')+
 place(105,218,.81,false,kids.replace('filter="url(#smallInk)"','').replace('<use href="#play"/>','').replaceAll('#ce8b56','#42233d'));
display(styleDefs(palettes[0])+sky+home+yard+foliage+head+castShadows.join('')+
 P('M480 766L640 790Q715 821 825 798Q858 776 621 758Z','#682d42',opacity(.21))+guests+place(545,767,1,false,dessert())+(index==='C'?C(545,676,37,'#fff4d9')+logo(504,635,82):''));
})();
