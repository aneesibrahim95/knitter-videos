// film-love-01 cast: ALL ORIGINAL code-drawn characters (zero actor likenesses, zero film stills).
// Distinct palette & clothes from kerala-04 and pravasi-07. Faces use Knitter's approved face4() base (solid dark eyes, small nose, small mouth).
// Coordinates match house rig: chin at y 118, bust torso down to y 640, adult feet at y 1150.

const FL_BASE={
  ink:'#141c2c', brow:'#1b2236', hair:'#171b2a', hairH:'#3b4566', blush:'#d87562', lip:'#993c48', gold:'#f5c76b',
  eyes:'white'
};

// Palette 1: Chennai rainy night (96) — deep petrol-teal night + warm amber streetlamp / dashboard rim
const FL_CN={
  ...FL_BASE,
  wall:['#132a38','#0b1924'], floor:'#0f1e29', frame:'#1e3c4e',
  sky:['#0b1a28','#1e3e52'], hill:'#0d2230', moon:'#ffe6b5', palm:'#0a1c28',
  lamp:'#ffbe55', shade:'#ffd98a', glow:.55,
  skin:'#d18d67', skinS:'#9e5d43',     // Jaanu
  sskin:'#bc7854', sskinS:'#874b36',   // Ram
  top:['#f6ede1','#dfd1c1'], topS:'#bfaa98', trim:'#c95c5b',     // Jaanu: ivory silk saree w/ dusty-coral border
  shirt:['#6a7e6e','#4d5e50'], shirtS:'#3a483c', collar:'#ebe8df' // Ram: muted sage-olive overshirt over off-white tee
};

// Palette 2: Imagined Singapore home (96 unseen husband) — cool desaturated moonlight-lavender & calm silver-blue
const FL_SG={
  ...FL_BASE,
  wall:['#2c3552','#1e263d'], floor:'#252d44', frame:'#3d4869',
  sky:['#161e36','#344166'], city:'#232d4a', cityL:'#d8e3f5', moon:'#edf2ff',
  lamp:'#ffdca0', shade:'#ffe9c2', glow:.48,
  skin:'#c8845f', skinS:'#93563d',     // Daughter
  sskin:'#be7b56', sskinS:'#894d37',   // Husband
  top:['#d9b7c8','#b88fa4'], topS:'#936b80', trim:'#f5e7ef',     // Daughter pyjamas
  shirt:['#6d97c4','#4b739e'], shirtS:'#385a7d', collar:'#d7e6f5' // Husband powder-blue T-shirt
};

// Palette 3: New York Bar & Stoop (Past Lives) — espresso-walnut wood, burgundy shadows, warm Edison tungsten vs cool NYC blue window
const FL_NY={
  ...FL_BASE,
  wall:['#3d2420','#241413'], floor:'#1e1211', frame:'#52342c',
  sky:['#1c2e45','#365475'], city:'#1a2a3e', cityL:'#ffe1a3', moon:'#f5e9cc',
  lamp:'#ffd07b', shade:'#ffdf9e', glow:.60,
  skin:'#dfb08c', skinS:'#b07958',     // Nora: warm light-olive
  hskin:'#d8a683', hskinS:'#a87250',   // Hae Sung
  askin:'#e4b395', askinS:'#b57d60',   // Arthur
  top:['#3a3c48','#262832'], topS:'#1b1d25', trim:'#e8e0d4',     // Nora: charcoal coat over cream turtleneck
  shirt:['#c7996b','#9e744b'], shirtS:'#7c5838', collar:'#f6f1e9' // Hae Sung: camel wool sweater over white shirt
};

// Palette 4: Daylight Kerala Kitchen (Viewer guide) — airy ivory tile & warm terracotta
const FL_DAY={
  ...FL_BASE,
  wall:['#f5efe4','#e5dac8'], floor:'#c49878', frame:'#7b523b',
  sky:['#64b8ec','#ddf2ff'], palm:'#2c7250', moon:'#fff5cf',
  lamp:'#ffd98a', shade:'#ffe9b8', glow:.0,
  skin:'#d18c65', skinS:'#9c5940',
  sskin:'#bc7752', sskinS:'#864935',
  top:['#4f8b88','#366967'], topS:'#254b4a', trim:'#f2d49b',     // Guide wife: muted teal cotton kurta
  shirt:['#d9e1e8','#b8c6d4'], shirtS:'#8fa1b2', collar:'#ffffff' // Guide husband: crisp pale-blue shirt
};

