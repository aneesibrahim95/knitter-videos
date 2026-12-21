// Series 02 short: the towel is not the problem. Arjun, Divya, one bad email and a very loud inner alarm.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, door, clock, stars, moon, windowBox, bulb, low, cam, clamp, cup } = K;
  const arjun = { skin: '#c97f55', sh: '#8f4b3b', hair: '#1b1926', hi: '#403c58', blush: '#bd5c46', cut: 'curly', beard: 'full', wear: 'shirt', top: ['#f2efe6', '#bdb9c9'], shade: '#9a97ad', trim: '#ffffff', legs: '#2f3557', leg2: '#4c5482', sleeve: 'long' };
  const divya = { skin: '#f0a878', sh: '#c0664f', hair: '#2a1822', hi: '#5a3244', blush: '#ee7263', cut: 'braid', wear: 'tee', top: ['#7fcf9a', '#3f8f74'], shade: '#377f69', trim: '#eafff2', legs: '#4a3f7a', leg2: '#7468ac', lips: '#a3294b' };
  const boss = { skin: '#d9975f', sh: '#a25f43', hair: '#6d6880', hi: '#a19cb5', brow: '#57526a', cut: 'short', beard: 'mous', wear: 'shirt', top: ['#6b3f5e', '#43264a'], shade: '#3c2243', trim: '#e9c9dd', specs: '#241a30', legs: '#241a30', leg2: '#43264a' };
  const red = '#ff4d4d', amber = '#ffb13b';

  // The alarm he carries in his chest
  const alarm = (x, y, k, t, a) => at(x, y, k, a > .05 ? glow(0, 0, 130, red, .75 * a * (.6 + .4 * Math.sin(t * 16))) + rep(2, i => { const q = (t * 1.6 + i / 2) % 1; return op(a * (1 - q), `<circle r="${(40 + q * 70).toFixed(1)}" fill="none" stroke="${red}" stroke-width="7"/>`); }) + rot(a * 9 * Math.sin(t * 40), 0, 0, o(0, 0, 38, '#fffdf2') + o(0, 0, 27, '#e4dfef') + o(0, 0, 12, red) + rep(6, i => rot(i * 60, 0, 0, r(-2, -24, 4, 8, '#8d88a8', 2)))) : o(0, 0, 38, '#fffdf2') + o(0, 0, 27, '#e4dfef') + o(0, 0, 10, '#6fcf8f'));
  // A Kerala thorthu dropped over the edge of the bed, still dripping
  const towel = (x, y, k, t) => at(x, y, k, p('-190 -70Q-60 -104 60 -78T214 -66L236 40Q244 150 226 236Q120 262 20 240T-196 250Q-222 150 -206 40Z', '#fff4dc') + p('-190 -70Q-60 -104 60 -78T214 -66L236 40Q120 66 20 44T-206 40Z', '#ffe7bd') + p('-150 -78L-164 246M178 -74L192 240', '#d8344a', 20) + p('-122 -82L-134 247M152 -76L164 244', '#1f8f6a', 7) + p('-206 42Q-80 24 20 46T236 42M-212 130Q-90 116 20 136T240 130M-206 205Q-90 190 20 210T232 200', '#e2b98a', 5) + p('-60 -88Q-40 60 -70 244M60 -78Q90 80 66 242', '#e2c79c', 7) +
    rep(15, i => p(`${-186 + i * 29} ${247 + 4 * Math.sin(i * 2)}v22`, '#fff4dc', 6)) + op(.35, e(20, 150, 150, 66, '#6fa8d8')) + rep(5, i => { const q = (t * .8 + i * .23) % 1; return op(1 - q, p(`${-150 + i * 78} ${270 + q * 130}q-11 18 0 25q12 -7 0 -25`, '#bfeefa')); }));
  const bedroom = (t, who = '', tw = 1) => r(0, 0, 1080, 1920, grad('#3d3a78', '#8a5f9c')) + windowBox(640, 270, 280, 350, r(640, 270, 280, 350, grad('#171c4e', '#5a62a8')) + stars(640, 270, 280, 260, 12, '#fff', t) + rep(5, i => r(640 + i * 60, 470 + (i * 67) % 80, 52, 200, '#262c66') + rep(3, j => r(652 + i * 60, 490 + (i * 67) % 80 + j * 36, 12, 16, '#ffd98f'))), '#241f52', 1) + glow(160, 640, 520, '#ffcf87', .5) + who +
    r(-40, 1010, 1160, 120, '#5b3f7c', 50) + p('-140 1090H1220V2100H-140Z', grad('#7f78cf', '#3f3a86')) + p('-140 1090H1220V1150Q900 1180 540 1150T-140 1160Z', '#a39ce6') + rep(6, i => p(`${20 + i * 200} 1180Q${-10 + i * 205} 1500 ${30 + i * 195} 2000`, '#6c65bd', 9)) + (tw ? towel(700, 1110, .9, t) : '');
  const traffic = (t) => r(0, 0, 1080, 1920, grad('#1c1f4a', '#4a3560')) + r(0, 420, 1080, 1500, '#262a4a') + rep(6, i => r(60 + i * 180, [180, 110, 210, 90, 160, 200][i], 150, 330, i % 2 ? '#1a1d44' : '#20244f') + rep(6, j => K.rnd(i * 7 + j) > .4 ? r(80 + i * 180 + (j % 3) * 40, [180, 110, 210, 90, 160, 200][i] + 30 + Math.floor(j / 3) * 60, 18, 26, '#ffd98f') : '')) +
    [[250, 520, .62], [560, 500, .62], [860, 530, .62], [120, 700, .82], [860, 690, .82]].map(([x, y, k], i) => at(x, y + 5 * Math.sin(t * 2 + i), k, r(-150, -40, 300, 130, ['#c94f5a', '#5a8fc9', '#d9a441', '#6f7f9f', '#8a5fa8'][i], 34) + p('-110 -36L-80 -120H80L110 -36Z', '#8fb0d0') + r(-140, 10, 62, 34, red, 10) + r(78, 10, 62, 34, red, 10) + glow(-110, 26, 120, red, .7) + glow(110, 26, 120, red, .7) + r(-120, 84, 56, 40, INK, 10) + r(64, 84, 56, 40, INK, 10))).join('');

  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    // 1. The towel, and the face that finds it
    if (t < c.s_03.start - .15) {
      const see = S(t, .5, 1.1), boil = S(t, 2.6, 3.6);
      return cam(mix(1.05, 1.2, S(t, 0, 4.5)), 520, mix(900, 920, S(t, 0, 4.5)), bedroom(t, person(t, { look: arjun, x: 330, y: 640, k: 1.62, mood: boil > .3 ? 'angry' : 'defend', gaze: .8 * see, near: { x: 40, y: 326, pose: boil > .5 ? 'fist' : 'rest' }, lean: 3 * see }) + (boil > .1 ? op(boil, alarm(322, 930, 1.1, t, boil)) : ''))) + low(.4, '#1a143c');
    }
    // 2. It began at noon, in front of everyone
    if (t < c.s_04.start - .15) {
      const a = c.s_03.start, b = a + 3.05;
      if (t < b) { const pop = S(t, a + .9, a + 1.3); return r(0, 0, 1080, 1920, grad('#cfe0ee', '#93aecb')) + rep(4, i => r(80 + i * 240, 250, 200, 330, '#e9f3fb', 8)) + o(720, 380, 46, '#fffbe0') + person(t, { look: arjun, x: 330, y: 660, k: 1.72, mood: pop > .5 ? 'shock' : 'listen', gaze: .35, near: { x: 130, y: 300, pose: 'rest' } }) + (pop > .5 ? alarm(318, 965, 1, t, .35) : '') + r(0, 1180, 1080, 740, grad('#6d7ba0', '#333c62')) + r(0, 1180, 1080, 18, '#f2f7ff') + p('620 1180L680 900H1010L950 1180Z', '#262c4c') + r(560, 1168, 400, 22, '#3a4268', 8) + chip(255, 250, 'ഉച്ചയ്ക്ക്', { size: 44, bar: amber, bg: '#262c4c' }) + op(pop, at(690, 760, .6 + .4 * pop, r(-190, -120, 400, 210, '#fffdf2', 22) + p('-190 -98L10 26L210 -98', '#d5cfe4', 9) + o(204, -114, 40, red) + text(204, -96, '!', 56, '#fff') + text(10, 66, 'റിപ്പോർട്ട്', 44, red))) + low(.4, '#1c2444'); }
      return r(0, 0, 1080, 1920, grad('#b9cbe0', '#7389ad')) + rep(4, i => r(80 + i * 240, 220, 200, 260, '#e1ecf7', 8)) + rep(3, i => person(t, { look: clean([1, 3, 5][i]), x: [110, 520, 960][i], y: 550, k: .88, flip: i > 1 ? 1 : 0, mood: i % 2 ? 'worry' : 'shock', gaze: .35, seed: i })) + r(0, 830, 1080, 60, '#5a688f') +
        person(t, { look: boss, x: 270, y: 760, k: 1.62, mood: 'angry', lip: .3 + .6 * Math.abs(Math.sin(t * 9)), near: { x: 142, y: 186 + 14 * Math.sin(t * 9), pose: 'point' }, lean: 3 }) + person(t, { look: arjun, x: 800, y: 800, k: 1.6, flip: 1, mood: 'hurt', gaze: .7, near: { x: 10, y: 330, pose: 'fist' } }) + alarm(812, 1080, 1, t, .6) + low(.42, '#1c2444');
    }
    // 3. An hour of brake lights, then the bedroom
    if (t < c.s_05.start - .15) {
      const a = c.s_04.start, b = a + 3.55;
      if (t < b) return traffic(t) + at(495, 1000, 1, r(-520, -90, 1040, 900, '#12142e', 120) + r(-430, -330, 860, 560, '#8fb0d022', 90) + p('-500 60L-380 -300H380L500 60', '#12142e', 34)) + person(t, { look: arjun, x: 470, y: 840, k: 1.5, mood: 'tired', gaze: .15, near: { x: 120, y: 236, pose: 'fist' }, far: { x: 170, y: 246, pose: 'fist' } }) + `<path d="M430 1330A230 190 0 0 1 880 1330" fill="none" stroke="#3a3f6a" stroke-width="42"/>` + alarm(462, 1130, 1, t, .75) + low(.45, '#0c0e26');
      const s = S(t, b + .6, b + 1);
      return cam(1.06, 520, 880, bedroom(t, person(t, { look: arjun, x: 320, y: 640, k: 1.62, mood: s > .5 ? 'angry' : 'tired', gaze: .8 * s, near: { x: 30, y: 330, pose: s > .5 ? 'fist' : 'rest' } }) + alarm(312, 935, 1.05, t, mix(.75, 1, s)))) + low(.4, '#1a143c');
    }
    // 4. The whole flat hears it
    if (t < c.e_01.start - .3) {
      const a = c.s_05.start, w = a + 3.5;
      if (t < w) { const jolt = 5 * Math.sin(t * 40) * hump(t, a, a + 3.2); return r(0, 0, 1080, 1920, grad('#5a1f3c', '#d9503f')) + rep(4, i => { const q = (t * .9 + i / 4) % 1; return op(.35 * (1 - q), `<circle cx="430" cy="800" r="${(180 + q * 800).toFixed(0)}" fill="none" stroke="#ffd0a0" stroke-width="26"/>`); }) + person(t, { look: divya, x: 860, y: 860, k: 1.5, flip: 1, mood: 'shock', gaze: 0, lean: -5, seed: 1 }) + person(t, { look: arjun, x: 350 + jolt, y: 740, k: 2.2, mood: 'angry', lip: Math.max(.15, lip(t)), near: { x: 130, y: 150, pose: 'open', turn: -20 }, noBlink: 1, lean: 3 }) + alarm(338 + jolt, 1130, 1.3, t, 1) + low(.45, '#2c0a1c'); }
      return r(0, 0, 1080, 1920, grad('#141840', '#4a3a78')) + stars(0, 0, 1080, 400, 40, '#fff', t) + r(150, 330, 700, 1700, '#6a5fa0', 10) + r(130, 300, 740, 44, '#3a2f66', 8) + rep(5, j => rep(3, i => { const me = j === 2 && i === 1, x = 200 + i * 215, y = 400 + j * 200, lit = S(t, w + .3 + .12 * (Math.abs(j - 2) + Math.abs(i - 1)), w + .6 + .12 * (Math.abs(j - 2) + Math.abs(i - 1))); return r(x, y, 170, 140, '#2a2356', 6) + r(x + 10, y + 10, 150, 120, me ? '#ff8f6b' : '#1c1840', 3) + (me ? '' : op(lit, r(x + 10, y + 10, 150, 120, '#ffd98f', 3) + at(x + 85, y + 100, .5, o(0, -20, 46, '#3a2f66') + r(-60, 24, 120, 60, '#3a2f66', 30)))) + r(x - 10, y + 142, 190, 12, '#3a2f66', 4); })) + rep(3, i => { const q = (t * .8 + i / 3) % 1; return op(1 - q, `<circle cx="500" cy="870" r="${(70 + q * 460).toFixed(0)}" fill="none" stroke="${red}" stroke-width="16"/>`); }) + low(.5, '#0e1030');
    }
    // 5. Another bad day
    if (t < c.e_03.start - .15) {
      const a = c.e_01.start, d = S(t, a + .5, a + 1.3);
      return traffic(t) + at(495, 1000, 1, r(-520, -90, 1040, 900, '#12142e', 120) + p('-500 60L-380 -300H380L500 60', '#12142e', 34)) + person(t, { look: { ...arjun, top: ['#f0c46b', '#c48a3a'], shade: '#a8742e' }, x: 470, y: 840, k: 1.5, mood: 'tired', gaze: .25, near: { x: 120, y: 236, pose: 'fist' }, far: { x: 170, y: 246, pose: 'fist' } }) + `<path d="M430 1330A230 190 0 0 1 880 1330" fill="none" stroke="#3a3f6a" stroke-width="42"/>` + alarm(462, 1130, 1, t, .6) + chip(495, 262, 'മറ്റൊരു മോശം ദിവസം', { size: 48, bar: amber, a: d }) + low(.45, '#0c0e26');
    }
    const arjun2 = { ...arjun, top: ['#f0c46b', '#c48a3a'], shade: '#a8742e', trim: '#fff0cf' };
    // 6. Same towel. This time he waits one breath and looks back along the day
    if (t < c.e_04.start - .15) {
      const a = c.e_03.start, stop = S(t, a + 2.3, a + 3), trace = clamp((t - a - 4.4) / 1.8), calm = S(t, a + 6, a + 7);
      return bedroom(t, person(t, { look: arjun2, x: 330, y: 650, k: 1.62, mood: stop > .5 ? (calm > .3 ? 'regret' : 'closed') : 'angry', gaze: .8 * (1 - stop) - .2 * trace, near: { x: mix(30, 60, stop), y: mix(330, 214, stop), pose: stop > .3 ? 'open' : 'fist', turn: -30 * stop } }) + (stop < .6 ? alarm(322, 940, 1.1, t, 1 - stop) : '')) +
        op(S(t, a + 4.3, a + 4.6), `<path d="M700 1020C820 900 600 760 690 560" fill="none" stroke="${amber}" stroke-width="13" stroke-linecap="round" pathLength="100" stroke-dasharray="${(trace * 100).toFixed(1)} 200"/>`) + op(S(t, a + 5.7, a + 6.1), at(700, 440, 1, r(-150, -110, 310, 210, '#fffdf2', 22) + p('-150 -90L5 14L160 -90', '#d5cfe4', 8) + o(154, -104, 34, red) + text(154, -88, '!', 48, '#fff') + text(5, 66, 'ഓഫീസ്', 48, red))) + low(.4, '#1a143c');
    }
    // 7. Two sentences and a question
    if (t < c.e_05.start - .2) {
      const a = c.e_04.start, say = a + 1.3, hers = S(t, a + 3.6, a + 4.2);
      return cam(1.08, 520, 870, bedroom(t, person(t, { look: divya, x: 775, y: 690, k: 1.55, flip: 1, mood: hers > .5 ? 'soft' : t > say + .8 ? 'listen' : 'worry', gaze: .05, seed: 1 }) + person(t, { look: arjun2, x: 300, y: 650, k: 1.62, mood: 'sorry', gaze: .08, lip: t > say && on('e_04') ? lip(t) : 0, near: { x: mix(62, 124, hers), y: mix(206, 240, hers), pose: 'open', turn: mix(-46, -6, hers) } }) + alarm(292, 1010, .001, t, 0), 0) + towel(560, 1130, .72, t)) + low(.4, '#1a143c');
    }
    // 8. Tea, laughter, and the towel exactly where it was
    const a = c.e_05.start, pan = S(t, a + 4.2, a + 5.4), haha = t > a + 2.3;
    const kitchen = r(-1300, 0, 2400, 1920, grad('#f0a66b', '#a5507a')) + glow(500, 420, 760, '#ffe7bd', .7) + bulb(500, 0, 300, '#ffe7bd', .4) + person(t, { look: arjun2, x: 280, y: 700, k: 1.6, mood: haha ? 'laugh' : 'happy', tilt: haha ? 3 * Math.sin(t * 11) : 0, lip: haha ? 0 : .3 + .3 * Math.sin(t * 10), near: { x: haha ? 60 : 120, y: haha ? 300 : 210, pose: haha ? 'rest' : 'open' } }) + person(t, { look: divya, x: 770, y: 720, k: 1.55, flip: 1, mood: haha ? 'laugh' : 'happy', tilt: haha ? 3 * Math.sin(t * 12 + 1) : 0, seed: 1 }) + r(0, 1190, 1100, 740, grad('#7a3a5a', '#3c1c40')) + r(0, 1190, 1100, 20, '#ffcf9f') + cup(450, 1196, 1.6, '#fffdf2', t) + cup(620, 1196, 1.6, '#7fcf9a', t + .5);
    return g(`translate(${(-1080 * pan).toFixed(1)} 0)`, kitchen + g('translate(1080 0)', clip('<rect width="1080" height="1920"/>', cam(1.15, 580, 960, bedroom(t))))) + low(.4, '#1f1030');
  });
  function clean(i) { return [null, { ...divya, top: ['#d98f6b', '#a55f4a'] }, { ...boss, specs: null, hair: '#231a2c', hi: '#473752', brow: null, top: ['#5a8fc9', '#3a669a'], shade: '#345c8c' }, { ...divya, cut: 'bun', top: ['#8a7bd0', '#5a4a9c'] }, { ...boss, specs: null, cut: 'crop', hair: '#1f1b28', hi: '#433d55', brow: null, top: ['#6fae8f', '#3f7a64'], shade: '#3a6f5c' }, { ...divya, cut: 'long', top: ['#e0a94b', '#a87428'] }][i]; }
})();
