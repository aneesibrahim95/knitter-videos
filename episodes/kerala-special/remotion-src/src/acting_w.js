// w_01-w_14: the four steps, each one done by somebody.
import {stage, kit, MASK, mask, shadeOf, key, wave, clamp, lerp, set} from './cast.js';
import * as P from './props.js';
const {NAVY, CREAM, INK, TEAL, RED, add, show, range} = kit;
const scene = build => svg => { const S = stage(svg); build(S); return S.run; };
const ORANGE = '#fa814f', NAMES = ['രവി', 'നില', 'മിനി'];

// The sheet of names on the table, seen from above.
function list(S, v) {
  const sheet = v.add(`<g transform="translate(520 366) rotate(-5)"><rect x="-330" y="-290" width="660" height="590" rx="14" fill="#fffcf6"/></g>`).firstElementChild;
  v.add(`<g transform="translate(120 96) rotate(9)">${kit.art().book}</g><g transform="translate(1130 60) scale(1.45)"><use href="#tea"/></g>`);
  const rows = NAMES.map((n, i) => P.ink(S.svg, add(sheet, P.text(-250, -140 + i * 130, 76, n)), -270, -220 + i * 130, 330, 110));
  return {sheet, rows, at: (i, p) => [lerp(275, 480, p), lerp(258, 238, p) + i * 130 + i * 0]};
}