const flDefs=t=>`<defs>
<linearGradient id="fl_wall" x2="0" y2="1"><stop stop-color="${t.wall[0]}"/><stop offset="1" stop-color="${t.wall[1]}"/></linearGradient>
<linearGradient id="fl_sky" x2="0" y2="1"><stop stop-color="${t.sky[0]}"/><stop offset="1" stop-color="${t.sky[1]}"/></linearGradient>
<linearGradient id="fl_top" x2=".3" y2="1"><stop stop-color="${t.top[0]}"/><stop offset="1" stop-color="${t.top[1]}"/></linearGradient>
<linearGradient id="fl_shirt" x2=".3" y2="1"><stop stop-color="${t.shirt[0]}"/><stop offset="1" stop-color="${t.shirt[1]}"/></linearGradient>
<radialGradient id="fl_glow"><stop stop-color="${t.lamp}" stop-opacity="${t.glow}"/><stop offset=".5" stop-color="${t.lamp}" stop-opacity="${t.glow*.32}"/><stop offset="1" stop-color="${t.lamp}" stop-opacity="0"/></radialGradient>
<radialGradient id="fl_pg"><stop stop-color="#c9e8ff" stop-opacity=".68"/><stop offset=".55" stop-color="#87c2ff" stop-opacity=".22"/><stop offset="1" stop-color="#6aaeff" stop-opacity="0"/></radialGradient>
<radialGradient id="fl_warm"><stop stop-color="#ffbb52" stop-opacity=".48"/><stop offset="1" stop-color="#ffbb52" stop-opacity="0"/></radialGradient>
<radialGradient id="fl_vign" cx=".5" cy=".48" r=".72"><stop offset=".55" stop-color="#0a1220" stop-opacity="0"/><stop offset="1" stop-color="#0a1220" stop-opacity=".55"/></radialGradient>
</defs>`;

// Small clean hand helper
const flArm=(S,E,W,c,sk,opts)=>arm(S,E,W,c,sk,opts);

// ---------------- 96: JAANU (Original design — NOT actor likeness) ----------------
// Ivory silk saree with muted coral-rose border, dark hair in a soft low bun, small dark bindi.
function flJaanuHead(t,o={}){
  const s=t.skin,ss=t.skinS,h='#191c2b',H='#3d4566';
  return `${HEAD4(o.nod??4)}`
  // low soft bun behind head
  +C(-92,38,44,h)+C(-92,38,32,'#24293d')+L('M-118 24Q-98 10 -78 24',H,4)
  +face4({...t,hair:h,lip:'#9b3d4a'},{sk:s,ss,look:o.look||[4,3],lid:o.lid??.24,brow:o.brow??-.5,mouth:o.mouth??-3,say:o.say,smile:o.smile})
  +tears4(o.cry||0,o.fall)
  // parted sleek hair framing temple
  +P('M-88 46Q-116 -46 -78 -110Q-34 -154 34 -146Q100 -134 108 -68Q108 -46 100 -34Q86 -74 52 -92Q12 -102 -28 -78Q-58 -52 -58 14L-62 56Z',h)
  +L('M-76 -40Q-60 -106 -6 -124M-52 -60Q-24 -100 32 -114',H,6)
  // tiny neat bindi & small pearl stud
  +C(56,-48,4.6,'#8c2432')+ear(s,ss)+C(-64,50,7,'#f7ecd8')+C(-64,50,3.5,'#e3d1b0')
  +'</g>';
}
function flJaanu(t,o={}){
  const s=t.skin,ss=t.skinS,bl='#c75b5a',blS='#963f40';
  return P('M-204 640V292Q-196 184 -70 158H64Q182 180 194 298V640Z',bl)
  +P('M64 158Q182 180 194 298V640H116Q144 334 64 158Z',blS)
  // neck + thin gold chain
  +P('M-40 70H54V158Q6 218 -50 158Z',ss)+L('M-38 158Q6 248 48 158',t.gold,4)+C(5,204,5,t.gold)
  // ivory saree pallu draped diagonally with coral border + fine gold zari line
  +P('M-206 640V300Q-200 198 -114 170L-64 156Q-20 300 96 640Z','url(#fl_top)')
  +L('M-64 158Q-20 300 96 640',t.trim,18)
  +L('M-84 164Q-42 308 66 640','#e6bf72',4)
  +rep(5,i=>L(`M${-192+i*32} ${260+i*24}V640`,'#cfbfa8',3,'opacity=".5"'))
  +flJaanuHead(t,o);
}

