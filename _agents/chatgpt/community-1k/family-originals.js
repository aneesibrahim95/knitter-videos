const n=+index.slice(1);
const setting=styleDefs(palettes[0])+room;
const titles=['','പ്രദീപ്','അഞ്ജു','റീന','നസീറ','ജോസ്','അലൻ','മനു','വിവേകും നീതുവും','അരുൺ','നിഖിൽ','ഫൈസൽ','ലീല ടീച്ചർ','ബിന്ദു','രാജൻ'];
const heading=n===8?title(540,85,43,cream,titles[n])+title(540,135,25,g,'Knitter'):
 banner.replace('പ്രദീപ്',titles[n]).replace('font-size="82"', 'font-size="'+(n===12?60:n===11?68:77)+'"');
const sofa=feet+linen.replaceAll('#bb5d49','#576799').replaceAll('#f2ae7b','#dcd6e3').replaceAll("url(#armLight)","url(#linenArm)").replaceAll("url(#seatTop)","url(#linenSeat)")+E(540,655,383,31,'#664055',o(.18));
const textile='<defs>'+lg('linenArm',['#fff9e9','#e7bd97'],.55,.92)+lg('linenSeat',['#fff5da','#d6a37c'])+'</defs>';

const shade='#351938',fade=o(.18);
const stool=(x,y,w)=>E(x,y+128,w,14,shade,o(.27))+R(x-w,y,2*w,128,'#577298',34)+R(x-w-3,y-14,2*w+6,60,'#94acc9',28)+L('M'+(x-w+10)+' '+(y+36)+'q'+(w-10)+' 12 '+(2*w-20)+' 0','#cbd7e6',3);
const legsFor=(m,slant,bend)=>{
 const s=m.skin,c=m.shirt,d=m.skirt,edge=m.trim,child=m.age<.8;
 /*LEGS*/
 const seatedCloth=child?lower:edge?
  lower.replace('#fff3da','none').replace('M-96 6Q-45 13 1 -5Q53 10 113 4Q52 37 2 13Q-76 44 -96 6','M-121 -39Q-41 -6 121 -48Q28 7 -121 -39'):
  lower.replace('M-162 -127H162L136 -16Q0 -65 -136 -16Z','M-151 -118Q-20 -105 149 -120L136 -16Q0 -65 -136 -16Z');
 return wrap('translate('+bend+' 0) skewX('+slant+')',shoes+seatedCloth);

};
// Wrist targets in the local sitting pose. Each side is posed separately.
const poses={
 shoulder:[212,-298,301,-258],elbow:[206,-186,264,-150],tuck:[181,-163,55,-99],
 high:[196,-217,177,-364],offer:[217,-147,292,-143],lap:[174,-148,37,-43],

 relaxed:[178,-148,76,-55],fold:[180,-145,-16,-86],knee:[180,-136,116,-19],
 across:[174,-161,-58,-132],waist:[202,-146,113,-146],drop:[215,-148,211,9],
 hi:[210,-180,246,-311],tell:[194,-129,275,-189],listen:[171,-160,83,-322],
 touch:[213,-227,318,-270],reach:[193,-145,289,-70],hug:[207,-306,315,-290],
 clasp:[165,-174,6,-51],mug:[179,-149,80,-198],turn:[168,-185,8,-239],
 chin:[145,-183,28,-382],heart:[177,-157,23,-249],page:[161,-163,119,-122],
 throw:[178,-189,261,-271],palm:[148,-148,34,-124],rest:[202,-184,228,-129]};

