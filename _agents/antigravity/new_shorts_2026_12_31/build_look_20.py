"""Generate self-contained Knitter flat-vector art/look.js for all 20 Round 2 & 3 Shorts."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
def read(rel): return (ROOT / rel).read_text(encoding='utf-8')

base_js = read('episodes/pravasi-01/art/base.js')
more_js = '\n'.join(read('episodes/pravasi-01/art/more.js').splitlines()[:42])
p2_cast = read('episodes/pravasi-02/art/cast.js')
p3_cast = read('episodes/pravasi-03/art/cast.js')
p4_cast = read('episodes/pravasi-04/art/cast.js')
p5_cast = read('episodes/pravasi-05/art/cast.js')
p6_cast = read('episodes/pravasi-06/art/cast.js')
p7_cast = read('episodes/pravasi-07/art/cast.js')
k4_cast = read('episodes/kerala-04/art/cast.js')
g22_cast = read('episodes/general-22/art/cast.js')

# Extra reusable props pulled cleanly from more.js
EXTRAS = """
const panProp=(x,y,burnt=0,p=0)=>G(x,y,1,P('M-116 -40H116Q112 40 50 48H-50Q-112 40 -116 -40Z','#a4503a')+E(0,-40,118,24,'#7c352b')+E(0,-39,104,18,burnt?'#2a1a22':'#d9572f')+L('M116 -26q24 0 22 18','#7c352b',13)+(burnt?rep(3,i=>L(`M${-44+i*44} -74q${-26+8*Math.sin(p*2+i)} -34 0 -64t0 -66`,'#9aa3b8',18,`opacity="${.46-.08*i}"`)):''));
const suitcaseProp=(x,y,k=1)=>G(x,y,k,L('M-24 -128V-172H24V-128','#131b3d',8)+R(-56,-130,112,130,'#174a8c',12)+rep(3,i=>R(-34+i*28,-114,9,98,'#0f3568',4))+C(-36,4,9,'#131b3d')+C(36,4,9,'#131b3d')+R(-56,-76,112,10,'#ffcc79'));
const nsIds=(pfx,s)=>s.replace(/id="([^"]+)"/g,(_,id)=>`id="${pfx}_${id}"`).replace(/url\\(#([^)]+)\\)/g,(_,id)=>`url(#${pfx}_${id})`);
const wrapScene=(pfx,fn)=>(...args)=>nsIds(pfx,fn(...args));
const makeComparison=keys=>()=>keys.map((key,i)=>{const x=(i%2)*540,y=Math.floor(i/2)*960;return `<g transform="translate(${x} ${y}) scale(.5)">`+nsIds(key,BOARDS[key]())+'</g>'+`<rect x="${x+14}" y="${y+14}" width="210" height="44" rx="10" fill="#131b3d" fill-opacity=".86"/>`+`<text x="${x+119}" y="${y+44}" text-anchor="middle" font-family="KnitterML,sans-serif" font-weight="900" font-size="25" fill="#ffe9a8">${key}</text>`;}).join('')+'<path d="M540 0V1920M0 960H1080" stroke="#ffffff" stroke-width="4" opacity=".65"/>';
const bubbleBox=(x,y,s,bg='#fff6df',fg='#131b3d',sz=38)=>{const w=Math.max(220,K.width(s,sz)+68);const bx=Math.max(76,Math.min(912-w,x-w/2));return R(bx,y,w,sz*1.9,bg,sz*.9)+TXT(bx+w/2,y+sz*1.22,s,sz,fg);};
"""

SHAJIR_EXTRA = """
const CAST_SH={top:['#25a08b','#147a70'],topS:'#0e5858',trim:'#ffe28a',shirt:['#2ca88f','#167a6f'],shirtS:'#0e5353',collar:'#d7fff2',sskin:'#be764f',sskinS:'#884430',skin:'#d68c60',skinS:'#a85842',wall:['#fff4da','#f4dfaf'],floor:'#d9a679',frame:'#7b472f',sky:['#64b8f0','#e7f7ff']};
const SH_A={...DAY,...CAST_SH}, SH_B={...DAY,...CAST_SH,wall:['#ffe5c4','#f2bd8f'],sky:['#f59f5b','#ffe8b8'],floor:'#b37352',lamp:'#ffd378',glow:.35};
function shajir(t,o={}){const s=t.sskin,ss=t.sskinS,h='#1b1a2e';return P('M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z','url(#shirt)')+P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z',t.shirtS)+L('M-64 156Q6 232 68 154','#d7fff2',12)+P('M-196 640V270Q-184 188 -110 162L-58 152Q-92 330 -82 640Z','#fffaf0')+rep(3,i=>L(`M-192 ${520+i*28}H-84`,'#e4533f',7))+P('M-44 70H58V166Q8 218 -52 166Z',ss)+`${HEAD4(o.nod??3)}${face4({...t,hair:h},{sk:s,ss,look:o.look||[5,3],lid:o.lid??.16,brow:o.brow??.1,mouth:o.mouth??2,man:4,plain:1,say:o.say,smile:o.smile})}`+P('M-60 22Q-52 80 -10 106Q38 122 82 92Q96 76 98 58Q88 60 80 76Q60 94 38 90Q26 84 28 64Q42 54 60 56Q76 54 88 62L96 50Q76 42 58 48Q34 46 22 60Q4 64 -16 48Q-34 32 -40 10Z',h,'opacity=".88"')+P('M-88 26Q-118 -54 -82 -108Q-30 -160 48 -148Q114 -132 104 -54Q82 -86 42 -94Q-12 -86 -48 -56L-56 18Z',h)+L('M-68 -86Q-36 -130 24 -130','#4f5580',7)+ear(s,ss)+'</g>';}
function shopUncle(t,o={}){const s='#b26b44',ss='#7c402c',h='#6f7490';return P('M-196 640V296Q-188 186 -66 158H64Q180 182 190 302V640Z',o.cloth||'#e8eef7')+P('M64 158Q180 182 190 302V640H116Q144 334 64 158Z',o.clothS||'#bec8db')+P('M-42 72H54V162Q6 210 -48 162Z',ss)+`${HEAD4(o.nod??4)}${face4({...t,hair:h,brow:h},{sk:s,ss,look:o.look||[6,2],lid:.2,brow:o.brow??.3,mouth:o.mouth??2,man:4,plain:1,smile:o.smile})}`+P('M30 66Q44 54 58 57Q74 54 88 66Q74 70 60 67Q46 70 30 66Z',h)+P('M-88 30Q-114 -48 -78 -98Q-30 -142 36 -132Q98 -120 96 -52Q66 -86 16 -88Q-30 -78 -50 -46L-58 20Z',h)+ear(s,ss)+'</g>';}
"""

MAP = {
    'short-kerala-special_spotlight-tshirt': ([p2_cast, p3_cast, p4_cast], SHAJIR_EXTRA, "false"),
    'short-kerala-special_wedding-question': ([p2_cast, p3_cast, p4_cast], SHAJIR_EXTRA, "false"),
    'short-pravasi-01_group-photo-sting': ([], "const P1_A={...DAY,top:['#f0607a','#cf3f62'],topS:'#a42e52'}, P1_B={...N,top:['#f0607a','#cf3f62'],topS:'#a42e52'};", "false"),
    'short-pravasi-01_change-the-question': ([], "const P1_A={...N}, P1_B={...DAY};", "{ x: 495, y: 400, size: 50, color: '#fff7e0', stroke: '#131b3d', max: 790 }"),
    'short-pravasi-02_eight-people-lonely': ([p2_cast], "const P2_A={...NI,wall:['#2f365c','#1c203d']}, P2_B={...DA,wall:['#ffe8cc','#f2c8a2']};", "{ x: 495, y: 1410, size: 50, color: '#131b3d', plate: '#fff6e0', round: 14, max: 790 }"),
    'short-pravasi-02_just-listen': ([p2_cast], "const P2_A={...NI,wall:['#1e3a63','#13274a']}, P2_B={...NI,wall:['#47314a','#291b33'],lamp:'#ffca70',glow:.45};", "{ x: 495, y: 1410, size: 50, color: '#131b3d', plate: '#fff6e0', round: 14, max: 790 }"),
    'short-pravasi-03_dad-as-threat': ([p2_cast, p3_cast], "const P3_A={...D3,wall:['#fff1d4','#f2d5ab']}, P3_B={...N3,wall:['#343866','#21244a']};", "{ x: 495, y: 395, size: 50, color: '#fff7e0', stroke: '#231838', max: 790 }"),
    'short-pravasi-03_broken-toy-car': ([p2_cast, p3_cast], "const P3_A={...D3,wall:['#ffebd0','#e8c298'],floor:'#c27f59'}, P3_B={...D3,wall:['#e3f2e8','#bcdcc9'],floor:'#b37250'};", "false"),
    'short-pravasi-04_three-hundred-medicine': ([p2_cast, p3_cast, p4_cast], "const P4_A={...D4,wall:['#e7f4ea','#c2e0d2']}, P4_B={...N4,wall:['#2d415c','#1a293f']};", "false"),
    'short-pravasi-04_three-meanings-money': ([p2_cast, p3_cast, p4_cast], "const P4_A={...D4,wall:['#0e4a47','#082f30']}, P4_B={...N4,wall:['#2e274f','#1b1736']};", "{ x: 495, y: 1405, size: 52, color: '#ffffff', stroke: '#0c2626', max: 790 }"),
    'short-pravasi-05_mustard-jar-fight': ([p2_cast, p3_cast, p4_cast, p5_cast], "const P5_A={...D5,wall:['#ffe5b8','#f0bd84']}, P5_B={...N5,wall:['#3e2c4f','#231932']};", "{ x: 495, y: 1410, size: 50, color: '#1b1d36', plate: '#fff6de', round: 14, max: 790 }"),
    'short-pravasi-05_layoff-confession': ([p2_cast, p3_cast, p4_cast, p5_cast], "const P5_A={...N5,wall:['#252a56','#15193a'],lamp:'#ffc970',glow:.5}, P5_B={...D5,wall:['#ffe5c4','#e9bd92']};", "false"),
    'short-pravasi-06_last-seen-trap': ([p2_cast, p3_cast, p4_cast, p5_cast, p6_cast], "const P6_A={...N6,wall:['#1a2752','#0f1733'],lamp:'#7ad4ff',glow:.45}, P6_B={...N6,wall:['#2e2959','#191738'],lamp:'#ffc96e',glow:.4};", "{ x: 495, y: 390, size: 50, color: '#eef6ff', stroke: '#0f1630', max: 790 }"),
    'short-pravasi-06_six-bed-room': ([p2_cast, p3_cast, p4_cast, p5_cast, p6_cast], "const P6_A={...N6,wall:['#1e3f4f','#112533'],lamp:'#ffd278',glow:.42}, P6_B={...N6,wall:['#2d3357','#191d38'],lamp:'#89d8ff',glow:.38};", "{ x: 495, y: 1410, size: 50, color: '#131b3d', plate: '#fff6e0', round: 14, max: 790 }"),
    'short-pravasi-07_rainy-auto-rumour': ([p2_cast, p3_cast, p4_cast, p5_cast, p6_cast, p7_cast], "const P7_A={...N7,sky:['#1e3554','#3b5e80'],wall:['#253d5c','#182940']}, P7_B={...D7,sky:['#7aa0b8','#cfe0e8'],wall:['#d9e5ec','#b4c8d4']};", "false"),
    'short-pravasi-07_omanachechi-confession': ([p2_cast, p3_cast, p4_cast, p5_cast, p6_cast, p7_cast], "const P7_A={...N7,wall:['#3e2e5c','#241b38'],lamp:'#ffd07a',glow:.48}, P7_B={...D7,wall:['#ffe4c9','#e5b899']};", "{ x: 495, y: 395, size: 50, color: '#fff7e8', stroke: '#221738', max: 790 }"),
    'short-kerala-04_upper-floor-cost': ([p2_cast, p3_cast, p4_cast, p5_cast, k4_cast], "const K4_A={...SD,sky:['#f29b5b','#ffe3b4'],wall:['#ffe2c8','#e8b38c']}, K4_B={...HN4,wall:['#244052','#152736']};", "{ x: 495, y: 1410, size: 50, color: '#131b3d', plate: '#fff6e0', round: 14, max: 790 }"),
    'short-kerala-04_one-nail-23-calendars': ([p2_cast, p3_cast, p4_cast, p5_cast, k4_cast], "const K4_A={...SN,wall:['#5a344c','#331d36'],lamp:'#ffd27a',glow:.4}, K4_B={...SD,wall:['#ffe2c8','#f0be96']};", "false"),
    'short-general-22_who-hurts-longer': ([p2_cast, p3_cast, p4_cast, p5_cast, g22_cast], "const G22_A={...N22,wall:['#252c5c','#161b3e']}, G22_B={...E22,wall:['#f5c59c','#e0946d']};", "{ x: 495, y: 1410, size: 52, color: '#ffffff', stroke: '#131838', max: 790 }"),
    'short-general-22_ask-twice-chai': ([p2_cast, p3_cast, p4_cast, p5_cast, g22_cast], "const G22_A={...N22,wall:['#23204a','#151233'],lamp:'#ffd27a',glow:.56}, G22_B={...E22,wall:['#f0c098','#d98e68']};", "false"),
}

for slug, (deps, extra, cap) in MAP.items():
    code = '\n\n'.join([
        f'// Self-contained Knitter flat-vector cast for {slug}',
        base_js, more_js, *deps, extra, EXTRAS,
        f'const CAPTION = {cap};\nconst PHRASES = {{}};\n',
    ]).replace('font-family="K"', 'font-family="KnitterML,sans-serif"')
    out = ROOT / 'episodes' / slug / 'art' / 'look.js'
    out.write_text(code, encoding='utf-8')
    print('wrote', out.relative_to(ROOT))