// ---------------- 96: RAM (Original design — NO glasses, NOT actor likeness) ----------------
// Muted sage-olive overshirt open over off-white tee, brushed-back wavy hair, neat short beard.
function flRamHead(t,o={}){
  const s=t.sskin,ss=t.sskinS,h='#191c2b',H='#3d4566';
  return `${HEAD4(o.nod??3)}`
  +face4({...t,hair:h,brow:h},{sk:s,ss,look:o.look||[6,2],lid:o.lid??.22,brow:o.brow??-.4,mouth:o.mouth??-3,man:4,plain:1,say:o.say,smile:o.smile})
  // neat trimmed beard & moustache
  +P('M-56 26Q-48 84 -8 106Q40 122 82 92Q96 76 98 56Q90 60 82 78Q60 96 38 92Q24 88 26 68Q38 56 58 58Q78 55 90 64L96 52Q76 44 58 50Q32 46 20 62Q6 64 -14 48Q-34 32 -40 12Z',h,'opacity=".9"')
  +(o.smile?P('M38 69Q58 76 80 67Q74 84 58 84Q44 82 38 69Z','#8f3b34')+P('M43 72Q58 77 75 70L73 74Q58 79 45 75Z','#fffaf0'):L('M42 76Q58 79 74 75','#a4553f',4.5))
  // wavy swept-back hair
  +P('M-90 26Q-120 -58 -84 -114Q-36 -160 44 -148Q108 -134 108 -64Q96 -88 70 -98Q26 -88 -18 -94Q-48 -64 -54 -18L-58 24Z',h)
  +L('M-72 -84Q-44 -130 16 -134M-44 -74Q-8 -108 52 -114',H,7)
  +ear(s,ss)+'</g>';
}
function flRam(t,o={}){
  return P('M-216 640V288Q-208 176 -72 154H70Q196 176 208 296V640Z','url(#fl_shirt)')
  +P('M70 154Q196 176 208 296V640H126Q156 330 70 154Z',t.shirtS)
  // off-white inner tee + open overshirt collars
  +P('M-52 150Q6 218 58 150L44 640H-32Z',t.collar)
  +P('M-44 70H58V166Q8 214 -52 166Z',t.sskinS)
  +P('M-90 156L-50 140L-12 232L-54 270Z',t.shirt[0])
  +P('M94 156L58 140L20 232L60 270Z',t.shirtS)
  +R(88,330,66,68,t.shirtS,6,'opacity=".55"')
  +flRamHead(t,o);
}

