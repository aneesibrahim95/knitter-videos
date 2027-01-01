// film-love-01 sets & storyboards — 8 crisp original scenes covering all 3 film worlds + viewer guide.
// Zero film stills, zero actor likenesses, zero split screens.
// Required first-delivery boards: 01_hook_car-lie, 02_restaurant_wife-story, 03_singapore_unseen-home, 04_past-lives_bar, 05_last-shot_end-screen.

const FL_TXT=(x,y,s,sz,f,anc='middle',op=1)=>`<text x="${x}" y="${y}" text-anchor="${anc}" font-family="K" font-weight="900" font-size="${sz}" fill="${f}" opacity="${op}">${s}</text>`;
const rainStreaks=(x,y,w,h,n,op=.26)=>rep(n,i=>{const rx=x+((i*73)%w),ry=y+((i*47)%h),len=22+(i%3)*14;return L(`M${rx} ${ry}l-7 ${len}`,'#b9dcf2',2.2,`opacity="${op}"`);});
const bokeh=(pts,col)=>pts.map(([x,y,r,o])=>C(x,y,r,col,`opacity="${o}"`)).join('');
const flPhoneFlat=(x,y,w,h,timeStr,subStr='',glow=false)=>G(x,y,1,
  R(-w/2,-h/2,w,h,'#131926',14)
  +R(-w/2+6,-h/2+7,w-12,h-14,glow?'#2b4c78':'#182133',10)
  +(glow?C(0,0,w*1.1,'url(#fl_pg)','style="mix-blend-mode:screen"'):'')
  +R(-16,-h/2+12,32,4,'#2a364f',2)
  +FL_TXT(0,-4,timeStr,glow?22:20,glow?'#edf6ff':'#687899','middle',glow?1:.85)
  +(subStr?FL_TXT(0,22,subStr,11,glow?'#bfe0ff':'#51607d','middle',.85):'')
);

// Subtle small top-left label strictly to tell the viewer the Singapore home is imagined (never a series badge).
const imaginedTag=(x=36,y=36)=>R(x,y,384,42,'#141c2f',9,'fill-opacity=".76" stroke="#8596bd" stroke-width="1.5" stroke-opacity=".55"')
  +FL_TXT(x+192,y+27,'സങ്കൽപ്പം • സിനിമ കാണിക്കാത്ത വീട്',16,'#dce6fa');

