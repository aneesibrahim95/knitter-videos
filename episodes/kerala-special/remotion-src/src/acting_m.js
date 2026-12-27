// m_01-m_07: the masks, and who the watching crowd really is.
import {stage, kit, MASK, mask, shadeOf, key, wave, clamp, lerp, set} from './cast.js';
import * as P from './props.js';
const {NAVY, CREAM, INK, SKIN, add, show} = kit;
const scene = build => svg => { const S = stage(svg); build(S); return S.run; };

export const m = {
  m_01: scene(S => {
    const v = S.view('beach'), a = v.person('asha', {x: 470, y: 250, s: 1.1});
    v.play = t => {
      a(t, {lips: 'worry', brow: 'worry', look: [[0, [-4, 8]], [1.2, [-4, 8]]], nod: [[0, 6], [1.1, 14]], y: [[0, 0], [.7, -7], [1.6, 12]], shut: [[.8, .1], [1.2, .5]]});
      v.cam(560, 330, 1.1);
    };
    // She finds the interview on her phone. Two plain silhouettes: no likeness.
    const w = S.view('beach', {from: 1.75}), b = w.person('asha', {x: 330, y: 246, s: 1.02});
    const person = (x, c, flip) => `<g transform="translate(${x} 176) scale(${flip ? -.62 : .62} .62)"><path d="M-96 190V96Q-92 40 -30 34H30Q92 40 96 96V190Z" fill="${c}"/><rect x="-22" y="0" width="44" height="60" rx="18" fill="${c}"/><ellipse cy="-26" rx="46" ry="54" fill="${c}"/><g class="arm" ><path d="M66 100L112 132L128 74" stroke="${c}" stroke-width="30" fill="none"/></g></g>`;
    const ph = P.phone(w.over, `<rect x="-152" y="56" width="304" height="238" fill="#63c8fa"/><rect x="-152" y="230" width="304" height="64" fill="#0a8bd5"/>${person(-78, NAVY)}${person(80, '#0a706b', true)}
      <g class="mic"><path d="M-6 236L4 170" stroke="${INK}" stroke-width="11"/><rect x="-7" y="138" width="24" height="38" rx="12" fill="${INK}"/></g>
      <rect x="-124" y="326" width="248" height="12" rx="6" fill="#a0e6ff"/><rect class="bar" x="-124" y="326" height="12" rx="6" fill="#fa814f"/><path d="M-14 372L18 390L-14 408Z" fill="${NAVY}"/><path d="M-86 390H-54M54 390H86" stroke="#98b7cb" stroke-width="11"/><path d="M-120 470H90M-120 500H30" stroke="#d9e8ee" stroke-width="14"/>`);
    const bar = ph.node.querySelector('.bar'), mic = ph.node.querySelector('.mic'), arms = ph.node.querySelectorAll('.arm');
    const trio = [MASK.teal, MASK.cream, MASK.gold].map(k => add(w.over, mask(...k)));
    w.play = t => {
      const up = key(t, [[1.8, 0], [2.5, 1]]);
      ph(690, lerp(760, 70, up), lerp(-12, -3, up));
      set(bar, 'width', 30 + 26 * (t - 1.75)); set(mic, 'transform', `translate(${key(t, [[3.4, -20], [4.2, -20], [4.8, 24]])} 0)`);
      set(arms[0], 'transform', `rotate(${6 * wave(t, .8) * key(t, [[4.1, 1], [4.4, 0]])} 66 100)`); set(arms[1], 'transform', `rotate(${8 * wave(t, .9) * key(t, [[4.8, 0], [5.1, 1]])} 66 100)`);
      // The three masks he names leave the screen one at a time.
      trio.forEach((n, i) => {
        const p = key(t, [[5.35 + i * .36, 0], [5.95 + i * .36, 1]]), x = lerp(690, [930, 1030, 1140][i], p), y = lerp(250, [170, 390, 190][i], p);
        show(n, p > .02); set(n, 'transform', `translate(${x} ${y - 60 * Math.sin(Math.PI * p)}) rotate(${lerp(-30, [-8, 3, 10][i], p)}) scale(${lerp(.3, .92, p)})`);
      });
      b(t, {look: [[1.8, [2, 8]], [2.6, [12, 1]], [5.4, [12, 1]], [5.9, [13, -4]]], nod: [[1.8, 9], [2.6, 0], [5.6, -4], [7, 2]], brow: [[2, 'worry'], [3, 'rest'], [5.3, 'rest'], [5.8, 'up']], lips: [[2.4, 'worry'], [3.2, 'flat'], [5.8, 'soft']], wide: [[5.3, 0], [5.8, 1]]});
      w.cam(640, 360, 1);
    };
    // "Masks we use to hide ourselves": she lifts one and goes behind it.
    const c = S.view('beach', {from: 7.6}), h = c.person('asha', {x: 520, y: 244, s: 1.14, hand: 'grip', prop: 'mask', propArg: MASK.teal});
    c.play = t => {
      h(t, {arm: [[7.6, [-8, 330]], [8.3, [-8, 330]], [9.3, 'face'], [10.7, 'face'], [11.5, [-16, 335]]], tilt: [[7.6, 10], [9.2, 0], [11.5, 8]], look: [[7.6, [6, 8]], [8.6, [6, 8]], [9, [4, 0]], [10.9, [4, 0]], [11.4, [10, 0]]], lips: [[8, 'flat'], [11, 'worry']],
        brow: [[8, 'rest'], [11.2, 'worry']], nod: [[7.6, 7], [9.2, 0], [10.7, 0], [11.4, -4]], y: [[9.3, 0], [10.2, 10]]});
      c.cam(590, 320, 1.06);
    };
  }),

  m_02: scene(S => {
    // Three rooms, three faces. Her own shows only when the mask dips.
    const go = (set0, from, end, m0, who, o, line) => {
      const v = S.view(set0, {from}), crowd = who === 'crowd' ? v.crowd({x: 150}) : null, other = crowd ? null : v.person(who, {x: 940, y: 226, left: true, ...o});
      const a = v.person('asha', {x: 400, y: 226, hand: 'grip', prop: 'mask', propArg: m0});
      v.play = t => {
        const u = t - from, d = end - from;
        a(t, {arm: [[from, [-12, 325]], [from + .15, [-12, 325]], [from + .75, 'face'], [end - .85, 'face'], [end - .35, [-16, 335]]], look: [[from, [8, 0]], [end - .9, [8, 0]], [end - .5, [2, 6]]], lips: [[from, 'flat'], [end - .8, 'worry']], brow: 'worry',
          nod: [[from, 6], [from + .7, -2], [from + 1.3, 3], [end - .9, 0], [end - .4, 8]], lean: [[from + .6, 0], [from + 1.2, 2]]});
        other?.(t, {talk: [[from + .2, from + 1.4]], lips: 'smile', brow: 'up', look: [5, 0], nod: [[from + .7, 0], [from + 1.1, 6], [from + 1.6, -2]], arm: [[from, 'down'], [from + .6, 'offer'], [from + 1.7, 'low']]});
        crowd?.(t, {show: .9, move: [[from, [120, 0, 1]], [from + 1.3, [0, 0, 1]]], tilt: [[from, 0], [from + 1.6, -5]]});
        v.cam(640, 360, 1);
      };
      S.banner(line, from, end);
    };
    go('street', 0, 3.75, MASK.teal, 'friend', {}, 'കൂട്ടുകാരുടെ മുന്നിൽ');
    go('veranda', 3.75, 6.25, MASK.cream, 'ravi', {}, 'വീട്ടിൽ');
    go('street', 6.25, 9.0, MASK.gold, 'crowd', {}, 'പുറത്ത്');
  }),

  m_03: scene(S => {
    // The mirror is the one place with no audience, and the mask is still on.
    const v = S.view('veranda'), frame = v.add(`<rect x="742" y="112" width="420" height="600" rx="190" fill="#934847"/><rect x="764" y="134" width="376" height="600" rx="170" fill="#a0e6ff"/><clipPath id="glass"><rect x="764" y="134" width="376" height="600" rx="170"/></clipPath>`);
    const inside = add(frame, '', {'clip-path': 'url(#glass)'}), back = add(inside, `<path d="M764 520H1140V740H764Z" fill="#82c6cb"/>`);
    const twin = v.person('asha', {x: 975, y: 300, s: .92, left: true, layer: inside, wear: MASK.teal}), a = v.person('asha', {x: 400, y: 240, s: 1.06});
    add(frame, `<path d="M800 300L890 180M806 380L960 176" stroke="${CREAM}" stroke-width="13" opacity=".5"/>`);
    v.play = t => {
      const nod = [[0, 0], [.8, 5], [1.5, -3], [2.4, 7], [3.2, 4]], lean = [[0, 0], [1, 3], [2.4, -1]];
      a(t, {nod, lean, look: [[0, [9, 0]], [1.9, [9, 0]], [2.4, [-6, 7]]], lips: [[1.4, 'flat'], [2.2, 'worry']], brow: [[1.4, 'rest'], [2.2, 'worry']]});
      twin(t, {nod, lean, look: [9, 0], worn: [36, 4, 0]});
      v.cam(690, 350, key(t, [[0, 1], [3.3, 1.08]]));
    };
    const w = S.view('beach', {from: 3.5}), b = w.person('asha', {x: 360, y: 244}), y = w.person('young', {x: 920, y: 240, left: true, hand: 'point'});
    w.play = t => {
      y(t, {arm: [[3.5, 'down'], [4.5, 'down'], [5.2, [-48, 400]], [6.5, [-48, 400]], [6.9, 'low']], talk: [[4, 5], [5.5, 6.5]], brow: [[5, 'rest'], [5.4, 'up']], look: [5, 0], lean: [[5, 0], [5.6, 2]]});
      b(t, {look: [9, 0], nod: [[3.6, 3], [4.6, -2], [5.6, 5]], lips: 'flat', brow: [[4.6, 'rest'], [5.4, 'up']]});
      w.cam(640, 350, 1.04);
    };
    // The sentence arrives, and so do they.
    const c = S.view('street', {from: 7.0}), L = c.crowd({x: 60, left: true}), R = c.crowd({x: 150}), h = c.person('asha', {x: 600, y: 260, s: 1.05});
    c.play = t => {
      const each = i => { const p = key(t, [[7 + i * .14, 0], [7.7 + i * .14, 1]]); return {show: p, x: 130 * (1 - p), tilt: key(t, [[8, 0], [9.4 + i * .1, -6]])}; };
      const press = [[7.4, [0, 0, 1]], [10.4, [-70, 0, 1.16]]];
      R(t, {each, move: press}); L(t, {each, move: press.map(([a1, [x, y1, k]]) => [a1, [-x, y1, k]])});
      h(t, {look: [[7, [2, 0]], [7.5, [13, -2]], [8.3, [13, -2]], [8.6, [-14, -2]], [9.6, [-14, -2]], [9.9, [2, 4]]], wide: [[7.2, 0], [7.6, 1]], brow: [[7.2, 'up'], [8.4, 'worry']], lips: [[7.4, 'flat'], [8.6, 'worry']], y: [[7.6, 0], [10.2, 34]], headX: [[7.4, 0], [8, -7], [9, 6], [10, 0]], nod: [[8, 0], [10.2, 8]]});
      c.cam(640, 360, 1);
    };
    S.banner('നാട്ടുകാർ എന്ത് വിചാരിക്കും?', 7.1, 99, {x: 'mid'});
  }),

  m_04: scene(S => {
    const v = S.view('street'), c = v.crowd({x: 110}), r = v.person('ravi', {x: 650, y: 268, s: .94}), a = v.person('asha', {x: 300, y: 240, s: 1.04, hand: 'point'});
    v.play = t => {
      c(t, {show: [[.2, .35], [1.6, .9]], tilt: [[1.4, 0], [2.6, -4]]});
      a(t, {arm: [[1.2, 'down'], [2, 'lift'], [2.6, 'offer'], [3.4, 'offer']], look: [12, 0], brow: [[.6, 'worry'], [1.6, 'stern']], lips: [[1, 'worry'], [2.2, 'tight']], nod: [[1.6, 0], [2.2, -5], [2.8, 5]], lean: [[1.6, 0], [2.3, 3]]});
      r(t, {look: [9, 0], brow: [[1.4, 'rest'], [2.2, 'stern']], nod: [[2, 0], [2.5, 8], [2.9, 0], [3.3, 7]], lips: 'tight'});
      v.cam(640, 360, 1);
    };
    // Then he turns the finger round.
    const w = S.view('beach', {from: 3.5}), y = w.person('young', {x: 560, y: 252, s: 1.18});
    w.play = t => {
      y(t, {look: [[3.5, [6, 0]], [4.6, [6, 0]], [5, [-11, 5]], [5.7, [-11, 5]], [6.1, [6, -1]]], arm: [[5.2, 'down'], [6, 'chest']], nod: [[4.4, 0], [5.1, 9], [5.8, 9], [6.4, -2], [7.1, 5]], lips: [[4.4, 'flat'], [5, 'tight'], [6.4, 'soft']], brow: [[4.6, 'rest'], [5.2, 'worry'], [6.3, 'up']], y: [[4.6, 0], [5.4, 9], [6.2, -3]], talk: [[6, 7.4]]});
      w.cam(600, 320, key(t, [[4, 1.04], [6, 1.16]]));
    };
  }),

  m_05: scene(S => {
    // What gossip looks like: a cupped word, a laugh, a passer-by who hears nothing.
    const v = S.view('street'), p = v.small('asha', {x: 0, y: 560, s: .62, left: true}), r = v.person('ravi', {x: 890, y: 250, left: true}), y = v.person('young', {x: 400, y: 250});
    v.play = t => {
      p(t, {x: lerp(1230, 960, t / 4.2), walk: t * 1.5, stride: .8, mood: 'flat', nod: 4});
      y(t, {arm: [[.2, 'low'], [.9, [-50, 392]], [3.2, [-50, 392]], [3.8, 'offer']], bend: 14, lean: [[.4, 0], [1.2, 6], [3.2, 6], [3.9, 1]], x: [[.4, 0], [1.2, 40]], talk: [[.9, 3.2]], look: [[.3, [8, 0]], [.7, [12, -3]], [1.2, [8, 0]], [2.6, [12, -3]], [3, [8, 0]]], brow: [[.6, 'rest'], [1, 'up']], lips: [[3, 'soft'], [3.5, 'smile']]});
      r(t, {lean: [[.6, 0], [1.4, 5], [2.8, 5], [3.3, -3]], look: [[1.6, [5, 0]], [2, [-8, 0]], [2.6, [-8, 0]], [2.9, [5, 0]]], brow: [[1.6, 'rest'], [2.3, 'up']], lips: [[1.8, 'flat'], [2.6, 'smile']], nod: [[2.6, 0], [3, -8], [3.3, 3], [3.6, -5], [3.9, 2]], y: [[2.9, 0], [3.1, -7], [3.3, 0], [3.5, -5], [3.7, 0]]});
      v.cam(640, 350, 1.04);
    };
  }),

  m_06: scene(S => {
    // The silhouettes we fear step into the light.
    const v = S.view('street'), who = [['friend', 330, 246, false], ['asha', 660, 232, false], ['ravi', 985, 240, true]];
    const cast = who.map(([w, x, y, left]) => v.person(w, {x, y, left, s: 1.02})), veil = cast.map((c, i) => shadeOf(S.svg, c.node, 'veil' + i, [[.36, .62, .68], [.16, .34, .48], [.25, .47, .58]][i]));
    v.play = t => {
      cast.forEach((c, i) => {
        const a = 3.75 + i * .28; // "we ourselves"
        veil[i](1 - key(t, [[a, 0], [a + .55, 1]]));
        c(t, {x: [[0, (i - 1) * 60], [2.4, 0]], show: [[0, .6], [1.2, 1]], nod: [[1, 6], [a, 6], [a + .6, -4], [a + 1.1, 2]], look: [[a, [8, 0]], [a + .5, [i === 2 ? 4 : 2, 0]]], brow: [[a, 'stern'], [a + .5, 'up']], lips: [[a, 'tight'], [a + .5, 'flat'], [a + 1.1, 'soft']], wide: [[a, 0], [a + .4, .9], [a + 1.4, .2]]});
      });
      v.cam(640, 360, 1);
    };
    const talkers = (set0, from, end, l, rr, line, o = {}) => {
      const w = S.view(set0, {from}), a = w.person(l, {x: 400, y: 244, s: 1.04, ...o.l}), b = w.person(rr, {x: 890, y: 244, s: 1.04, left: true, ...o.r});
      w.play = t => {
        a(t, {talk: [[from, end]], arm: [[from, o.la ?? 'low'], [from + .4, o.lb ?? 'offer']], lean: [[from, 1], [from + .5, 5]], look: [8, 0], brow: 'up', lips: 'smile'});
        b(t, {arm: o.ra ?? 'down', look: [[from, [7, 0]], [from + .45, [-9, 0]], [end, [-9, 0]]], brow: 'up', nod: [[from, 0], [from + .5, 7], [end, 0]], lips: 'flat'});
        w.cam(645, 350, 1.08);
      };
      S.banner(line, from, end);
    };
    talkers('street', 5.25, 5.95, 'sand', 'ravi', 'ചായക്കടയിൽ', {r: {hand: 'grip', prop: 'tea'}, ra: [-30, 318]});
    talkers('wedding', 5.95, 6.85, 'friend', 'mother', 'കല്യാണവീട്ടിൽ');
    const g = S.view('veranda', {from: 6.85}), ga = g.person('asha', {x: 330, y: 250});
    const ph = P.phone(g.over, `<rect x="-152" y="42" width="304" height="56" fill="#0a706b"/><circle cx="-112" cy="70" r="17" fill="${CREAM}"/><path d="M-82 62H20M-82 80H-20" stroke="${CREAM}" stroke-width="9"/>` +
      [[-128, 124, 170, 0], [-60, 204, 188, 1], [-128, 284, 206, 0], [-128, 364, 150, 0]].map(([x, y, w, me], i) => P.chat(x, y, w, me, `<path d="M${x + 24} ${y + 31}H${x + w - 66}" stroke="${NAVY}" stroke-width="10" opacity=".55"/>` + P.text(x + w - 34, y + 46, 40, '?', '#eb6749', 'middle'))).join(''));
    const msgs = [...ph.node.querySelectorAll('.msg')];
    g.play = t => {
      ph(850, 66, -3 + .6 * wave(t, .5));
      msgs.forEach((n, i) => { const p = key(t, [[6.7 + i * .24, 0], [6.9 + i * .24, 1]]); set(n, 'opacity', p); set(n, 'transform', `translate(0 ${20 * (1 - p)})`); });
      ga(t, {look: [[6.8, [12, 2]], [7.6, [12, 6]]], lips: 'smile', brow: 'up', nod: [[6.8, 0], [7.5, 6]]});
      g.cam(640, 360, 1);
    };
    S.banner('വാട്സ്ആപ്പ് ഗ്രൂപ്പിൽ', 6.85, 7.95);
    // The same three, asking.
    const e = S.view('street', {from: 7.95}), trio = who.map(([w, x, y, left], i) => e.person(w, {x, y: y + 8, left, s: 1.02, hand: i === 1 ? 'open' : 'point'}));
    e.play = t => {
      trio.forEach((c, i) => { const a = 8 + i * .3; c(t, {talk: [[a, 10]], arm: [[a, 'down'], [a + .45, i === 1 ? 'lift' : 'offer']], brow: 'up', look: [i === 2 ? 4 : 3, 0], lean: [[a, 0], [a + .5, 3]], lips: 'smile'}); });
      e.cam(640, 360, key(t, [[8, 1], [10, 1.06]]));
    };
    [[250, 8.1], [600, 8.45], [905, 8.8]].forEach(([x, a]) => S.bubble('?', a, 99, {x: x - 20, y: 4, tail: 40, size: 40}));
  }),

  m_07: scene(S => {
    const v = S.view('street'), p = v.small('service', {x: 0, y: 560, s: .62, left: true}), f = v.person('friend', {x: 380, y: 240, s: 1.04}), r = v.person('ravi', {x: 850, y: 238, s: 1.04, left: true});
    v.play = t => {
      p(t, {x: lerp(1290, 1010, t / 4.6), walk: t * 1.5, stride: .8, mood: 'flat'});
      f(t, {arm: [[1.8, 'down'], [2.5, 'offer'], [3.2, 'lift'], [4, 'offer']], talk: [[2, 4.4]], look: [[0, [6, 0]], [2, [6, 0]], [2.3, [-10, 0]], [2.9, [-10, 0]], [3.1, [7, 0]]], brow: [[1.6, 'rest'], [2.2, 'up']], lean: [[.3, 0], [.9, 3], [2, 3], [2.8, 5]]});
      r(t, {look: [[.3, [5, 0]], [.7, [-9, 0]], [1.5, [-9, 0]], [1.8, [5, 0]], [2.6, [5, 0]], [2.9, [-9, 0]], [3.7, [-9, 0]], [3.9, [5, 0]]], nod: [[2.6, 0], [3, 6], [3.4, -2], [3.9, 6], [4.3, 0]], brow: 'up', lips: [[2.8, 'flat'], [3.6, 'smile']]});
      v.cam(640, 350, 1.05);
    };
    // Alone, each face is softer than its talk.
    const one = (who, from, x, left, o) => {
      const w = S.view('beach', {from}), a = w.person(who, {x, y: 270, s: 1.42, left});
      w.play = t => { a(t, {look: [[from, [-8, 5]], [from + .5, [4, 0]]], nod: [[from, 9], [from + .6, 2]], brow: [[from, 'worry'], [from + .8, 'rest']], lips: [[from + .3, 'flat'], [from + .9, 'smile']], ...o}); w.cam(640, 340, 1); };
    };
    one('friend', 4.6, 560, false); one('ravi', 5.85, 720, true);
    // Together they harden into something else.
    const c = S.view('street', {from: 7.1}), bg = c.crowd({x: 40}), list = [['friend', 640, 250, false], ['ravi', 1000, 240, true]].map(([w, x, y, left]) => c.person(w, {x, y, left, s: 1.08}));
    const veil = list.map((p, i) => shadeOf(S.svg, p.node, 'hard' + i, i ? [.16, .34, .48] : [.25, .47, .58])), a = c.person('asha', {x: 230, y: 330, s: .84});
    c.play = t => {
      const k = key(t, [[8, 0], [9.6, 1]]);
      bg(t, {show: [[7.6, 0], [8.8, .9]], move: [[8, [60, 0, 1]], [11.6, [0, 0, 1.18]]], tilt: [[8.6, 0], [11, -5]]});
      list.forEach((p, i) => { veil[i](k); p(t, {y: [[8, 0], [11.4, -36]], x: [[8.6, 0], [11.6, i ? 60 : -40]], lean: [[8.6, 0], [11.4, i ? 3 : -4]], look: i ? [6, 0] : [-14, 3], brow: [[8, 'rest'], [9, 'stern']], lips: [[8, 'soft'], [9, 'tight']]}); });
      a(t, {look: [[7.1, [8, 0]], [9.4, [13, -5]]], brow: [[8.4, 'rest'], [9.4, 'worry']], lips: [[8.4, 'soft'], [9.6, 'worry']], y: [[9, 0], [11.4, 46]], lean: [[9, 0], [11, -4]], wide: [[9, 0], [9.8, 1]]});
      c.cam(640, 360, 1);
    };
  }),
};
