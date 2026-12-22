// d_01-d_14: the studies, acted by the people in them. Numbers build as they are spoken.
import {stage, kit, MASK, mask, shadeOf, key, wave, clamp, lerp, set} from './cast.js';
import * as P from './props.js';
const {NAVY, CREAM, INK, TEAL, RED, add, show, range} = kit;
const scene = build => svg => { const S = stage(svg); build(S); return S.run; };
const PALE = '#c4dbe2', ORANGE = '#fa814f';
const MEN = ['green', 'navy', 'sand', 'navyClean'];
const pop = (t, a, d = .3) => key(t, [[a, 0], [a + d, 1]]);

export const d = {
  d_01: scene(S => {
    const v = S.view('hall', {desk: true}), a = v.person('green', {x: 330, y: 240}), b = v.person('navy', {x: 950, y: 240, left: true});
    const paper = v.add(`<g><rect x="-120" y="-84" width="240" height="168" rx="8" fill="#fffcf6"/><path d="M-86 -44H60M-86 -10H84M-86 24H30" stroke="#98b7cb" stroke-width="12"/></g>`, v.front), hand = P.reach(v.front);
    v.play = t => {
      // The survey lands between two friends.
      const p = key(t, [[1, 0], [2, 1]]), off = key(t, [[2.4, 0], [3.2, 1]]), x = lerp(1000, 640, p), y = lerp(860, 626, p);
      set(paper, 'transform', `translate(${x} ${y}) rotate(${lerp(14, -4, p)}) scale(.86)`);
      hand(x + 78 + 330 * off, y + 18 + 260 * off, 6);
      a(t, {look: [[1, [7, 0]], [1.5, [8, 9]], [3, [8, 9]], [3.4, [8, 0]]], nod: [[1, 0], [1.7, 9], [3, 9], [3.5, -2]], brow: [[1.2, 'rest'], [1.8, 'up']], lips: 'soft', talk: [[.1, .9]]});
      b(t, {look: [[1.1, [6, 0]], [1.7, [6, 9]], [3.2, [6, 9]], [3.7, [7, 0]]], nod: [[1.2, 0], [1.9, 8], [3.2, 8], [3.7, 0]], brow: 'up', lips: 'flat'});
      v.cam(640, 360, 1);
    };
    S.banner('സൗദി അറേബ്യ', .1, 99);
  }),

  d_02: scene(S => {
    const v = S.view('hall'), men = range(0, 6).map(i => v.person(MEN[i % 4], {x: 60 + i * 193, y: i % 2 ? 330 : 380, s: i % 2 ? .66 : .74, left: i > 3}));
    v.play = t => { men.forEach((m, i) => m(t, {y: [[.05 + i * .13, 340], [.75 + i * .13, 0]], look: [[1.6, [4, 0]], [2.2 + i * .1, [i % 2 ? 9 : -9, 0]], [3, [4, 0]]], nod: [[2 + i * .1, 0], [2.4 + i * .1, 5], [3, 0]], lips: 'flat'})); v.cam(640, 360, 1); };
    S.banner('500 ചെറുപ്പക്കാർ', .8, 3.1);
    // Asked in private: he checks nobody is near, then turns the sheet toward himself.
    const w = S.view('hall', {desk: true, from: 3.1}), m = w.person('navyClean', {x: 560, y: 242, s: 1.06, hand: 'grip', prop: 'pen'});
    w.add(`<path d="M150 720V210H330V720ZM960 720V210H1140V720Z" fill="${TEAL}"/><path d="M168 228H312V720H168ZM978 228H1122V720H978Z" fill="#158485"/>`, w.back);
    w.play = t => {
      m(t, {look: [[3.1, [-11, 0]], [3.55, [-11, 0]], [3.8, [11, 0]], [4.2, [11, 0]], [4.4, [5, 9]]], headX: [[3.1, -6], [3.5, -6], [3.9, 7], [4.2, 7], [4.5, 0]], nod: [[4.2, 0], [4.5, 10]], arm: [[3.1, [-18, 300]], [4.3, [-32, 330]]], lips: 'flat', brow: [[3.1, 'worry'], [4.3, 'rest']]});
      w.cam(600, 340, 1.1);
    };
    S.banner('രഹസ്യമായി', 3.15, 4.6);
    const q = S.view('wood', {from: 4.6}), sheet = q.add(P.card(190, 60, 900, 600), q.mid), hand = P.reach(q.mid, {pen: true});
    const lines = [['സ്ത്രീകൾ വീടിന് പുറത്ത്', 190, 4.7, 5.8], ['ജോലിക്ക് പോകുന്നതിനോട്', 270, 5.8, 7.0], ['യോജിപ്പുണ്ടോ?', 350, 7.6, 8.4]].map(([s, y, a, b]) => [P.ink(S.svg, add(sheet, P.text(250, y, 46, s, y > 300 ? ORANGE : NAVY)), 230, y - 60, 850, 90), a, b]);
    add(sheet, `<g stroke="${NAVY}" stroke-width="7" fill="none"><rect x="306" y="440" width="58" height="58" rx="10"/><rect x="306" y="535" width="58" height="58" rx="10"/></g>` + P.text(392, 486, 42, 'ഉണ്ട്') + P.text(392, 581, 42, 'ഇല്ല'));
    q.play = t => {
      lines.forEach(([f, a, b]) => f(key(t, [[a, 0], [b, 1]])));
      const [x, y] = key(t, [[4.6, [900, 700]], [7, [820, 610]], [8, [560, 500]], [8.7, [400, 474]]]);
      hand(x, y + 5 * wave(t, .7), 0);
      q.cam(640, 360, 1);
    };
  }),

  d_03: scene(S => {
    const v = S.view('hall', {desk: true}), m = v.person('navyClean', {x: 960, y: 244, s: 1.06, left: true});
    const sheet = v.add(P.card(70, 46, 640, 470, range(0, 99).map(i => P.icon(60 + (i % 20) * 27.4, 52 + Math.floor(i / 20) * 62, .62, PALE)).join('') + P.text(36, 436, 70, '87', TEAL) + P.text(150, 436, 50, '/ 100')));
    const who = [...sheet.querySelectorAll('.who')], num = sheet.querySelectorAll('text')[0];
    v.play = t => {
      const n = Math.round(87 * key(t, [[.15, 0], [1.35, 1]]));
      who.forEach((g, i) => set(g, 'fill', i < n ? TEAL : PALE)); num.textContent = n;
      m(t, {nod: [[1.2, 0], [1.6, 9], [2, -3], [2.4, 7], [2.8, 0]], lips: [[1, 'flat'], [1.6, 'smile']], brow: [[1.1, 'rest'], [1.6, 'up']], look: [[0, [9, 0]], [1.4, [9, 0]], [1.8, [2, 0]]], talk: [[1.5, 2.5]]});
      v.cam(640, 360, 1);
    };
    S.banner('യോജിപ്പുണ്ട്', 1.35, 99, {x: 390, y: 482, size: 40, fill: TEAL});
  }),

  d_04: scene(S => {
    // Asked about the others, he turns to look, and reads only stone.
    const v = S.view('hall', {desk: true}), c = v.crowd({x: 120}), m = v.person('navyClean', {x: 400, y: 240, s: 1.06});
    v.play = t => {
      c(t, {show: [[.3, .2], [1.3, .92]], tilt: [[1, 0], [3, -4]]});
      m(t, {look: [[.2, [2, 0]], [.7, [12, -1]], [3, [12, -1]], [3.3, [4, 5]]], headX: [[.4, 0], [1, 8]], brow: [[.5, 'rest'], [1.2, 'worry']], lips: [[.6, 'soft'], [1.4, 'worry']], arm: [[1.9, 'down'], [2.7, 'chin']], nod: [[2, 0], [2.8, 4]]});
      v.cam(640, 360, 1);
    };
    // Four guesses against the real count.
    const w = S.view('hall', {desk: true, from: 3.45}), men = MEN.map((k, i) => w.person(k, {x: 190 + i * 300, y: 402, s: .62}));
    const real = 112, tops = [212, 226, 198, 86];
    const g = w.add(tops.map((_, i) => `<rect x="${152 + i * 300}" width="84" rx="12"/>`).join('') + `<path d="M60 ${real}H1220" stroke="${NAVY}" stroke-width="7" stroke-dasharray="4 20"/><rect x="56" y="${real - 76}" width="372" height="58" rx="10" fill="${NAVY}"/>` + P.text(76, real - 35, 32, 'യഥാർത്ഥ എണ്ണം', CREAM), w.back);
    const bars = [...g.children].slice(0, 4);
    w.play = t => {
      tops.forEach((y, i) => { const a = i < 3 ? 3.55 + i * .32 : 5.2, p = pop(t, a, .6), top = lerp(300, y, p); set(bars[i], 'y', top); set(bars[i], 'height', 300 - top); set(bars[i], 'fill', i < 3 ? (t > 6.4 ? RED : ORANGE) : TEAL);
        men[i](t, {look: [[a, [3, 0]], [a + .5, [6, -10]]], nod: [[a, 5], [a + .5, -9], [6.6, -9], [7.2, i < 3 ? 6 : -4]], lips: [[6.6, 'flat'], [7.2, i < 3 ? 'worry' : 'smile']], brow: [[a, 'rest'], [a + .5, i < 3 ? 'worry' : 'up']]}); });
      w.cam(640, 360, 1);
    };
    S.banner('4-ൽ 3 പേർ കുറച്ചു പറഞ്ഞു', 6.9, 99);
  }),

  d_06: scene(S => {
    const v = S.view('hall', {desk: true}), a = v.person('green', {x: 330, y: 240}), b = v.person('sand', {x: 950, y: 240, left: true});
    v.play = t => {
      // Each steals a glance; neither asks.
      a(t, {look: [[.2, [2, 0]], [.6, [12, 0]], [1.5, [12, 0]], [1.7, [0, 6]], [3, [0, 6]], [3.3, [11, 0]]], brow: 'worry', lips: 'tight', nod: [[1.5, 0], [1.9, 7], [3, 7], [3.4, 0]]});
      b(t, {look: [[1.6, [0, 6]], [1.9, [12, 0]], [2.8, [12, 0]], [3, [0, 6]]], brow: 'worry', lips: 'tight', nod: [[1.6, 6], [2, 0], [2.8, 0], [3.2, 7]]});
      v.cam(640, 360, 1);
    };
    S.banner('പ്ലൂറലിസ്റ്റിക് ഇഗ്നറൻസ്', 1.2, 4.05, {x: 'mid'});
    const w = S.view('hall', {from: 4.05}), men = ['navy', 'sand', 'navyClean'].map((k, i) => w.person(k, {x: 560 + i * 280, y: 262, s: 1, left: true})), me = w.person('green', {x: 200, y: 330, s: .84});
    const veil = men.map((n, i) => shadeOf(S.svg, n.node, 'stone' + i, [[.25, .47, .58], [.36, .62, .68], [.16, .34, .48]][i]));
    w.play = t => {
      const k = key(t, [[5.4, 0], [6.6, 1]]);
      men.forEach((n, i) => { veil[i](k); n(t, {look: [6, 0], lips: [[4.1 + i * .2, 'flat'], [4.7 + i * .2, 'smile'], [5.4, 'smile'], [6.2, 'tight']], brow: [[5.4, 'rest'], [6.2, 'stern']], y: [[5.4, 0], [7.8, -50]], x: [[5.4, 0], [7.8, 40 + i * 10]], lean: [[5.6, 0], [7.8, 4]], nod: [[4.2 + i * .2, 0], [4.6 + i * .2, 5], [5.1 + i * .2, 0]]}); });
      me(t, {look: [[4.1, [9, 0]], [6.4, [13, -5]]], brow: [[5.6, 'rest'], [6.5, 'worry']], lips: [[5.6, 'soft'], [6.6, 'worry']], y: [[6, 0], [7.8, 44]], lean: [[6, 0], [7.6, -4]], wide: [[6, 0], [6.7, 1]]});
      w.cam(640, 360, 1);
    };
  }),

  d_07: scene(S => {
    const v = S.view('campus', {desk: true}), l = v.person('sand', {x: 180, y: 250, s: .94}), r = v.person('green', {x: 1090, y: 250, s: .94, left: true}), m = v.person('purple', {x: 610, y: 236, s: 1.05, hand: 'grip', prop: 'tea'});
    v.play = t => {
      m(t, {arm: [[.4, [-26, 300]], [1.2, [-30, 320]]], look: [[.8, [3, 0]], [1.2, [-12, 0]], [2, [-12, 0]], [2.25, [12, 0]], [3, [12, 0]], [3.3, [4, 7]]], headX: [[1, 0], [1.4, -7], [2.1, -7], [2.5, 7], [3.2, 0]], brow: [[1, 'rest'], [1.6, 'worry']], lips: [[1, 'smile'], [1.7, 'flat'], [3.2, 'worry']], nod: [[3, 0], [3.6, 8]]});
      l(t, {lips: 'smile', look: [[1.8, [8, 0]], [2.4, [2, 6]]], nod: [[0, 0], [.6, -6], [1.2, 4]], brow: [[2, 'up'], [2.6, 'worry']], talk: [[.2, 1.4]]});
      r(t, {lips: [[2.6, 'smile'], [3.3, 'flat']], look: [[2.6, [8, 0]], [3.2, [2, 6]]], nod: [[.4, 0], [1, 6], [1.6, -3], [2.2, 0]], brow: [[2.6, 'up'], [3.3, 'worry']]});
      v.cam(640, 360, 1);
    };
    S.banner('അമേരിക്കയിലെ കോളേജുകളിലും', .3);
  }),

  d_08: scene(S => {
    const v = S.view('kitchen'), sheet = `<g transform="translate(6 -4) rotate(6)"><rect x="-4" y="-46" width="52" height="66" rx="4" fill="#fffcf6"/><path d="M8 -28H36M8 -12H38M8 4H28" stroke="#98b7cb" stroke-width="5"/></g>`;
    const tones = [['#0a706b', '#ffffff'], ['#10486f', '#ffffff'], ['#c97b4a', '#ffe9c4'], ['#5e58d9', '#ffffff']];
    const men = range(0, 7).map(i => v.small('service', {x: 130 + i * 146 + (i > 3 ? 20 : 0), y: 610, s: .9, left: i > 3, prop: sheet, tint: {'#ffffff': tones[i % 4][0], '#abc3d0': tones[i % 4][1]}}));
    v.play = t => {
      men.forEach((m, i) => {
        const half = i > 3, a = 3.9 + (i - 4) * .16;
        m(t, half ? {x: [[1.2, 0], [2.2, 26]], y: [[a, 0], [a + .5, 34]], hand: [[a + .1, [62, -160]], [a + .6, [92, -226]]], prop: t > a + .3 ? 1 : 0, look: [[a + .4, [2, 0]], [a + .8, [2, 3]]], nod: [[a + .4, 0], [a + .8, 9]], walk: [[a, 0], [a + .5, 1]], stride: [[a, 0], [a + .2, .5], [a + .5, 0]], brow: 2, mood: 'flat'}
          : {x: [[1.2, 0], [2.2, -26]], prop: 0, look: [[4, [2, 0]], [4.5, [3, 0]]], mood: 'flat'});
      });
      v.cam(640, 360, 1);
    };
    S.banner('പകുതി പേരോട് സത്യം പറഞ്ഞു', 4.2, 5.95);
    // One of them reads it, and looks at his friend differently.
    const w = S.view('hall', {desk: true, from: 5.95}), a = w.person('green', {x: 310, y: 256, s: 1.02, hand: 'grip', prop: 'paper'}), b = w.person('navy', {x: 1020, y: 240, s: 1.02, left: true});
    w.play = t => {
      a(t, {arm: [-30, 322], look: [[6, [6, 9]], [6.3, [9, 9]], [6.7, [5, 9]], [7.1, [9, 9]], [7.8, [6, 9]], [8.1, [12, 0]]], nod: [[7.6, 9], [8.2, -2], [9, 4], [9.5, 0]], brow: [[6.8, 'worry'], [7.6, 'up']], lips: [[7.2, 'flat'], [8.2, 'smile']], wide: [[7.4, 0], [7.8, .8], [8.8, 0]]});
      b(t, {look: [[6, [2, 6]], [8, [2, 6]], [8.3, [7, 0]]], nod: [[8.2, 6], [8.6, -4], [9, 7], [9.4, -1], [9.8, 5]], lips: [[8.2, 'flat'], [8.9, 'smile']], brow: [[8.2, 'worry'], [8.8, 'rest']]});
      w.cam(640, 360, 1);
    };
    S.bubble('മിക്കവരും|താങ്കളെപ്പോലെ തന്നെ', 6.7, 99, {x: 410, y: 10, tail: 20, size: 32});
  }),

  d_09: scene(S => {
    const v = S.view('hall', {desk: true}), h = v.person('green', {x: 250, y: 236}), w = v.person('wife', {x: 610, y: 236});
    const lap = v.add(`<g transform="translate(975 604) scale(1.18)">${kit.art().laptop}</g>`, v.front), btn = lap.querySelector('rect[fill="#0a706b"]');
    const hand = P.reach(v.front);
    v.play = t => {
      // He turns the screen her way; she signs up.
      const go = key(t, [[1.7, 0], [2.6, 1]]), tap = key(t, [[2.75, 0], [2.9, 1], [3.1, 0]]);
      set(lap, 'transform', `translate(${lerp(110, 0, key(t, [[.5, 0], [1.3, 1]]))} 0)`);
      hand(lerp(1300, 1066, go), lerp(800, 566, go) + 9 * tap, 0); set(btn, 'fill', t > 2.95 ? ORANGE : TEAL);
      h(t, {look: [[1, [11, 2]], [2.9, [11, 2]], [3.2, [7, 0]]], arm: [[.3, 'down'], [1, 'offer'], [2, 'low']], lips: 'smile', brow: 'up', nod: [[2.8, 0], [3.2, 7], [3.6, 0]]});
      w(t, {look: [[.4, [-6, 0]], [1.2, [10, 6]], [2.9, [10, 6]], [3.3, [5, 0]]], nod: [[1, 0], [1.6, 5], [3, 5], [3.4, -3]], lips: [[1.2, 'soft'], [3.2, 'smile']], brow: [[1, 'rest'], [1.6, 'up']]});
      v.cam(660, 360, 1);
    };
    S.banner('ജോലി സർവീസിൽ ചേർത്തു', 2.5, 4.25);
    const g = S.view('hall', {desk: true, from: 4.25}), me = g.person('wife', {x: 1010, y: 246, s: 1.04, left: true});
    const c = g.add(P.card(60, 40, 700, 490, P.text(36, 66, 38, 'ജോലിക്ക് അപേക്ഷിച്ചവർ') + `<path d="M40 400H660" stroke="${NAVY}" stroke-width="7"/><rect x="110" width="150" rx="12" fill="${PALE}"/><rect x="420" width="150" rx="12" fill="${ORANGE}"/>` +
      P.text(185, 0, 44, '6%', NAVY, 'middle') + P.text(495, 0, 44, '16%', NAVY, 'middle') + P.text(175, 452, 28, 'അറിയാത്തവർ', NAVY, 'middle') + P.text(495, 452, 28, 'സത്യം അറിഞ്ഞവർ', NAVY, 'middle')));
    const inner = c.firstElementChild, [ra, rb] = [...inner.querySelectorAll('rect')].slice(1), nums = [...inner.querySelectorAll('text')].slice(1, 3);
    const cal = g.add(range(0, 3).map(i => `<g><rect x="250" y="120" width="320" height="330" rx="22" fill="${CREAM}" stroke="${PALE}" stroke-width="5"/><path d="M250 190V142Q250 120 272 120H548Q570 120 570 142V190Z" fill="${RED}"/>${range(0, 19).map(k => `<rect x="${280 + (k % 5) * 54}" y="${218 + Math.floor(k / 5) * 54}" width="36" height="34" rx="7" fill="${k === 3 + i * 4 ? ORANGE : PALE}"/>`).join('')}</g>`).join(''));
    g.play = t => {
      // Months turn over, then the two groups are counted.
      [...cal.children].forEach((n, i) => { const k = 3 - i, p = key(t, [[4.35 + k * .28, 0], [4.7 + k * .28, 1]]); set(n, 'transform', `translate(${-620 * p} ${-90 * p}) rotate(${-24 * p} 410 450)`); show(n, p < .99); });
      const a = key(t, [[5.75, 0], [6.4, 1]]), b = key(t, [[7.5, 0], [9.1, 1]]), ha = 88 * a, hb = 88 * 16 / 6 * b;
      show(inner, t > 4.4);
      set(ra, 'height', ha); set(ra, 'y', 397 - ha); set(rb, 'height', hb); set(rb, 'y', 397 - hb);
      set(nums[0], 'y', 380 - ha); set(nums[1], 'y', 380 - hb); set(nums[0], 'opacity', a); set(nums[1], 'opacity', b); nums[1].textContent = Math.round(6 + 10 * b) + '%';
      me(t, {look: [[4.3, [5, 0]], [7.4, [8, 3]], [9, [9, -6]], [9.7, [2, 0]]], lips: [[7.5, 'soft'], [8.8, 'smile']], brow: [[7.6, 'rest'], [8.8, 'up']], nod: [[7.6, 4], [9, -6], [9.7, 2]], arm: [[7.6, 'down'], [8.6, 'offer']]});
      g.cam(640, 360, 1);
    };
    S.banner('ഏതാണ്ട് 3 ഇരട്ടി', 8.5, 99, {x: 'right'});
  }),

  d_10: scene(S => {
    const v = S.view('street'), c = v.crowd({x: 80}), cloud = v.add(`<path d="M-250 -10Q-262 -104 -160 -112Q-128 -190 -28 -168Q52 -216 126 -152Q236 -156 240 -56Q300 10 226 72Q190 148 88 122Q10 170 -66 126Q-190 142 -204 66Q-268 50 -250 -10Z" fill="${CREAM}"/><circle cx="-226" cy="150" r="22" fill="${CREAM}"/><circle cx="-268" cy="190" r="12" fill="${CREAM}"/><clipPath id="thought"><path d="M-236 -10Q-248 -92 -152 -100Q-122 -176 -28 -154Q50 -200 120 -140Q224 -142 228 -52Q284 8 216 64Q182 134 88 110Q10 156 -66 114Q-180 130 -192 62Q-252 46 -236 -10Z"/></clipPath>`);
    const inside = add(cloud, `<rect x="-300" y="-210" width="600" height="380" fill="#cfe9f2"/>`, {'clip-path': 'url(#thought)'});
    const minds = [['friend', -120, -10], ['ravi', 20, -16], ['mother', 158, -6]].map(([k, x, y], i) => v.person(k, {x, y, s: .46, layer: inside, left: i > 0}));
    const veil = minds.map((n, i) => shadeOf(S.svg, n.node, 'mind' + i, [[.36, .62, .68], [.16, .34, .48], [.25, .47, .58]][i]));
    const a = v.person('asha', {x: 370, y: 246, s: 1.08});
    v.play = t => {
      // The crowd on the street turns out to live in her head.
      const move = key(t, [[5.0, 0], [6.4, 1]]), k = lerp(1, .42, move), fix = key(t, [[8.4, 0], [9.7, 1]]);
      c(t, {show: [[0, .95], [5.9, .95], [6.3, 0]], move: [[0, [30, 0, 1]], [3.4, [-60, 0, 1.12]], [5, [-60, 0, 1.12]], [6.4, [-70, -240, .45]]], tilt: [[1, 0], [3.2, -5]]});
      const out = key(t, [[11.6, 1], [12.8, .74]]);
      set(cloud, 'opacity', key(t, [[5.6, 0], [6.1, 1]])); set(cloud, 'transform', `translate(${900 + 20 * (1 - out)} ${230 + 5 * wave(t, .25)}) scale(${lerp(.7, 1, key(t, [[5.6, 0], [6.4, 1]])) * out})`);
      minds.forEach((n, i) => { const f = clamp(fix * 1.6 - i * .28); veil[i](1 - f); n(t, {look: [6, 2], lips: [[8.4 + i * .3, 'tight'], [9.3 + i * .3, 'smile']], brow: [[8.4 + i * .3, 'stern'], [9.2 + i * .3, 'rest']], nod: [[9.4 + i * .2, 0], [9.9 + i * .2, 6], [10.4 + i * .2, 0]]}); });
      a(t, {look: [[0, [12, -1]], [6, [12, -1]], [6.3, [13, -5]], [11, [13, -5]], [11.4, [5, 0]]], brow: [[0, 'worry'], [5.4, 'worry'], [6.4, 'up'], [10, 'rest']], lips: [[0, 'worry'], [5.6, 'worry'], [6.6, 'flat'], [9.2, 'flat'], [10, 'smile']], y: [[0, 0], [3.2, 24], [5.2, 24], [7, 0], [11, -8]],
        arm: [[7.4, 'down'], [8.3, 'lift'], [9.4, [-38, 372]], [10.6, 'low'], [11.4, 'down']], nod: [[6, 5], [6.6, -6], [9.6, -6], [10.6, 4], [11.6, -2], [12.5, 4]], lean: [[2, 0], [3.4, -2.5], [6, 0], [9, 2]], wide: [[5.9, 0], [6.3, 1], [7.4, 0]]});
      v.cam(640, 360, 1);
    };
    S.banner('നമ്മുടെ ധാരണ', 6.2, 8.2); S.banner('ധാരണ തിരുത്താം', 9.1, 99, {fill: TEAL});
  }),

  d_11: scene(S => {
    const v = S.view('campus'), l = v.person('navyClean', {x: 170, y: 292, s: .9}), m = v.person('shirt', {x: 640, y: 302, s: 1.06}), r = v.person('green', {x: 1110, y: 292, s: .9, left: true, hand: 'grip', prop: 'phone'});
    const board = v.add(P.card(330, 10, 620, 100, range(0, 9).map(i => P.icon(52 + i * 57, 50, 1.1, PALE)).join('')), v.over), who = [...board.querySelectorAll('.who')];
    v.play = t => {
      const enter = key(t, [[0, -560], [1.7, 0]]);
      m(t, {x: enter, y: -11 * Math.abs(Math.sin(t * 7)) * key(t, [[1.3, 1], [1.8, 0]]), look: [[1.7, [6, 0]], [2, [-12, 0]], [2.7, [-12, 0]], [2.95, [12, 0]], [4.1, [12, 0]], [4.5, [2, 11]], [5.6, [2, 11]], [6, [-10, -1]], [7, [11, -1]], [9.2, [11, -1]], [9.9, [-11, 0]], [10.8, [4, 0]]],
        nod: [[4.1, 0], [4.7, 12], [5.6, 12], [6.1, 0]], brow: [[1.4, 'rest'], [2.2, 'worry'], [10, 'worry'], [10.8, 'up']], lips: [[1.5, 'soft'], [2.4, 'worry'], [10.2, 'worry'], [11.2, 'smile']], arm: [[4.7, 'down'], [5.6, [-16, 235]], [9.6, [-16, 235]], [10.8, 'down']], y0: 0, lean: [[5, 0], [5.8, -2], [10.6, 0]]});
      // The others are mostly busy with themselves.
      l(t, {look: [[2, [4, 7]], [6.2, [4, 7]], [6.5, [12, 0]], [7.3, [12, 0]], [7.6, [4, 7]]], nod: [[0, 8], [6.2, 8], [6.6, 0], [7.4, 0], [7.8, 9]], lips: 'flat'});
      r(t, {arm: [-24, 300], tilt: -8, look: [6, 9], nod: 10, lips: [[8, 'flat'], [9, 'smile']]});
      show(board, t > 5.55); set(board, 'opacity', pop(t, 5.55));
      const hot = t < 8.95 ? Math.floor(5 * key(t, [[6.4, 0], [7.2, 1]]) + .01) : 5 - Math.floor(3 * key(t, [[9.8, 0], [10.7, 1]]) + .01);
      who.forEach((g, i) => set(g, 'fill', i < hot ? ORANGE : PALE));
      v.cam(640, 360, 1);
    };
    S.banner('കരുതിയത്: പകുതി പേർ', 6.7, 8.95); S.banner('ശ്രദ്ധിച്ചത്: 4-ൽ ഒന്നിലും താഴെ', 9.8, 99, {fill: ORANGE});
  }),

  d_12: scene(S => {
    const v = S.view('beach'), f = v.person('friend', {x: 950, y: 240, left: true}), a = v.person('asha', {x: 420, y: 240, s: 1.06, hand: 'grip', prop: 'mask', propArg: MASK.teal});
    v.play = t => {
      a(t, {arm: [[1.4, 'face'], [2.7, [-12, 335]], [3.8, [80, 260]]], tilt: [[1.6, 0], [2.8, 14]], look: [[2, [4, 0]], [3, [9, 0]]], lips: [[2, 'flat'], [3.6, 'soft'], [4.6, 'smile']], brow: [[1.8, 'worry'], [3.4, 'rest'], [4.6, 'up']], shut: [[3, 0], [3.2, .8], [3.7, .8], [3.95, 0]], nod: [[2, 4], [3.4, -7], [4.6, 0], [5.4, 4]], y: [[2.8, 8], [4, -8]]});
      f(t, {look: [[2.4, [6, 0]], [3.4, [7, 0]]], lips: [[3, 'flat'], [4, 'smile']], brow: [[2.6, 'rest'], [3.4, 'up']], nod: [[4, 0], [4.5, 6], [5, -2], [5.5, 5]], arm: [[4, 'down'], [4.8, 'offer']], talk: [[4.8, 6]]});
      v.cam(640, 350, 1.02);
    };
    const w = S.view('veranda', {desk: true, from: 6.3}), b = w.person('asha', {x: 400, y: 226}), pile = w.add(range(0, 24).map(i => `<g><rect x="-150" y="-9" width="300" height="17" rx="4" fill="${i % 3 ? '#fffcf6' : '#e7f3f6'}" stroke="${PALE}" stroke-width="2"/>${i % 6 === 2 ? `<rect x="96" y="-9" width="24" height="17" fill="${ORANGE}"/>` : ''}</g>`).join(''), w.front);
    w.play = t => {
      [...pile.children].forEach((n, i) => { const a = 6.35 + i * .062, p = key(t, [[a, 0], [a + .2, 1]]); show(n, p > 0); set(n, 'transform', `translate(${900 + 9 * Math.sin(i * 2.4)} ${600 - i * 17 - 130 * (1 - p)}) rotate(${1.6 * Math.sin(i * 1.9)})`); });
      b(t, {look: [[6.3, [12, 6]], [7.8, [12, -5]], [8.9, [12, -5]], [9.2, [4, 0]]], nod: [[6.3, 5], [7.8, -7], [9, -7], [9.5, 2]], lips: [[8, 'flat'], [9.2, 'smile']], brow: [[6.4, 'rest'], [7.6, 'up']]});
      w.cam(640, 360, 1);
    };
    S.banner('75 പഠനങ്ങൾ', 6.6);
  }),

  d_13: scene(S => {
    const v = S.view('street'), y = v.person('sand', {x: 390, y: 242, s: 1.02}), r = v.person('ravi', {x: 910, y: 236, s: 1.02, left: true});
    v.play = t => {
      // The easy line, waved off by someone who has lived here.
      y(t, {arm: [[.5, 'low'], [1.2, 'lift'], [1.7, 'offer'], [2.3, 'lift'], [2.9, 'offer'], [4, 'down']], talk: [[.5, 4.4]], brow: [[1, 'rest'], [1.6, 'up']], lips: 'smile', look: [7, 0]});
      r(t, {headX: 6 * wave(t, .95) * key(t, [[4.4, 0], [4.8, 1], [5.6, 1], [5.9, 0]]), brow: [[3, 'rest'], [4.4, 'worry']], lips: 'flat', look: [6, 0], nod: [[4.2, 0], [4.8, 5]], arm: [[4.3, 'down'], [4.9, 'offer']]});
      v.cam(640, 350, 1.03);
    };
    const b = S.view('veranda', {desk: true, from: 5.95}), a = b.person('asha', {x: 330, y: 230}), bal = P.balance(b.front, 880, 604, 1.2);
    const word = add(bal.left, `<g transform="translate(0 74) scale(.8)"><path d="M-84 -58Q-84 -82 -60 -82H60Q84 -82 84 -58V2Q84 26 60 26H-12L-40 54V26H-60Q-84 26 -84 2Z" fill="${CREAM}" stroke="${NAVY}" stroke-width="6"/><path d="M-46 -44H46M-46 -14H18" stroke="${NAVY}" stroke-width="11"/></g>`);
    b.play = t => {
      const p = key(t, [[7.6, 0], [8.2, 1]]), s = t - 8.2, wob = s > 0 ? Math.exp(-1.7 * s) * Math.cos(5.4 * s) : 1;
      set(word, 'transform', `translate(0 ${-330 * (1 - p)})`); set(word, 'opacity', clamp(p * 4)); bal.tip(-9 * (t > 8.2 ? 1 - wob : 0));
      a(t, {look: [[6, [8, 0]], [7.5, [8, 0]], [7.9, [13, -4]], [8.6, [13, 5]]], nod: [[7.6, -2], [8.6, 6], [9.4, 0], [9.9, 6]], brow: [[7.4, 'rest'], [8.2, 'up']], lips: 'flat'});
      b.cam(640, 360, 1);
    };
    S.banner('ഒരു പരിധിവരെ വിലയുണ്ട്', 8.6, 10.35);
    const beat = (set0, from, end, l, rr, line, ol, or, pl, pr, desk) => {
      const w = S.view(set0, {from, desk}), p = w.person(l, {x: 380, y: 236, s: 1.03, ...ol}), q = w.person(rr, {x: 910, y: 236, s: 1.03, left: true, ...or});
      w.play = t => { p(t, pl); q(t, pr); w.cam(640, 350, 1.04); };
      S.banner(line, from, end);
    };
    beat('wedding', 10.35, 11.35, 'mother', 'friend', 'കല്യാണാലോചന', {hand: 'grip', prop: 'paper'}, {}, {arm: [[10.35, [-14, 320]], [10.8, [-26, 330]]], look: [8, 3], brow: 'up'}, {look: [[10.4, [8, 6]], [10.9, [8, 6]], [11.1, [8, 0]]], nod: [[10.4, 7], [11.1, 0]], brow: [[10.6, 'rest'], [11, 'worry']], lips: [[10.6, 'flat'], [11, 'worry']]});
    beat('hall', 11.35, 11.85, 'sand', 'staff', 'ലോൺ', {}, {hand: 'grip', prop: 'paper'}, {look: [9, 0], brow: 'worry', lips: 'worry'}, {arm: [-26, 320], look: [[11.35, [7, 9]], [11.7, [8, 0]]], nod: [[11.35, 8], [11.7, 0]], brow: 'stern', lips: 'tight'}, true);
    const h = S.view('veranda', {from: 11.85}), o = h.person('ravi', {x: 420, y: 240, s: 1.04});
    h.add(`<g transform="translate(980 300)"><path d="M-70 -110L0 -170L70 -110" stroke="${NAVY}" stroke-width="7" fill="none"/><rect x="-210" y="-112" width="420" height="180" rx="16" fill="#934847"/><rect x="-194" y="-96" width="388" height="148" rx="10" fill="#6a3642"/>${P.text(0, 6, 60, 'തറവാട്', '#ffcc79', 'middle')}</g>`);
    h.play = t => {
      o(t, {arm: [[11.9, 'down'], [12.6, 'lift'], [13.6, 'lift'], [14.1, 'low']], look: [[11.9, [11, -3]], [13.4, [11, -3]], [13.7, [2, 0]]], nod: [[11.9, -5], [13.4, -5], [13.9, 5]], lips: 'soft', brow: [[12, 'rest'], [12.7, 'up']]});
      h.cam(640, 360, 1);
    };
    S.banner('കുടുംബത്തിന്റെ പേര്', 11.85);
  }),

  d_14: scene(S => {
    const v = S.view('street'), c = v.crowd({x: 130}), y = v.person('young', {x: 350, y: 240, s: 1.02}), q = v.person('sand', {x: 860, y: 244, left: true});
    v.play = t => {
      c(t, {show: [[2.3, 0], [3.2, .9]], move: [[2.3, [90, 0, 1]], [3.4, [0, 0, 1]]]});
      q(t, {talk: [[.5, 2.2]], arm: [[.3, 'down'], [.9, 'offer'], [1.5, 'lift'], [2.4, 'down']], brow: 'up', look: [6, 0]});
      y(t, {look: [[2.4, [8, 0]], [2.8, [12, -3]], [3.8, [12, -3]]], lips: [[1, 'soft'], [2, 'smile'], [2.8, 'smile'], [3.4, 'flat']], nod: [[.8, 0], [1.2, 5], [1.7, 0], [3.4, 0], [3.8, 4]], brow: [[.6, 'rest'], [1, 'up'], [2.4, 'rest']]});
      v.cam(640, 360, 1);
    };
    S.bubble('?', .7, 2.4, {x: 760, y: 8, tail: 40, size: 40});
    // From a wall of people to a handful, and then to faces he knows.
    const w = S.view('beach', {from: 4.3}), bg = w.crowd({x: 20}), f = w.person('friend', {x: 760, y: 262, s: .92, left: true}), r = w.person('ravi', {x: 1050, y: 256, s: .92, left: true}), m = w.person('young', {x: 340, y: 246, s: 1.08});
    const veil = [f, r].map((n, i) => shadeOf(S.svg, n.node, 'ally' + i, i ? [.16, .34, .48] : [.36, .62, .68]));
    w.play = t => {
      bg(t, {show: [[4.3, .95], [6.6, .95], [7.6, .25]], move: [[4.6, [0, 0, 1.2]], [6.4, [0, 0, .62]]]});
      [f, r].forEach((n, i) => { const a = 7.2 + i * .45; veil[i](1 - pop(t, a, .7)); n(t, {show: [[6.5 + i * .3, 0], [7.1 + i * .3, 1]], x: [[7, 60], [8.4, 0]], lips: [[a, 'flat'], [a + .8, 'smile']], brow: [[a, 'rest'], [a + .6, 'up']], nod: [[a + .6, 0], [a + 1, 7], [a + 1.4, 0]], look: [6, 0]}); });
      m(t, {look: [[4.3, [12, -4]], [5, [12, -4]], [6.4, [12, 3]], [7.2, [12, 0]], [9.4, [4, 0]]], brow: [[4.4, 'worry'], [5.6, 'worry'], [6.4, 'up']], lips: [[5, 'worry'], [6.4, 'flat'], [7.8, 'smile']], y: [[4.4, 16], [6.6, -6]], nod: [[6, 0], [6.6, 4], [8.6, -3], [9.2, 5]], wide: [[5.6, 0], [6.2, .8], [7, 0]]});
      w.cam(640, 360, 1);
    };
  }),
};
