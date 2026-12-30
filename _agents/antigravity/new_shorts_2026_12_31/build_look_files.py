"""Generate self-contained Knitter flat-vector art/look.js for each of the 10 new Shorts.
Copies the exact approved character helpers from the parent episodes so every Short
keeps Knitter's exact channel style (design/channel-style-reference.jpg).
Also renames font-family="K" -> "KnitterML" to match tools/make-short/short.cjs.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]

def read(rel):
    return (ROOT / rel).read_text(encoding='utf-8')

base_js = read('episodes/pravasi-01/art/base.js')
# Include only the pure helper/palette/character defs cleanly
more_js = '\n'.join(read('episodes/pravasi-01/art/more.js').splitlines()[:42])
p2_cast = read('episodes/pravasi-02/art/cast.js')
p3_cast = read('episodes/pravasi-03/art/cast.js')
p4_cast = read('episodes/pravasi-04/art/cast.js')
p5_cast = read('episodes/pravasi-05/art/cast.js')
p6_cast = read('episodes/pravasi-06/art/cast.js')
p7_cast = read('episodes/pravasi-07/art/cast.js')
k4_cast = read('episodes/kerala-04/art/cast.js')
g22_cast = read('episodes/general-22/art/cast.js')

# Fix font-family="K" -> "KnitterML" and add SVG id namespacing helper
HELPER_TAIL = """
const nsIds = (pfx, s) => s
  .replace(/id="([^"]+)"/g, (_, id) => `id="${pfx}_${id}"`)
  .replace(/url\\(#([^)]+)\\)/g, (_, id) => `url(#${pfx}_${id})`);

// Wrap a full 1080x1920 Knitter scene with unique defs IDs so 2x2 boards never collide.
const wrapScene = (pfx, fn) => (...args) => nsIds(pfx, fn(...args));

// Clean Knitter 2x2 board comparison helper (A top vs B bottom, Hook left vs Turn right).
const makeComparison = (keys) => () => keys.map((key, i) => {
  const x = (i % 2) * 540, y = Math.floor(i / 2) * 960;
  return `<g transform="translate(${x} ${y}) scale(.5)">` + nsIds(key, BOARDS[key]()) + '</g>'
    + `<rect x="${x + 14}" y="${y + 14}" width="210" height="44" rx="10" fill="#131b3d" fill-opacity=".86"/>`
    + `<text x="${x + 119}" y="${y + 44}" text-anchor="middle" font-family="KnitterML,sans-serif" font-weight="900" font-size="25" fill="#ffe9a8">${key}</text>`;
}).join('') + '<path d="M540 0V1920M0 960H1080" stroke="#ffffff" stroke-width="4" opacity=".65"/>';

// Safe vertical character placement helper (keeps face clear inside x: 70..920, y: 220..1480)
const drawDefs = (pfx, t) => nsIds(pfx, defs(t));
const drawText = (x, y, s, size, fill, opts = {}) => K.text(x, y, s, size, fill, opts);
"""

# Notice each episode's cast.js depends only on previous definitions; we slice cleanly.
CONFIGS = {
    'short-kerala-special_three-masks': {
        'deps': [p2_cast, p3_cast, p4_cast],
        'caption': "{ x: 495, y: 1410, size: 54, color: '#131b3d', plate: '#fff6e0', round: 14, max: 790 }",
        'extra': """
// Shajir (Varkala coconut climber): face4() Knitter style, warm brown skin, short beard, mint tee, checked thorthu
const CAST_SH = { top:['#25a08b','#147a70'], topS:'#0e5858', trim:'#ffe28a', shirt:['#2ca88f','#167a6f'], shirtS:'#0e5353', collar:'#d7fff2', sskin:'#be764f', sskinS:'#884430', skin:'#d68c60', skinS:'#a85842', wall:['#fff4da','#f4dfaf'], floor:'#d9a679', frame:'#7b472f', sky:['#64b8f0','#e7f7ff'] };
const SH_A = { ...DAY, ...CAST_SH };
const SH_B = { ...DAY, ...CAST_SH, wall:['#ffe6c6','#f4c196'], sky:['#f59f5b','#ffe8b8'], floor:'#b37352', lamp:'#ffd378', glow:.35 };
function shajir(t, o={}) {
  const s = t.sskin, ss = t.sskinS, h = '#1b1a2e';
  return P('M-214 640V288Q-206 174 -72 152H70Q194 176 206 296V640Z','url(#shirt)')
    + P('M70 152Q194 176 206 296V640H126Q156 330 70 152Z', t.shirtS)
    + L('M-64 156Q6 232 68 154', '#d7fff2', 12)
    + P('M-196 640V270Q-184 188 -110 162L-58 152Q-92 330 -82 640Z', '#fffaf0')
    + rep(3, i => L(`M-192 ${520+i*28}H-84`, '#e4533f', 7))
    + P('M-44 70H58V166Q8 218 -52 166Z', ss)
    + `${HEAD4(o.nod ?? 3)}${face4({...t, hair:h}, { sk:s, ss, look:o.look||[5,3], lid:o.lid??.16, brow:o.brow??.1, mouth:o.mouth??2, man:4, plain:1, say:o.say, smile:o.smile })}`
    + P('M-60 22Q-52 80 -10 106Q38 122 82 92Q96 76 98 58Q88 60 80 76Q60 94 38 90Q26 84 28 64Q42 54 60 56Q76 54 88 62L96 50Q76 42 58 48Q34 46 22 60Q4 64 -16 48Q-34 32 -40 10Z', h, 'opacity=".88"')
    + P('M-88 26Q-118 -54 -82 -108Q-30 -160 48 -148Q114 -132 104 -54Q82 -86 42 -94Q-12 -86 -48 -56L-56 18Z', h)
    + L('M-68 -86Q-36 -130 24 -130', '#4f5580', 7)
    + ear(s, ss) + '</g>';
}
// Background neighbour/tea-shop regular (varied silhouettes, not clones)
function shopUncle(t, o={}) {
  const s = '#b26b44', ss = '#7c402c', h = '#6f7490';
  return P('M-196 640V296Q-188 186 -66 158H64Q180 182 190 302V640Z', o.cloth||'#e8eef7')
    + P('M64 158Q180 182 190 302V640H116Q144 334 64 158Z', o.clothS||'#bec8db')
    + P('M-42 72H54V162Q6 210 -48 162Z', ss)
    + `${HEAD4(o.nod??4)}${face4({...t, hair:h, brow:h},{sk:s,ss,look:o.look||[6,2],lid:.2,brow:o.brow??.3,mouth:o.mouth??2,man:4,plain:1,smile:o.smile})}`
    + P('M30 66Q44 54 58 57Q74 54 88 66Q74 70 60 67Q46 70 30 66Z', h)
    + P('M-88 30Q-114 -48 -78 -98Q-30 -142 36 -132Q98 -120 96 -52Q66 -86 16 -88Q-30 -78 -50 -46L-58 20Z', h)
    + ear(s,ss) + '</g>';
}
"""
    },
    'short-pravasi-01_one-minute-forty': {
        'deps': [],
        'caption': "false",  # Speech bubbles drawn beside each speaker!
        'extra': """
const P1_A = { ...N };
const P1_B = { ...N, wall:['#3d3572','#221f52'], floor:'#18153b', lamp:'#ffb868', glow:.6 };
"""
    },
    'short-pravasi-02_tap-running': {
        'deps': [p2_cast],
        'caption': "{ x: 495, y: 405, size: 50, color: '#ffffff', stroke: '#0c1836', max: 790 }",
        'extra': """
const P2_A = { ...NI, wall:['#1e3a63','#13274a'], lamp:'#ffcf78', glow:.55 };
const P2_B = { ...NI, wall:['#2b4d6e','#162f4d'], lamp:'#b8ecff', glow:.4 };
"""
    },
    'short-pravasi-03_father-in-phone': {
        'deps': [p2_cast, p3_cast],
        'caption': "{ x: 495, y: 1410, size: 52, color: '#241838', plate: '#fff2d2', round: 14, max: 790 }",
        'extra': """
const P3_A = { ...D3, sky:['#f48c53','#ffe1a8'], wall:['#ffe8ca','#f0c5a0'], floor:'#b37452', lamp:'#ffd27a', glow:.35 };
const P3_B = { ...D3, sky:['#55a7e2','#dff4ff'], wall:['#fff4dc','#f3dfb8'], floor:'#d9a074', glow:0 };
"""
    },
    'short-pravasi-04_last-page-notebook': {
        'deps': [p2_cast, p3_cast, p4_cast],
        'caption': "false",  # Captions rendered right on the ruled notebook margin/object!
        'extra': """
const P4_A = { ...D4, wall:['#f5ecd6','#e0d3b5'], floor:'#a87452', lamp:'#ffd27a', glow:.28 };
const P4_B = { ...N4, wall:['#30445e','#1c2c44'], floor:'#162135', lamp:'#ffd27a', glow:.55 };
"""
    },
    'short-pravasi-05_when-going-back': {
        'deps': [p2_cast, p3_cast, p4_cast, p5_cast],
        'caption': "false",  # Speech bubbles + minimal overhead line cards
        'extra': """
const P5_A = { ...N5, wall:['#3e2c52','#241b39'], floor:'#1b142c', lamp:'#ffbe6b', glow:.52 };
const P5_B = { ...D5, wall:['#ffeec9','#f4cc92'], floor:'#c2835b', sky:['#f59f5b','#ffdfad'], glow:.2 };
"""
    },
    'short-pravasi-06_typing-vanished': {
        'deps': [p2_cast, p3_cast, p4_cast, p5_cast, p6_cast],
        'caption': "{ x: 495, y: 390, size: 50, color: '#eef6ff', stroke: '#101830', max: 790 }",
        'extra': """
const P6_A = { ...N6, wall:['#1b2a58','#0f1838'], lamp:'#7cd4ff', glow:.5 };
const P6_B = { ...N6, wall:['#2b2f66','#191d46'], lamp:'#ffca70', glow:.45 };
"""
    },
    'short-pravasi-07_new-churidar': {
        'deps': [p2_cast, p3_cast, p4_cast, p5_cast, p6_cast, p7_cast],
        'caption': "{ x: 495, y: 1410, size: 52, color: '#1b1d36', plate: '#fff6de', round: 14, max: 790 }",
        'extra': """
const P7_A = { ...D7, sky:['#4db4f0','#dcf4ff'], wall:['#fff0da','#f2d7b4'], floor:'#d79f72', glow:0 };
const P7_B = { ...D7, sky:['#f7a85c','#ffe6bc'], wall:['#ffe4c4','#eab88f'], floor:'#b37250', lamp:'#ffd27a', glow:.3 };
"""
    },
    'short-kerala-04_forty-thousand': {
        'deps': [p2_cast, p3_cast, p4_cast, p5_cast, k4_cast],
        'caption': "false",  # Captions rendered on the ATM receipt / calendar card object!
        'extra': """
const K4_A = { ...HN4, wall:['#1d4958','#102e3e'], sky:['#235264','#8ec5cc'], lamp:'#9ef0e6', glow:.45 };
const K4_B = { ...SD, wall:['#ffe2c8','#f3bf9b'], sky:['#f29b5b','#ffe3b4'], glow:.25 };
"""
    },
    'short-general-22_thumb-over-send': {
        'deps': [p2_cast, p3_cast, p4_cast, p5_cast, g22_cast],
        'caption': "{ x: 495, y: 390, size: 50, color: '#fff7e8', stroke: '#1d1430', max: 790 }",
        'extra': """
const G22_A = { ...E22, sky:['#5a4396','#ff9e66'], wall:['#f5c99f','#e59c72'], lamp:'#ffd27a', glow:.48 };
const G22_B = { ...N22, sky:['#151c48','#4a5199'], wall:['#313870','#1e234d'], lamp:'#ffca70', glow:.5 };
"""
    },
}

for slug, cfg in CONFIGS.items():
    parts = [
        f'// Self-contained Knitter flat-vector cast & helpers for {slug}\n'
        '// Copied directly from parent episodes so faces, skin, hair & clothes match Knitter exactly.\n',
        base_js,
        more_js,
        *cfg['deps'],
        cfg['extra'],
        HELPER_TAIL,
        f'const CAPTION = {cfg["caption"]};\nconst PHRASES = {{}};\n',
    ]
    code = '\n\n'.join(parts).replace('font-family="K"', 'font-family="KnitterML,sans-serif"')
    out = ROOT / 'episodes' / slug / 'art' / 'look.js'
    out.write_text(code, encoding='utf-8')
    print(f'wrote {out.relative_to(ROOT)} ({len(code)} bytes)')
