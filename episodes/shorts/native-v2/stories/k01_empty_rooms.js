// Kerala 01 short: Leela teacher, 74, switches on lights in four bedrooms where nobody sleeps.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, door, clock, stars, moon, windowBox, bulb, low, cam, clamp, cup, phone, palm, rain } = K;
  const teacher = { skin: '#d99160', sh: '#a05642', hair: '#e4e2ec', hi: '#ffffff', brow: '#a8a4b8', blush: '#d3674f', cut: 'bun', wear: 'setmundu', top: ['#3c6ea8', '#274a7c'], shade: '#234270', trim: '#e2b04a', drape: '#fffaf0', drape2: '#f1e8d2', legs: '#f6eedb', leg2: '#e2b04a', specs: '#3a2f45', lips: '#a8485a', foot: '#7a4a3a' };
  const anoop = { skin: '#cf8a5e', sh: '#985443', hair: '#241c2c', hi: '#4c4058', blush: '#c5644d', cut: 'crop', beard: 'stubble', wear: 'shirt', sleeve: 'long', top: ['#4f8f8a', '#2c5f62'], shade: '#2a585b', trim: '#e6d3b0', legs: '#22304a', leg2: '#3d4f70' };
  const lampC = '#ffd27a';

  // Cut-away of the big house; rooms = how lit each one is (0..1)
  const cut = (t, lit, inside = '', people = 0) => {
    const room = (x, y, w, h, i) => r(x, y, w, h, grad('#1a1f48', '#232a58')) + op(lit[i], r(x, y, w, h, grad('#ffe2a0', '#e9a565')) + glow(x + w / 2, y + 40, 260, '#fff6cf', .6)) + p(`${x + w / 2} ${y}V${y + 34}`, INK, 5) + o(x + w / 2, y + 44, 15, lit[i] > .5 ? '#fffbe0' : '#3a4070') +
      r(x + 40, y + h - 76, w - 80, 46, lit[i] > .5 ? '#fffaf0' : '#3a4274', 12) + r(x + 52, y + h - 100, 84, 34, lit[i] > .5 ? '#ffffff' : '#465085', 12) + r(x + 30, y + h - 130, 16, 130, lit[i] > .5 ? '#8c5a3c' : '#2a2f5c', 5) + r(x + w - 46, y + h - 62, 14, 62, lit[i] > .5 ? '#8c5a3c' : '#2a2f5c', 5);
    return p('60 420L300 210H780L1010 420Z', '#5a2f3a') + rep(12, i => r(70 + i * 78, 408, 66, 34, '#7a3f42', 12)) + r(110, 440, 850, 900, '#3a2a4a') + room(135, 460, 385, 270, 0) + room(545, 460, 385, 270, 1) + room(135, 755, 385, 270, 2) + room(545, 755, 385, 270, 3) +
      r(135, 1050, 795, 290, grad('#2a2f5c', '#343a6c')) + op(lit[4], r(135, 1050, 795, 290, grad('#ffd99a', '#d98f5a'))) + inside;
  };
  const night = (t, dusk = 0) => r(-300, -300, 1700, 2600, grad(dusk ? '#4a3a78' : '#0f1536', dusk ? '#f0936a' : '#37406e')) + (dusk ? '' : stars(0, 0, 1080, 900, 60, '#fff1c9', t)) + palm(20, 760, 1.7, dusk ? '#33285a' : '#0b1030', 3 * Math.sin(t * .8)) + palm(1050, 700, 1.8, dusk ? '#33285a' : '#0b1030', 3 * Math.sin(t * .8 + 1)) + r(-300, 1338, 1700, 900, dusk ? '#4a2a48' : '#141838');
  const facade = (t, glowing = 0, folk = 0) => {
    const win = (x, y, w, h, i) => r(x - 12, y - 12, w + 24, h + 24, '#3a2f4f', 8) + r(x, y, w, h, '#12163a', 3) + op(glowing, r(x, y, w, h, grad('#ffe6a8', '#f0a65e'), 3) + r(x + w / 2 - 4, y, 8, h, '#8a5a4a') + (folk > i * .2 ? clip(`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`, op(clamp(folk * 5 - i), [() => bust(t, x + w * .35, y + h * .52, .5, teacher, 'happy') + bust(t + 1, x + w * .72, y + h * .66, .4, { ...anoop, cut: 'curly', beard: null }, 'laugh'), () => bust(t + 2, x + w * .5, y + h * .56, .5, { ...anoop, top: ['#c94f5a', '#8a2f44'] }, 'happy'), () => bust(t, x + w * .32, y + h * .6, .42, { ...teacher, hair: '#2a1b33', hi: '#54324f', brow: '#2a1b33', specs: null }, 'laugh') + bust(t + 3, x + w * .72, y + h * .56, .46, { ...anoop, beard: 'mous' }, 'happy'), () => bust(t + 1.5, x + w * .5, y + h * .6, .46, { ...teacher, cut: 'braid', hair: '#231a2c', hi: '#54324f', brow: '#231a2c', specs: null }, 'soft')][i % 4]())) : '')) + (glowing ? '' : r(x + w / 2 - 4, y, 8, h, '#3a2f4f'));
    return p('60 520L320 300H760L1010 520Z', '#5a2f3a') + rep(12, i => r(70 + i * 78, 508, 66, 36, '#7a3f42', 12)) + r(110, 540, 850, 800, grad('#8f86b8', '#6a628f')) + r(110, 920, 850, 26, '#4f4672') + rep(4, i => r(130 + i * 270, 946, 34, 394, '#b9b2d8')) +
      win(190, 620, 200, 230, 0) + win(440, 620, 200, 230, 1) + win(690, 620, 200, 230, 2) + win(200, 1010, 190, 210, 3) + win(700, 1010, 190, 210, 2) + r(460, 990, 170, 350, '#3a2f4f', 6) + r(474, 1004, 142, 336, '#5a3040') + o(594, 1180, 9, lampC) + op(glowing * .5, glow(540, 1340, 420, lampC, .6));
  };
  const parlour = (t, who, eve = 1) => r(0, 0, 1080, 1920, grad('#3a4478', '#7f6a94')) + r(0, 1330, 1080, 590, grad('#6b3a44', '#33203c')) + rep(4, i => r(60 + i * 270, 0, 40, 1330, '#465088')) + who;

  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    // 1. A palace with every window dark
    if (t < c.s_02.start - .15) return cam(mix(1.28, 1, S(t, 0, 4.4)), 520, mix(760, 860, S(t, 0, 4.4)), night(t) + moon(860, 250, 50) + facade(t, 0)) + low(.45, '#0a0e28');
    // 2. Teacher, and the photograph with the garland
    if (t < c.s_08.start - .15) {
      const a = c.s_02.start, turn = S(t, a + 2.5, a + 3.2);
      return parlour(t, r(570, 270, 330, 420, '#6b4530', 10) + r(594, 294, 282, 372, '#e9e2d0', 4) + clip('<rect x="594" y="294" width="282" height="372"/>', bust(0.8, 735, 490, .98, { ...anoop, hair: '#c5c9d6', hi: '#fff', brow: '#9a97ad', cut: 'short', beard: 'mous', mous: '#c5c9d6', specs: '#3a2f45', top: ['#fffaf0', '#d9d0b8'] , trim: '#d9d0b8', shade: '#cfc6ae' }, 'soft')) + rep(23, i => { const u = i / 22; return o(566 + u * 338, 290 + 400 * (1 - Math.abs(2 * u - 1) ** 5), 19, i % 2 ? '#ff9f1c' : '#ffd166'); }) + glow(735, 760, 260, lampC, .6 + .1 * Math.sin(t * 8)) + r(620, 800, 230, 22, '#6b4530', 6) + p('712 800Q735 772 758 800Z', '#c98a3a') + p(`735 ${786 - 3 * Math.sin(t * 9)}q-13 -22 0 -44q13 22 0 44`, '#ffb13b') +
        person(t, { look: teacher, x: 330, y: 720, k: 1.72, legs: 'stand', mood: turn > .5 ? 'sad' : 'soft', gaze: -.5 * turn, tilt: -4 * turn, near: { x: mix(40, 70, turn), y: mix(322, 236, turn), pose: 'rest' } })) + low(.42, '#1a1434');
    }
    // 3. Dusk: up the stairs, switch by switch
    if (t < c.s_09.start - .15) {
      const a = c.s_08.start, at0 = [a + 3.4, a + 4, a + 4.6, a + 5.2], lit = [0, 0, 0, 0];
      const seq = [2, 3, 1, 0]; seq.forEach((rm, i) => { lit[rm] = S(t, at0[i], at0[i] + .15); }); lit[4] = 1;
      const pos = [[320, 1112], [300, 797], [720, 797], [740, 502], [320, 502]], q = clamp((t - a - 1.6) / 4) * 4, i = Math.min(3, Math.floor(q)), f = S(q - i, .1, .9);
      const x = mix(pos[i][0], pos[i + 1][0], f), y = mix(pos[i][1], pos[i + 1][1], f), face = pos[i + 1][0] < pos[i][0];
      return cam(mix(1.2, 1, S(t, a + .3, a + 2.4)), mix(480, 535, S(t, a + .3, a + 2.4)), mix(1120, 860, S(t, a + .3, a + 2.4)), night(t, 1) + cut(t, lit, (face ? flip : at)(x, y - 5 * Math.abs(Math.sin(q * 9)), .3, person(t, { look: teacher, x: 0, y: 0, k: 1, legs: 'stand', mood: 'soft', near: { x: 96, y: 190, pose: 'point' } })))) + low(.45, '#241434');
    }
    // 4. Hand on the last switch
    if (t < c.o_04.start - .3) {
      const a = c.s_09.start, say = a + 1.75;
      return r(0, 0, 1080, 1920, grad('#ffdf9c', '#d98f5a')) + glow(520, 300, 800, '#fff6cf', .8) + r(120, 900, 1000, 60, '#fffaf0', 30) + r(100, 940, 1000, 260, '#f7e2bd', 20) + r(150, 860, 250, 90, '#ffffff', 40) + r(0, 1200, 1080, 720, grad('#a5603f', '#5a2f3a')) + r(790, 520, 120, 170, '#ffffff', 16) + r(806, 536, 88, 138, '#ece4d6', 10) + r(832, 576, 36, 58, '#fff', 8) + r(832, 576, 36, 28, '#d9cfbb', 8) +
        person(t, { look: teacher, x: 420, y: 690, k: 1.9, legs: 'stand', mood: t > c.s_09.end - .2 ? 'sad' : 'soft', gaze: t > c.s_09.end - .3 ? .5 : t > say - .2 ? -.1 : .1, lip: t > say && on('s_09') ? lip(t) : 0, near: { x: mix(190, 60, S(t, a + .5, a + 1.2)), y: mix(-20, 320, S(t, a + .5, a + 1.2)), pose: 'point' } }) + low(.4, '#4a1f2a');
    }
    // 5. London asks about the house
    const london = (t, who) => r(0, 0, 1080, 780, grad('#5a6c8c', '#9fb0c4')) + rep(7, i => r(420 + i * 100, [330, 260, 380, 300, 350, 240, 370][i], 86, 520, i % 2 ? '#4a5a7a' : '#55678a') + rep(4, j => r(436 + i * 100 + (j % 2) * 30, [330, 260, 380, 300, 350, 240, 370][i] + 26 + Math.floor(j / 2) * 54, 16, 26, '#ffe1a6'))) + rain(t, 0, 0, 1080, 780, 46, '#e6f0ff', .6) + who + r(0, 760, 1080, 30, '#23304a');
    if (t < c.w_13.start - .3) {
      const a = c.o_04.start, b = c.o_05.start, ask = a + 4.35, fine = t > b + .9 && t < b + 2.3, wide = S(t, b + 4.4, b + 6.9);
      if (t < b + 4.3) return r(0, 0, 1080, 1920, '#23304a') + london(t, person(t, { look: anoop, x: 300, y: 330, k: 1.12, mood: t > b ? 'happy' : 'soft', lip: t > ask && t < c.o_04.end ? lip(t) : 0, near: { x: -46, y: 52, pose: 'rest', turn: 60, under: 1 }, heldNear: rot(-8, 0, 0, phone(.85, '#fff', '#20304a')) })) +
        clip('<rect x="0" y="790" width="1080" height="1130"/>', r(0, 790, 1080, 1130, grad('#4a5088', '#8f7398')) + r(130, 850, 250, 320, '#ffe2a0', 8) + r(250, 850, 10, 320, '#6b4530') + glow(255, 1000, 380, lampC, .5) + r(0, 1400, 1080, 520, '#4a2c44') + person(t, { look: teacher, x: 690, y: 960, k: 1.22, flip: 1, mood: fine ? 'happy' : t > b + 2.5 ? 'sad' : 'listen', gaze: t > b + 2.5 ? .5 : 0, lip: fine ? lip(t) : 0, near: { x: -46, y: 52, pose: 'rest', turn: 60, under: 1 }, heldNear: rot(-8, 0, 0, phone(.85, '#fff', '#a8485a')) })) +
        op(hump(t, ask - .1, b + .4), bubble(690, 330, ['വീടിന്', 'കുഴപ്പമില്ലല്ലോ?'], { size: 44, tail: -1 })) + op(hump(t, b + .8, b + 2.6), bubble(320, 910, ['ഒരു കുഴപ്പവുമില്ല.'], { size: 42, tail: 1 })) + low(.46, '#1a1434');
      return cam(mix(1.9, 1, wide), mix(500, 535, wide), mix(1160, 860, wide), night(t) + cut(t, [1, 1, 1, 1, .35], at(510, 1082, .34, person(t, { look: teacher, x: 0, y: 0, k: 1, legs: 'stand', mood: 'sad', gaze: .5, near: { x: 60, y: 300, pose: 'rest' }, heldNear: rot(80, 0, 0, phone(.8, '#33406e')) })))) + low(.46, '#0a0e28');
    }
    // 6. A different first question
    if (t < c.e_05.start - .3) {
      const a = c.w_13.start, ask = a + 3.3, face = S(t, ask + 1.2, ask + 1.9);
      const said = t > ask + 1;
      return r(0, 0, 1080, 1920, '#23304a') + london(t, person(t, { look: anoop, x: 300, y: 330, k: 1.12, mood: 'soft', lip: t > ask && on('w_13') ? lip(t) : 0, near: { x: -46, y: 52, pose: 'rest', turn: 60, under: 1 }, heldNear: rot(-8, 0, 0, phone(.85, '#fff', '#20304a')) })) +
        clip('<rect x="0" y="790" width="1080" height="1130"/>', r(0, 790, 1080, 1130, grad('#c9787a', '#f0a66b')) + r(130, 850, 250, 320, '#ffe2a0', 8) + r(250, 850, 10, 320, '#6b4530') + glow(255, 1000, 420, '#fff6cf', .8) + r(0, 1400, 1080, 520, '#7a3a4a') + person(t, { look: teacher, x: 690, y: 960, k: 1.22, flip: 1, mood: face > .5 ? 'laugh' : said ? 'soft' : 'listen', near: { x: -46, y: 52, pose: 'rest', turn: 60, under: 1 }, heldNear: rot(-8, 0, 0, phone(.85, '#fff', '#a8485a')) })) +
        op(S(t, ask - .1, ask + .2), bubble(690, 330, ['അമ്മ ഇന്ന്', 'ആരെ കണ്ടു?'], { size: 46, tail: -1 })) + low(.44, '#3a1430');
    }
    // 7. The same house, with people in it
    const a = c.e_05.start, k = S(t, a + 1.9, a + 3.6);
    return cam(mix(1, 1.12, S(t, a, a + 6)), 530, mix(860, 830, S(t, a, a + 6)), night(t, 1) + facade(t, 1, k)) + low(.45, '#2a1434');
  });
})();