// ---------------- 96: TWO DISTINCT RESTAURANT STUDENTS ----------------
// Girl student: warm ochre kurta, messy high ponytail, cheerful expression
function flStuGirl(t,o={}){
  const s='#cc8862',ss='#96563f',h='#1a1c28';
  return P('M-190 640V296Q-184 188 -66 164H60Q174 186 184 300V640Z','#d9a04c')
  +P('M60 164Q174 186 184 300V640H108Q136 334 60 164Z','#b07a2e')
  +P('M-38 74H50V162Q6 216 -46 162Z',ss)
  +L('M-60 166Q6 238 56 166','#f7ebd2',12)
  +`${HEAD4(o.nod??-2)}`
  // high ponytail
  +P('M-84 -68Q-136 -110 -150 -40Q-166 16 -128 60Q-114 20 -116 -18Q-100 -40 -76 -48Z',h)
  +C(-88,-66,14,'#d95c5c')
  +face4({...t,hair:h,lip:'#a6424c'},{sk:s,ss,look:o.look||[7,0],lid:.12,brow:o.brow??.6,mouth:o.mouth??5,say:o.say,smile:o.smile??1})
  +P('M-86 44Q-114 -48 -76 -110Q-32 -152 36 -144Q98 -134 106 -68Q84 -86 52 -96Q8 -96 -34 -74Q-56 -48 -58 14Z',h)
  +L('M-72 -50Q-54 -108 0 -122','#424a6e',6)+ear(s,ss)+'</g>';
}
// Boy student: muted navy tee, round dark glasses, short cropped hair
function flStuBoy(t,o={}){
  const s='#be7c56',ss='#8b4d36',h='#1a1c28';
  return P('M-198 640V294Q-190 186 -68 162H64Q180 184 190 298V640Z','#45628a')
  +P('M64 162Q180 184 190 298V640H114Q142 332 64 162Z','#2d4363')
  +P('M-40 72H52V166Q6 218 -48 166Z',ss)
  +L('M-58 164Q6 226 58 164','#c5d6ea',11)
  +`${HEAD4(o.nod??-2)}`
  +face4({...t,hair:h,brow:h},{sk:s,ss,look:o.look||[7,1],lid:.1,brow:o.brow??.6,mouth:o.mouth??5,man:2,plain:1,smile:o.smile??1,say:o.say})
  // distinct round glasses
  +`<circle cx="32" cy="3" r="24" fill="#d8ecff" fill-opacity=".12" stroke="#1b2236" stroke-width="5"/><circle cx="80" cy="3" r="21" fill="#d8ecff" fill-opacity=".12" stroke="#1b2236" stroke-width="5"/>`
  +L('M-60 6L8 3M56 3L59 3','#1b2236',5)
  +P('M-88 22Q-112 -64 -68 -114Q-10 -150 58 -134Q104 -116 102 -64Q62 -92 4 -88Q-42 -76 -52 -42L-58 18Z',h)
  +L('M-60 -92Q-20 -124 38 -118','#444d72',6)+ear(s,ss)+'</g>';
}

// ---------------- 96: UNSEEN HUSBAND IN SINGAPORE & SLEEPING DAUGHTER ----------------
function flHusHead(t,o={}){
  const s=t.sskin,ss=t.sskinS,h='#191c2b',H='#3d4566';
  return `${HEAD4(o.nod??8)}`
  +face4({...t,hair:h,brow:h},{sk:s,ss,look:o.look||[5,6],lid:o.lid??.34,brow:o.brow??.2,mouth:o.mouth??2,man:2,plain:1,smile:o.smile})
  // clean neat thin moustache, gentle fatherly look
  +P('M38 62Q58 54 78 62Q58 64 38 62Z',h,'opacity=".65"')
  +P('M-90 26Q-114 -58 -76 -110Q-24 -150 44 -138Q106 -122 104 -60Q68 -90 12 -90Q-36 -78 -50 -42L-56 22Z',h)
  +L('M-68 -86Q-36 -124 22 -124',H,6)+ear(s,ss)+'</g>';
}
function flHus(t,o={}){
  return P('M-212 640V292Q-204 180 -72 156H70Q192 178 204 296V640Z','url(#fl_shirt)')
  +P('M70 156Q192 178 204 296V640H124Q154 330 70 156Z',t.shirtS)
  +P('M-44 70H58V166Q8 214 -50 166Z',t.sskinS)
  +L('M-64 162Q6 232 62 162',t.collar,13)
  +flHusHead(t,o);
}
// Sleeping 6-year-old child head resting on pillow (eyes peacefully shut)
function flChildSleep(t){
  const s=t.skin,ss=t.skinS,h='#191c2b';
  return G(0,0,1,
    P('M-76 34Q-90 -56 -16 -92Q66 -108 92 -30Q106 42 54 76Q-18 96 -76 34Z',h)
    +P('M-46 -22Q-20 -72 44 -60Q88 -42 82 14Q76 66 28 74Q-24 74 -46 30Z',s)
    +P('M-44 -14Q-32 46 28 74Q-20 76 -48 34Z',ss,'opacity=".28"')
    // peacefully closed eyes + rosy cheek + tiny smile
    +L('M-6 2Q12 12 28 2',t.ink,4.5)+L('M42 2Q54 10 66 1',t.ink,4.5)
    +E(6,28,13,7,'#e08476','opacity=".45"')
    +L('M24 38Q38 46 50 37','#994545',4)
    // soft bangs + hair clip
    +P('M-52 -10Q-34 -74 34 -70Q72 -64 84 -24Q46 -46 10 -34Q-20 -26 -42 -4Z',h)
    +R(14,-64,26,10,'#f29cb0',5,'transform="rotate(14 27 -59)"')
  ,12);
}

