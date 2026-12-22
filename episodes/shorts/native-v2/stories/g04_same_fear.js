// General 04 second short: twenty years at one small table, one new kitchen, and the same fear in both women.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, person, bust, kid, front, clock, palm, stars, moon, windowBox, cup, bulb, low, cam, clamp } = K;
  const amma = { skin: '#e39a66', sh: '#ad5f48', hair: '#8f8a9c', hi: '#c9c4d2', brow: '#77718a', blush: '#dd7258', cut: 'bun', wear: 'setmundu', top: ['#3f8f6b', '#23604c'], shade: '#1f5746', trim: '#e2b04a', drape: '#fbf3dd', drape2: '#efe2c2', legs: '#f4e9cc', leg2: '#e2b04a', specs: '#4a3550', bangle: '#e2b04a', lips: '#a8485a' };
  const ammaY = { ...amma, hair: '#2c2136', hi: '#574560', brow: '#2c2136', specs: null };
  const ammaM = { ...amma, hair: '#4d4358', hi: '#8f8a9c', brow: '#4d4358', specs: null };
  const meera = { skin: '#f0a06c', sh: '#c2624c', hair: '#2a1a2e', hi: '#54324f', blush: '#ee6c5a', cut: 'braid', wear: 'kurta', top: ['#e4572e', '#a8322f'], shade: '#962c32', trim: '#ffd9a0', legs: '#59324a', leg2: '#e79a6b', bangle: '#ffca55', lips: '#a3294b', bindi: '#8c1f3f' };
  const arun = { skin: '#d9895a', sh: '#a2533f', hair: '#231a2c', hi: '#473752', blush: '#cf6450', cut: 'short', beard: 'mous', wear: 'shirt', top: ['#4a7fd0', '#2c4f98'], shade: '#28498c', trim: '#bcd6ff', legs: '#3b3550', leg2: '#575070' };
  const boy = { ...arun, beard: null, cut: 'crop', top: ['#f2f4fa', '#c3cadc'], trim: '#7f93c4', legs: '#34508c' };
  const teen = { ...arun, beard: null, top: ['#8fd0b8', '#4f9a84'], shade: '#448674', trim: '#e6fff4' };
  const lamp = '#ffd27a';

  const plate = (x, y, k = 1) => at(x, y, k, e(0, 0, 104, 22, '#cfd6e6') + e(0, -5, 82, 15, '#fffdf2') + e(-14, -13, 44, 15, '#ffffff') + e(30, -9, 24, 9, '#c0491f'));
  const kitchen = (t, k = 0) => r(0, 0, 1080, 1920, grad('#bfe0c8', '#f2c98a')) + windowBox(400, 240, 280, 330, r(400, 240, 280, 330, grad('#d4f1ee', '#f3f1c2')) + palm(560, 420, .9, '#3f8f6b', 3 * Math.sin(t)), '#7a4a34', 1);

  // A same-shape thought: his back, walking out of the gate
  const fear = (x, y, k, a, t, side, gone = 0) => op(a, at(x, y, k, o(side * 120, 214, 17, '#fffdf2') + o(side * 88, 176, 27, '#fffdf2') + rep(9, i => o(Math.cos(i * .698) * 116, Math.sin(i * .698) * 86, 68, '#fffdf2')) + e(0, 0, 150, 116, '#fffdf2') +
    op(1 - .75 * gone, at(0, 20 - 10 * gone, .62 * (1 - .28 * gone), r(-62, -10, 124, 150, '#4a7fd0', 34) + r(-24, -36, 48, 40, '#a2533f', 12) + o(0, -70, 48, '#d9895a') + p('-50 -60Q-54 -128 0 -128T50 -60Q30 -34 0 -34T-50 -60Z', '#231a2c') + r(56, 40, 44, 66, '#7a4a34', 9)))));

  K.mount(DATA, (t, c, lip) => {
    // 1. One table, twenty years: the boy grows, the chair opposite never changes
    if (t < c.r_05.start - .3) {
      const s1 = 1.35, s2 = 2.75, i = t < s1 ? 0 : t < s2 ? 1 : 2, b = [0, s1, s2][i], f = S(t, b, b + .2);
      const M = [ammaY, ammaM, amma][i];
      return cam(mix(1.02, 1.1, S(t, 0, 4.6)), 540, 860, kitchen(t) + r(150, 300, 170, 216, '#6b4530', 8) + r(166, 316, 138, 184, '#ece4d2') + clip('<rect x="166" y="316" width="138" height="184"/>', bust(.8, 235, 392, .5, { ...arun, top: ['#fffaf0', '#d9d0b8'], shade: '#cfc6ae', trim: '#d9d0b8', skin: '#c9a184', sh: '#96745e' }, 'soft')) + rep(13, j => { const u = j / 12; return o(150 + u * 170, 306 + 206 * (1 - Math.abs(2 * u - 1) ** 5), 12, j % 2 ? '#ff9f1c' : '#ffd166'); }) +
        person(t, { look: M, x: 290, y: 760, k: 1.42, mood: i === 0 ? 'sad' : 'happy', gaze: .15 - i * .08, near: { x: [150, 158, 150][i], y: [236, 262, 284][i], pose: 'rest' }, heldNear: i === 0 ? p('18 0H74', '#dfe4f0', 8) + e(86, 0, 18, 9, '#fffdf2') : '' }) +
        (i === 0 ? kid(t, 790, 900, .98, boy, 'soft', { lookX: -.8 }) : person(t, { look: i === 1 ? teen : arun, x: 800, y: i === 1 ? 800 : 745, k: i === 1 ? 1.24 : 1.46, flip: 1, mood: 'happy', near: { x: 110, y: 290, pose: 'rest' } })) +
        r(0, 1180, 1080, 740, grad('#8c4a34', '#4f2530')) + r(0, 1172, 1080, 26, '#c07a55') + plate(370, 1172) + plate(760, 1172) + op(1 - f, r(0, 0, 1080, 1920, '#fff3d0'))) + low(.42, '#3a1a24');
    }
    // 2. Meera, small, inside a kitchen somebody else built
    if (t < c.k_10.start - .3) {
      const a = c.r_05.start, w = S(t, a + 2.4, a + 5.2), z = mix(1.75, 1, w), reach = S(t, a + .4, a + 1) * (1 - S(t, a + 1.5, a + 1.9));
      const jar = (x, y, h, c1, i) => r(x, y - h, 104, h, c1, 14) + r(x + 8, y - h - 18, 88, 24, '#5b3a34', 6) + r(x + 14, y - h * .62, 76, 38, '#fff3dc', 5) + r(x + 26, y - h * .62 + 15, [50, 40, 52, 36][i % 4], 8, '#8a6a5a', 3);
      const row = (y, off) => r(-40, y, 1160, 26, '#7a4a34') + rep(9, i => jar(-20 + i * 124, y, 130 + ((i * 37 + off) % 50), ['#d8553d', '#3f8f6b', '#e2b04a', '#7a5a8a', '#c98a5c'][(i + off) % 5], i + off));
      return cam(z, mix(520, 540, w), mix(1090, 860, w), r(-200, -200, 1500, 2400, grad('#e9c795', '#a86a4c')) + row(330, 0) + row(570, 2) + row(810, 3) + r(-40, 1210, 1160, 34, '#c07a55') + r(-40, 1244, 1160, 800, grad('#8c4a34', '#4f2530')) + at(150, 1210, 1.2, p('-110 -20H110Q100 -130 0 -136T-110 -20Z', '#8f9ab8') + r(-120, -26, 240, 28, '#6d7898', 10) + o(0, -142, 13, INK)) + at(880, 1210, 1.2, r(-90, -100, 180, 102, '#c0491f', 16) + r(-104, -112, 208, 20, '#e07a4a', 8)) +
        op(.34 * w, at(820, 500, 2.3, p('-93 100Q-96 -90 0 -96T93 90L190 700H-190Z', '#2a1030') + o(-88, -30, 50, '#2a1030'))) +
        person(t, { look: meera, x: 510, y: 950, k: .98, legs: 'stand', mood: 'worry', gaze: mix(-.45, .25, S(t, a + 1.4, a + 2)) - .5 * w, near: { x: 110, y: mix(300, 20, reach), pose: 'open' }, seed: 1 })) + low(.45, '#3a1a24');
    }
    // 3. The one person she knows here is leaving for work
    if (t < c.k_11.start - .4) {
      const a = c.k_10.start, go = S(t, a + 1.2, a + 4.6);
      return cam(mix(1, 1.07, go), 540, 860, r(0, 0, 1080, 1920, grad('#9a5a6a', '#e0956a')) + r(430, 260, 520, 1000, '#5b2f30') + clip('<rect x="454" y="284" width="472" height="976"/>', r(454, 284, 472, 976, grad('#bfe6ea', '#f7e2a4')) + p('454 900Q640 800 926 880V1260H454Z', '#7fae72') + palm(860, 600, 1.1, '#4f9a70', 3 * Math.sin(t)) + p('640 1260L700 900H740L860 1260Z', '#e8c79a') +
        at(mix(660, 716, go), mix(690, 830, go), mix(1, .34, go), g('', r(-92, 100, 184, 300, '#4a7fd0', 60) + r(-34, 60, 68, 70, '#a2533f', 20) + o(0, 0, 70, '#d9895a') + p('-74 14Q-80 -88 0 -88T74 14Q44 54 0 54T-74 14Z', '#231a2c') + r(-84, 380, 78, 330 + 14 * Math.sin(t * 8), '#3b3550', 14) + r(6, 380, 78, 330 - 14 * Math.sin(t * 8), '#3b3550', 14) + r(96, 270, 90, 120, '#7a4a34', 14) + p('88 150Q130 220 138 280', '#4a7fd0', 42)))) + r(0, 1260, 1080, 660, grad('#8c4a44', '#4f2538')) +
        person(t, { look: meera, x: 260, y: 740, k: 1.62, legs: 'stand', mood: go > .4 ? 'sad' : 'soft', gaze: 0, seed: 1, near: { x: mix(130, 60, S(t, a + 2.4, a + 3.4)), y: mix(110, 250, S(t, a + 2.4, a + 3.4)), pose: 'open', turn: -40 * (1 - go) } })) + low(.42, '#33142a');
    }
    // 4. Two rooms, one sentence
    if (t < c.t_04.start - .5) {
      const a = c.k_11.start, th = S(t, a + .9, a + 1.5), gone = S(t, a + 2.2, a + 4.2), H = 860;
      const box = (y, h, s) => clip(`<rect x="0" y="${y}" width="1080" height="${h}"/>`, s);
      return box(0, H, r(0, 0, 1080, H, grad('#2f5a5a', '#5f8f7a')) + stars(0, 0, 1080, 300, 14, '#fff1c9', t) + person(t, { look: amma, x: 280, y: 480, k: 1.36, mood: 'sad', gaze: -.1 + .3 * gone, near: { x: 26, y: 214, pose: 'rest' } }) + fear(720, 430, 1.12, th, t, -1, gone)) +
        box(H, 1920 - H, r(0, H, 1080, 1920 - H, grad('#7a3a56', '#c46a5a')) + person(t, { look: meera, x: 800, y: H + 200, k: 1.36, flip: 1, mood: 'sad', gaze: -.1 + .3 * gone, near: { x: 26, y: 214, pose: 'rest' }, seed: 1 }) + fear(350, H + 175, 1.12, th, t, 1, gone)) + r(0, 1500, 1080, 420, grad('#5b2a44', '#33182e')) + r(0, 1490, 1080, 24, '#8a4a5a') + r(0, H - 10, 1080, 20, '#fff3dc') + low(.42, '#22102a');
    }
    // 5. The wall between them goes; so does the idea of a villain
    if (t < c.e_04.start - .35) {
      const a = c.t_04.start, wall = 1 - S(t, a + 1.3, a + 2.5), turn = S(t, a + 2.9, a + 3.5), one = S(t, a + 3.4, a + 4.2);
      return r(0, 0, 1080, 1920, grad('#ffd9a0', '#d98a6a')) + glow(540, 640, 800, '#fff3c4', .7 * one) + r(0, 1330, 1080, 590, grad('#a5583f', '#5a2f3a')) + op(one, at(495, 420, 1.05, at(0, 0, 1, rep(9, i => o(Math.cos(i * .698) * 116, Math.sin(i * .698) * 86, 68, '#fffdf2')) + e(0, 0, 150, 116, '#fffdf2') + at(0, 6, .82, front(t, arun, 'happy'))))) +
        person(t, { look: amma, x: 270, y: 770, k: 1.46, legs: 'stand', flip: turn < .5 && wall > .5 ? 1 : 0, mood: one > .5 ? 'soft' : 'sad', gaze: one > .5 ? -.1 : .3, near: { x: 40, y: 322 } }) + person(t, { look: meera, x: 800, y: 775, k: 1.42, legs: 'stand', flip: turn < .5 && wall > .5 ? 0 : 1, mood: one > .5 ? 'soft' : 'sad', gaze: one > .5 ? -.1 : .3, seed: 1, near: { x: 40, y: 322 } }) +
        (wall > 0 ? r(505, 1920 - 1920 * wall, 70, 1920, grad('#8a5a5a', '#5f3a44')) + rep(12, i => 1920 - 1920 * wall + i * 160 > 1920 ? '' : r(505, 1920 - 1920 * wall + i * 160, 70, 8, '#4a2a36')) : '') + low(.42, '#3a1a24');
    }
    // 6. Sunday lunch, made by three
    const a = c.e_04.start, sun = a + 2.35, chop = Math.abs(Math.sin(t * 7)), stir = Math.sin(t * 3.4);
    if (t < sun) return cam(1.12, 540, 850, r(0, 0, 1080, 1920, grad('#6a4a86', '#d0806a')) + windowBox(400, 270, 280, 320, r(400, 270, 280, 320, grad('#232758', '#5a4f8f')) + moon(590, 370, 30) + stars(400, 270, 280, 200, 9, '#fff', t), '#5b2f30', 1) + r(60, 1130, 960, 220, '#6b2f48', 50) + person(t, { look: arun, x: 310, y: 740, k: 1.46, legs: 'sit', mood: 'soft', lip: lip(t) * .5, near: { x: 128, y: 246, pose: 'open' } }) + person(t, { look: meera, x: 760, y: 750, k: 1.44, flip: 1, legs: 'sit', mood: t > a + 1.3 ? 'happy' : 'listen', gaze: 0, seed: 1 })) + low(.42, '#2a1030');
    const vapor = rep(4, i => { const q = (t * .45 + i * .25) % 1; return op(.45 * Math.sin(q * Math.PI), p(`${500 + i * 30} ${K.n(1040 - q * 150)}q16 -26 0 -52`, '#fffaf0', 12)); });
    return cam(mix(1.08, 1, S(t, sun, sun + 2)), 540, 860, kitchen(t) + person(t, { look: arun, x: 520, y: 660, k: 1.36, mood: t > sun + 1.4 ? 'laugh' : 'happy', gaze: .1, near: { x: 60 + 20 * stir, y: 268, pose: 'fist' }, heldNear: p('0 -40L6 120', '#a8704a', 13) }) + vapor + person(t, { look: amma, x: 215, y: 760, k: 1.42, mood: t > sun + 1.6 ? 'laugh' : 'happy', near: { x: 118, y: 258 - 22 * hump(t, sun + .4, sun + 1.6), pose: 'rest' }, heldNear: p('14 0H70', '#dfe4f0', 8) + e(82, 0, 20, 10, '#e2b04a') }) + person(t, { look: meera, x: 845, y: 765, k: 1.4, flip: 1, mood: t > sun + 1.8 ? 'laugh' : 'happy', gaze: .15, seed: 1, near: { x: 96, y: 276 - 22 * chop, pose: 'fist' }, heldNear: p('10 6H84L74 30H10Z', '#dfe4f0') }) +
      r(0, 1200, 1080, 720, grad('#8c4a34', '#4f2530')) + r(0, 1190, 1080, 26, '#c07a55') + at(530, 1192, 1.25, r(-96, -92, 192, 92, '#4a4a66', 20) + r(-108, -100, 216, 18, '#6d6d8c', 8)) + r(660, 1176, 170, 18, '#c98a5c', 5) + rep(5, i => o(680 + i * 24, 1168, 11, i % 2 ? '#e4572e' : '#5f9a5a')) + plate(200, 1186, .9)) + low(.38, '#3a1a24');
  });
})();