function sitter(id,x,y,k,flip,lean,slope,left,right,tilt=0,eyes=[-3,0],prop=''){
 const m=people[id],s=m.skin,edge=m.trim,c=m.shirt,child=m.age<.8,key='photo'+id;

 // Reuse the album's original facial expressions and native head geometry.
 let base=torso(id,flip,{smile:!['kj','viv','achan'].includes(id),look:eyes,nod:tilt,lid:.1,brow:.3});
 if(['son','sib'].includes(id))base=base.replace(/<path d="M-52 40Q-20 60[^>]*>/,'');
 const upper=(['kj','ka','kl'].includes(id)?P('M-182 248H160L179 550H-178Z',c):'')+base;
 const arms=(v,mode)=>{
  if(mode==='support')return L('M140 -285L219 -134',c,82);

  const [ex,ey,wx,wy]=poses[mode],a=v*ex,b=v*wx,angle=Math.atan2(wy-ey,b-a)*180/Math.PI;
  const start=v*(child&&['min','malu'].includes(id)?78:140),ax=start+(a-start)*.55,ay=-285+(ey+285)*.55;
  const width=child?48:59;
  return L('M'+start+' -281L'+a+' '+ey+'L'+b+' '+wy,shade,width+7,o(.16))+
    L('M'+start+' -285L'+a+' '+ey+'L'+b+' '+wy,s,width)+
    L('M'+start+' -285L'+ax+' '+ay,c,child?68:84)+
    at(ax,ay,Math.atan2(ay+285,ax-start)*180/Math.PI,L('M20 -29V29',cream,5,o(.56)))+
    (!child&&edge?at(b,wy,angle,L('M-27 -29V29',g,11)+L('M-42 -28V28',g,6)):'')+
    hand(b,wy,angle,s,child?1.94:2.43);
 };
 const mugSign=left==='mug'?-1:1;
 const item=prop==='flower'?pos(80,-206,L('M0 20L-11 -69','#495938',7)+P('M-5 -15Q-54 -10 -48 -51Q-6 -47 -5 -15','#648456')+bloom(-10,-75,43,'#ffcd35')):
 prop==='tea'?pos(mugSign*82,-223,R(-42,-30,84,78,'#fff6db',13)+E(0,-29,42,9,'#a44b24')+L('M-39 15H39','#bd7135',6)):
 prop==='book'?P('M-139 -188L0 -157L139 -188L114 -61L0 -31L-114 -61Z','#8d3c43')+P('M-132 -199Q-38 -203 0 -166Q42 -204 132 -199L116 -93Q44 -98 0 -62Q-45 -97 -116 -93Z','#fff0ce')+L('M0 -166V-63','#cca565',5):
 prop==='plane'?pos(258,-308,P('M-98 -74L138 -15L-44 27L-66 -17Z','#f8fbff')+P('M-66 -17L138 -15L-21 -5L-44 27Z','#96bfeb')):'';
 // Keep a single intact episode drawing. Only contour the outer clothing below the jaw.
 const w=child?139:166;
 const outline='M-430 -390H430V145H146Q'+w+' 175 '+w+' 305L'+(w-16)+' 435H-'+(w-16)+'L-'+w+' 305Q-'+w+' 175 -146 145H-430Z';
 const trunk=wrap('translate(0 -515)','<clipPath id="'+key+'">'+P(outline,'white')+'</clipPath><g clip-path="url(#'+key+')">'+upper+'</g>');
 const posed=wrap('rotate('+lean+' 0 -104)',trunk);
 // A foreshortened lap connects the leaning torso to the displaced knees.
 const knee=child?5:Math.round(32+slope*2.5);
 const lapShade=child?'':P('M-156 -122Q-115 -97 144 -121L'+(knee+134)+' -60L'+(knee-120)+' 3Q-177 -17 -156 -122',m.skirt)+
 pos(knee,0,(edge?
 P('M-141 -53Q-75 -123 74 -87Q140 -83 147 -35L136 22Q-6 4 -125 34Z',m.skirt)+
 P('M-136 -42Q-66 -111 92 -76Q9 -88 -63 -32L81 -50Q24 -6 -111 -7Z','#fff',o(.14))+
 L('M-107 23Q-54 -3 75 -11',shade,7,o(.13)):
 rep(2,u=>pos(u?69:-69,0,P('M-63 4Q-94 -102 5 -102Q87 -93 62 5Q-11 -17 -63 4Z',m.skirt)+
 P('M-60 -28Q-59 -106 30 -87L54 -62Q-3 -79 -60 -28','#fff',o(.14))+L('M-41 -1Q-4 -14 46 1',shade,8,o(.26))))));
 const shadow=E(x+(flip?-1:1)*k*(knee+5*slope),y+k*(child?337:edge?367:352),k*143,k*19,shade,o(.22));
 return shadow+place(x,y,k,flip,posed+wrap('scale(.91 1)',pos(knee,0,legsFor(m,slope,0))+lapShade)+
 wrap('rotate('+lean+' 0 -104)',item+arms(-1,left)+arms(1,right)));
}
const S=sitter;
const scenes=[
 null,
 ()=>fatherPose(dad)+mother+granny+boy+fatherPose(embrace)+contact,
 ()=>S('vin',389,646,.49,false,5,8,'knee','clasp',0)+S('anj',609,650,.48,true,5,-6,'relaxed','heart',2)+S('achan',171,667,.43,false,1,-4,'waist','knee',4)+S('mother',837,671,.45,true,7,3,'fold','clasp',1)+stool(513,739,98)+S('malu',514,752,.34,false,-3,9,'knee','hi',-7),
 ()=>S('saji',244,649,.54,false,1,5,'rest','heart',3)+S('reena',511,638,.538,true,4,-4,'elbow','knee',5)+S('gran',823,659,.5,true,8,7,'mug','fold',-2,[5,2],'tea')+S('alan',627,669,.38,true,1,-12,'clasp','throw',-3,[5,-2],'plane'),
 ()=>S('shaf',790,635,.58,true,2,-5,'rest','support',-1)+S('umma',242,665,.48,false,10,10,'relaxed','palm',1)+S('naz',482,655,.53,false,3,-8,'knee','tuck',8)+S('min',686,617,.313,true,2,-16,'lap','high',-8)+L('M648 561Q609 603 675 611',people.shaf.skin,25)+hand(674,611,-4,people.shaf.skin,.94),
 ()=>S('joe',239,644,.565,false,8,6,'knee','touch',-2)+S('lisy',788,645,.55,true,7,1,'rest','mug',0,[3,0],'tea')+S('anna',516,662,.504,true,-5,11,'page','page',4,[1,5],'book'),
 ()=>S('kj',468,634,.55,false,3,-8,'mug','relaxed',-3,[1,2],'tea')+S('kl',730,646,.523,true,9,9,'across','fold',2)+stool(180,705,118)+S('ka',202,705,.467,false,7,19,'knee','offer',-5),
 ()=>S('manu',404,636,.609,false,6,-8,'relaxed','lap',3)+S('meera',642,642,.59,true,9,-2,'clasp','reach',1),
 ()=>S('nee',354,638,.615,false,1,12,'clasp','palm',6)+S('viv',720,658,.595,true,9,-12,'knee','tell',-5),
 ()=>S('arun',544,635,.59,true,2,8,'lap','palm',3)+S('g4m',301,662,.52,false,3,-2,'mug','knee',2,[3,1],'tea')+S('g4w',775,647,.54,true,6,9,'across','heart',-2),
 ()=>S('asha',323,639,.555,false,3,-4,'relaxed','tuck',1)+S('nik',708,647,.58,true,6,13,'drop','offer',6)+S('daughter',497,667,.34,true,4,-13,'palm','touch',-6),
 ()=>S('fai',413,629,.46,false,-2,5,'knee','turn',5)+S('saj',655,635,.46,true,4,-6,'waist','heart',4)+S('father6',187,651,.427,false,3,3,'rest','palm',5)+S('mother6',880,652,.425,true,6,-4,'relaxed','fold',2)+stool(440,741,106)+stool(648,753,95)+S('son',449,745,.347,false,6,-7,'tuck','tell',-1)+S('sib',651,759,.31,true,8,17,'clasp','high',-4),
 ()=>S('anoop',320,638,.55,false,4,-7,'drop','clasp',-1)+S('daughterD',738,636,.56,true,8,8,'knee','fold',5)+stool(532,700,126)+S('leela',532,704,.465,false,-2,2,'clasp','hi',4,[1,1]),
 ()=>S('sur',265,643,.52,false,3,10,'relaxed','mug',3,[2,0],'flower')+S('bindu',489,646,.499,true,5,4,'heart','relaxed',-4)+S('ammu',714,646,.48,true,6,-8,'knee','listen',5)+stool(901,707,108)+S('aj',897,712,.456,true,5,-8,'drop','knee',2),
 ()=>S('dxb',204,642,.486,false,7,-9,'drop','touch',-2)+S('blr',871,642,.472,true,6,11,'rest','tuck',0)+S('lee',658,664,.481,true,7,5,'across','clasp',-2)+S('raj',420,674,.483,false,2,-5,'knee','palm',7)
];
const ordered=[[],[],['achan','vin','malu','anj','mother'],['saji','reena','alan','gran'],['umma','naz','min','shaf'],[],['ka','kj','kl'],[],['nee','viv'],[],['asha','daughter','nik'],['father6','fai','son','sib','saj','mother6'],[],['sur','bindu','ammu','aj'],['dxb','raj','lee','blr']];
function labelBand(){
 const ids=ordered[n].length?ordered[n]:pages[n-1][1];
 if([...ids].sort().join()!==[...pages[n-1][1]].sort().join())throw Error('Check family labels');
 const xs={2:[98,277,416,691,909],3:[184,384,674,876],4:[168,401,667,872],5:[200,400,822],6:[195,385,770],7:[352,716],8:[340,734],9:[181,378,797],10:[202,412,780],11:[92,250,415,663,817,983],12:[197,393,763],13:[177,375,671,884],14:[150,366,682,901]}[n];
 return R(0,899,1080,181,'#fff8e9')+L('M0 899H1080','#d59c59',4)+divider()+
 ids.map((id,i)=>title(xs[i],953,n===11?26:31,'#663732',people[id].name)).join('')+
 title(540,1037,35,'#23375a',now[n-1]);
}
display((n===8?setting.replace(pairs(lights(-52,3,405,96,10)),pairs(lights(-52,3,339,89,8))):setting).replace(banner,heading)+textile+sofa+scenes[n]()+(n===1?footer.replace('#fff0d1','#fff8e9').replace('#173d38','#23375a').replaceAll('#86452b','#663732'):labelBand()));