// ---------------- PAST LIVES: NORA, HAE SUNG, ARTHUR (Original designs — NO actor likenesses) ----------------
// Nora: sleek dark shoulder-length bob, charcoal blazer over warm cream turtleneck
function flNoraHead(t,o={}){
  const s=t.skin,ss=t.skinS,h='#181a26',H='#3d425c';
  return `${HEAD4(o.nod??3)}`
  // back bob hair
  +P('M-96 116Q-124 20 -106 -76Q-78 -148 10 -152Q100 -146 110 -50Q114 24 102 96L56 80L-44 104Z',h)
  +face4({...t,hair:h,lip:'#a3494e'},{sk:s,ss,look:o.look||[5,2],lid:o.lid??.2,brow:o.brow??-.3,mouth:o.mouth??-2,say:o.say,smile:o.smile})
  +tears4(o.cry||0,o.fall)
  // sleek front bob drape
  +P('M-98 118Q-118 12 -96 -80Q-72 -148 10 -152Q98 -148 106 -64Q92 -92 52 -104Q2 -112 -40 -76Q-62 -20 -58 96Z',h)
  +L('M-76 -66Q-50 -116 14 -128M-80 18Q-82 68 -74 100',H,6)+'</g>';
}
function flNora(t,o={}){
  return P('M-204 640V296Q-194 184 -70 158H64Q184 182 194 300V640Z',t.top[0])
  +P('M64 158Q184 182 194 300V640H116Q144 334 64 158Z',t.top[1])
  // cream turtleneck inner (smooth curved collar)
  +P('M-52 150Q6 226 56 150L44 640H-38Z',t.trim)
  +P('M-42 74H52V172Q6 218 -46 172Z',t.skinS)
  +P('M-46 118Q6 134 52 118L56 176Q6 196 -48 176Z',t.trim)
  // blazer lapels
  +P('M-84 158L-44 150L-24 380L-86 290Z','#2d2f3a')
  +P('M86 158L52 150L34 380L88 290Z','#1f2029')
  +flNoraHead(t,o);
}

// Hae Sung: clean side-parted dark straight hair, clean-shaven, camel wool sweater over white collar
function flHaeHead(t,o={}){
  const s=t.hskin,ss=t.hskinS,h='#171925',H='#3b425c';
  return `${HEAD4(o.nod??2)}`
  +face4({...t,hair:h,brow:h},{sk:s,ss,look:o.look||[6,2],lid:o.lid??.22,brow:o.brow??-.2,mouth:o.mouth??-1,man:2,plain:1,say:o.say,smile:o.smile})
  +P('M-90 26Q-114 -58 -76 -114Q-24 -154 48 -144Q108 -128 106 -58Q80 -84 42 -96Q-10 -96 -42 -66L-56 22Z',h)
  +P('M-16 -134L36 -96L8 -88Z',h)
  +L('M-64 -84Q-28 -124 32 -122',H,6)+ear(s,ss)+'</g>';
}
function flHae(t,o={}){
  return P('M-212 640V292Q-204 180 -72 156H70Q192 178 204 296V640Z','url(#fl_shirt)')
  +P('M70 156Q192 178 204 296V640H124Q154 330 70 156Z',t.shirtS)
  +P('M-44 70H58V166Q8 214 -50 166Z',t.hskinS)
  // crisp white collar peeking out from crewneck camel sweater
  +P('M-62 156L6 208L66 156L54 142L6 184L-48 142Z',t.collar)
  +L('M-68 164Q6 226 70 164',t.shirtS,12)
  +flHaeHead(t,o);
}

