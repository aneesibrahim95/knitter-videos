// Series 01 short: Rajan and Leela, twenty-five years on the phone, now under one large quiet roof.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, clock, stars, moon, windowBox, bulb, low, cam, clamp, cup, phone, palm } = K;
  const rajan = { skin: '#c98055', sh: '#8f4b3b', hair: '#8f93a3', hi: '#c5c9d6', brow: '#7d8192', blush: '#b85a45', cut: 'bald', beard: 'mous', mous: '#c5c9d6', wear: 'shirt', top: ['#8fc7b5', '#4f8f86'], shade: '#467f78', trim: '#e6fff5', legs: '#f3ead6', leg2: '#c9a24a', specs: '#33293f', foot: '#7a4a3a' };
  const leela = { skin: '#dc9563', sh: '#a65b46', hair: '#6d6880', hi: '#a19cb5', brow: '#57526a', blush: '#d86c55', cut: 'bun', wear: 'nightie', top: ['#c9709a', '#8a3f70'], shade: '#7a3764', trim: '#ffe0ee', legs: '#8a3f70', leg2: '#ffe0ee', lips: '#8d2348', bangle: '#e2b04a', bindi: '#8c1f3f' };
  const son = { skin: '#d08a5e', sh: '#985443', hair: '#1f1b2b', hi: '#474060', blush: '#c5644d', cut: 'short', beard: 'stubble', wear: 'tee', top: ['#e9b04a', '#b87a2a'], shade: '#a56c24', trim: '#fff0c9' };
  const tvC = '#8fd8ff', warm = '#ffcf87';

  const facade = (t, lit, close = 0) => r(-300, -300, 1700, 2600, grad('#101638', '#46386e')) + stars(0, 0, 1080, 700, 60, '#fff1c9', t) + moon(860, 330, 54) + palm(50, 700, 1.8, '#0c1030', 3 * Math.sin(t * .8)) + palm(1000, 780, 1.6, '#0e1236', 3 * Math.sin(t * .8 + 1)) +
    p('60 560L330 380H760L1010 560Z', '#3a2246') + rep(12, i => r(72 + i * 78, 548, 66, 34, '#4a2c56', 12)) + r(110, 580, 850, 760, '#6a5a86') + r(110, 950, 850, 26, '#4a2c56') +
    rep(3, i => r(175 + i * 270, 650, 180, 220, '#2a2048', 8) + r(187 + i * 270, 662, 156, 196, '#1a1638', 4) + r(260 + i * 270, 662, 10, 196, '#2a2048')) +
    r(175, 1030, 200, 200, '#2a2048', 8) + r(187, 1042, 176, 176, lit > 0 ? mixC(lit) : '#1a1638', 4) + (lit > .5 ? clip('<rect x="187" y="1042" width="176" height="176"/>', glow(260, 1130, 160, tvC, .5 + .3 * Math.sin(t * 7)) + at(235, 1190, .5, o(0, 0, 60, '#1f2a4a') + r(-70, 50, 140, 90, '#1f2a4a', 40)) + at(325, 1196, .46, o(0, 0, 60, '#1f2a4a') + r(-70, 50, 140, 90, '#1f2a4a', 40))) : '') + r(268, 1042, 10, 176, '#2a2048') +
    r(470, 1010, 170, 330, '#2a2048', 6) + r(484, 1024, 142, 316, '#4a2c36') + o(605, 1190, 9, warm) + r(715, 1030, 180, 200, '#2a2048', 8) + r(727, 1042, 156, 176, '#1a1638', 4) + r(-300, 1335, 1700, 900, '#17163a') + p('440 1335H680L860 1920H260Z', '#2a2650');
  const mixC = q => q > .5 ? '#2f6f96' : '#234a68';

  // The living room: he sits in television light, she sits beside it
  const living = (t, who, tv = 1) => r(0, 0, 1080, 1920, grad('#2b3158', '#4f5a86')) + rep(5, i => r(90 + i * 200, 250, 120, 160, '#23284a', 6) + r(100 + i * 200, 260, 100, 140, '#b9c3e0', 3) + (i < 5 ? o(150 + i * 200, 315, 22, ['#c98055', '#dc9563', '#d08a5e', '#e0a070', '#c98055'][i]) + r(118 + i * 200, 338, 64, 62, ['#4f8f86', '#c9709a', '#e9b04a', '#6b5bd6', '#8fc7b5'][i], 20) : '')) + op(tv * (.75 + .25 * Math.sin(t * 9) * Math.sin(t * 5.3)), glow(1000, 980, 900, tvC, .75)) + r(0, 1330, 1080, 590, grad('#2a2f55', '#171a38')) + who;
  const chair = (x, y, c1, c2) => r(x - 185, y, 370, 480, c1, 70) + r(x - 160, y + 24, 320, 320, c2, 56) + r(x - 215, y + 200, 80, 300, c1, 36) + r(x + 135, y + 200, 80, 300, c1, 36);
  const icon = { food: o(0, 0, 46, '#fffdf2') + o(0, 0, 32, '#ffd98f') + e(-6, 2, 20, 13, '#ffffff') + o(12, -6, 8, '#d8553d'), pill: rot(-35, 0, 0, r(-48, -20, 96, 40, '#ffffff', 20) + r(0, -20, 48, 40, '#ff6b6b', 20) + r(0, -20, 18, 40, '#ff6b6b')), bill: r(-36, -50, 72, 100, '#fffdf2', 6) + p('8 -34L-14 6H4L-6 36L20 -6H2Z', '#f0a02c') };

  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    // 1. The big house with one flickering window
    if (t < c.s_07.start - .2) return cam(mix(1, 1.5, S(t, .2, 6.2)), mix(520, 400, S(t, .2, 6.2)), mix(860, 980, S(t, .2, 6.2)), facade(t, 1)) + low(.4, '#0c0c2a');
    // 2. They talk every day: food, tablets, the electricity bill
    if (t < c.s_08.start - .15) {
      const a = c.s_07.start, z = [a + 2.2, a + 3.6, a + 4.9], k = ['food', 'pill', 'bill'], who = t < z[1] || t > z[2];
      return living(t, chair(265, 860, '#5a4632', '#7a6246') + chair(790, 860, '#5a3a5e', '#7a5280') + person(t, { look: rajan, x: 265, y: 800, k: 1.36, legs: 'sit', mood: 'listen', gaze: .12, lip: !who && t > z[0] ? .3 + .3 * Math.sin(t * 11) : 0 }) + person(t, { look: leela, x: 790, y: 806, k: 1.34, flip: 1, legs: 'sit', mood: 'tired', gaze: .15, seed: 1, lip: who && t > z[0] ? .3 + .3 * Math.sin(t * 11) : 0 }) +
        k.map((q, i) => { const s = S(t, z[i], z[i] + .25); return op(s, at(300 + i * 195, 590 - 14 * s, 1.15 * s, r(-82, -78, 164, 156, '#46527e', 40) + icon[q])); }).join('')) + low(.42, '#0e1030');
    }
    // 3. One roof, two worlds
    if (t < c.s_09.start - .15) {
      const a = c.s_08.start, now = S(t, a + 2.5, a + 3.2);
      if (now < .5) { // then: two phones and an ocean
        const line = clamp((t - a) / 1.6);
        return r(0, 0, 1080, 780, grad('#e9a15a', '#c9603f')) + r(0, 780, 1080, 1140, grad('#2f6a5a', '#173a3c')) + rep(7, i => r(620 + i * 70, [420, 330, 480, 250, 400, 350, 460][i], 60, 770 - [420, 330, 480, 250, 400, 350, 460][i], i % 2 ? '#a94c38' : '#b85a40')) + r(0, 750, 1080, 60, '#5a2a30') + rep(6, i => p(`${-60 + i * 200} 782q50 -26 100 0t100 0`, '#7cc7d8', 12)) + palm(900, 930, 1, '#0f2c30', 3 * Math.sin(t)) +
          person(t, { look: { ...rajan, hair: '#1f1b2b', hi: '#474060', brow: '#1f1b2b', cut: 'crop', mous: '#1f1b2b', specs: null, legs: '#33456f' }, x: 330, y: 330, k: 1.1, mood: 'soft', near: { x: -46, y: 52, pose: 'rest', turn: 60, under: 1 }, heldNear: rot(-8, 0, 0, phone(.8, '#fff', '#33293f')) }) +
          clip('<rect x="0" y="810" width="1080" height="1110"/>', person(t, { look: { ...leela, hair: '#231a2c', hi: '#54324f', brow: '#231a2c', wear: 'saree', drape: '#e79ab8', drape2: '#8a3f70' }, x: 640, y: 930, k: 1.12, flip: 1, mood: 'soft', near: { x: -46, y: 52, pose: 'rest', turn: 60, under: 1 }, heldNear: rot(-8, 0, 0, phone(.8, '#fff', '#8a3f70')) })) +
          `<path d="M430 380C760 470 830 700 720 860" fill="none" stroke="#fff1c9" stroke-width="9" stroke-dasharray="3 24" stroke-linecap="round" stroke-dashoffset="${(-t * 60).toFixed(1)}"/>` + chip(700, 262, '25 വർഷം', { size: 48, bar: warm, a: S(t, a, a + .3) }) + low(.46, '#0b1c26');
      }
      const gap = S(t, a + 3.2, a + 4.9);
      return r(0, 0, 1080, 1920, '#0c0f28') + g(`translate(${-34 * gap} 0)`, clip('<rect x="-40" y="0" width="545" height="1920"/>', r(-40, 0, 600, 1920, grad('#1d3d5c', '#2f6f96')) + op(.8 + .2 * Math.sin(t * 9), glow(40, 760, 620, tvC, .8)) + r(-40, 1330, 600, 600, '#122a44') + chair(235, 860, '#20405c', '#2f5878') + person(t, { look: rajan, x: 270, y: 800, k: 1.36, flip: 1, legs: 'sit', mood: 'tired', gaze: .1, tilt: -4 }))) +
        g(`translate(${34 * gap} 0)`, clip('<rect x="505" y="0" width="620" height="1920"/>', r(505, 0, 620, 1920, grad('#6b3a3a', '#c97a4a')) + bulb(790, 0, 330, warm, .7) + r(505, 1330, 620, 600, '#4a2430') + chair(800, 860, '#6b3440', '#8a4a50') + person(t, { look: leela, x: 760, y: 806, k: 1.34, legs: 'sit', mood: 'sad', gaze: .55, seed: 1, near: { x: 100, y: 300, pose: 'rest' }, lap: at(110, 330, 1, r(-60, -16, 130, 24, '#fffdf2', 6)) }))) + low(.44, '#0b0c24');
    }
    // 4. Sunday video call: the same two questions
    if (t < c.e_03.start - .35) {
      const a = c.s_09.start, q1 = hump(t, a + 2.2, a + 3.35), q2 = hump(t, a + 3.35, a + 4.5), cut = S(t, a + 5.2, a + 5.5);
      return r(0, 0, 1080, 1920, grad('#2b3158', '#171a38')) + glow(495, 760, 800, '#cfe6ff', .3) + r(110, 200, 770, 1420, '#0b0d22', 76) + clip('<rect x="134" y="224" width="722" height="1372" rx="58"/>', r(134, 224, 722, 1372, grad('#e9d3a8', '#b98a5a')) + r(560, 330, 230, 330, '#8a6a4a', 10) + r(576, 346, 198, 298, '#a8d8ea') + rep(4, i => r(590 + i * 46, 470 + (i * 47) % 90, 38, 174 - (i * 47) % 90, '#7fa8bd')) +
          bust(t, 470, 790, 2, son, t > a + 4.5 ? 'soft' : 'happy', { lip: (q1 + q2) > .5 ? lip(t) : 0, lookY: .2 }) + op(cut, r(134, 224, 722, 1372, '#10122c') + op(.55, at(330, 830, 1.25, front(t, { ...rajan, cut: 'short' }, 'tired', { lookY: .5 })) + at(650, 860, 1.15, front(t + 1, leela, 'sad', { lookY: .5 }))))) +
        op(1 - cut, g('translate(630 1010)', r(-8, -8, 206, 256, '#ffffff', 30) + clip('<rect width="190" height="240" rx="24"/>', r(0, 0, 190, 240, '#4f5a86') + at(62, 130, .52, front(t, { ...rajan, cut: 'short' }, 'soft')) + at(136, 150, .48, front(t + 1, { ...leela }, 'soft'))))) +
        op(q1, bubble(460, 330, ['ഭക്ഷണം കഴിച്ചോ?'], { size: 46, tail: 1 })) + op(q2, bubble(460, 330, ['മരുന്ന് കഴിച്ചോ?'], { size: 46, tail: 1 })) + low(.5, '#0b0c24');
    }
    // 5. The television goes off
    if (t < c.e_04.start - .3) {
      const a = c.e_03.start, off = t > a + 1.0;
      if (t < a + 1.5) return living(t, chair(265, 860, '#5a4632', '#7a6246') + person(t, { look: rajan, x: 300, y: 790, k: 1.5, legs: 'sit', mood: off ? 'soft' : 'tired', gaze: 0, near: { x: 142, y: 214, pose: 'rest' }, heldNear: rot(-14, 0, 0, r(14, -14, 88, 28, INK, 8) + o(88, 0, 7, off ? '#5a5570' : '#ff5876')) }), off ? 0 : 1) + (off ? op(.22, r(0, 0, 1080, 1920, '#0c0f28')) : '') + low(.42, '#0e1030');
      const b = a + 1.5, talk = t > a + 4.4, her = Math.floor((t - a) / 1.5) % 2, near = S(t, a + 4, a + 7.5);
      return cam(mix(1, 1.2, near), mix(540, 520, near), mix(860, 900, near), r(-100, -100, 1300, 2200, grad('#20285a', '#8a5a80')) + stars(0, 180, 1080, 420, 36, '#fff1c9', t) + moon(540, 420, 74) + palm(110, 600, 1.4, '#141a42', 3 * Math.sin(t * .8)) + palm(970, 680, 1.2, '#181d46', 3 * Math.sin(t * .8 + 1)) + p('-100 960Q300 860 620 930T1200 890V1400H-100Z', '#1f2450') + p('-100 -100H1200V150L540 60L-100 150Z', '#4a2436') + rep(15, i => r(-20 + i * 80, 100, 68, 62, i % 2 ? '#8f4340' : '#a04e46', 18)) + r(-100, 1330, 1300, 800, grad('#8f4340', '#4a2436')) + r(60, 1150, 920, 200, '#6b2f38', 30) + r(60, 1150, 920, 22, '#a65a48', 10) + glow(540, 900, 620, warm, .35) +
        person(t, { look: rajan, x: 300, y: 780, k: 1.46, legs: 'sit', mood: talk && !her ? 'worry' : 'soft', gaze: .1, lip: talk && !her ? .15 + .3 * Math.abs(Math.sin(t * 6)) : 0, near: { x: mix(60, 150, S(t, a + 5.4, a + 6.2)), y: mix(318, 296, S(t, a + 5.4, a + 6.2)), pose: 'rest' } }) + person(t, { look: leela, x: 745, y: 790, k: 1.44, flip: 1, legs: 'sit', mood: talk && her ? 'worry' : 'listen', gaze: .1, lip: talk && her ? .15 + .3 * Math.abs(Math.sin(t * 6)) : 0, seed: 1 })) + low(.42, '#160c24');
    }
    // 6. The question nobody had asked
    const a = c.e_04.start, ask = a + 2.75, face = t > ask + 2.05, melt = S(t, ask + 2.6, ask + 3.6);
    if (!face) return cam(1.1, 510, 880, r(-100, -100, 1300, 2200, grad('#20285a', '#8a5a80')) + stars(0, 180, 1080, 420, 36, '#fff1c9', t) + moon(860, 400, 60) + p('-100 960Q300 860 620 930T1200 890V1400H-100Z', '#1f2450') + r(-100, 1330, 1300, 800, grad('#8f4340', '#4a2436')) + glow(440, 860, 640, warm, .4) + person(t, { look: leela, x: 830, y: 800, k: 1.4, flip: 1, legs: 'sit', mood: 'listen', gaze: .2, seed: 1 }) + person(t, { look: rajan, x: 320, y: 730, k: 1.8, legs: 'sit', mood: t > ask - .3 ? 'worry' : 'soft', gaze: .12, lip: t > ask - .1 && on('e_04') ? lip(t) : 0, near: { x: 146, y: 196, pose: 'rest' }, heldNear: at(6, -28, 1, phone(1.12, '#ffe7bd')) })) + low(.42, '#160c24');
    return r(0, 0, 1080, 1920, grad('#b98a5a', '#6b4a3a')) + r(620, 230, 300, 420, '#5a3e30', 10) + r(638, 248, 264, 384, '#1f2a58') + rep(5, i => r(650 + i * 48, 420 + (i * 57) % 110, 40, 212 - (i * 57) % 110, '#33407a') + r(662 + i * 48, 450 + (i * 57) % 110, 12, 18, '#ffd98f')) + glow(400, 600, 700, '#ffe7bd', .35) + bust(t, 495, 830, 2.7, son, melt > .4 ? 'hurt' : 'happy', { lip: 0, lookY: .3 + melt * .6, tilt: 3 * melt }) + op(S(t, ask + 3.4, ask + 3.9), p(`438 ${880 + 34 * S(t, ask + 3.6, ask + 5)}q-14 24 0 32q17 -6 0 -32`, '#d5f3ff')) + low(.46, '#2a1614');
  });
})();
