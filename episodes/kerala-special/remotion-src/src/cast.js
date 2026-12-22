// Stage, cast and props for every scene after the hook. All artwork is sliced from the approved
// StoryStrip dictionary; this file only joints it. Poses are pure functions of time.
import {key, wave, talk, clamp, lerp, el, set, byD, group, coast, steam, figure, asha, watchers} from './rig.js';

const r = n => Math.round(n * 100) / 100;
const INK = '#121c3b', NAVY = '#10486f', CREAM = '#fff9ea', SKIN = '#df8a5f', TEAL = '#0a706b', RED = '#eb6749';
const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);
const DEG = Math.PI / 180;

// ---- Artwork slices ----
let art;
export function loadArt(dict, shots) {
  const body = id => shots.find(s => s.id === id).body;
  const join = ids => ids.map(i => dict[i]).join('\n');
  const cut = (id, first, last, tail = 0) => {
    const b = body(id), i = b.indexOf(first), j = b.indexOf(last, i);
    if (i < 0 || j < 0) throw Error(`Missing art ${id} ${first}-${last}`);
    return join(b.slice(i, j + 1 + tail));
  };
  // Wide boards keep everything before their first small figure.
  const wide = (id, from) => {
    const b = body(id), text = join(b.slice(b.indexOf(from)));
    return text.slice(text.indexOf('stroke-linejoin="round">') + 24 || 0, text.search(/<g transform="[^"]*"><g data-figure/));
  };
  const person = (id, name, n) => {
    const text = join(body(id)), parts = text.split(/(?=<g transform="[^"]*"><g data-figure=)/).slice(1)
      .filter(p => p.includes(`data-figure="${name}"`));
    const doc = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${text.slice(text.indexOf('</defs>') + 7).replace(/<\/svg>$/, '')}</svg>`, 'text/html');
    if (!parts.length) throw Error('Missing figure ' + name);
    return doc.querySelectorAll(`[data-figure="${name}"]`)[n].outerHTML;
  };
  const coastal = cut('h_02', 78, 36, 1);
  const veranda = coastal + cut('w_12', 464, 498);
  art = {
    shell: join(body('h_02').slice(0, body('h_02').indexOf(77) + 1)) + '</g></svg>',
    sets: {
      street: cut('h_02', 78, 128), beach: coastal, veranda,
      wedding: veranda + cut('w_08', 550, 602),
      hall: cut('d_01', 240, 254), campus: cut('d_07', 400, 419),
      evening: cut('e_04', 638, 644), wood: cut('w_03', 514, 515),
      kitchen: wide('s_01', 238), wall: wide('s_03', 264), shore: wide('s_05', 17), stall: wide('s_07', 17), home: wide('s_06', 17),
    },
    desk: cut('d_01', 255, 257),
    crowd: cut('h_04', 211, 227, 1),
    A: cut('h_05', 130, 230, 1), reading: cut('h_02', 130, 182),
    B: cut('s_08', 287, 292), C: cut('s_08', 185, 204, 1),
    sleeve: dict[170] + dict[171],
    face: dict[294] + dict[295], bFace: join(range(294, 300)), hair: dict[374],
    laptop: join(range(432, 438)), phone: join(range(533, 536)), mask: dict[339], book: join(range(617, 619)),
    people: {
      service: person('s_01', 'service', 1), young: person('s_07', 'customer', 0), youngBook: person('s_06', 'customer', 0),
      elder: person('s_03', 'older', 0), asha: person('s_07', 'asha', 0), youngCup: person('e_02', 'customer', 0),
    },
  };
}
export const shell = () => art.shell.replace('<svg ', '<svg width="100%" height="100%" ');

const add = (parent, markup, attrs = {}) => {
  const g = el('g', attrs);
  g.innerHTML = markup;
  parent.append(g);
  return g;
};
const show = (n, on) => set(n, 'display', on ? 'inline' : 'none');

// ---- Tracks ----
// A track is [[time, value], ...]; a bare value holds for the whole shot.
const isTrack = v => Array.isArray(v) && Array.isArray(v[0]);
export const at = (t, v, names) => {
  const name = x => names && typeof x === 'string' ? names[x] : x;
  return isTrack(v) ? key(t, v.map(([a, x]) => [a, name(x)])) : name(v);
};
// People blink on their own uneven clocks.
const autoBlink = seed => {
  const times = [];
  for (let t = .7 + (seed * 1.37) % 2.1, i = 0; t < 24; i++) { times.push(t); t += 2.2 + 1.9 * Math.abs(Math.sin(seed * 3.3 + i * 1.7)); }
  return times;
};
const blinkAt = (t, times) => Math.max(0, ...times.map(b => 1 - Math.abs(t - b) / .1));

// ---- Arm shared by the four portraits ----
const SHOULDER = [-155, 294], ELBOW = [-157, 440];
const limb = (d, w, c = 'var(--skin)') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const HANDS = {
  open: limb('M-24 0L48 0L111 -34', 31) + limb('M44 7L112 -2', 26) + limb('M25 -3L53 -55', 30),
  point: limb('M-24 0L40 2', 46) + limb('M40 -9L118 -12', 23) + limb('M44 13L60 14', 28) + limb('M16 -8L46 -35', 23),
  grip: limb('M-24 0L38 0', 54) + `<path d="M50 -17L62 -14M54 2L66 4M48 19L60 20" stroke="var(--dark)" stroke-width="5" fill="none" opacity=".45"/>`,
};
const PROPS = {
  mask: ([fill, mood]) => `<g transform="translate(8 -146) scale(1.22)">${mask(fill, mood)}</g>`,
  phone: () => `<g transform="translate(34 -30) scale(1.35)">${art.phone}</g>`,
  book: () => `<g transform="translate(66 -62) scale(.86)">${art.book}</g>`,
  paper: () => `<g transform="translate(76 -70) rotate(4)"><rect x="-74" y="-92" width="148" height="184" rx="6" fill="#fffcf6"/>
    <path d="M-46 -52H44M-46 -20H48M-46 12H30" stroke="#98b7cb" stroke-width="10"/></g>`,
  tea: () => `<g transform="translate(6 -74) scale(1.35)"><use href="#tea"/></g>`,
  pen: () => `<g transform="translate(74 6) rotate(-14)"><path d="M0 0L-66 -78" stroke="${NAVY}" stroke-width="17"/><path d="M-46 -54L-52 -61" stroke="#ffcc79" stroke-width="19"/><path d="M12 14L-7 -2L5 -12Z" fill="${INK}"/></g>`,
  tray: () => `<g transform="translate(96 -42) scale(.62)"><path d="M-211 0H211" stroke="${NAVY}" stroke-width="24"/><path d="M-167 -18A167 147 0 0 1 167 -18Z" fill="#99d5e6"/>
    <path d="M-120 -49Q-97 -100 -46 -113" stroke="${CREAM}" stroke-width="13" fill="none"/><circle cy="-175" r="18" fill="${NAVY}"/></g>`,
  mic: () => `<g transform="translate(40 0) rotate(-20)"><path d="M0 40V-60" stroke="${INK}" stroke-width="24"/><rect x="-26" y="-128" width="52" height="78" rx="26" fill="${NAVY}"/><path d="M-24 -88H24" stroke="#50e8f0" stroke-width="7"/></g>`,
  roller: () => `<g transform="translate(40 0)"><path d="M0 20V-70L-46 -92V-150H34" stroke="${NAVY}" stroke-width="13" fill="none"/><rect x="-14" y="-50" width="28" height="86" rx="11" fill="${RED}"/><rect x="20" y="-176" width="150" height="54" rx="15" fill="#008e95"/></g>`,
};
const MASKS = {
  smile: 'M-23 27Q0 51 23 27', flat: 'M-23 32H23', frown: 'M-23 36Q0 12 23 36',
};
export const MASK = {teal: ['#49e4ce', 'smile'], cream: [CREAM, 'flat'], gold: ['#ffcc79', 'frown']};
export function mask(fill, mood) {
  return `<g class="mask"><path d="M-80 -86Q0 -122 80 -86L68 32Q0 154 -68 32Z" fill="${fill}" stroke="${NAVY}" stroke-opacity=".28" stroke-width="4"/>
    <path d="M30 -99Q58 -95 80 -86L68 32Q48 76 18 88Q52 20 30 -99Z" fill="${NAVY}" opacity=".12"/>
    <path d="M-53 -23L-22 -15M20 -15L49 -23" stroke="${INK}" stroke-width="14" fill="none"/>
    <path d="${MASKS[mood]}" stroke="${INK}" stroke-width="7" fill="none"/></g>`;
}
function armRig(root, {hand = 'open', prop, propArg, over}) {
  const fore = el('path', {fill: 'none', stroke: 'var(--skin)', 'stroke-width': 63});
  const wrist = el('g', {}), sleeve = el('g', {});
  sleeve.innerHTML = over ?? art.sleeve;
  root.append(fore, sleeve, wrist);
  const held = prop && add(wrist, PROPS[prop](propArg));
  const fingers = add(wrist, HANDS[hand]);
  return ([angle, len], bend = 0, tilt = 0, propOn = 1) => {
    const a = angle * DEG, x = ELBOW[0] + len * Math.cos(a), y = ELBOW[1] + len * Math.sin(a);
    set(fore, 'd', `M${SHOULDER}L${ELBOW}L${r(x)} ${r(y)}`);
    set(wrist, 'transform', `translate(${r(x)} ${r(y)}) rotate(${r(angle + bend)})`);
    // Props stay upright in the room unless the wrist tilts them.
    if (held) { set(held, 'transform', `rotate(${r(tilt - angle - bend)})`); show(held, propOn > .5); }
    return fingers;
  };
}
// Named arm positions: [forearm angle from the elbow, length].
export const ARM = {
  down: [84, 190], rest: [40, 230], offer: [-14, 341], low: [6, 330], lift: [-30, 341], chest: [-32, 250], chin: [-55, 345],
  face: [-55, 335], ear: [-76, 392], wave: [-38, 420], ask: [-24, 350], desk: [-4, 300], over: [-46, 372],
};

// ---- Faces ----
const quad = m => `M${r(m[0])} ${r(m[1])}Q${r(m[2])} ${r(m[3])} ${r(m[4])} ${r(m[5])}`;
const FACES = {
  B: {
    lips: {smile: [30, 62, 55, 83, 87, 59], soft: [32, 65, 57, 73, 84, 64], flat: [32, 67, 57, 67, 83, 67], worry: [34, 72, 57, 62, 82, 71], tight: [38, 68, 57, 65, 78, 68]},
    brow: {rest: [-9, -24, 11, -34, 30, -28, 72, -29, 91, -33, 102, -24], up: [-9, -33, 11, -45, 30, -37, 72, -38, 91, -43, 102, -32],
      worry: [-9, -19, 12, -31, 30, -36, 72, -37, 90, -32, 102, -20], stern: [-9, -31, 12, -31, 31, -19, 71, -20, 90, -31, 102, -31]},
  },
  C: {
    lips: {smile: [33, 51, 55, 62, 79, 50, 59, 82], soft: [34, 55, 55, 60, 78, 54, 58, 72], flat: [33, 59, 55, 50, 79, 59, 59, 63], worry: [35, 63, 56, 51, 78, 62, 58, 60], tight: [38, 59, 56, 56, 75, 59, 57, 63]},
    brow: {rest: [-3, -27, 21, -38, 42, -29, 76, -29, 89, -36, 99, -27], up: [-3, -36, 21, -49, 42, -38, 76, -38, 89, -46, 99, -35],
      worry: [-3, -23, 21, -35, 42, -37, 76, -37, 88, -35, 99, -24], stern: [-3, -34, 21, -34, 42, -21, 76, -21, 88, -34, 99, -33]},
  },
  D: {
    lips: {smile: [22, 58, 52, 82, 78, 55], soft: [28, 62, 52, 72, 74, 61], flat: [28, 65, 50, 65, 74, 64], worry: [28, 69, 50, 58, 74, 67], tight: [34, 66, 52, 62, 70, 66]},
    brow: {rest: [-6, -27, 12, -37, 32, -30, 72, -31, 86, -36, 98, -27], up: [-6, -36, 12, -48, 32, -40, 72, -41, 86, -46, 98, -35],
      worry: [-6, -22, 12, -33, 32, -37, 72, -38, 86, -34, 98, -23], stern: [-6, -33, 12, -33, 32, -21, 72, -22, 86, -33, 98, -32]},
  },
};
const ASHA = {lips: asha.LIPS, brow: {...asha.BROWS, stern: [-3, -40, 14, -39, 31, -30]}};

const EYES = {
  B: [[19, 1, 22, 12, 28, 7], [88, 2, 17, 11, 95, 6]], C: [[18, 0, 23, 11, 27, 6.5], [88, 1, 16, 11, 94, 6]],
  D: [[20, 2, 18, 13, 27, 8], [87, 2, 14, 12, 93, 7]],
};
const eyeMarkup = kind => `<g class="whites" fill="${CREAM}">` + EYES[kind].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join('') +
  `</g><g class="pupils" fill="${INK}">` + EYES[kind].map(([, y, , , px, pr]) => `<ellipse cx="${px}" cy="${y}" rx="${pr}" ry="${pr + 2}"/>`).join('') +
  `</g><g class="lids" fill="none" stroke="${INK}" stroke-width="6">` + EYES[kind].map(([x, y, rx, ry]) =>
    `<path class="lash" d="M${x - rx} ${y - 2}Q${x} ${y - ry * 1.5} ${x + rx} ${y - 2}"/>`).join('') + '</g>';
const browMarkup = w => `<path class="brow" fill="none" stroke="${INK}" stroke-width="${w}"/>`;

function dMarkup({shirt, collar, beard, stache, hair = 'quiff', print}) {
  return `<path d="M-209 590V273Q-210 156 -52 144H69Q209 163 209 286V590Z" fill="${shirt}"/>
    <path d="M96 151Q209 172 209 286V590H128Q168 330 96 151Z" fill="${INK}" opacity=".16"/>
    <path d="M-42 88H54V166Q6 214 -42 166Z" fill="var(--dark)"/>
    ${print ?? ''}
    ${collar ? `<path d="M-87 155L5 220L81 151L49 252L4 228L-59 254Z" fill="${collar}"/>` : `<path d="M-60 146Q4 214 74 146" stroke="${INK}" stroke-width="10" opacity=".35" fill="none"/>`}
    <g class="head" transform="translate(0 0) rotate(0) scale(1 1)">${art.face}
      ${beard ? `<path d="M-74 34Q-80 118 -8 120H66Q105 116 108 72L107 44Q92 48 80 44Q52 36 24 46Q-6 78 -32 44L-46 10Z" fill="${INK}"/>` : ''}
      ${hair === 'quiff' ? art.hair : `<path d="M-90 26Q-128 -50 -84 -112Q-40 -164 34 -150Q112 -136 116 -62Q82 -92 30 -92Q-16 -92 -44 -62L-54 8Z" fill="${INK}"/>`}
      <path d="M-86 -82Q-70 -124 -30 -137" stroke="#2f4578" stroke-width="11" fill="none"/>
      <circle cx="-68" cy="17" r="24" fill="var(--skin)"/><path d="M-77 15L-66 10L-60 24" stroke="#b85941" stroke-width="6" fill="none"/>
      ${eyeMarkup('D')}${browMarkup(10)}<path d="M52 6L64 26L51 29" stroke="#c85a41" stroke-width="6" fill="none"/>
      <path class="mouth" fill="none" stroke="${beard ? CREAM : '#602037'}" stroke-width="6"/><path class="open" fill="#602037"/>
      ${stache ? `<path d="M18 56Q30 40 54 42Q80 40 92 54Q74 52 55 50Q38 54 18 56Z" fill="${INK}"/>` : ''}</g>`;
}
const MARKUP = {
  B: () => art.B + `<g class="head" transform="translate(0 0) rotate(0) scale(1 1)">${art.bFace}${eyeMarkup('B')}${browMarkup(12)}
    <path d="M54 4L68 24L53 27M3 20L21 24" stroke="#c85a41" stroke-width="6" fill="none"/>
    <path class="mouth" fill="none" stroke="#652944" stroke-width="7"/><path class="open" fill="#602037"/>
    <path d="M-2 66Q12 30 54 35Q90 29 110 62Q83 64 55 51Q27 66 -2 66Z" fill="var(--p-hair,#473251)"/><path d="M9 55L27 46M82 45L95 52" stroke="var(--p-silver,#9f8297)" stroke-width="5"/></g>`,
  C: () => art.C.replace('<g transform="', '<g class="head" transform="'),
  D: dMarkup,
};

// One performer for Ravi (B), the scarf friend (C) and the young men (D).
function face(root, kind) {
  const head = root.querySelector('.head'), F = FACES[kind];
  if (kind === 'C') { // swap the drawn eyes, brows and lips for jointed ones in the same place
    ['M-3 -27', 'M-6 -4', 'M-8 -7', 'M28 -4', 'M33 5'].forEach(d => byD(head, d).remove());
    const nose = byD(head, 'M57 4'), g = el('g', {});
    g.innerHTML = eyeMarkup('C') + browMarkup(8) + '<path class="mouth" fill="#b63959"/><path class="open" fill="#602037"/>';
    nose.before(...g.children);
  }
  const whites = [...head.querySelectorAll('.whites ellipse')], pupils = [...head.querySelectorAll('.pupils ellipse')];
  const lids = [...head.querySelectorAll('.lash')], brow = head.querySelector('.brow');
  const mouth = head.querySelector('.mouth'), open = head.querySelector('.open');
  return ({nod, headX, look, shut, wide, brow: b, lips: m, say}) => {
    set(head, 'transform', `translate(${r(headX)} 0) rotate(${r(nod)} 0 130)`);
    const gap = 1 - shut;
    EYES[kind].forEach(([x, y, rx, ry, px, pr], i) => {
      const h = ry * gap * (1 + .16 * wide);
      set(whites[i], 'ry', r(h));
      const reach = rx - pr + 1;
      set(pupils[i], 'cx', r(x + clamp(px + look[0] * .8 - x, -reach, reach)));
      set(pupils[i], 'cy', r(y + clamp(look[1] * .5, -4, 5) * gap)); set(pupils[i], 'ry', r((pr + 2) * gap));
      set(pupils[i], 'opacity', r(clamp(gap * 3)));
      set(lids[i], 'd', `M${x - rx} ${r(y - 2 * gap)}Q${x} ${r(y - 1.75 * h + 5 * shut)} ${x + rx} ${r(y - 2 * gap)}`);
    });
    set(brow, 'd', quad(b) + quad(b.slice(6)));
    if (kind === 'C') {
      set(mouth, 'd', `M${r(m[0])} ${r(m[1])}Q${r(m[2])} ${r(m[3] - 8 * say)} ${r(m[4])} ${r(m[5])}Q${r(m[6])} ${r(m[7] + 24 * say)} ${r(m[0])} ${r(m[1])}`);
      set(open, 'd', say > .12 ? `M${r(m[0] + 7)} ${r(m[1] + 2)}Q${r(m[2])} ${r(m[3] - 3 * say)} ${r(m[4] - 6)} ${r(m[5] + 2)}Q${r(m[6])} ${r(m[7] + 15 * say)} ${r(m[0] + 7)} ${r(m[1] + 2)}Z` : '');
    } else {
      const [a, y0, , , c, y1] = m, drop = 8 + (kind === 'B' ? 30 : 28) * say;
      set(mouth, 'd', quad(m)); set(mouth, 'opacity', say > .12 ? 0 : 1);
      set(open, 'd', say > .12 ? `M${r(a + 5 * say)} ${y0}Q${(a + c) / 2} ${r((y0 + y1) / 2 - 4)} ${r(c - 5 * say)} ${y1}Q${(a + c) / 2} ${r((y0 + y1) / 2 + drop)} ${r(a + 5 * say)} ${y0}Z` : '');
    }
  };
}

const LOOKS = {
  young: {kind: 'D', shirt: '#a4cbd3', collar: '#588ea4', hair: 'short'},
  green: {kind: 'D', shirt: TEAL, collar: '#ffffff'}, navy: {kind: 'D', shirt: NAVY, collar: '#ffffff', beard: true}, navyClean: {kind: 'D', shirt: NAVY, collar: '#ffffff'},
  purple: {kind: 'D', shirt: '#5e58d9', collar: '#ffffff'},
  sand: {kind: 'D', shirt: '#c97b4a', collar: '#ffe9c4', stache: true},
  staff: {kind: 'D', shirt: '#f4f7f8', collar: '#abc3d0', hair: 'short'},
  paint: {kind: 'D', shirt: '#74988a', collar: '#4f7466', hair: 'short'},
  shirt: {kind: 'D', shirt: '#5e58d9', print: `<g transform="translate(0 340)"><circle r="82" fill="#ffbd40"/>${range(0, 5).map(i => `<rect x="-14" y="-76" width="28" height="88" rx="13" fill="${RED}" transform="rotate(${i * 60})"/>`).join('')}<circle r="29" fill="${CREAM}"/></g>`},
  asha: {kind: 'A'}, ravi: {kind: 'B'}, friend: {kind: 'C'},
  wife: {kind: 'C', style: '--p-scarf:#158485;--p-scarfShade:#105773;--p-blouse:#417fad'},
  mother: {kind: 'C', style: '--p-scarf:#e98a52;--p-scarfShade:#b85843;--p-blouse:#ffcc79;--p-gold:#fff9ea'},
};
let seeds = 0;
// person(view, who, {x, y, s, left, reading, hand, prop, arm:false}) -> act(t, tracks)
function person(parent, who, {x, y, s = 1, left = false, reading = false, hand, prop, propArg, arm = true, wear}) {
  const L = LOOKS[who], seed = ++seeds;
  const place = el('g', {transform: `translate(${x} ${y}) rotate(0) scale(${left ? -s : s} ${s})`});
  const root = add(place, L.kind === 'A' ? (reading ? art.reading : art.A).replace(/<g data-look="A">/, '') + (reading ? '</g>' : '') : MARKUP[L.kind](L),
    {'data-look': L.kind === 'D' ? 'B' : L.kind, ...(L.style ? {style: L.style} : {})});
  if (L.kind === 'A') { // slices carry their own wrapper; unwrap so rig.asha sees the layers directly
    const inner = root.querySelector('[data-look]');
    if (inner) { root.append(...inner.childNodes); inner.remove(); }
  }
  parent.append(place);
  const base = place.getAttribute('transform');
  const names = L.kind === 'A' ? ASHA : FACES[L.kind];
  const rig = L.kind === 'A' ? asha(root) : face(root, L.kind);
  const over = L.kind === 'D' ? `<path d="M-208 363L-211 273Q-207 175 -124 176Q-83 186 -89 273L-100 371Z" fill="${L.shirt}"/>
    <path d="M-124 176Q-83 186 -89 273L-100 371L-122 368Q-104 250 -124 176Z" fill="${INK}" opacity=".18"/><path d="M-209 344L-98 352" stroke="${INK}" stroke-width="13" opacity=".22"/>` : undefined;
  const put = arm && !reading && armRig(root, {hand, prop, propArg, over});
  const headNode = [...root.children].find(n => n.tagName === 'g' && /rotate/.test(n.getAttribute('transform') || ''));
  // A worn mask moves with the head; `worn` slides it off the face.
  const worn = wear && add(headNode, mask(...wear));
  const blinks = autoBlink(seed);
  return Object.assign((t, p = {}) => {
    const say = p.talk ? talk(t, p.talk, seed) : 0;
    const chat = p.talk ? Math.max(0, ...p.talk.map(([a, b]) => Math.min(clamp((t - a) / .25), clamp((b - t) / .3)))) : 0;
    const f = (k, d, n) => p[k] === undefined ? (n && typeof d === 'string' ? n[d] : d) : at(t, p[k], n);
    const pose = {
      nod: f('nod', 0) + chat * (2.6 * wave(t, .9, seed) + 1.4 * wave(t, 1.7, seed * 2)) + .5 * wave(t, .22, seed),
      headX: f('headX', 0), look: f('look', [0, 0]), shut: Math.max(blinkAt(t, blinks), f('shut', 0)), wide: f('wide', 0),
      brow: f('brow', 'rest', names.brow), lips: f('lips', 'soft', names.lips), say,
    };
    const px = f('x', 0), py = f('y', 0) + 1.8 * wave(t, .28, seed), lean = f('lean', 0) + chat * .5 * wave(t, .6, seed);
    if (L.kind === 'A') rig({...pose, x: px, y: py, lean, sway: .7 * wave(t, .3, seed), hold: f('hold', [0, 0]), tip: f('tip', 0), flip: f('flip', -1)});
    else { rig(pose); set(place, 'transform', `${base} translate(${r(px)} ${r(py)}) rotate(${r(lean)} 0 520)`); }
    if (put) put(at(t, p.arm ?? 'down', ARM).map((v, i) => v + (i ? 0 : 1.1 * wave(t, .3, seed + 1) + chat * 2.5 * wave(t, .75, seed))), f('bend', 0), f('tilt', 0), f('prop', 1));
    if (worn) { const [mx, my, mr] = f('worn', [38, 6, 0]); set(worn, 'transform', `translate(${r(mx)} ${r(my)}) rotate(${r(mr)}) scale(1.12)`); set(worn, 'opacity', r(f('wornShow', 1))); }
    if (p.show !== undefined) set(place, 'opacity', r(f('show', 1)));
  }, {node: place, root, head: headNode});
}

// ---- Small standing people ----
function small(parent, who, {x, y, s = 1, left = false, prop, tint} = {}) {
  const place = add(parent, art.people[who], {transform: `translate(${x} ${y}) scale(${left ? -s : s} ${s})`});
  const root = place.firstElementChild, seed = ++seeds;
  if (tint) root.innerHTML = Object.entries(tint).reduce((m, [a, b]) => m.replaceAll(a, b), root.innerHTML);
  const legs = byD(root, 'M-22 -153'), shoes = byD(root, 'M-33 -8');
  const find = d => [...root.querySelectorAll('path')].find(n => n.getAttribute('d').startsWith(d));
  const slacks = find('M-37 -167'), mundu = find('M-55 -175'), pleat = find('M-47 -161'), fold = find('M14 -156');
  const rest = find('M45 -238L62');
  const rig = figure(root);
  // The near arm becomes a two-bone arm aimed at a hand position in body space.
  let arm, held;
  if (rest) {
    arm = el('g', {});
    arm.innerHTML = `<path fill="none" stroke="${SKIN}" stroke-width="16"/><g></g>`;
    rest.replaceWith(arm);
    held = arm.lastElementChild;
    if (prop) held.innerHTML = prop;
  }
  const base = place.getAttribute('transform'), blinks = autoBlink(seed);
  return Object.assign((t, p = {}) => {
    const f = (k, d, n) => p[k] === undefined ? (n && typeof d === 'string' ? n[d] : d) : at(t, p[k], n);
    const step = f('walk', 0), stride = f('stride', 0), q = step * Math.PI * 2;
    const s1 = 25 * stride * Math.sin(q), up = v => 9 * stride * Math.max(0, v);
    const L = [-30 + s1, -8 - up(Math.cos(q))], R = [30 - s1, -8 - up(-Math.cos(q))];
    set(shoes, 'd', `M${r(L[0] - 4)} ${r(L[1])}L${r(L[0] + 16)} ${r(L[1])}M${r(R[0] - 8)} ${r(R[1])}L${r(R[0] + 20)} ${r(R[1])}`);
    set(legs, 'd', `M-22 -153L${r(L[0] + 2)} ${r(L[1] - 5)}M19 -150L${r(R[0] - 1)} ${r(R[1] - 5)}`);
    if (slacks) set(slacks, 'd', `M-32 -167L${r(L[0] - 1)} ${r(L[1] - 29)}M31 -167L${r(R[0])} ${r(R[1] - 29)}`);
    if (mundu) {
      const a = Math.min(L[0], R[0]) - 31, b = Math.max(L[0], R[0]) + 32;
      set(mundu, 'd', `M-55 -175H54L${r(b)} -30H${r(a)}Z`);
      set(pleat, 'd', `M-47 -161L${r(a + 10)} -32M-42 -161L${r(a + 15)} -32`);
      set(fold, 'd', `M14 -156L${r((a + b) / 2 + 8)} -30H${r((a + b) / 2 + 24)}Z`);
    }
    const say = p.talk ? talk(t, p.talk, seed) : 0;
    rig({bob: .9 * wave(t, .3, seed) - 3 * stride * Math.abs(Math.sin(q)) + f('bob', 0), lean: f('lean', 0), nod: f('nod', 0) + say * 2 * wave(t, 1.3, seed), look: f('look', [0, 0]),
      shut: Math.max(blinkAt(t, blinks), f('shut', 0)), brow: f('brow', 0), mood: f('mood', 'smile', figure.MOUTH), say, sip: f('sip', 0), hand: f('cup', [0, 0]), flip: f('flip', -1)});
    if (arm) {
      const [hx, hy] = f('hand', [62, -160]), ux = hx - 46, uy = hy + 236, d = Math.min(98, Math.hypot(ux, uy)), up1 = 46, lo = 54;
      const along = (up1 * up1 - lo * lo + d * d) / (2 * d), out = Math.sqrt(Math.max(0, up1 * up1 - along * along)) * f('elbow', 1), n = Math.hypot(ux, uy);
      const ex = 46 + (along * ux - out * uy) / n, ey = -236 + (along * uy + out * ux) / n, wx = 46 + ux * d / n, wy = -236 + uy * d / n;
      set(arm.firstElementChild, 'd', `M46 -236L${r(ex)} ${r(ey)}L${r(wx)} ${r(wy)}`);
      set(held, 'transform', `translate(${r(wx)} ${r(wy)}) rotate(${r(f('tilt', 0))})`); show(held, f('prop', 1) > .5);
    }
    set(place, 'transform', `translate(${r(f('x', 0))} ${r(f('y', 0))}) ${base}`);
    if (p.show !== undefined) set(place, 'opacity', r(f('show', 1)));
  }, {node: place, root});
}

// ---- Stage ----
export function stage(svg) {
  seeds = 0;
  const root = svg.querySelector(':scope > g:last-of-type');
  const leaves = [...svg.querySelectorAll('#palm use')].map((n, i) => [n, +((n.getAttribute('transform') || '').match(/rotate\(([-\d.]+)/)?.[1] ?? 0), i]);
  const views = [], banners = [];
  const view = (set0, {desk = false, from = 0} = {}) => {
    const outer = add(root, ''), cam = add(outer, ''), back = add(cam, art.sets[set0]), mid = add(cam, ''), front = add(cam, desk ? art.desk : ''), over = add(outer, '');
    const outdoors = back.innerHTML.includes('M530 115') || /M530 115/.test(art.sets[set0]);
    const sea = outdoors && coast(back), mist = set0 === 'street' && steam(back);
    const awning = [...back.querySelectorAll('rect[y="-25"]')];
    const v = {
      node: outer, back, mid, front, over, from,
      person: (who, o) => person(o.layer ?? mid, who, o), small: (who, o) => small(o.layer ?? mid, who, o),
      crowd: (o = {}) => crowd(o.layer ?? mid, o), add: (m, layer = mid) => add(layer, m),
      cam: (cx, cy, z) => {
        const x = clamp(cx, 640 / z, 1280 - 640 / z), y = clamp(cy, 360 / z, 720 - 360 / z);
        set(cam, 'transform', `translate(${r(640 - x * z)} ${r(360 - y * z)}) scale(${Math.round(z * 1e4) / 1e4})`);
      },
      tick: (t, T) => { sea && sea(t, T); mist && mist(T); awning.forEach((n, i) => set(n, 'height', r(89 + 3.5 * wave(T, .4, i * .55)))); },
    };
    views.push(v);
    return v;
  };
  // Same banner as the hook: navy card, cream type, lower left.
  const banner = (text, a, b = 99, {x = 36, y = 655, size = 43, fill = NAVY, ink = CREAM} = {}) => {
    const card = add(svg, `<rect y="${-53 * size / 43}" height="${81 * size / 43}" rx="10" fill="${fill}"/><text x="22" y="0" fill="${ink}" font-family="Noto Sans Malayalam" font-weight="900" font-size="${size}">${text}</text>`);
    const w = Math.ceil(card.lastElementChild.getComputedTextLength()) + 44;
    set(card.firstElementChild, 'width', w);
    const left = x === 'right' ? 1244 - w : x === 'mid' ? 640 - w / 2 : x;
    banners.push(t => {
      const p = key(t, [[a, 0], [a + .2, 1]]) * (b < 99 ? key(t, [[b - .12, 1], [b, 0]]) : 1);
      show(card, p > .01); set(card, 'opacity', r(p)); set(card, 'transform', `translate(${left} ${r(y + 16 * (1 - p))})`);
    });
    return w;
  };
  // A quoted line: cream bubble with a tail pointing down to the speaker.
  const bubble = (text, a, b, {x, y, tail = 60, size = 38, up = false, strike}) => {
    const lines = text.split('|'), h = 34 + lines.length * size * 1.42;
    const g = add(svg, `<rect rx="24" height="${h}" fill="${CREAM}"/><path fill="${CREAM}"/>` + lines.map((l, i) =>
      `<text x="28" y="${r(size * 1.32 + 6 + i * size * 1.42)}" fill="${NAVY}" font-family="Noto Sans Malayalam" font-weight="900" font-size="${size}">${l}</text>`).join(''));
    const w = Math.max(...[...g.querySelectorAll('text')].map(n => n.getComputedTextLength())) + 56;
    set(g.firstElementChild, 'width', r(w));
    const line = strike && add(g, `<path stroke="${RED}" stroke-width="11" fill="none"/>`).firstElementChild;
    set(g.children[1], 'd', up ? `M${tail - 18} 4L${tail + 4} -32L${tail + 26} 4Z` : `M${tail - 18} ${h - 4}L${tail + 4} ${h + 32}L${tail + 26} ${h - 4}Z`);
    banners.push(t => {
      const p = key(t, [[a, 0], [a + .22, 1]]) * (b < 99 ? key(t, [[b - .12, 1], [b, 0]]) : 1), s = .86 + .14 * p;
      show(g, p > .01); set(g, 'opacity', r(p));
      if (line) { const q = key(t, [[strike, 0], [strike + .3, 1]]); show(line, q > 0); set(line, 'd', `M16 ${h * .56}L${r(16 + (w - 32) * q)} ${r(h * (.56 - .12 * q))}`); }
      set(g, 'transform', `translate(${r(x + tail * (1 - s))} ${r(y + (up ? 0 : h) * (1 - s))}) scale(${r(s)})`);
    });
  };
  // Only the view that owns this moment is shown and posed.
  const run = (t, T) => {
    leaves.forEach(([n, a, i]) => set(n, 'transform', `rotate(${r(a + 2.6 * wave(T, .34, i * .8))})`));
    const now = views.reduce((a, v) => v.from <= t + 1e-6 ? v : a, views[0]);
    views.forEach(v => show(v.node, v === now));
    now.tick(t, T); now.play?.(t, T);
    banners.forEach(b => b(t));
    return now;
  };
  return {svg, root, view, banner, bubble, run, add: (m, parent = svg) => add(parent, m)};
}

// ---- The watching crowd ----
function crowd(parent, {x = 155, y = 15, s = 1, left = false} = {}) {
  const g = add(parent, art.crowd), pose = watchers(g);
  return Object.assign((t, p = {}) => {
    const f = (k, d) => p[k] === undefined ? d : at(t, p[k]);
    const [dx, dy, ds] = f('move', [0, 0, 1]), k = s * ds;
    set(g, 'transform', `translate(${r(left ? 1280 - x + dx + 1040 * (k - s) : x + dx - 1040 * (k - s))} ${r(y + dy + 720 * (s - k))}) scale(${(left ? -k : k).toFixed(5)} ${k.toFixed(5)})`); // rounding harder than this makes slow pushes judder
    set(g, 'opacity', r(f('show', 1)));
    pose(range(0, 4).map(i => {
      const w = p.each?.(i, t) ?? {};
      return {show: 1, tilt: f('tilt', 0) + .7 * wave(t, .21, i * 1.3), x: 2 * wave(t, .16, i), ...w};
    }));
  }, {node: g});
}

// Blend any artwork toward one flat silhouette colour (1) or its own colours (0).
export function shadeOf(svg, node, id, rgb = [.27, .5, .62]) {
  const f = el('filter', {id, x: '-20%', y: '-20%', width: '140%', height: '140%', 'color-interpolation-filters': 'sRGB'});
  const m = el('feColorMatrix', {type: 'matrix'});
  f.append(m); svg.querySelector('defs').append(f);
  return k => {
    if (k < .005) return node.removeAttribute('filter');
    const row = (c, i) => [0, 1, 2].map(j => r((i === j ? 1 - k : 0) + k * .07)).join(' ') + ` 0 ${r(k * (c - .06))}`;
    set(m, 'values', rgb.map(row).join(' ') + ` 0 0 0 ${r(1 - .1 * k)} 0`);
    set(node, 'filter', `url(#${id})`);
  };
}
export const kit = {INK, NAVY, CREAM, SKIN, TEAL, RED, art: () => art, add, show, limb, PROPS, HANDS, range};
export {key, wave, clamp, lerp, el, set};
