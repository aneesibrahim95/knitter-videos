// Mind Toolkit 01 short: Bindu, 46, gives her night worries an appointment.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, person, front, clock, palm, stars, moon, windowBox, cup, bulb, low, cam, hand, clamp } = K;
  const bindu = { skin: '#e79a68', sh: '#b4604a', hair: '#2b2138', hi: '#4b3d5c', streak: '#b9b2c6', blush: '#dd6f5b', cut: 'braid', wear: 'nightie', top: ['#8f7be0', '#5847a8'], shade: '#4c3d96', trim: '#f6d7ff', legs: '#6a58bd', leg2: '#cdb8ff', lips: '#a3294b', age: 1, bangle: '#ffca55', bindi: '#ad254c' };
  const day = { ...bindu, wear: 'kurta', top: ['#e8794f', '#b04a3d'], shade: '#9c4038', trim: '#ffe1a6', legs: '#7a3140', leg2: '#ffca78' };
  const lamp = '#ffd27a', paper = '#fbf3dc', pen = '#2d2a6e', green = '#14805a', red = '#d8344a';

  const note = (x, y, k, a, words, tint = paper) => at(x, y, k, rot(a, 0, 0, r(-112, -56, 230, 124, '#0b0a2a55', 8) + r(-116, -62, 232, 124, tint, 8) + text(0, 16, words, 44, INK, { max: 200 })));

  // Straight down on the bed: the phone frame becomes the bed
  function bed(t, { mood, lookX, lookY, light = 0, notes = '', lip = 0, tuck = 0 }) {
    const fan = t * 95;
    return r(0, 0, 1080, 1920, grad('#1a1846', '#0f0e30')) + rep(9, i => r(0, i * 214, 1080, 5, '#25225a')) +
      r(120, 250, 840, 1800, '#0a0924', 40) + r(140, 230, 800, 1800, grad('#5b63b8', '#3b3f8e'), 40) + r(140, 180, 800, 90, '#3a2350', 30) +
      r(230, 330, 620, 380, '#8890d6', 100) + r(246, 340, 588, 346, '#a4abea', 92) + p('330 420Q300 520 350 620M760 410Q790 520 730 630', '#8890d6', 9) +
      // braid, shoulders, then the sheet pulled to her chest
      rep(6, i => e(690 + i * 17 + 6 * Math.sin(i), 600 + i * 62, 40 - i * 3.5, 44, i % 2 ? bindu.hi : bindu.hair)) +
      p('270 1000Q280 800 450 760H630Q800 800 810 1000L830 1240H250Z', grad(...bindu.top)) + p('460 762Q540 850 620 762', bindu.trim, 12) + rep(12, i => o(300 + (i * 97) % 470, 850 + (i * 61) % 180, 9, bindu.trim)) +
      at(540, 560, 1.72, rot(tuck * -4 + 1.2 * Math.sin(t * .7), 0, 60, front(t, bindu, mood, { lookX, lookY, lip }))) +
      p(`110 ${n(1090 + 5 * Math.sin(t * 1.5))}Q330 1030 540 1068T970 1060V1960H110Z`, grad('#6f63c8', '#403a8c')) + p('110 1100Q330 1040 540 1078T970 1070', '#a99cf0', 22) + rep(5, i => p(`${200 + i * 160} 1200Q${170 + i * 170} 1500 ${230 + i * 150} 1920`, '#5d52b2', 8)) +
      rot(0, 0, 0, at(430, 1078, 1.5, hand(0, 0, 8, 'rest', bindu.skin, bindu.sh)) + flip(660, 1080, 1.5, hand(0, 0, 8, 'rest', bindu.skin, bindu.sh))) +
      op(.2, rot(fan, 540, 860, rep(3, i => rot(i * 120, 540, 860, p('540 860L430 1720Q540 1790 650 1720Z', '#05041c'))))) +
      op(light, glow(980, 420, 1100, lamp, .75)) + op(1 - light, r(0, 0, 1080, 1920, '#0a0a3a') .replace('/>', ' opacity=".16"/>')) + notes;
  }
  const n = v => Math.round(v * 10) / 10;

  // Bedside at night, side on
  const room = (t, who, extra = '') => r(0, 0, 1080, 1920, grad('#262259', '#4a3a7c')) + windowBox(120, 270, 330, 460, r(120, 270, 330, 460, grad('#141a4a', '#3f58a0')) + stars(120, 270, 330, 260, 12, '#fff1c9', t) + moon(340, 390, 40, '#fff1c9', '#1f2a62') + palm(210, 540, .85, '#10143a', 2 * Math.sin(t)), INK, 2) +
    r(0, 1480, 1080, 440, grad('#3a2d68', '#271d4e')) + r(-40, 1190, 760, 300, '#37306f', 40) + r(-40, 1150, 760, 120, '#7f8ade', 50) + r(-40, 900, 90, 560, '#1c1744', 30) +
    glow(800, 760, 760, lamp, .55) + r(690, 1090, 330, 34, '#8a5a3c', 10) + r(720, 1124, 270, 420, '#6d4530', 10) + r(745, 1160, 220, 130, '#80523a', 10) + o(855, 1225, 11, '#ffca55') +
    p('800 1090H900M850 1090V900', INK, 16) + p('760 910L800 760H900L940 910Z', lamp) + who + extra;

  const LINES = [['വീടിന്റെ ലോൺ', 470], ['അമ്മുവിന്റെ ഫീസ്', 730], ['ജോലി കോൺട്രാക്ട്', 990]];
  // Her notebook, seen over her shoulder
  function page(t, { wrote, step1 = 0, step2 = 0, ring = 0, when = 0, nib }) {
    return r(0, 0, 1080, 1920, grad('#5b3527', '#2f1a22')) + glow(860, 240, 1100, lamp, .6) + rep(6, i => p(`0 ${200 + i * 330}Q540 ${180 + i * 330} 1080 ${215 + i * 330}`, '#4a2a22', 6)) +
      rot(-1.5, 540, 900, r(92, 232, 830, 1500, '#00000044', 22) + r(76, 214, 830, 1500, paper, 22) + rep(14, i => r(110, 388 + i * 86, 762, 3, '#d9cfae')) + r(168, 214, 4, 1500, '#f0a9a0') + rep(11, i => o(130 + i * 72, 244, 11, '#3a2230')) +
        LINES.map(([s, y], i) => {
          const a = clamp(wrote * 3 - i); if (!a) return '';
          const w = K.width(s, 56);
          return clip(`<rect x="190" y="${y - 90}" width="${n((w + 30) * a)}" height="140"/>`, text(200, y, s, 56, pen, { anchor: 'start' }));
        }).join('') +
        [[step1, 'നാളെ ബാങ്കിൽ വിളിക്കാം', 560], [step2, 'ഞായറാഴ്ച സംസാരിക്കാം', 820]].map(([a, s, y]) => a ? clip(`<rect x="190" y="${y - 70}" width="${n(720 * a)}" height="110"/>`, p(`206 ${y - 18}l16 18l30 -38`, green, 9) + text(268, y, s, 46, green, { anchor: 'start', max: 590 })) : '').join('') +
        (ring ? `<path d="M740 905Q420 860 186 930Q130 990 200 1040Q420 1085 760 1040Q880 980 730 898" fill="none" stroke="${red}" stroke-width="11" stroke-linecap="round" pathLength="100" stroke-dasharray="${n(ring * 100)} 200"/>` : '') +
        op(when, text(272, 1110, 'നാളെ 6:00', 52, red, { anchor: 'start' }))) +
      (nib ? at(nib[0] + 10, nib[1] + 10, 2.5, p('44 60L240 260', bindu.skin, 74) + p('150 176L300 330', bindu.top[0], 100) + rot(-6, 0, 0, p('0 0L52 -74', '#ffca55', 10) + p('0 0L7 -10', INK, 9)) + r(6, -22, 66, 62, bindu.skin, 26) + p('30 -26L10 -10M34 -8L14 2', bindu.skin, 17) + p('40 6q14 2 22 14', bindu.sh, 4)) : '');
  }

  K.mount(DATA, (t, c, lip) => {
    // 1. Lights off
    if (t < c.t_01.start - .15) {
      const off = 1 - S(t, .55, .75), b = c.h_02.start, dart = Math.sin(t * 2.6);
      const list = [['ലോൺ', 250, 330, -9, b + 1.75], ['ഫീസ്', 790, 380, 8, b + 2.15], ['ആരോഗ്യം', 262, 760, 7, b + 2.6], ['നാളെ?', 800, 800, -8, b + 3.4], ['ജോലി?', 520, 268, 3, b + 3.8]];
      return bed(t, { mood: t < .8 ? 'soft' : 'worry', light: off, lookX: t < b + 1.6 ? .2 * dart : dart, lookY: t < b + 1.6 ? -.3 : .5 * Math.cos(t * 2.1),
        notes: list.map(([s, x, y, a, z], i) => { const k = S(t, z, z + .5); return op(k, note(mix(540 + (x - 540) * 2.2, x, k), mix(y - 300, y, k) + 9 * Math.sin(t * 1.8 + i * 2), 1.08, a + 2 * Math.sin(t + i), s)); }).join('') }) + low(.42, '#07062a');
    }
    // 2. A time that belongs to the worry
    if (t < c.t_07.start - .15) {
      const a = c.t_01.start, on = S(t, a + .1, a + .4), idea = S(t, a + 3.4, a + 4), pull = S(t, a + 4.4, a + 6);
      const slips = rep(4, i => { const x = [140, 420, 640, 900][i], y = [480, 420, 540, 420][i]; return op(1 - S(t, a + 4.9 + i * .22, a + 5.6 + i * .22), note(mix(x, 830, S(t, a + 4.5 + i * .22, a + 5.5 + i * .22)), mix(y, 430, S(t, a + 4.5 + i * .22, a + 5.5 + i * .22)) + 8 * Math.sin(t * 2 + i), 1 - .7 * S(t, a + 4.6 + i * .22, a + 5.6 + i * .22), 6 * Math.sin(t + i), ['ലോൺ', 'ഫീസ്', 'ജോലി?', 'ആരോഗ്യം'][i])); });
      return room(t, person(t, { look: bindu, x: 360, y: 800, k: 1.62, legs: 'sit', mood: idea > .5 ? 'soft' : 'tired', gaze: idea > .5 ? -.35 : .2 + .2 * (1 - on), near: { x: mix(40, 74, idea), y: mix(322, 300, idea), pose: 'rest' } }) + op(.6 * (1 - on), r(0, 0, 1080, 1920, '#0a0a3a'))) +
        op(S(t, a + 3.3, a + 3.8), glow(800, 440, 320, lamp, .5) + clock(800, 440, 1.32, 6, mix(0, 15, pull)) + (pull ? op(.55, p(`800 440V${440 - 104}A104 104 0 0 1 ${n(800 + 104 * Math.sin(pull * Math.PI / 2))} ${n(440 - 104 * Math.cos(pull * Math.PI / 2))}Z`, '#ff8a5c')) : '')) + (t < a + 4.3 ? op(S(t, a, a + .4) , slips) : slips) + chip(495, 262, 'വറി ടൈം', { size: 60, a: S(t, a + 3.4, a + 3.8) * (1 - S(t, a + 7.2, a + 7.6)), bar: '#ff8a5c' }) + low(.34, '#120d3c');
    }
    // 3. Write it down
    if (t < c.t_09.start - .15) {
      const a = c.t_07.start;
      if (t < a + 1.35) return cam(1.12, 480, 900, room(t, person(t, { look: bindu, x: 400, y: 800, k: 1.62, legs: 'sit', mood: 'listen', gaze: .8, lean: 5, far: { x: 60, y: 330, pose: 'rest' }, near: { x: 92 + 8 * Math.sin(t * 9), y: 292 + 4 * Math.sin(t * 17), pose: 'write' }, lap: at(96, 330, 1, rot(-7, 0, 0, r(-80, -14, 170, 30, '#e5d7ae', 5) + r(-80, -20, 170, 12, paper, 4))) }))) + chip(255, 290, '1 · എഴുതുക', { size: 46, bar: '#ffca55' }) + low(.34, '#120d3c');
      const w = clamp((t - a - 1.5) / 3.2), i = Math.min(2, Math.floor(w * 3)), f = clamp(w * 3 - i);
      return page(t, { wrote: w, nib: [200 + (K.width(LINES[i][0], 56)) * f, LINES[i][1] - 6 + 9 * Math.sin(t * 26)] }) + low(.3, '#1d0f16');
    }
    // 4. One question for each worry
    if (t < c.t_10.start - .15) {
      const a = c.t_09.start, look = t < a + 2.6 ? .75 : -.25;
      return cam(1.2, 470, 900, room(t, person(t, { look: bindu, x: 400, y: 800, k: 1.62, legs: 'sit', mood: t < a + 2.6 ? 'worry' : 'listen', gaze: look, tilt: t > a + 2.6 ? -4 : 0, lip: t > a + 2.7 && t < c.t_09.end ? lip(t) * .7 : 0, far: { x: 60, y: 330, pose: 'rest' }, near: { x: 62, y: mix(300, 112, S(t, a + 2.2, a + 2.9)), pose: 'write', turn: -30 }, lap: at(96, 330, 1, rot(-7, 0, 0, r(-80, -14, 170, 30, '#e5d7ae', 5) + r(-80, -20, 170, 12, paper, 4))) }))) + chip(495, 262, '2 · നാളെ ചെയ്യാൻ പറ്റുമോ?', { size: 46, bar: '#54edcf' }) + low(.34, '#120d3c');
    }
    if (t < c.t_11.start - .15) {
      const a = c.t_10.start, s1 = clamp((t - a - .5) / 1.3), s2 = clamp((t - a - 2.1) / 1.2), ring = S(t, a + 4, a + 5.4), when = S(t, a + 5.9, a + 6.3);
      const th = ring * 2 * Math.PI;
      const nib = t < a + 2 ? [268 + 560 * s1, 550 + 8 * Math.sin(t * 26)] : t < a + 3.5 ? [268 + 560 * s2, 812 + 8 * Math.sin(t * 26)] : [460 + 300 * Math.sin(th + .9), 985 - 80 * Math.cos(th + .9) + 20];
      return page(t, { wrote: 1, step1: s1, step2: s2, ring, when, nib }) + low(.3, '#1d0f16');
    }
    // 5. Tomorrow, six o'clock, fifteen minutes
    if (t < c.t_12.start - .15) {
      const a = c.t_11.start, done = S(t, a + 5.7, a + 6.3);
      return r(0, 0, 1080, 1920, grad('#ff9d6b', '#ffe0a0')) + glow(300, 760, 620, '#fff6cf', .8) + o(300, 800, 105, '#fff1b8') + p('0 960Q260 850 560 950T1080 900V1400H0Z', '#c96f62') + p('0 1050Q340 960 640 1040T1080 1000V1400H0Z', '#a65463') + palm(900, 560, 1.6, '#7c3a52', 3 * Math.sin(t)) + palm(130, 720, 1.05, '#8f4759', 3 * Math.sin(t + 1)) +
        p('0 0H1080V150L540 70L0 150Z', '#6b2e3c') + rep(14, i => r(i * 80, 104, 68, 64, i % 2 ? '#b0503f' : '#c25d47', 18)) + r(0, 1360, 1080, 560, grad('#b85d47', '#7a3a3c')) + r(0, 1360, 1080, 14, '#ffc58a') + rep(3, i => p(`0 ${1500 + i * 130}H1080`, '#9a4a3f', 4)) +
        r(690, 1180, 290, 30, '#6d4530', 10) + r(720, 1210, 24, 330, '#5a3726') + r(926, 1210, 24, 330, '#5a3726') + cup(770, 1180, 1.5, '#fffdf2', t) +
        clock(770, 420, 1.35, 6, mix(0, 15, S(t, a + 2.4, a + 5.4)), { rim: '#6b2e3c' }) + op(.5, p(`770 420V314A106 106 0 0 1 ${n(770 + 106 * Math.sin(S(t, a + 2.4, a + 5.4) * Math.PI / 2))} ${n(420 - 106 * Math.cos(S(t, a + 2.4, a + 5.4) * Math.PI / 2))}Z`, '#ff5b4a')) +
        r(120, 1290, 480, 90, '#6b2e3c', 30) + person(t, { look: day, x: 380, y: 800, k: 1.62, legs: 'sit', mood: done > .5 ? 'happy' : t < a + 3 ? 'listen' : 'worry', gaze: mix(.7, 0, done), far: { x: mix(150, 90, done), y: mix(226, 326, done), pose: 'rest' }, farFront: 1, near: { x: mix(96, 70, done), y: mix(258, 322, done), pose: 'rest' }, heldNear: rot(-6, 0, 0, at(20, -16, 1 , r(-56, -70 + 60 * done, 118, 126 - 90 * done, paper, 5) + op(1 - done, rep(4, i => r(-42, -52 + i * 24, 86 - i * 12, 7, i === 2 ? red : '#8d88b8', 3))))) }) +
        chip(255, 290, '3 · സമയം', { size: 46, bar: '#ff5b4a' }) + op(S(t, a + 2.2, a + 2.6), text(690, 636, '6:00 · 15 മിനിറ്റ്', 50, '#6b2e3c', { stroke: '#ffe9c2', sw: 14 })) + low(.3, '#5a1f2c');
    }
    // 6. Same bed, a different night
    const a = c.t_12.start, off = S(t, a + 2.6, a + 4.2), calm = S(t, c.t_12.end - 1.2, c.t_12.end + .2);
    return bed(t, { mood: calm > .75 ? 'closed' : t < a + 2.2 ? 'worry' : 'soft', light: 0, lookX: mix(-.9, .5, off) * (1 - calm), lookY: -.4 * (1 - off), lip: t > a + 3 && t < c.t_12.end ? lip(t) * .5 : 0, tuck: calm,
      notes: op(S(t, a + .2, a + .7) * (1 - S(t, a + 3.9, a + 4.4)), note(mix(262, 850, off), mix(400, 330, off) + 9 * Math.sin(t * 1.8), mix(1.2, .5, off), -8 + 14 * off, 'ജോലി?')) + at(846, 330, 1, rot(8, 0, 0, r(-70, -90, 150, 200, '#0b0a2a66', 10) + r(-78, -98, 150, 200, '#7a3140', 10) + r(-66, -98, 6, 200, '#5b2130') + text(6, 20, '6:00', 42, '#ffe1a6'))) }) + low(.42, '#07062a');
  });
})();
