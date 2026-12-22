// e_01-e_04: small attempts, an ordinary man, one mask fewer, and the question for the viewer.
import {stage, kit, MASK, mask, key, wave, clamp, lerp, set} from './cast.js';
import * as P from './props.js';
const {NAVY, CREAM, RED, TEAL, add, show} = kit;
const scene = build => svg => { const S = stage(svg); build(S); return S.run; };

export const e = {
  e_01: scene(S => {
    const v = S.view('shore'); P.trunk(v.mid);
    const y = v.small('young', {x: 0, y: 0, prop: P.clamp}), dusk = v.add(`<rect width="1280" height="720" fill="#fa814f"/>`, v.over); P.climbing(y);
    v.play = t => {
      // Up two, slip one, up again; evenings pass over him.
      const h = key(t, [[0, 0], [.5, 0], [1, 1], [1.5, 1], [2, 2], [2.3, 2], [2.55, 1.25], [3.2, 1.25], [3.8, 2.4], [4.5, 2.4], [5, 3.2], [5.4, 3.2], [5.9, 4], [6.8, 4]]);
      const y1 = 640 - 62 * h, slip = key(t, [[2.25, 0], [2.4, 1], [2.9, 0]]);
      y(t, {x: P.trunkX(y1 - 240) - 92, y: y1, hand: [84, -262 + 34 * Math.sin(h * Math.PI * 2)], walk: h * .5, stride: .55, look: [[2.2, [1, -4]], [2.5, [1, 3]], [3.1, [1, -4]], [6, [1, -4]], [6.4, [2, 0]]], nod: [[2.2, -10], [2.5, 6], [3.2, -10], [6, -10], [6.4, 0]], brow: [[2.2, 0], [2.4, 4], [3, 0]], mood: [[2.2, 'flat'], [2.5, 'frown'], [3.4, 'flat'], [6.1, 'smile']], lean: 3 - 5 * slip});
      set(dusk, 'opacity', .34 * Math.max(0, Math.sin(t * Math.PI * 2 / 2.3 - 1.6)) * key(t, [[5.2, 1], [6, 0]]));
      v.cam(700, 360, 1.06);
    };
    S.banner('രണ്ടര വർഷം', 2.4, 4.6); S.banner('ചെറിയ ചെറിയ ശ്രമങ്ങൾ', 4.65);
  }),

  e_02: scene(S => {
    const v = S.view('beach'), y = v.person('young', {x: 540, y: 246, s: 1.14});
    v.play = t => {
      y(t, {arm: [[.2, 'down'], [.8, 'lift'], [1.9, 'lift'], [2.4, 'down']], bend: 14 * wave(t, 2) * key(t, [[.7, 0], [.9, 1], [1.8, 1], [2, 0]]), headX: 7 * wave(t, 1.4) * key(t, [[.6, 0], [.9, 1], [1.8, 1], [2.1, 0]]), lips: 'smile', look: [[.4, [7, 0]], [1, [4, 5]], [2, [6, 0]]], brow: [[.4, 'rest'], [1, 'up']], nod: [[.4, 0], [1, 6], [2.1, 0]]});
      v.cam(600, 330, 1.04);
    };
    const w = S.view('shore', {from: 2.6}), a = w.small('young', {x: 0, y: 640, s: 1.16, prop: `<g transform="translate(-6 40) scale(.5)">${P.coconut}</g><g transform="translate(34 46) scale(.5)">${P.coconut}</g>`}), gear = add(a.root, `<g transform="translate(-92 -300) scale(.36)">${P.machine}</g>`);
    a.root.prepend(gear);
    w.play = t => { const p = (t - 2.6) / 2; a(t, {x: lerp(300, 800, p), walk: p * 2.6, stride: .95, hand: [64, -158], nod: 2 * wave(t, 1.2), look: [2, 0]}); w.cam(640, 420, 1.32); };
    S.banner('ഒരു സാധാരണ തെങ്ങുകയറ്റക്കാരൻ', 2.75, 4.6);
    const c = S.view('beach', {from: 4.6}), b = c.person('young', {x: 470, y: 250, s: 1.12, hand: 'grip', prop: 'phone'});
    c.play = t => {
      b(t, {arm: [[4.6, [-22, 355]], [5.1, [-34, 395]], [6.5, [-34, 395]], [7.1, [12, 300]]], talk: [[4.75, 6.3]], look: [[4.6, [8, 2]], [6.5, [8, 0]], [7, [4, 0]]], lips: 'smile', brow: [[4.7, 'rest'], [5.2, 'up'], [6.6, 'rest']], nod: [[6.4, 0], [6.9, 8], [7.4, 0]]});
      c.cam(600, 330, 1.04);
    };
  }),

  e_03: scene(S => {
    const v = S.view('veranda', {desk: true}), a = v.person('asha', {x: 300, y: 228, s: 1.03});
    const row = [MASK.teal, MASK.cream, MASK.gold].map(k => v.add(mask(...k), v.front)), hand = P.reach(v.front);
    v.play = t => {
      // Three on the table. One goes; the other two can wait.
      const grab = key(t, [[2.3, 0], [2.95, 1]]), off = key(t, [[3.15, 0], [4.1, 1]]);
      const gx = 1090 + 420 * off * off, gy = 520 + 200 * off * off;
      row.forEach((n, i) => set(n, 'transform', i < 2 ? `translate(${650 + i * 220} 520) rotate(${[-5, 3][i] + (t > 3.1 ? .8 * wave(t, .6, i) * Math.exp(3.1 - t) : 0)}) scale(1.12)` : `translate(${gx} ${gy}) rotate(${6 + 26 * off}) scale(1.12)`));
      hand(lerp(1420, gx + 40, grab), lerp(860, gy + 44, grab), 0); show(hand.node ?? row[0], true);
      a(t, {look: [[.3, [12, 5]], [1.9, [12, 5]], [2.5, [14, 3]], [3.8, [14, 3]], [4.2, [5, 0]]], nod: [[.4, 5], [1.4, 0], [2.4, 4], [3.4, 6], [4.2, -3]], headX: 5 * wave(t, 1.1) * key(t, [[1.3, 0], [1.5, 1], [2.2, 1], [2.4, 0]]), brow: [[.6, 'worry'], [2, 'worry'], [3.2, 'up'], [4.2, 'rest']], lips: [[2.8, 'flat'], [3.9, 'smile']], y: [[3.2, 8], [4.3, -7]]});
      v.cam(640, 360, 1);
    };
    S.banner('ഒന്ന് കുറച്ചാൽ മതി', 3.15);
  }),

  e_04: scene(S => {
    // Everything right of x=853 stays clear for the end screen.
    const v = S.view('evening'), a = v.person('asha', {x: 350, y: 232, s: 1.03, hand: 'grip', prop: 'mask', propArg: MASK.teal}), rest = v.add(mask(...MASK.teal));
    v.play = (t, T) => {
      const down = t > 7.95;
      a(t, {arm: [[.2, 'face'], [1.3, [-10, 335]], [7, [-10, 335]], [7.9, [12, 385]], [8.3, [12, 385]], [9, 'down']], tilt: [[.4, 0], [1.3, 12], [7.9, 20]], prop: down ? 0 : 1, look: [[.6, [4, 0]], [1.5, [7, 9]], [2.4, [7, 9]], [2.8, [5, 0]], [6.6, [5, 0]], [7.2, [10, 9]], [8.5, [10, 9]], [9.4, [12, -2]], [13, [12, -2]], [13.6, [5, 0]]],
        lips: [[1, 'flat'], [2.8, 'soft'], [4.4, 'smile'], [7, 'soft'], [9.6, 'smile']], brow: [[.8, 'worry'], [2.6, 'up'], [5.4, 'rest']], nod: [[.8, 0], [1.6, 7], [2.8, -3], [3.6, 4], [4.6, -1], [7.2, 6], [9.4, -4], [12.8, -4], [13.6, 2], [14.2, 5], [14.8, 1]], shut: [[10.4, 0], [10.7, .92], [12, .92], [12.3, 0]], y: [[8.6, 0], [10.4, -10], [12, 4], [14, 0]]});
      // The mask stays on the sea wall.
      const q = key(t, [[7.95, 0], [8.4, 1]]);
      show(rest, down); set(rest, 'transform', `translate(${641 + 22 * q} ${631 - 18 * q}) rotate(${20 - 12 * q}) scale(1.26)`);
      v.cam(640, 360, 1);
    };
    S.banner('നിങ്ങളുടെ മുഖംമൂടി ഏതാണ്?', .5, 2.75); S.banner('കമന്റിൽ എഴുതൂ', 2.85);
  }),
};
