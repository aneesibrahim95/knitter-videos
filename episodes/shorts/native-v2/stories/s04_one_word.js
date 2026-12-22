// Series 04 short: one word at the sink. He hears an accusation; she was talking about a promise.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const { manu, meera } = C, mint = '#54edcf', word = 'ഇന്നെങ്കിലും';
  const steel = () => grad('#8bbdeb', '#4378b2');
  const dishes = (x, y, k, m = 5) => at(x, y, k, rep(m, j => at(j % 2 ? 7 : -6, -26 * j, 1, p('-131 -22Q-109 0 -74 3H74Q115 -3 131 -22', '#91b5df') + e(0, -21, 132, 14, '#e8f7ff'))) + e(0, -26 * m + 4, 62, 8, '#d99749'));
  const kettle = (x, y, k) => at(x, y, k, p('-60 0Q-76 -86 -40 -100H44Q78 -86 62 0Z', '#91b5df') + p('58 -76Q92 -76 100 -104', '#74aada', 14) + p('-34 -104Q0 -168 38 -104', INK, 10) + e(2, -101, 42, 9, '#e8f7ff') + p('-44 -18Q0 -6 48 -18', '#a45a36', 8));
  const counter = (day, inner = '') => r(-100, 1240, 1280, 780, day ? grad('#c98a5c', '#7a4a4a') : grad('#6a59b0', '#43357f')) + r(-100, 1230, 1280, 18, '#e6f3f7') + inner;
  const kitchen = (t, { day = 0, m = 30, hr = 8, who = '', over = '' } = {}) => r(-100, -100, 1280, 2100, day ? grad('#ffe0a8', '#f3a884') : grad('#51427f', '#9681cc')) + glow(500, 440, 760, day ? '#fff8dc' : '#ffdf9c', .5) +
    windowBox(330, 250, 330, 400, day ? r(330, 250, 330, 400, grad('#bfeaf2', '#fff1c0')) + palm(500, 430, .8, '#4f9a70', 3 * Math.sin(t)) : r(330, 250, 330, 400, grad('#242669', '#5989cb')) + palm(500, 430, .8, '#27245b', 3 * Math.sin(t)) + rain(t, 330, 250, 330, 400, 26), day ? '#7a4634' : INK, 1) + clock(815, 350, .8, hr, m, { sec: t }) + who + counter(day, e(495, 1262, 190, 22, steel()) + p('700 1240V1120Q700 1070 650 1070Q606 1070 606 1112', '#74aada', 20)) + over;
  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    if (t < c.t_13.start - .3) return cam(mix(1.02, 1.1, S(t, 0, 3)), 520, 860, kitchen(t, { who: person(t, { look: manu, x: 800, y: 740, k: 1.5, flip: 1, mood: t > .9 ? 'shock' : 'soft', gaze: .1, seed: 1, near: { x: 96, y: mix(150, 292, S(t, .1, .7)), pose: 'fist' }, heldNear: r(-20, -64, 48, 70, '#cfeefa', 8) }) + person(t, { look: meera, x: 270, y: 730, k: 1.56, mood: 'tired', gaze: .05, lip: on('k_06') ? lip(t) : 0, near: { x: 150, y: 260 - 20 * hump(t, .5, 2.2), pose: 'open' } }), over: dishes(480, 1240, .92) })) + low(.42, '#1a1144');
    if (t < c.t_10.start - .45) {
      const a = c.t_13.start - .3, b = c.t_14.start, k = S(t, a + .2, b + .6), sh = t > b ? 5 * Math.sin(t * 40) * (1 - S(t, b, b + 1)) : 0;
      return r(0, 0, 1080, 1920, grad('#5a1f4c', '#c8434f')) + rep(4, i => o(500, 900, 980 - i * 200, ['#c8434f', '#d95a52', '#e8745a', '#f39469'][i] + '88')) +
        person(t, { look: manu, x: 470, y: 860, k: 2.35, mood: t > b - .2 ? 'defend' : 'hurt', gaze: -.35 * (1 - S(t, b - .2, b)), lip: on('t_14') ? lip(t) : 0, noBlink: 1, near: { x: mix(20, 40, S(t, b, b + .4)), y: mix(330, 196, S(t, b, b + .4)), pose: 'open', turn: -50 } }) + at(495 + sh, mix(330, 400, k), mix(.6, 1.28, k), chip(0, 0, word, { size: 84, bg: '#fff1b0', c: '#8c1f3f' })) + low(.5, '#3a0c2c');
    }
    if (t < c.t_11.start - .2) {
      const a = c.t_10.start, say = t > a + 1.7;
      return kitchen(t, { hr: 10, m: 20, who: person(t, { look: meera, x: 260, y: 780, k: 1.4, mood: say ? 'happy' : 'tired', gaze: 0, seed: 1 }) + person(t, { look: manu, x: 760, y: 740, k: 1.55, flip: 1, mood: 'happy', lip: say && on('t_10') ? lip(t) : 0, gaze: .05, near: { x: mix(120, 30, S(t, a + 1.9, a + 2.4)), y: mix(290, 206, S(t, a + 1.9, a + 2.4)), pose: 'open' } }), over: kettle(520, 1240, 1.25) }) + chip(495, 262, 'തലേന്ന് രാത്രി', { size: 48, bar: mint, a: S(t, a, a + .3) }) + low(.42, '#1a1144');
    }
    if (t < c.t_12.start - .25) {
      const a = c.t_11.start, see = S(t, a + 1.7, a + 2.1);
      return cam(mix(1, 1.14, see), mix(540, 520, see), mix(860, 960, see), kitchen(t, { day: 1, hr: 6, m: 10, who: person(t, { look: meera, x: 330, y: 740, k: 1.6, mood: see > .5 ? 'sad' : 'soft', gaze: see * .6, near: { x: mix(60, 120, S(t, a, a + .8)), y: 285, pose: 'rest' }, heldNear: see > .5 ? '' : at(16, 10, 1, cup(0, 0, .8, '#fff')) }), over: kettle(660, 1240, 1.45) + (see > .3 ? rep(3, i => op(.8, p(`${740 + i * 26} ${1030 - i * 18}l22 -30`, '#8c4a34', 7))) : '') })) + chip(495, 262, 'രാവിലെ', { size: 48, bar: '#ff9f1c', a: S(t, a, a + .3) }) + low(.4, '#5a2a24');
    }
    if (t < c.r_18.start - .4) {
      const a = c.t_12.start, k = S(t, a + .2, a + .8);
      return r(0, 0, 1080, 1920, grad('#ffd9a0', '#e8876a')) + glow(495, 1000, 700, '#fff4cc', .9) + table(1240, '#a5603f', '#5a2f3a', '#ffe9c9') + kettle(495, 1236, 2.3) + p(`495 ${n(mix(560, 640, k))}Q560 800 505 850`, '#8c1f3f', 7) + rot(4 * Math.sin(t * 2), 495, 380, at(495, 560, mix(1.3, 1, k), chip(0, 0, word, { size: 76, bg: '#fff1b0', c: '#8c1f3f' }))) + low(.4, '#5a2a24');
    }
    // What tires her is not the washing: it is keeping the list
    const a = c.r_18.start, b = c.r_19.start, q = c.r_22.start, z = c.r_23.start, give = S(t, z + .2, z + 1.3), wash = t > z + 1;
    const items = ['പാത്രം', 'പാല്', 'ഫീസ്', 'മരുന്ന്'];
    const lx = mix(300, 760, give), ly = 420, list = at(lx, ly, .92, paper(0, 0, 330, 400, text(0, -140, 'ഓർക്കണം', 40, '#8c1f3f') + items.map((s, i) => op(S(t, b - .3 + i * .5, b + i * .5), text(-60, -72 + i * 68, s, 38, INK, { anchor: 'start' }) + r(-126, -102 + i * 68, 38, 38, '#e7dcf5', 8) + (i === 0 && wash ? tick(-107, -84, .7) : ''))).join(''), -3 + 3 * give));
    return cam(1.02, 540, 880, r(-100, -100, 1280, 2100, grad('#51427f', '#9681cc')) + glow(540, 500, 800, '#ffdf9c', .4) + op(S(t, b - .5, b - .1), p(`${n(lx)} 610V${n(mix(650, 660, give))}`, '#fff1b0', 6) + list) +
      person(t, { look: manu, x: 790, y: 860, k: 1.5, flip: 1, mood: t > z ? 'happy' : t > b + 1 ? 'regret' : 'listen', gaze: t > z + 1.2 ? .5 : .1, seed: 1, lip: on('r_23') ? lip(t) : 0, near: { x: mix(30, 110, wash ? 1 : 0), y: mix(322, 270 + 10 * Math.sin(t * 9), wash ? 1 : 0), pose: wash ? 'fist' : 'rest' } }) +
      person(t, { look: meera, x: 270, y: 850, k: 1.56, mood: t > z + .6 ? 'happy' : t > q - .2 ? 'worry' : 'sad', gaze: t > b && t < q ? -.25 : .1, lip: on('r_18') || on('r_19') || on('r_22') ? lip(t) : 0, near: { x: mix(30, 90, S(t, a, a + .5)), y: mix(300, 230, S(t, a, a + .5) - S(t, z, z + .5)), pose: 'open' } }) +
      counter(0) + (wash ? kettle(560, 1240, 1.15) + rep(7, i => o(500 + (i * 37) % 150, 1150 - ((t * 60 + i * 31) % 120), 7 + i % 3 * 4, '#ffffffaa')) : kettle(560, 1240, 1.15))) + low(.42, '#1a1144');
  });
})();
