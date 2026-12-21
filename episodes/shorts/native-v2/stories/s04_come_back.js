// Series 04 short: the pause that comes with a promise to return. Manu and Meera, one rainy kitchen.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, clock, palm, rain, windowBox, sofa, cup, bulb, low, cam, shadeAll } = K;
  const cream = '#fff1b0', mint = '#54edcf', gold = '#ffca55', skin = '#ff985e', sh = '#d45357';
  const wall = () => r(0, 0, 1080, 1920, grad('#51427f', '#9681cc'));
  const night = (t, x, y, w, h) => r(x, y, w, h, grad('#242669', '#5989cb')) + p(`${x} ${y + h * .8}Q${x + w * .35} ${y + h * .55} ${x + w * .7} ${y + h * .76}T${x + w} ${y + h * .7}V${y + h}H${x}Z`, '#504787') + palm(x + w * .3, y + h * .42, h / 620, '#27245b', 2 * Math.sin(t)) + rain(t, x, y, w, h, 26);
  const steel = () => grad('#8bbdeb', '#4378b2');

  function kitchen(t, { m = 30, hr = 8, him, her }) {
    return wall() + glow(330, 330, 620, '#ffdf9c', .32) + windowBox(300, 250, 400, 460, night(t, 300, 250, 400, 460), INK, 0) + clock(846, 330, .86, hr, m, { sec: t }) +
      r(60, 330, 170, 16, INK, 6) + r(84, 262, 42, 68, '#ff7f6b', 8) + r(138, 280, 36, 50, mint, 8) +
      p('150 0V150', INK, 7) + p('92 196Q100 150 150 150Q200 150 208 196Z', INK) + o(150, 200, 20, '#fff6cf') +
      (him || '') + (her || '') +
      r(0, 1240, 1080, 700, grad('#6a59b0', '#43357f')) + r(0, 1240, 1080, 12, '#bae6ef') +
      // sink, unwashed plates and the tumbler that started it
      e(236, 1264, 176, 24, steel()) + e(236, 1264, 156, 17, '#232958') + p('566 1250V1130Q566 1082 526 1082Q488 1082 488 1118', INK, 26) + p('566 1250V1130Q566 1082 526 1082Q488 1082 488 1118', '#74aada', 18) +
      at(820, 1252, .74, rep(4, j => at(-5 * j, -15 * j, 1, p('-131 -22Q-109 0 -74 3H74Q115 -3 131 -22', '#91b5df') + e(0, -21, 132, 14, '#e8f7ff'))) + e(0, -67, 68, 8, '#d99749')) +
      r(90, 1560, 400, 330, '#584896', 18) + r(560, 1560, 400, 330, '#584896', 18) + r(250, 1600, 80, 12, '#b7a8e6', 6) + r(720, 1600, 80, 12, '#b7a8e6', 6);
  }
  function living(t, { m, hr = 8, people, label }) {
    return wall() + glow(540, 300, 700, '#ffdf9c', .3) + windowBox(330, 350, 360, 290, night(t, 330, 350, 360, 290), INK, 1) + clock(826, 440, .84, hr, m, { sec: t }) +
      r(0, 1500, 1080, 420, grad('#5b4a94', '#3a2c6d')) + rep(3, i => e(540, 1730, 470 - i * 90, 120 - i * 24, ['#6d59a8', '#7c67b8', '#6d59a8'][i])) + sofa(70, 930, 940) + people + (label || '');
  }

  K.mount(DATA, (t, c, lip) => {
    const on = id => t < c[id].end + .02 && t >= c[id].start - .02;
    // 1. The sentence
    if (t < c.h_10.start - .12) {
      const jab = S(t, .1, .5) - .55 * S(t, 2.6, 3.2), flinch = S(t, 1.7, 2.1);
      return cam(1.06, 540, 900, kitchen(t, {
        him: person(t, { look: 'manu', x: 330, y: 790, k: 1.5, mood: 'angry', lip: on('h_01') ? lip(t) : 0, lean: 3 * jab, tilt: 4, near: { x: mix(20, 128, jab), y: mix(300, 226, jab), pose: 'open' }, noBlink: 1 }),
        her: person(t, { look: 'meera', x: 806 + 12 * flinch, y: 826, k: 1.46, flip: 1, mood: flinch > .4 ? 'hurt' : 'listen', gaze: .1 + .35 * S(t, 2.4, 3.4), lean: -5 * flinch, seed: 1 }),
      })) + low(.34);
    }
    // 2. What he left her with
    if (t < c.h_02.start - .1) {
      const tear = S(t, c.h_10.start + .3, c.h_02.start);
      return wall() + glow(300, 400, 720, '#ffdf9c', .25) + windowBox(560, 210, 420, 560, night(t, 560, 210, 420, 560), INK, 0) +
        person(t, { look: 'meera', x: 590, y: 850, k: 2.45, flip: 1, legs: 'stand', mood: 'hurt', gaze: .35 - .3 * S(t, c.h_10.start - .1, c.h_10.start + .3), lip: on('h_10') ? lip(t) * .7 : 0, tear, tilt: -2, near: { x: 10, y: 350, pose: 'rest' }, seed: 1.9 }) + low(.34);
    }
    // 3. Ten minutes later
    if (t < c.h_17.start - .1) {
      const d = S(t, c.h_02.start, c.h_02.start + 1.3);
      return living(t, {
        m: mix(30, 40, S(t, c.h_02.start - .1, c.h_02.start + .9)),
        people: person(t, { look: 'manu', x: 480, y: 800, k: 1.62, legs: 'sit', mood: 'regret', gaze: .25 + .7 * d, lean: 5 * d, near: { x: mix(40, 62, d), y: mix(322, 128, S(t, c.h_04.start - .3, c.h_04.start + .5)), pose: 'open', turn: -40 } }),
        label: chip(495, 268, '10 മിനിറ്റ് കഴിഞ്ഞ്', { size: 42, bar: mint, a: hump(t, c.h_02.start, c.h_04.start + .4) }),
      }) + low(.34);
    }
    // 4. The word, held just behind the teeth
    if (t < c.r_03.start - .15) {
      const a = c.h_17.start, press = S(t, a + 1.6, a + 2.3);
      return r(0, 0, 1080, 1920, grad('#3a2360', '#7b3a72')) + rep(4, j => o(480, 850, 780 - j * 130 + 10 * Math.sin(t * 6), ['#4a2a6b', '#64306f', '#833a73', '#a2466f'][j])) +
        person(t, { look: 'manu', x: 400, y: 830, k: 2.75, legs: 'stand', mood: press > .5 ? 'regret' : 'angry', lip: press < .1 ? .55 + .25 * Math.sin(t * 9) : 0, gaze: .35 * press, near: { x: mix(-60, 76, press), y: mix(330, 74, press), pose: 'open', turn: -46 } }) +
        op(1 - S(t, a + 1.5, a + 2.1), at(810, 830, 1 - .3 * S(t, a + 1.5, a + 2.1), p('-120 26Q-60 10 -52 -30Q-50 -92 20 -92Q104 -92 104 -26Q104 40 20 40Q-20 40 -44 24Z', '#fffdf2') + p('-14 -58L20 -26L-2 -14L40 22', '#ff5876', 14))) + low(.34);
    }
    // 5. Next time: he notices his hand
    if (t < c.r_07.start - .1) {
      const rel = S(t, c.r_03.start + 2.7, c.r_03.start + 3.7), tight = S(t, c.r_03.start + .2, c.r_03.start + 1.2) * (1 - rel), sk = '#ff985e';
      return r(0, 0, 1080, 1920, '#49417b') + r(0, 1080, 1080, 840, '#615296', 60) + r(90, 760, 900, 1300, '#273065', 190) + p('190 980Q520 900 900 1010', '#394378', 10) +
        at(-40, 330 + 4 * Math.sin(tight * t * 40), 1.36, rot(-10 + 8 * rel, 410, 393, r(-220, 303, 620, 200, sh, 87) + r(-220, 303, 620, 163, sk, 81) + r(-267, 262, 519, 260, grad('#44e0c8', '#0980af'), 54) + r(201, 263, 31, 255, mint, 15) + r(300, 239, 267, 276, sh, 83) + r(300, 233, 232, 244, sk, 83) +
          rep(4, j => r(436 - j * j * 4, 240 + 65 * j, 133 + 66 * rel, 74, sh, 34) + r(436 - j * j * 4, 239 + 65 * j, 133 + 66 * rel, 62, sk, 31) + r(520 + 66 * rel - j * j * 4, 252 + 65 * j, 26, 10, '#ffc080', 5)) +
          rot(25, 364, 276, r(321, 223, 202, 90, sh, 43) + r(316, 215, 202, 83, '#ffad69', 41) + r(452, 231, 49, 38, '#ffcd92', 15)))) +
        op(tight, rep(3, j => rot(j * 26 - 26, 560, 760, p('560 600V520', gold, 13)))) + chip(495, 290, 'അടുത്ത തവണ', { size: 50, bar: mint }) + low(.34);
    }
    // 6. He says it, with a time
    if (t < c.r_12.start - .12 + 1.05) {
      const palmUp = S(t, c.r_07.start, c.r_07.start + .7) - .7 * S(t, c.r_09.start + 1.6, c.r_09.start + 2.3);
      const toClock = hump(t, c.r_09.start - .1, c.r_09.start + 1.2), nod = hump(t, c.r_12.start, c.r_12.start + .8, .3);
      return cam(mix(1.24, 1, S(t, c.r_09.start - .02, c.r_09.start)), mix(530, 540, S(t, c.r_09.start - .02, c.r_09.start)), mix(905, 860, S(t, c.r_09.start - .02, c.r_09.start)), living(t, {
        m: 40, people:
          person(t, { look: 'manu', x: 330, y: 800, k: 1.46, legs: 'sit', mood: t < c.r_09.start ? 'worry' : 'soft', lip: on('r_07') || on('r_09') ? lip(t) : 0, gaze: -.35 * toClock, near: { x: mix(30, 122, palmUp), y: mix(320, 205, palmUp), pose: palmUp > .3 ? 'open' : 'rest', turn: -52 * palmUp } }) +
          person(t, { look: 'meera', x: 752, y: 838, k: 1.42, flip: 1, legs: 'sit', mood: t < c.r_09.start + 1.2 ? 'hurt' : 'listen', gaze: .1 + .55 * nod, seed: 1 }),
        label: op(toClock, `<circle cx="826" cy="440" r="96" fill="none" stroke="${mint}" stroke-width="10"/>`),
      })) + chip(495, 270, 'രാത്രി 9:00', { size: 46, bar: mint, a: hump(t, c.r_09.start + .3, c.r_12.start + .4) }) + low(.34);
    }
    // 7. Verandah: he waits it out
    if (t < c.r_16.start - .15) {
      const br = Math.sin((t - c.r_12.start) * 1.9);
      return r(0, 0, 1080, 1920, grad('#1b1c57', '#5989cb')) + palm(230, 560, 1.7, '#20205a', 3 * Math.sin(t * .9)) + palm(900, 700, 1.1, '#27245b', 3 * Math.sin(t * .9 + 1)) + rain(t, 0, 0, 1080, 1300, 70, '#d0f4ff', .5) +
        p('0 0H1080V150L540 60L0 150Z', '#2c2158') + rep(14, i => r(i * 80, 96, 66, 60, '#3b2d70', 16)) + bulb(540, 110, 90, '#ffd27a', .5) +
        r(0, 1240, 1080, 680, grad('#393572', '#1c1745')) + r(0, 1040, 1080, 22, INK) + rep(10, i => r(40 + i * 112, 1060, 14, 190, INK)) +
        r(150, 1330, 780, 130, '#4a3585', 26) + r(190, 1450, 40, 300, INK) + r(850, 1450, 40, 300, INK) +
        person(t, { look: 'manu', x: 470, y: 832 - 6 * br, k: 1.55, legs: 'sit', mood: 'closed', gaze: .1, near: { x: 6, y: 218, pose: 'open', turn: 10 } }) + low(.34);
    }
    // 8. Nine o'clock, and he is there
    if (t < c.e_07.start - .1) {
      const a = c.r_16.start, walk = S(t, a - .1, a + 1.2), sit = S(t, a + 1.3, a + 1.9);
      return living(t, {
        hr: 9, m: 0, people:
          person(t, { look: 'meera', x: 752, y: 838, k: 1.42, flip: 1, legs: 'sit', mood: t < a + .7 ? 'tired' : 'soft', gaze: .75 - .75 * S(t, a + .5, a + 1), seed: 1 }) +
          person(t, { look: 'manu', x: mix(-160, 330, walk), y: mix(660, 800, sit) - 8 * Math.abs(Math.sin(walk * 9)), k: 1.46, legs: sit > .45 ? 'sit' : 'stand', mood: 'soft', near: { x: mix(-90, 40, sit), y: 330, pose: 'rest' } }),
        label: op(hump(t, a, a + 2.2), glow(826, 440, 190, gold, .55)) ,
      }) + chip(495, 270, 'പറഞ്ഞ സമയത്ത്', { size: 42, bar: gold, a: hump(t, a + .5, c.e_07.start - .1) }) + low(.34);
    }
    // 9. The one extra line, and a quiet question
    const a = c.e_07.start, say = c.e_07.end - 1.3, q = c.e_08.start - .1;
    const close = t >= q;
    const pair = living(t, {
      hr: 9, m: close ? 12 : 2, people:
        person(t, { look: 'manu', x: 322, y: 800, k: 1.46, legs: 'sit', mood: close ? 'happy' : 'soft', gaze: close ? .1 : 0, lip: t > say && on('e_07') ? lip(t) : 0, near: { x: mix(44, 128, S(t, say - .3, say + .4)), y: mix(322, 262, S(t, say - .3, say + .4)), pose: 'open', turn: -8 } }) +
        person(t, { look: 'meera', x: 752, y: 838, k: 1.42, flip: 1, legs: 'sit', mood: t < say + .5 ? 'listen' : close ? 'happy' : 'soft', gaze: close ? .12 : .05, seed: 1, near: { x: mix(30, 118, S(t, say + .8, q + .4)), y: mix(326, 258, S(t, say + .8, q + .4)), pose: 'rest' } }),
    }) + (close ? r(240, 1640, 600, 34, '#8a5a3c', 17) + r(300, 1670, 30, 170, '#6d4530') + r(750, 1670, 30, 170, '#6d4530') + cup(430, 1640, 1.5, cream, t) + cup(650, 1640, 1.5, mint, t + .4) : '');
    return cam(close ? 1 : 1.22, 540, close ? 860 : 905, pair) + bubble(400, 470, ['ഞാൻ തിരിച്ചുവരാം.'], { size: 50, tail: -1, a: hump(t, say, q + .1, .2) }) + low(.34);
  });
})();