// Arthur: wavy medium-brown hair, light fair skin, forest-green knit sweater
function flArthurHead(t,o={}){
  const s=t.askin,ss=t.askinS,h='#5c3e2f',H='#85604b';
  return `${HEAD4(o.nod??4)}`
  +face4({...t,hair:h,brow:'#5c3e2f',blush:'#db8a7c'},{sk:s,ss,look:o.look||[6,3],lid:o.lid??.28,brow:o.brow??-.7,mouth:o.mouth??-3,man:4,plain:1,say:o.say,smile:o.smile})
  // light subtle beard stubble
  +P('M-52 38Q-30 94 26 108Q72 108 94 74Q84 96 52 110Q10 118 -34 94Q-54 74 -58 50Z',h,'opacity=".16"')
  +P('M-92 26Q-122 -58 -84 -116Q-32 -162 46 -146Q112 -128 106 -58Q94 -84 62 -98Q14 -102 -30 -74Q-54 -44 -58 22Z',h)
  +L('M-72 -76Q-42 -126 18 -130M-36 -82Q8 -114 60 -116',H,7)
  +ear(s,ss)+'</g>';
}
function flArthur(t,o={}){
  const sw='#3e635a',swS='#2a4740',rib='#527c71';
  return P('M-212 640V292Q-204 180 -72 156H70Q192 178 204 296V640Z',sw)
  +P('M70 156Q192 178 204 296V640H124Q154 330 70 156Z',swS)
  +P('M-44 70H58V166Q8 214 -50 166Z',t.askinS)
  +L('M-64 162Q6 226 62 162',rib,16)
  // knit texture lines
  +rep(5,i=>L(`M${-160+i*64} 280V640`,swS,4,'opacity=".32"'))
  +flArthurHead(t,o);
}

// ---------------- VIEWER GUIDE: DAYLIGHT KERALA COUPLE ----------------
function flGuideWife(t,o={}){
  const s=t.skin,ss=t.skinS,h='#191c2b';
  return P('M-196 640V292Q-190 184 -68 158H62Q178 180 188 298V640Z','url(#fl_top)')
  +P('M62 158Q178 180 188 298V640H112Q138 334 62 158Z',t.topS)
  +P('M-40 72H52V158Q6 218 -48 158Z',ss)
  +P('M-70 162L6 250L68 162L52 152L6 214L-54 152Z',t.trim)
  +`${HEAD4(o.nod??2)}`
  +P('M-84 36Q-114 90 -92 170L-62 160Q-72 90 -56 44Z',h)
  +face4({...t,hair:h,lip:'#9b3d4a'},{sk:s,ss,look:o.look||[7,2],lid:.16,brow:o.brow??.3,mouth:o.mouth??2,say:o.say,smile:o.smile})
  +P('M-88 44Q-114 -46 -76 -110Q-34 -154 34 -146Q100 -134 108 -66Q84 -86 50 -96Q10 -100 -32 -76Q-58 -48 -58 14Z',h)
  +L('M-74 -44Q-56 -108 0 -122','#3f4766',6)+C(56,-48,4,'#9e2f3a')+ear(s,ss)+'</g>';
}
function flGuideHus(t,o={}){
  const s=t.sskin,ss=t.sskinS,h='#191c2b';
  return P('M-208 640V292Q-200 180 -72 156H68Q188 178 200 296V640Z','url(#fl_shirt)')
  +P('M68 156Q188 178 200 296V640H120Q150 330 68 156Z',t.shirtS)
  +P('M-44 70H58V166Q8 214 -50 166Z',ss)
  +P('M-84 156L-44 140Q6 210 56 140L88 156L56 234L6 206L-48 236Z',t.collar)
  +`${HEAD4(o.nod??3)}`
  +face4({...t,hair:h,brow:h},{sk:s,ss,look:o.look||[7,2],lid:.16,brow:o.brow??.2,mouth:o.mouth??1,man:4,plain:1,say:o.say,smile:o.smile})
  +P('M32 65Q58 53 84 65Q58 67 32 65Z',h,'opacity=".85"')
  +P('M-90 26Q-114 -56 -76 -110Q-24 -150 44 -138Q106 -122 104 -60Q68 -90 12 -90Q-36 -78 -50 -42L-56 22Z',h)
  +L('M-68 -86Q-36 -124 22 -124','#3f4766',6)+ear(s,ss)+'</g>';
}