const boardsFL={

// 1. HOOK (h_01–h_02): Jaanu tells friend "I'm in my room" while sitting in Ram's car at night in Chennai rain.
'01_hook_car-lie':[FL_CN, t=>
  // Night rainy street outside windshield
  R(0,0,1280,720,'url(#fl_sky)')
  +bokeh([[130,150,48,.22],[280,190,34,.18],[440,140,62,.16],[680,175,38,.20],[920,145,56,.18],[1090,185,42,.22],[1180,130,28,.16]],'#ffbb52')
  +bokeh([[210,240,26,.16],[540,225,22,.14],[810,235,28,.15],[1010,250,24,.14]],'#d85f5f')
  // Wet road glow & distant trees
  +P('M0 320Q240 270 540 300T1280 280V440H0Z','#091822')
  +R(0,330,1280,120,'#0f212e')
  // Roofline, A-pillars, rear-view mirror & glass dividers
  +P('M0 0H1280V108Q640 72 0 108Z','#081119')
  +P('M0 0L84 0L132 456L0 456Z','#0b1620')
  +P('M1280 0L1196 0L1148 456L1280 456Z','#0b1620')
  +P('M628 70L652 70L648 128L632 128Z','#0e1b26')
  +R(566,118,148,38,'#0d1924',10,'stroke="#263f52" stroke-width="3"')
  // Rain streaks across windshield
  +rainStreaks(130,90,1020,280,38,.30)
  // Wiper blades mid-sweep
  +L('M240 438L490 250','#09121a',9)+L('M700 438L955 245','#09121a',9)
  // Car seats behind Ram & Jaanu
  +R(180,250,310,360,'#172936',44)+R(228,176,214,90,'#1e3342',28)
  +R(740,250,310,360,'#172936',44)+R(788,176,214,90,'#1e3342',28)
  // Warm amber streetlamp rim glow from driver side, cool phone glow near Jaanu
  +C(180,290,320,'url(#fl_warm)','style="mix-blend-mode:screen"')
  +C(810,340,260,'url(#fl_pg)','style="mix-blend-mode:screen"')
  // RAM (left, driver seat, looking straight/slightly down at road, quiet tension)
  +G(340,304,.90, flRam(t,{look:[4,2],lid:.28,brow:-.6,mouth:-4,nod:4}))
  // Steering wheel & driver's arms gripping wheel
  +flArm([212,516],[252,586],[324,522],t.shirt[0],t.sskin,{ws:68,wf:40,cut:.68})
  +flArm([468,512],[448,582],[386,522],t.shirtS,t.sskinS,{ws:64,wf:38,cut:.68})
  // Dashboard lower deck
  +P('M0 440Q640 412 1280 440V720H0Z','#0d1822')
  +L('M0 446Q640 418 1280 446','#243c4e',4)
  // Center console digital clock
  +R(574,478,132,54,'#070f17',10,'stroke="#264052" stroke-width="2"')
  +FL_TXT(640,515,'10:48',28,'#ffbc5e')
  // Steering wheel silhouette foreground over Ram's lower chest
  +`<ellipse cx="355" cy="542" rx="124" ry="86" fill="none" stroke="#182530" stroke-width="22"/>`
  +L('M240 546H470M355 546V626','#141f28',16)+C(355,546,28,'#1b2a36')
  // Seatbelt over Ram & Jaanu
  +L('M216 420L456 640','#1f2d38',24)+L('M998 420L764 640','#1f2d38',24)
  // JAANU (right, passenger seat, facing left toward wheel; ear sits at viewer's right ~954, 318)
  +G(895,300,.92, flipX(flJaanu(t,{look:[4,2],lid:.22,brow:-1.0,mouth:-4,say:.45,nod:6})))
  // Jaanu's right hand lifting glowing phone cleanly to her RIGHT EAR (viewer's right!)
  +flArm([1032,510],[1038,424],[964,344],t.trim,t.skin,{ws:58,wf:34,h:23,cut:.50})
  // Phone angled cleanly against her ear/jaw
  +G(948,332,1, R(-16,-40,32,74,'#121926',8)+R(-11,-34,22,60,'#7ec0f5',5), 16)
  +C(958,348,14,t.skin)
  // Subtle clean dialogue cue floating in dark lower space — NOT blocking faces or windshield!
  +R(672,606,448,64,'#0c1a26',14,'fill-opacity=".86" stroke="#8ab8db" stroke-width="1.5" stroke-opacity=".45"')
  +FL_TXT(896,647,'“ഞാൻ... ഞാൻ റൂമിലുണ്ട്.”',27,'#f5f2eb')
  +R(0,0,1280,720,'url(#fl_vign)')
],

// 2. RESTAURANT (d_02–d_04): Ram's students mistake Jaanu for his wife; she plays along ("now too").
'02_restaurant_wife-story':[FL_CN, t=>
  // Warm amber restaurant wall & dark timber panelling
  R(0,0,1280,720,'#2e1f1c')
  +R(0,0,1280,450,'#3b2824')
  +R(0,450,1280,270,'#241715')
  +rep(8,i=>L(`M${i*180} 0V450`,'#4b332d',3,'opacity=".4"'))
  // Large rainy glass window in center-back looking out on dark teal street
  +R(370,74,540,280,'#171110',10)
  +R(386,90,508,248,'url(#fl_sky)',4)
  +bokeh([[450,180,38,.28],[610,160,46,.22],[770,195,34,.25],[840,145,28,.20]],'#ffbb52')
  +rainStreaks(390,94,500,240,24,.32)
  +L('M640 90V338','#281b18',12)
  // Two warm pendant lamps overhead
  +L('M280 0V92M960 0V92','#1a1210',5)
  +P('M232 134Q240 90 280 90T328 134Z','#d8a04b')+C(280,220,250,'url(#fl_warm)','style="mix-blend-mode:screen"')
  +P('M912 134Q920 90 960 90T1008 134Z','#d8a04b')+C(960,220,260,'url(#fl_warm)','style="mix-blend-mode:screen"')
  // Wooden booth backs
  +R(20,330,440,250,'#59382e',18)+R(800,330,460,250,'#59382e',18)
  // LEFT: Two distinct smiling students (facing right toward Ram & Jaanu)
  +G(175,332,.66, flStuGirl(t,{look:[8,1],smile:1,brow:.7,nod:-2}))
  +G(360,336,.68, flStuBoy(t,{look:[8,1],smile:1,brow:.6,nod:-1}))
  // RIGHT: Ram (slightly back, quietly gazing at Jaanu) & Jaanu (foreground right, bittersweet smile)
  +G(1065,310,.70, flipX(flRam(t,{look:[8,2],lid:.28,brow:-.4,mouth:1,nod:3})))
  +G(858,312,.76, flipX(flJaanu(t,{look:[7,4],lid:.32,brow:-.8,mouth:2,say:.2,nod:7})))
  // Foreground long wooden café table
  +R(-10,548,1300,190,'#4f2f23')
  +R(-10,540,1300,18,'#784c3a')
  // Table props: glass water carafe + steel tumblers + two tea cups
  +P('M590 482H634L644 548H580Z','#b9d9e8','opacity=".65"')+R(594,462,36,22,'#d4ebf5',4,'opacity=".7"')
  +R(430,502,38,48,'#dce6ec',4)+R(430,508,38,8,'#ffffff',0,'opacity=".5"')
  +R(750,504,44,44,'#efe9df',6)+L('M794 514Q812 522 794 534','#efe9df',6)
  +R(690,508,42,40,'#efe9df',6)+L('M732 518Q748 524 732 534','#efe9df',6)
  // Soft warm steam wisps over tea cups
  +L('M772 496q-8 -16 0 -30M711 500q8 -14 0 -28','#f5ebe0',3,'opacity=".35"')
  // Jaanu's hands softly clasped on edge of table (looking slightly down as she speaks)
  +flArm([956,496],[920,564],[810,552],t.trim,t.skin,{ws:46,wf:28,h:19,cut:.5})
  +R(0,0,1280,720,'url(#fl_vign)')
],

// 3. SINGAPORE HOME (e_04–e_05, explicitly imagined): Husband puts child to bed; dark phone never rings.
'03_singapore_unseen-home':[FL_SG, t=>
  // Cool desaturated lavender-blue room wall & floor
  R(0,0,1280,720,'url(#fl_wall)')
  +R(0,582,1280,138,t.floor)+R(0,572,1280,10,'#323c5c')
  // Large high-rise window showing distant Singapore night skyline & moon
  +R(780,72,410,330,'#1b2338',10)
  +R(796,88,378,298,'url(#fl_sky)',4)
  +C(1090,148,26,t.moon,'opacity=".85"')
  // Clean HDB / skyline towers silhouette
  +rep(8,i=>{const bx=810+i*46,bh=[120,175,95,210,140,185,110,160][i],by=386-bh;
    return R(bx,by,38,bh,t.city)+rep(4,j=>R(bx+8+(j%2)*14,by+18+Math.floor(j/2)*26,7,9,t.cityL,1,`opacity="${(i+j)%3?.7:.15}"`));})
  // Sheer curtains flanking window
  +P('M766 64H828Q812 240 832 426H766Z','#4e5c82','opacity=".55"')
  +P('M1142 64H1204V426H1140Q1162 240 1142 64Z','#4e5c82','opacity=".55"')
  // Small framed family drawing on left wall
  +R(118,128,136,162,'#465173',6)+R(130,140,112,138,'#2c354f',3)
  +C(166,196,16,'#8fa3cc','opacity=".45"')+C(206,204,13,'#8fa3cc','opacity=".4"')
  +P('M146 254Q166 218 186 254Z','#6d80a8','opacity=".45"')+P('M190 254Q206 226 222 254Z','#6d80a8','opacity=".4"')
  // Warm low bedside night-lamp glow (gentle contrast against cool room)
  +C(1010,486,290,'url(#fl_glow)','style="mix-blend-mode:screen"')
  // Wooden bed headboard + child mattress + soft duvet
  +R(86,396,680,192,'#364060',14)
  +R(64,344,34,264,'#2b334f',10)
  +R(100,478,660,126,'#4b587d',18)
  // Pillow
  +R(124,438,166,64,'#c9d4ea',22)
  // Sleeping daughter resting calmly on pillow
  +G(216,442,.68, flChildSleep(t))
  // Soft blanket covering daughter + plush blue elephant beside her
  +P('M240 468Q420 434 756 472V600H202Q210 510 240 468Z','#7d90b8')
  +P('M240 468Q420 440 756 476Q600 500 240 508Z','#9badcf','opacity=".65"')
  // Tiny plush toy ear peeking by child
  +C(318,452,20,'#5d739e')+E(302,448,14,18,'#788db5')
  // HUSBAND (original design — calm father gently tucking blanket up)
  +G(520,260,.78, flipX(flHus(t,{look:[7,6],lid:.34,brow:.2,mouth:2,smile:1,nod:10})))
  // Husband's arms reaching gently forward to tuck duvet corner
  +flArm([430,456],[390,512],[298,488],t.shirt[0],t.sskin,{ws:50,wf:30,h:20,cut:.64})
  // Nightstand on right foreground with warm small lamp + SILENT DARK PHONE
  +R(850,486,270,152,'#343c58',10)+R(842,478,286,18,'#4a5578',6)
  +R(874,518,222,52,'#282f48',6)+C(985,544,7,'#a6b6d8')
  // Small table lamp
  +R(1038,434,12,48,'#606d91',4)+P('M1012 396H1076L1088 438H1000Z','#ffdca0')
  // SILENT PHONE resting flat (clearly visible, dark screen, NO notifications, NO ring!)
  +G(928,454,1.15, flPhoneFlat(0,0,76,120,'11:42','',false))
  // Soft dashed inner vignette frame + clear imagined-scene label
  +R(20,20,1240,680,'none',18,'stroke="#9fb2d8" stroke-width="2.5" stroke-dasharray="10 10" stroke-opacity=".42"')
  +imaginedTag(42,40)
],

// 4. PAST LIVES BAR (p_09–p_11): Three at a round wooden NYC bar table. Nora & Hae Sung talk; Arthur listens, knowing.
'04_past-lives_bar':[FL_NY, t=>
  // Smoky burgundy-walnut bar interior
  R(0,0,1280,720,'url(#fl_wall)')
  // Left back rainy NYC window with cool street blue
  +R(64,74,360,290,'#1e1211',8)
  +R(78,88,332,262,'url(#fl_sky)',4)
  +bokeh([[130,210,28,.24],[250,185,36,.20],[340,220,24,.22]],'#ffd07b')
  +rainStreaks(84,92,320,250,18,.26)
  // Back bar shelves with warm backlit bottle silhouettes
  +R(510,96,700,250,'#1c100f',8)
  +rep(3,r=>R(528,158+r*66,664,8,'#4f3028')
    +rep(11,b=>R(542+b*58,118+r*66+(b%2)*8,22,40-(b%2)*8,['#704436','#5a3e30','#3c5148','#6b3c44'][((r+b)%4)],4,'opacity=".85"')))
  // Warm Edison tungsten pendants hanging across table
  +rep(3,i=>{const px=260+i*380;return L(`M${px} 0V112`,'#170d0c',4)+E(px,124,14,20,'#ffd07b')+C(px,160,220,'url(#fl_glow)','style="mix-blend-mode:screen"');})
  // Seating ledge behind figures
  +R(0,430,1280,290,'#1a0f0e')
  // HAE SUNG (left, leaning warmly toward Nora, speaking in Korean)
  +G(248,308,.76, flHae(t,{look:[8,1],lid:.18,brow:.3,mouth:2,say:.4,nod:4}))
  // NORA (center, turned slightly left toward Hae Sung, animated warm talk)
  +G(588,300,.78, flipX(flNora(t,{look:[7,2],lid:.18,brow:.3,mouth:3,say:.3,nod:3})))
  // ARTHUR (right edge, turned slightly away/watching them, quiet pained half-smile — HE KNOWS)
  +G(1038,312,.76, flipX(flArthur(t,{look:[7,2],lid:.30,brow:-.7,mouth:0,nod:6})))
  // Round dark espresso wood bar table across foreground
  +E(640,636,700,140,'#452822')+E(640,626,690,130,'#5d382e')
  +R(0,636,1280,100,'#3b221d')
  // Three distinct cocktail/bar glasses
  +P('M360 510H400L392 558H368Z','#d8e6f2','opacity=".55"')+R(366,532,28,22,'#e0a44c',2,'opacity=".85"')
  +P('M618 476H658L638 524Z','#e6eef5','opacity=".55"')+L('M638 524V566M620 566H656','#d0dae6',4)
  +P('M894 512H936L928 560H902Z','#d8e6f2','opacity=".55"')+R(900,536,30,20,'#c46d42',2,'opacity=".85"')
  // Small glowing candle votive between Hae Sung & Nora
  +R(484,522,32,36,'#ffd580',6,'opacity=".85"')+C(500,520,56,'url(#fl_glow)','style="mix-blend-mode:screen"')
  // Arthur's hand calmly resting on his glass (present, not deceived)
  +flArm([1120,480],[1076,562],[944,540],'#3e635a',t.askin,{ws:46,wf:27,h:19,cut:.56})
  // Nora's subtle leaning gesture toward table
  +flArm([508,496],[478,554],[432,542],'#262832',t.skin,{ws:44,wf:26,h:19,cut:.58})
  +R(0,0,1280,720,'url(#fl_vign)')
],

// 5. LAST SHOT (z_02–z_03): Left half mirrors Singapore home quietly; RIGHT HALF EMPTY (x > 660) for YouTube end screen!
'05_last-shot_end-screen':[FL_SG, t=>
  // Full calm moonlight-blue/lavender sky background — RIGHT HALF completely unobstructed for YouTube end-screen cards!
  R(0,0,1280,720,'url(#fl_sky)')
  +C(1040,150,36,t.moon,'opacity=".80"')
  // Distant quiet city horizon fading gently along bottom
  +rep(14,i=>{const bx=i*96,bh=[150,210,120,180,90,130,85,110,95,70,115,80,100,135][i];
    return R(bx,720-bh,82,bh,'#1b243d',0,'opacity="'+(i<7?.95:.55)+'"')
      +rep(3,j=>R(bx+14+(j%2)*24,740-bh+j*24,8,10,t.cityL,1,`opacity="${(i+j)%3?.35:.1}"`));})
  // Left-side apartment interior wall/frame (x: 0..610 ONLY)
  +R(0,0,610,720,'url(#fl_wall)')
  +R(594,0,22,720,'#394568')
  // Soft warm window light spilling from inside the apartment onto the father
  +R(74,90,462,380,'#172038',10)
  +R(90,106,430,348,'url(#fl_sky)',4)
  // Sheer curtain on far left edge
  +P('M64 80H148Q126 280 156 490H64Z','#4b597d','opacity=".58"')
  // Warm bedside glow softly behind lower-left shoulder
  +C(160,520,250,'url(#fl_glow)','style="mix-blend-mode:screen"')
  // Tiny sleeping bed corner hinted bottom-left
  +R(0,596,310,124,'#4d5c82',20)+R(0,564,132,56,'#c5d1e8',18)
  // Husband standing quietly on LEFT side, holding his dark silent phone loosely, looking gently out into the night
  +G(348,300,.84, flHus(t,{look:[7,0],lid:.28,brow:-.1,mouth:1,nod:3}))
  +flArm([252,516],[298,582],[386,548],t.shirt[0],t.sskin,{ws:52,wf:30,h:21,cut:.6})
  +G(408,534,.68, flPhoneFlat(0,0,58,92,'11:42','',false))
  // Soft subtle dashed imagined-scene border on left card edge ONLY so right end-screen stays clean
  +imaginedTag(38,32)
  +R(0,0,1280,720,'url(#fl_vign)',0,'opacity=".5"')
],

// 6. BONUS BOARD — PAST LIVES HONEST TALK (p_04–p_06): Nora tells Arthur honestly in their warm apartment.
'06_past-lives_honest-talk':[FL_NY, t=>
  R(0,0,1280,720,'#3b2b27')
  +R(0,480,1280,240,'#291e1b')
  +R(490,82,300,260,'#1f1715',8)+R(506,98,268,228,'url(#fl_sky)',4)
  +C(640,260,340,'url(#fl_glow)','style="mix-blend-mode:screen"')
  +L('M640 0V82','#1b1311',5)+P('M588 122Q600 82 640 82T692 122Z','#ffd98a')
  +G(360,300,.92, flNora(t,{look:[7,2],lid:.24,brow:-.6,mouth:-2,say:.3,nod:5}))
  +G(920,302,.92, flipX(flArthur(t,{look:[7,3],lid:.28,brow:-.8,mouth:-3,nod:6})))
  +R(-10,590,1300,150,'#54372d')+R(-10,582,1300,16,'#7a5446')
  +R(590,536,42,46,'#ece5dc',6)+R(668,538,42,44,'#ece5dc',6)
  +R(0,0,1280,720,'url(#fl_vign)')
],

// 7. BONUS BOARD — PAST LIVES GOODBYE HUG (p_12): Nora cries softly in Arthur's arms on NYC stoop.
'07_past-lives_goodbye-hug':[FL_NY, t=>
  R(0,0,1280,720,'url(#fl_sky)')
  // Brownstone apartment facade behind them
  +R(110,40,620,680,'#2c2224')+R(180,130,180,220,'#1a2436',6)+R(430,130,180,220,'#3b2b1e',6)
  +R(442,142,156,196,'#ffd380',4,'opacity=".35"')
  // Warm stoop lantern glow
  +C(380,260,330,'url(#fl_glow)','style="mix-blend-mode:screen"')
  +R(0,590,1280,130,'#1c202c')
  // Streetlamp on far right
  +R(1060,120,16,520,'#141924')+C(1068,120,32,'#ffdf9e')+C(1068,140,210,'url(#fl_glow)','style="mix-blend-mode:screen"')
  // Arthur gently holding Nora on the stoop (both eyes closed/tender, zero cartoon tears)
  +G(520,286,.94, flArthur(t,{look:[4,5],lid:.75,brow:-.5,mouth:-1,nod:10}))
  +G(690,326,.88, flipX(flNora(t,{look:[2,6],lid:.88,brow:-.9,mouth:-3,nod:16,cry:.4})))
  +flArm([418,486],[536,568],[620,498],'#3e635a',t.askin,{ws:56,wf:34,h:24,cut:.64})
  +R(0,0,1280,720,'url(#fl_vign)')
],

// 8. BONUS BOARD — VIEWER GUIDE DAYLIGHT KITCHEN (g_03): Calm ordinary morning conversation.
'08_guide_kitchen-talk':[FL_DAY, t=>
  R(0,0,1280,720,'url(#fl_wall)')
  +R(0,410,1280,190,'#e8e2d8')
  +rep(10,i=>L(`M${i*140} 410V600`,'#d6cec0',2))
  // Bright Kerala window with morning sky & palm
  +R(480,82,320,248,t.frame,8)+R(496,98,288,216,'url(#fl_sky)',4)
  +palm(590,170,.7,t.palm)+C(720,148,28,t.moon)
  +L('M640 98V314',t.frame,8)
  // Couple calmly talking before reunion
  +G(340,298,.92, flGuideWife(t,{look:[8,2],smile:1,brow:.4,say:.25,nod:2}))
  +G(940,298,.92, flipX(flGuideHus(t,{look:[8,2],brow:.1,mouth:1,nod:3})))
  // Clean morning table + two coffee tumblers + phone placed face-down openly
  +R(-10,582,1300,150,'#a67554')+R(-10,572,1300,16,'#c49472')
  +R(510,528,44,44,'#fffaf0',6)+R(726,528,44,44,'#fffaf0',6)
  +R(612,556,64,14,'#222c3c',4)
]
};

const drawFL=k=>{const [t,f]=boardsFL[k];document.getElementById('s').innerHTML=flDefs(t)+f(t);};
