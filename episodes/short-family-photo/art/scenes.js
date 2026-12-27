const SHOTS=[], TAIL=2.5;
function albumBoard(ink,now){
 const {black,dark,white,gold,red,leaf,rose,repeat,g,p,e,line,lift,hatch,defs,bloom,person}=albumArt(ink);
 const paper=ink?'#fff6dc':'#fff1c9';
 const rect=(x,y,w,h,c)=>p(`M${x} ${y}h${w}v${h}h-${w}Z`,c);
 function frond(x,y,s,r){
  return g(x,y,s,r,repeat(15,i=>{
   const j=i*20, h=120*Math.sin(.3+i*.19);
   return p(`M${j} 0q15 -${h*.8} 69 -${h}l-47 ${h}Z`,leaf)+p(`M${j} 0q38 28 55 ${h}l-36 -${h}Z`,dark);
  })+line('M0 0H340',dark,7));
 }
 const bg=rect(0,0,1080,1920,ink?white:'#f4c966')+e(670,548,193,193,ink?red:'#ffebae')+
 frond(70,540,1.2,-28)+frond(1020,560,1.3,211)+
 p('M40 645 Q188 521 338 630Q494 522 679 612Q850 528 1044 615V1260H40Z',leaf)+
 hatch('M50 656Q540 525 1020 676V980H50Z')+
 lift(p('M56 302H1030V399H56Z',dark)+repeat(14,i=>p(`M${60+i*70} 389l38 69 34 -69Z`,i%2?gold:white)))+
 repeat(2,i=>g(i?963:110,393,1,0,rect(-47,0,94,888,dark)+line('M-28 6V865',leaf,10)+repeat(9,j=>bloom(i?-53:53,30+j*49,.9,j%2?gold:rose))));
 const group=now?person(588,610,1.04,'dad',-4,false)+person(321,839,1.42,'mom',-9)+person(681,921,1.41,'daughter',8):
 person(377,697,1.43,'dad',-8,false)+person(650,947,1.33,'kid',10);
 const petals=repeat(3,j=>repeat(19,i=>bloom(89+i*51,1200+j*36+25*Math.sin(i*.31),1.05,[gold,red,white][j],8)));
 const photo=`<g clip-path="url(#photo)">${bg+group+petals}</g>`;
 const copy=now?['അമ്മേ ഇത്തവണ','ടൈമർ വെച്ചിട്ടുണ്ട്.']:['ഇതിലും അമ്മയില്ല.'];
 const caption=copy.map((t,i)=>`<text x="501" y="${(now?1334:1376)+i*82}" text-anchor="middle" font-family="KnitterML" font-weight="900" font-size="64" fill="${black}">${t}</text>`).join('');
 const mount=rect(0,0,1080,1920,ink?dark:'#124541')+repeat(34,i=>line(`M0 ${i*58}h1080`,ink?leaf:'#1b5148',2))+
 g(2,100,1,-4,rect(-22,36,1040,1620,ink?'#99b0bc':'#be8547'))+
 lift(rect(29,239,1022,1299,paper)+photo+caption+line('M83 1262H996',gold,3))+
 repeat(2,i=>g(i?876:157,i?301:312,1,i?32:-31,rect(-124,-27,248,54,ink?red:'#e5a944')+repeat(7,j=>line(`M${-117+j*35} -24l21 48`,ink?white:'#ffd47a',4))));
 return defs+mount+frond(-40,1770,1.4,-28)+frond(1110,1730,1.55,197)+
 repeat(6,i=>lift(bloom(160+i*158,1698+70*Math.cos(i),2.22,i%2?white:gold,12)))+
 repeat(8,i=>bloom(50+i*143,28+68*Math.sin(i),1.75,i%2?gold:rose))+
 '<rect width="1080" height="1920" opacity=".13" filter="url(#grain)" style="mix-blend-mode:multiply"/>';
}
const BOARDS={A_album:()=>albumBoard(false,false),A_timer:()=>albumBoard(false,true),B_album:()=>albumBoard(true,false),B_timer:()=>albumBoard(true,true)};

// Two rows, each with identical story beats across both looks, for approval only.
BOARDS.comparison=()=>['A_album','B_album','A_timer','B_timer'].map((key,i)=>
 '<g transform="translate('+((i%2)*540)+' '+(Math.floor(i/2)*960)+') scale(.5)">'+
 BOARDS[key]().replace(/(id="|url\(#)(lift|photo|hatch|grain)/g,'$1'+key+'_$2')+'</g>').join('');