export const w = {
  w_01: scene(S => {
    const v = S.view('veranda', {desk: true}), a = v.person('asha', {x: 370, y: 226, s: 1.02});
    const cards = range(0, 3).map(i => v.add(`<g><rect x="-62" y="-80" width="124" height="160" rx="16" fill="${[TEAL, ORANGE, NAVY, '#5e58d9'][i]}"/>${P.text(0, 32, 92, i + 1, CREAM, 'middle')}</g>`, v.over));
    v.play = t => {
      a(t, {look: [[.3, [-6, 6]], [.9, [5, 0]], [1.8, [5, 0]], [2.1, [13, -3]]], nod: [[0, 8], [.9, -3], [1.6, 3], [2.2, -4]], brow: [[.3, 'worry'], [1, 'up']], lips: [[.6, 'flat'], [1.4, 'smile']], arm: [[.4, 'down'], [1.1, 'lift'], [1.8, 'offer'], [2.2, [-34, 380]]], talk: [[.3, 1.6]]});
      cards.forEach((n, i) => { const p = key(t, [[1.9 + i * .2, 0], [2.2 + i * .2, 1]]); show(n, p > 0); set(n, 'transform', `translate(${735 + i * 142} ${290 + 130 * (1 - p)}) rotate(${lerp(16, [-4, 2, -2, 4][i], p)}) scale(${.6 + .4 * p})`); });
      v.cam(640, 360, 1);
    };
    S.banner('4 കാര്യങ്ങൾ', 2.05);
  }),

  w_02: scene(S => {
    const v = S.view('street'), c = v.crowd({x: 120}), a = v.person('asha', {x: 360, y: 240, s: 1.04, hand: 'point'});
    const spots = [[870, 350], [995, 330], [1230, 262], [1110, 215], [1000, 480]], tags = spots.map(([x, y], i) => v.add(`<circle r="30" fill="${CREAM}"/>${P.text(0, 14, 40, i + 1, NAVY, 'middle')}`, v.over));
    v.play = t => {
      c(t, {tilt: [[1, 0], [3, -5], [4.6, -5], [5.6, 0]], move: [[1.4, [40, 0, 1]], [3.6, [0, 0, 1.05]], [5, [0, 0, 1]]]});
      a(t, {look: [[.4, [4, 0]], [1.6, [12, -2]], [6.4, [12, -2]]], brow: [[.6, 'rest'], [1.8, 'worry'], [4, 'worry'], [4.6, 'rest']], lips: [[1, 'flat'], [2, 'worry'], [4.4, 'flat']], arm: [[3.9, 'down'], [4.5, 'lift'], [5, 'offer'], [5.4, 'lift'], [5.8, 'offer'], [6.2, 'lift']], nod: [[4.4, 0], [4.7, -4], [5.1, 3], [5.5, -4], [5.9, 3]], y: [[1.6, 0], [3, 14], [4.4, 0]]});
      tags.forEach((n, i) => { const p = key(t, [[4.45 + i * .36, 0], [4.65 + i * .36, 1]]); show(n, p > 0); set(n, 'transform', `translate(${spots[i][0]} ${spots[i][1] - 40}) scale(${p})`); });
      v.cam(640, 360, 1);
    };
    S.banner('1. കൂട്ടത്തെ എണ്ണുക', .1, 6.45);
    // Next time the feeling comes, stop and ask yourself.
    const w = S.view('veranda', {desk: true, from: 6.45}), wc = w.crowd({x: 130}), b = w.person('asha', {x: 400, y: 226, s: 1.04, hand: 'grip', prop: 'pen'});
    w.play = t => {
      wc(t, {show: [[6.8, 0], [7.8, .8]], tilt: [[7.6, 0], [9, -4]]});
      b(t, {look: [[6.8, [4, 8]], [7.3, [12, -1]], [8.4, [12, -1]], [8.8, [-4, 8]], [9.5, [6, 0]]], nod: [[6.8, 8], [7.4, -3], [8.8, 5], [9.6, -2]], brow: [[7, 'rest'], [7.6, 'worry'], [8.6, 'worry'], [9.2, 'up']], lips: [[7.2, 'flat'], [7.8, 'worry'], [9, 'flat']], arm: [[6.5, [-14, 300]], [8.4, [-14, 300]], [9.1, [-56, 350]]], tilt: [[8.4, 0], [9.1, -30]], shut: [[8.4, 0], [8.55, .9], [8.8, .9], [8.95, 0]]});
      w.cam(620, 350, 1.04);
    };
    const q = S.view('street', {from: 10}), qc = q.crowd({x: 120}), d = q.person('asha', {x: 280, y: 262, s: .98, hand: 'open'});
    const marks = [[815, 338], [950, 318], [1215, 236], [1078, 188], [962, 470]].map(([x, y], i) => q.add(`<rect x="-52" y="-30" width="104" height="58" rx="12" fill="${ORANGE}"/>${P.text(0, 17, 42, '?', CREAM, 'middle')}`, q.over));
    q.play = t => {
      qc(t, {tilt: [[10, -4], [11.4, 1]]});
      d(t, {look: [[10, [12, -3]], [10.8, [12, 3]], [11.4, [12, -6]], [12.2, [12, 2]]], arm: [[10, 'down'], [10.6, 'lift'], [11.2, 'offer'], [11.8, 'lift']], brow: 'up', lips: 'flat', talk: [[10.1, 11.2], [11.5, 12.5]], lean: [[10, 0], [10.8, 4]], headX: [[10.4, 0], [11, 6]]});
      marks.forEach((n, i) => { const p = key(t, [[11.45 + i * .14, 0], [11.7 + i * .14, 1]]); show(n, p > 0); set(n, 'transform', `translate(${marks0[i][0]} ${marks0[i][1]}) scale(${p})`); });
      q.cam(640, 360, 1);
    };
    const marks0 = [[870, 300], [1000, 270], [1225, 205], [1105, 155], [1000, 440]];
    S.banner('പേര് പറയാമോ?', 11.45);
  }),

  w_03: scene(S => {
    const v = S.view('wood'), shade = v.crowd({x: 60, y: 0, s: 1}), L = list(S, v), hand = P.reach(v.mid, {pen: true});
    v.play = t => {
      // As each name goes down, the shadow over the table loses a body.
      const spans = [[.75, 1.45], [1.75, 2.45], [2.7, 3.4]];
      let pen = [760, 560];
      spans.forEach(([a, b], i) => { const p = key(t, [[a, 0], [b, 1]]); L.rows[i](p); });
      const y = i => 246 + i * 130;
      pen = key(t, [[.1, [820, 640]], [.7, [262, y(0)]], [1.45, [440, y(0) - 14]], [1.72, [272, y(1)]], [2.45, [450, y(1) - 14]], [2.67, [284, y(2)]], [3.4, [470, y(2) - 14]], [3.9, [640, 470]], [4.3, [505, y(0) - 6]], [4.5, [505, y(0) - 6]], [4.8, [515, y(1) - 6]], [5, [515, y(1) - 6]], [5.3, [525, y(2) - 6]], [5.6, [525, y(2) - 6]], [6.2, [700, 500]]]);
      const busy = spans.some(([a, b]) => t > a && t < b);
      hand(pen[0], pen[1] + (busy ? 11 * wave(t, 4.5) : 0), 0);
      const n = key(t, [[2.6, 0], [4.8, 1]]);
      shade(t, {show: lerp(.8, .45, n), move: [lerp(0, 70, n), lerp(0, -40, n), lerp(1.12, .4, n)]});
      v.cam(640, 360, 1);
    };
    S.banner('3–4 പേർ മാത്രം', 3.75, 99, {x: 'right'});
  }),

  w_04: scene(S => {
    const v = S.view('veranda', {desk: true}), c = v.crowd({x: 120}), a = v.person('asha', {x: 370, y: 226, s: 1.03, hand: 'grip', prop: 'pen'});
    v.add(`<g transform="translate(720 632) rotate(-4)"><rect x="-130" y="-82" width="260" height="170" rx="8" fill="#fffcf6"/><path d="M-96 -36H90M-96 6H90M-96 48H90" stroke="#c4dbe2" stroke-width="6"/></g>`, v.front);
    v.play = t => {
      a(t, {arm: [[0, [-18, 300]], [1, [-14, 296]], [2.2, [-52, 345]]], tilt: [[1, 0], [2.2, -24]], look: [[0, [9, 9]], [1.3, [9, 9]], [1.7, [12, -2]], [4, [12, -2]]], nod: [[0, 8], [1.4, 8], [2, -4]], brow: [[.6, 'worry'], [2.4, 'worry'], [3.2, 'up']], lips: [[.6, 'flat'], [1.4, 'worry'], [3.4, 'flat']], wide: [[2.4, 0], [3, 1]]});
      // Nobody has a name, so nobody is there.
      c(t, {show: .92, each: i => { const p = key(t, [[2.1 + i * .3, 0], [3 + i * .3, 1]]); return {show: 1 - p, y: -70 * p, tilt: 5 * p}; }});
      v.cam(640, 360, 1);
    };
    S.banner('സങ്കൽപ്പിച്ച കൂട്ടം', 2.2, 4.3);
    const w = S.view('beach', {from: 4.3}), b = w.person('asha', {x: 500, y: 262, s: 1.2});
    w.play = t => { b(t, {talk: [[4.75, 6.2]], look: [[4.3, [2, 4]], [4.7, [6, -2]]], nod: [[4.3, 6], [4.8, -5], [5.6, 2]], brow: [[4.4, 'rest'], [4.9, 'up']], lips: 'smile', lean: [[4.4, 0], [5, 3]], y: [[4.4, 8], [5, -6]]}); w.cam(620, 340, 1.04); };
    S.bubble('ഇത് എന്റെ മനസ്സിലെ|കൂട്ടം മാത്രം', 4.75, 99, {x: 730, y: 90, tail: 30, size: 42});
  }),

  w_05: scene(S => {
    const v = S.view('wood'), L = list(S, v), hand = P.reach(v.mid), under = add(L.sheet, `<path stroke="${RED}" stroke-width="11"/>`).firstElementChild;
    v.play = t => {
      L.rows.forEach(f => f(1));
      const [x, y] = key(t, [[0, [860, 640]], [.6, [560, 510]], [1.05, [540, 375]], [1.5, [440, 265]], [2.3, [440, 262]], [2.8, [560, 330]]]);
      hand(x, y, 0); const p = key(t, [[1.55, 0], [2.2, 1]]);
      show(under, p > 0); set(under, 'd', `M-250 -118H${-250 + 190 * p}`);
      v.cam(560, 330, 1.12);
    };
    S.banner('2. ഒരാളോട് നേരിട്ട് ചോദിക്കുക', .1, 2.9);
    const w = S.view('veranda', {from: 2.9}), a = w.person('asha', {x: 480, y: 246, s: 1.12, hand: 'grip', prop: 'phone'});
    w.play = t => {
      a(t, {arm: [[2.9, [-24, 325]], [3.6, [-24, 325]], [4.3, 'ear']], tilt: [[3.6, 0], [4.3, 8]], look: [[2.9, [9, 8]], [3.7, [9, 8]], [4.2, [7, 0]], [5.4, [4, -2]]], nod: [[2.9, 8], [3.9, 3], [4.4, -3], [6, 4], [6.8, -2]], talk: [[5, 5.6], [6, 7]], brow: [[3, 'worry'], [5, 'worry'], [6.2, 'up']], lips: [[4, 'flat'], [5, 'soft']], y: [[4.2, 0], [4.7, -8], [5, 0]]});
      w.cam(600, 330, key(t, [[4.6, 1], [5.6, 1.1]]));
    };
    S.bubble('സത്യം പറ…', 5.0, 7.0, {x: 760, y: 110, tail: 20, size: 48});
    const r = S.view('street', {from: 7.0}), b = r.person('ravi', {x: 760, y: 254, s: 1.12, left: true, hand: 'grip', prop: 'phone'});
    r.play = t => { b(t, {arm: 'ear', tilt: -8, look: [[7, [6, 0]], [7.5, [0, -9]]], nod: [[7, 0], [7.6, -7]], brow: [[7, 'rest'], [7.5, 'up']], lips: 'flat'}); r.cam(640, 340, 1.02); };
  }),

  w_06: scene(S => {
    const v = S.view('street'), c = v.crowd({x: 60}), r = v.person('ravi', {x: 620, y: 254, s: 1.12, left: true, hand: 'grip', prop: 'phone'});
    v.play = t => {
      // The feared answer waits behind him. It never comes.
      c(t, {show: [[0, .85], [2.3, .85], [3.4, 0]], tilt: [[2.4, -4], [3.4, 3]]});
      r(t, {arm: 'ear', tilt: -8, look: [[.8, [0, -9]], [2, [0, -9]], [2.5, [6, 0]]], nod: [[1, -6], [2.4, 4], [3.2, 0]], brow: [[1.6, 'worry'], [2.6, 'rest'], [3, 'up']], lips: [[2.1, 'tight'], [2.9, 'smile']], talk: [[2.7, 4.2]]});
      v.cam(640, 350, 1.02);
    };
    const w = S.view('veranda', {from: 4.25}), a = w.person('asha', {x: 480, y: 250, s: 1.12, hand: 'grip', prop: 'phone'});
    w.play = t => { a(t, {arm: 'ear', tilt: 8, brow: [[4.3, 'worry'], [4.9, 'up'], [5.6, 'rest']], lips: [[4.3, 'worry'], [5.1, 'smile']], look: [[4.3, [8, 0]], [5, [2, 3]]], shut: [[4.9, 0], [5.05, .9], [5.4, .9], [5.55, 0]], y: [[4.4, -14], [5.3, 10]], nod: [[4.4, -4], [5.3, 6]]}); w.cam(600, 330, 1.08); };
    S.banner('മൃദുവായ മറുപടി', 4.4);
  }),

  w_07: scene(S => {
    const v = S.view('street'), c = v.crowd({x: 80}), a = v.person('asha', {x: 300, y: 250, s: 1}), r = v.person('ravi', {x: 740, y: 244, s: 1.02, left: true});
    v.play = t => {
      // He says no. But it is one face, with a name, and she can stand in front of it.
      r(t, {headX: 8 * wave(t, 1.6) * key(t, [[.1, 0], [.3, 1], [1.1, 1], [1.3, 0]]), brow: [[1.4, 'stern'], [3.4, 'stern'], [4.4, 'rest']], lips: [[2, 'tight'], [4.6, 'flat']], arm: [[3.2, 'down'], [3.8, 'offer'], [5.2, 'offer']], talk: [[3.4, 5.2]], look: [6, 0]});
      c(t, {show: [[1.7, .9], [2.6, .9], [3.7, 0]], move: [[1.6, [0, 0, 1.08]], [3.7, [120, 0, .9]]]});
      a(t, {brow: [[.3, 'up'], [1, 'worry'], [3.4, 'worry'], [4.6, 'rest']], lips: [[.4, 'flat'], [1, 'worry'], [4.6, 'soft']], look: [[1.5, [10, 0]], [2, [13, -3]], [3, [13, -3]], [3.4, [10, 0]]], nod: [[4, 0], [4.6, 6], [5.2, 0]], y: [[.4, 0], [1.4, 12], [4, 0]]});
      v.cam(640, 360, 1);
    };
    S.banner('ഒരാളുടെ അഭിപ്രായം', 3.4, 5.75);
    const w = S.view('veranda', {desk: true, from: 5.75}), b = w.person('asha', {x: 300, y: 230}), bal = P.balance(w.front, 850, 604, 1.25);
    const plate = (s, fill) => `<g transform="translate(0 78)"><rect x="-122" y="-36" width="244" height="66" rx="14" fill="${fill}"/>${P.text(0, 11, 29, s, CREAM, 'middle')}</g>`;
    const l = add(bal.left, plate('രവി', NAVY)), rr = add(bal.right, plate('എന്റെ ഇഷ്ടം', TEAL));
    w.play = t => {
      const p = key(t, [[5.8, 0], [6.3, 1]]), q = key(t, [[6.8, 0], [7.3, 1]]);
      set(l, 'transform', `translate(0 ${-300 * (1 - p)})`); set(rr, 'transform', `translate(0 ${-300 * (1 - q)})`); set(l, 'opacity', clamp(p * 4)); set(rr, 'opacity', clamp(q * 4));
      const s1 = Math.max(0, t - 6.3), s2 = Math.max(0, t - 7.3), spring = s => 1 - Math.exp(-2.4 * s) * Math.cos(6 * s);
      bal.tip(-10 * spring(s1) + 14 * spring(s2));
      b(t, {look: [[5.8, [12, -4]], [6.4, [12, 4]], [6.9, [13, -4]], [7.4, [13, 4]], [8.5, [4, 0]]], nod: [[6.2, -3], [6.6, 5], [7, -3], [7.6, 5], [8.5, -2]], brow: 'up', lips: [[7.2, 'flat'], [8.2, 'smile']]});
      w.cam(640, 360, 1);
    };
  }),

  w_08: scene(S => {
    // She feels herself turning into one of them, and shakes it off.
    const v = S.view('wedding'), r = v.person('ravi', {x: 930, y: 240, left: true}), a = v.person('asha', {x: 400, y: 236, s: 1.04}), veil = shadeOf(S.svg, a.node, 'become', [.16, .34, .48]);
    v.play = t => {
      veil(key(t, [[.2, 0], [1.1, .95], [1.6, .95], [2.3, 0]]));
      a(t, {brow: [[.3, 'rest'], [1, 'stern'], [1.6, 'stern'], [2.2, 'up']], lips: [[.4, 'soft'], [1, 'tight'], [2.3, 'smile']], headX: 9 * wave(t, 2.1) * key(t, [[1.5, 0], [1.7, 1], [2.1, 1], [2.35, 0]]), look: [[2.4, [7, 0]], [2.9, [12, 0]]], nod: [[2.4, 0], [2.9, -4]]});
      r(t, {look: [[2.4, [5, 0]], [3, [-10, 0]]], lips: 'smile', brow: [[2.6, 'rest'], [3.1, 'up']], nod: [[1, 0], [1.4, 5], [1.8, 0]]});
      v.cam(640, 360, 1);
    };
    S.banner('3. ചോദ്യം മാറ്റുക', .1, 3.75);
    const w = S.view('wedding', {from: 3.75}), d = w.person('navyClean', {x: 940, y: 252, s: 1.04, left: true}), b = w.person('asha', {x: 350, y: 240, s: 1.04});
    w.play = t => {
      d(t, {x: key(t, [[4, -520], [5.2, 0]]), y: -11 * Math.abs(Math.sin(t * 7.2)) * key(t, [[4.9, 1], [5.3, 0]]), look: [[5.6, [7, 0]], [7.4, [7, 0]], [7.9, [-9, 6]], [9, [-9, 6]], [9.4, [6, 0]], [10, [-9, 7]]], lips: [[5.4, 'smile'], [6.6, 'smile'], [7.4, 'flat'], [9.6, 'worry']], brow: [[5, 'up'], [7, 'rest'], [8, 'worry']], nod: [[7.4, 0], [8.2, 7], [9.2, 2], [10.2, 10]], headX: [[7.4, 0], [8.2, -6]], lean: [[9.4, 0], [10.2, -2.5]]});
      b(t, {look: [8, 0], brow: [[5, 'rest'], [5.8, 'up']], lips: 'smile', arm: [[5.8, 'down'], [6.5, 'offer'], [7.4, 'lift'], [8.4, 'low'], [9.2, 'offer'], [10.3, 'low'], [11, 'down']], talk: [[6.2, 8.1], [8.9, 10.1]], lean: [[6, 0], [6.8, 3], [10.6, 3], [11.2, 0]]});
      w.cam(645, 360, 1);
    };
    S.bubble('എന്ത് ചെയ്യുന്നു?', 6.2, 8.8, {x: 500, y: 14, tail: 20, size: 38, strike: 8.2});
    S.bubble('എത്ര ശമ്പളം?', 8.85, 11.35, {x: 500, y: 14, tail: 20, size: 38, strike: 10.5});
    // The better question. His whole face answers.
    const g = S.view('wedding', {from: 11.35}), e = g.person('navyClean', {x: 990, y: 282, s: 1.1, left: true}), f = g.person('asha', {x: 290, y: 262, s: 1.06});
    g.play = t => {
      f(t, {talk: [[11.7, 14.4]], arm: [[11.4, 'down'], [12, 'offer'], [12.9, 'lift'], [13.6, 'offer'], [15, 'low']], look: [8, 0], lips: 'smile', brow: 'up', nod: [[12.8, 0], [13.4, 5], [14.4, 0]]});
      e(t, {look: [[11.4, [-8, 7]], [12, [-8, 7]], [12.4, [7, 0]], [15, [7, 0]], [15.4, [2, -5]]], brow: [[12.2, 'worry'], [13, 'rest'], [13.6, 'up']], lips: [[12.6, 'worry'], [13.4, 'flat'], [14.3, 'smile']], nod: [[12, 9], [12.6, 0], [13.8, -5], [14.8, 4], [15.6, -3]], wide: [[13, 0], [13.5, .9], [14.6, 0]], headX: [[12, -6], [13, 0]], y: [[12.4, 8], [14.4, -8]]});
      g.cam(640, 360, key(t, [[13, 1], [15.4, 1.09]]));
    };
    S.bubble('ജോലി|ഇഷ്ടപ്പെടുന്നുണ്ടോ?', 12.8, 99, {x: 450, y: 8, tail: 20, size: 36});
  }),

  w_10: scene(S => {
    const v = S.view('wedding'), d = v.person('navyClean', {x: 780, y: 266, s: 1.3, left: true, hand: 'open'}), a = v.person('asha', {x: 230, y: 300, s: .92});
    const tag = add(d.root, `<g><path d="M-30 -66L0 -96L30 -66" stroke="${CREAM}" stroke-width="7" fill="none"/><rect x="-86" y="-68" width="172" height="92" rx="12" fill="${CREAM}"/><g transform="scale(-1 1)">${P.text(0, 0, 44, 'ജോലി', NAVY, 'middle')}</g></g>`);
    v.play = t => {
      // The label drops; the person under it is what she sees.
      const f = clamp((t - 3.7) / .75);
      set(tag, 'transform', `translate(${20 + 60 * f} ${330 + 460 * f * f}) rotate(${4 * wave(t, .5) * (1 - f) + 70 * f})`);
      d(t, {look: [[0, [6, 0]], [3.7, [6, 0]], [4, [6, 10]], [4.5, [6, 10]], [4.8, [6, 0]]], lips: [[.6, 'flat'], [1.6, 'soft'], [4.4, 'soft'], [5, 'smile']], brow: [[.4, 'rest'], [1.4, 'up'], [3.6, 'rest'], [4.8, 'up']], nod: [[3.8, 0], [4.2, 9], [4.9, -5], [5.6, 2]], arm: [[4.7, 'down'], [5.4, 'chest']], y: [[4.2, 0], [5, -12]]});
      a(t, {look: [10, -2], lips: 'smile', nod: [[1, 0], [1.6, 5], [2.2, 0], [4.8, 0], [5.3, 6]], brow: 'up'});
      v.cam(640, 360, 1);
    };
    const w = S.view('wedding', {from: 6.35}), r = w.person('ravi', {x: 360, y: 246, s: 1.04}), e = w.person('navyClean', {x: 940, y: 252, s: 1.04, left: true});
    w.play = t => {
      // The old question slips out. Hand to mouth, then the second one.
      r(t, {talk: [[6.45, 7.1], [8.2, 9.2]], arm: [[6.4, 'offer'], [7.1, 'offer'], [7.5, [-52, 370]], [7.95, [-52, 370]], [8.4, 'offer']], brow: [[7, 'rest'], [7.4, 'worry'], [8.1, 'up']], wide: [[7.1, 0], [7.4, 1], [8.1, 0]], look: [[7.1, [7, 0]], [7.4, [-4, 4]], [8, [7, 0]]], lips: [[7.2, 'flat'], [8.6, 'smile']], nod: [[7.1, 0], [7.5, 8], [8.2, -3]]});
      e(t, {look: [[6.8, [7, 0]], [7.2, [-7, 5]], [8.2, [-7, 5]], [8.5, [7, 0]]], lips: [[6.7, 'soft'], [7.2, 'flat'], [8.6, 'flat'], [9.1, 'smile']], brow: [[6.8, 'rest'], [7.3, 'worry'], [8.5, 'worry'], [9, 'up']], nod: [[6.9, 0], [7.3, 6], [8.6, -3]]});
      w.cam(645, 360, 1);
    };
    S.bubble('ശമ്പളം?', 6.5, 8.0, {x: 530, y: 14, tail: 20, size: 40, strike: 7.4}); S.bubble('ജോലി ഇഷ്ടമാണോ?', 8.2, 99, {x: 500, y: 14, tail: 20, size: 36});
  }),

  w_11: scene(S => {
    const v = S.view('beach'), a = v.person('asha', {x: 500, y: 246, s: 1.12, hand: 'grip', prop: 'mask', propArg: MASK.cream});
    v.play = t => { a(t, {arm: [[1, 'face'], [1.9, [-14, 335]]], tilt: [[1.1, 0], [1.9, 12]], look: [[1.2, [4, 0]], [1.9, [9, 6]]], lips: [[1.2, 'flat'], [2.1, 'soft']], brow: [[1.2, 'worry'], [2, 'up']], nod: [[1.1, 0], [1.9, 7]]}); v.cam(600, 330, 1.04); };
    S.banner('4. ഒരു മുഖംമൂടി മാറ്റുക', .1, 2.3);
    // The small thing she keeps out of sight when people pass.
    const w = S.view('veranda', {desk: true, from: 2.3}), f = w.person('friend', {x: 1010, y: 236, left: true}), b = w.person('asha', {x: 400, y: 226, s: 1.03, hand: 'grip', prop: 'book'});
    w.play = t => {
      f(t, {x: key(t, [[2.4, -300], [3, -40], [4.1, -40], [4.9, -360]]), look: [[3, [6, 0]], [3.8, [6, 0]], [4.2, [-10, 0]]], y: -8 * Math.abs(Math.sin(t * 7)) * (1 - key(t, [[2.8, 0], [3.1, 1], [4, 1], [4.3, 0]])), nod: [[3, 0], [3.4, 5], [3.8, 0]]});
      b(t, {arm: [[2.3, [-30, 330]], [2.75, [-30, 330]], [3.3, [30, 300]], [4.7, [30, 300]], [5.4, [-30, 330]]], look: [[2.4, [8, 8]], [2.7, [12, 0]], [4.2, [12, 0]], [4.8, [6, 10]], [5.5, [8, 8]]], lips: [[2.6, 'soft'], [3.1, 'tight'], [4.8, 'tight'], [5.6, 'smile']], brow: [[2.5, 'rest'], [2.9, 'worry'], [4.7, 'worry'], [5.4, 'up']], nod: [[2.4, 7], [2.8, -3], [4.8, 7], [5.6, 4]]});
      w.cam(640, 360, 1);
    };
    const g = S.view('veranda', {desk: true, from: 6.1}), c = g.person('asha', {x: 290, y: 230}), marks = [
      `<g transform="scale(.72)">${kit.art().book}</g>`,
      `<path d="M-72 -48Q-72 -70 -50 -70H50Q72 -70 72 -48V12Q72 34 50 34H-6L-34 64V34H-50Q-72 34 -72 12Z" fill="${NAVY}"/><path d="M-40 -34H40M-40 -4H14" stroke="${CREAM}" stroke-width="11"/>`,
      `<circle r="66" fill="${TEAL}"/><path d="M-32 2L-8 26L34 -24" stroke="${CREAM}" stroke-width="17" fill="none"/>`];
    const words = ['ഇഷ്ടം', 'അഭിപ്രായം', 'തീരുമാനം'], cards = marks.map((m, i) => g.add(`<g><rect x="-112" y="-140" width="224" height="280" rx="22" fill="${CREAM}" stroke="#c4dbe2" stroke-width="5"/><g transform="translate(0 -36)">${m}</g>${P.text(0, 108, 29, words[i], NAVY, 'middle')}</g>`, g.over));
    g.play = t => {
      const on = [6.3, 7.25, 8.75];
      cards.forEach((n, i) => { const p = key(t, [[on[i], 0], [on[i] + .3, 1]]), pick = i ? 0 : key(t, [[9.7, 0], [10.2, 1]]); show(n, p > 0); set(n, 'transform', `translate(${600 + i * 246} ${320 + 160 * (1 - p) - 24 * pick}) rotate(${lerp(12, [-3, 1, 3][i], p)}) scale(${.92 + .06 * pick})`); });
      c(t, {look: [[6.2, [4, 0]], [6.6, [11, 0]], [7.6, [13, -1]], [9.1, [14, -2]], [9.7, [11, 0]]], nod: [[6.4, 0], [6.8, 4], [7.6, -2], [9.2, -4], [9.9, 5]], brow: 'up', lips: [[8.6, 'flat'], [9.8, 'smile']], arm: [[9.2, 'down'], [9.9, 'lift']]});
      g.cam(640, 360, 1);
    };
  }),

  w_12: scene(S => {
    const v = S.view('veranda'), r = v.person('ravi', {x: 1060, y: 246, s: .96, left: true}), m = v.person('mother', {x: 760, y: 250, s: .96, left: true, hand: 'grip', prop: 'tea'}), a = v.person('asha', {x: 330, y: 238, s: 1.04, hand: 'grip', prop: 'book'});
    v.play = t => {
      a(t, {arm: [[0, [46, 240]], [3.7, [46, 240]], [4.6, [-24, 335]]], tilt: -6, look: [[.4, [2, 7]], [1.4, [2, 7]], [1.8, [10, 0]], [3.2, [2, 6]], [4.2, [9, 0]]], lips: [[.4, 'tight'], [4.4, 'soft'], [5.8, 'smile']], brow: [[1, 'worry'], [4, 'worry'], [4.8, 'up']], nod: [[.4, 6], [1.8, 0], [3.3, 6], [4.4, -4], [5.6, 2]], talk: [[4.7, 5.7]], y: [[3.4, 8], [4.5, -6]], shut: [[3.5, 0], [3.7, .9], [4, .9], [4.15, 0]]});
      m(t, {talk: [[1.5, 3]], arm: [-26, 300], look: [[1.4, [-8, 0]], [3, [-8, 0]], [4.6, [6, 0]], [5, [6, 5]], [5.6, [6, 0]]], brow: [[4.6, 'rest'], [5, 'up']], lips: [[5, 'soft'], [5.9, 'smile']], nod: [[5.6, 0], [6, 7]]});
      r(t, {lips: [[2, 'smile'], [4.8, 'flat'], [5.8, 'smile']], look: [[4.6, [4, 3]], [5, [7, 0]]], brow: [[4.7, 'rest'], [5.1, 'up']], nod: [[1.8, 0], [2.3, -6], [2.8, 3], [5.7, 0], [6.1, 6]]});
      v.cam(640, 360, 1);
    };
    S.bubble('എനിക്ക് ഇതാണ് ഇഷ്ടം', 4.7, 99, {x: 400, y: 8, tail: 60, size: 36});
  }),

  w_13: scene(S => {
    const v = S.view('veranda'), r = v.person('ravi', {x: 1060, y: 246, s: .96, left: true}), m = v.person('mother', {x: 760, y: 250, s: .96, left: true}), a = v.person('asha', {x: 330, y: 250, s: 1.04, hand: 'grip', prop: 'book'});
    v.play = t => {
      a(t, {arm: [[0, [-20, 330]], [.9, [40, 250]]], tilt: -6, look: [[0, [9, 0]], [.8, [2, 8]]], brow: 'worry', lips: 'worry', nod: [[.2, 0], [1, 10]], y: [[.2, 0], [1.2, 16]]});
      m(t, {look: [6, 0]}); r(t, {look: [6, 0]});
      v.cam(640, 360, 1);
    };
    // Smaller room, one safe face.
    const w = S.view('beach', {from: 1.95}), f = w.person('friend', {x: 850, y: 244, s: 1.1, left: true}), b = w.person('asha', {x: 400, y: 248, s: 1.1, hand: 'grip', prop: 'book'});
    w.play = t => {
      b(t, {arm: [[1.95, [30, 260]], [2.9, [-22, 325]]], tilt: -8, look: [[2, [4, 7]], [2.7, [9, 0]]], talk: [[2.6, 4]], lips: [[2.4, 'flat'], [4.1, 'smile']], brow: [[2.2, 'worry'], [3.4, 'up']], lean: [[2, 0], [2.8, 3]], nod: [[2, 7], [2.8, 0]]});
      f(t, {lean: [[2, 0], [2.8, 4]], look: [[2.6, [6, 0]], [3, [6, 7]], [3.6, [6, 0]]], nod: [[3.2, 0], [3.6, 7], [4, -1], [4.5, 6]], lips: [[2.4, 'soft'], [3.6, 'smile']], brow: [[2.6, 'rest'], [3.1, 'up']]});
      w.cam(625, 340, 1.06);
    };
    S.banner('വിശ്വാസമുള്ള ഒരാളോട്', 2.4);
  }),

  w_14: scene(S => {
    // A father, a daughter with her mind made up.
    const v = S.view('veranda'), a = v.person('asha', {x: 340, y: 246, s: 1, hand: 'grip', prop: 'book'}), r = v.person('ravi', {x: 900, y: 240, s: 1.08, left: true});
    v.play = t => {
      a(t, {arm: [[0, [-12, 320]], [.6, [-24, 335]]], tilt: -6, lips: 'smile', brow: 'up', look: [8, 0], talk: [[.2, 1.2]], nod: [[1.6, 0], [2, 4], [3, -2]]});
      r(t, {look: [[.6, [7, 0]], [1, [6, 8]], [1.8, [6, 8]], [2.4, [-8, 5]]], brow: [[.6, 'rest'], [1.6, 'worry']], lips: [[.6, 'soft'], [1.7, 'worry']], nod: [[.8, 0], [1.3, 7], [2.6, 3]], y: [[1.4, 0], [2.6, 12]], arm: [[2.4, 'down'], [3.4, [-50, 345]]]});
      v.cam(640, 360, 1);
    };
    S.banner('അച്ഛനമ്മമാരോട്', 2.4, 4.2);
    const w = S.view('veranda', {from: 4.2}), c = w.crowd({x: 60}), b = w.person('ravi', {x: 560, y: 264, s: 1.3, left: true});
    w.play = t => {
      // The words rise, and he holds them back long enough to ask whose fear this is.
      c(t, {show: [[8.2, 0], [9.6, .92]], tilt: [[9, 0], [10.6, -6]], move: [[8.2, [90, 0, 1]], [10.4, [0, 0, 1.06]]]});
      b(t, {say: 0, talk: [[4.3, 4.75]], arm: [[4.2, 'down'], [4.8, 'offer'], [5.3, 'offer'], [5.9, 'down'], [6.8, 'down'], [7.5, 'chest'], [8.4, 'chest'], [9.2, 'down']], look: [[4.3, [6, 0]], [5.4, [6, 0]], [5.8, [0, 8]], [8.2, [0, 8]], [8.8, [-11, 0]], [10.4, [-11, 0]], [10.9, [6, 0]]], headX: [[8.4, 0], [9, -10], [10.4, -10], [10.9, 0]], shut: [[5.6, 0], [5.75, .9], [6.2, .9], [6.4, 0]], nod: [[5.4, 0], [6, 9], [8.2, 9], [8.9, -2], [10.9, 4]], brow: [[4.4, 'stern'], [5.6, 'stern'], [6.4, 'worry'], [10.6, 'worry'], [11.1, 'up']], lips: [[5, 'flat'], [5.8, 'tight'], [7.6, 'worry'], [10.8, 'flat']]});
      w.cam(640, 360, 1);
    };
    S.banner('ഈ പേടി എന്റേതാണോ?', 7.0, 8.65, {x: 'mid'}); S.banner('നാട്ടുകാരുടേതാണോ?', 8.85, 99, {x: 'mid', fill: ORANGE});
  }),
};
