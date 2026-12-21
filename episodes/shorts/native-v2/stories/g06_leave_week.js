// General 06 short: the second week of leave. Three questions asked with care, heard as seven years marked wrong.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, person, kid, clock, palm, windowBox, cup, bulb, low, cam, sofa, phone, clamp } = K;
  const sajna = { skin: '#f7a673', sh: '#c9614f', hair: '#2a1b33', hi: '#4a2f55', blush: '#f0705c', cut: 'thattam', scarf: ['#e86f5a', '#b5443f'], wear: 'kurta', top: ['#5a6fc0', '#36468c'], shade: '#33427f', trim: '#ffe0a0', legs: '#2f3d78', leg2: '#ffe0a0', sleeve: 'long', lips: '#a3294b' };
  const faisal = { skin: '#d98a5b', sh: '#a4553f', hair: '#1d1a2c', hi: '#3c3757', blush: '#cf6450', cut: 'short', beard: 'stubble', wear: 'shirt', top: ['#f3efe2', '#c9c3ae'], shade: '#b3ab92', trim: '#ffffff', legs: '#5a4a6b', leg2: '#7a688c' };
  const son = { skin: '#e09562', sh: '#ad5b46', hair: '#231a2e', hi: '#483a55', blush: '#e0705a', cut: 'crop', top: ['#ffb84a', '#dc8330'], trim: '#fff0c8', legs: '#3a4a86' };
  const lamp = '#ffd27a';

  const hall = (t, warm = 1) => r(0, 0, 1080, 1920, grad(warm ? '#bfe3d2' : '#a9b9c4', warm ? '#f6d79a' : '#c9a98f')) + windowBox(90, 280, 260, 380, r(90, 280, 260, 380, grad('#c9f0ee', '#f0f3bf')) + palm(230, 470, .9, '#3f8f6b', 3 * Math.sin(t)), '#8c5a3c', 1) + r(0, 1300, 1080, 620, grad('#b5694a', '#6b3438')) + r(0, 1300, 1080, 16, '#ffe0b0') + rep(4, i => p(`0 ${1420 + i * 130}H1080`, 'rgba(70,25,35,.25)', 4));
  const trunk = (x, y, k, open = 1, fun = 1) => at(x, y, k, (open ? p('-190 -40L-170 -250Q0 -268 170 -250L190 -40Z', '#3f4f86') + p('-166 -52L-150 -228Q0 -244 150 -228L166 -52Z', '#6f83c4') : '') + r(-200, -50, 400, 170, '#33416f', 24) + r(-200, -50, 400, 20, '#5a6eae', 8) + r(-150, 110, 40, 24, INK, 8) + r(110, 110, 40, 24, INK, 8) +
    (fun ? r(-140, -104, 100, 62, '#e4572e', 6) + r(-94, -104, 12, 62, '#ffe0a0') + r(-20, -124, 78, 80, '#2f9e8f', 6) + r(14, -124, 11, 80, '#ffe0a0') + r(76, -96, 74, 54, '#ffca55', 6) : r(-120, -70, 240, 26, '#c9c3ae', 6)));

  // Seven years she ran the house, as seven framed jobs on the wall
  const jobs = [
    s => r(-46, -30, 92, 64, '#3f7fb0', 6) + text(0, 18, '₹', 44, '#fff'),
    s => r(-30, -36, 60, 78, '#fff', 8) + r(-8, -22, 16, 50, '#e4475a') + r(-25, -5, 50, 16, '#e4475a'),
    s => p('-56 0L0 -44L56 0Z', '#c2553f') + r(-40, 0, 80, 44, '#f6d79a') + r(-10, 14, 20, 30, '#7a4238'),
    s => r(-38, -26, 76, 66, '#ff9f3c', 12) + p('-18 -26q18 -34 36 0', '#c96a22', 8) + r(-26, 4, 52, 24, '#c96a22', 5),
    s => r(-30, -34, 60, 76, '#d8405e', 18) + r(-16, -46, 32, 14, '#9a2a45', 4),
    s => `<g fill="none" stroke="#3a2f45" stroke-width="8"><circle cx="-26" cy="0" r="20"/><circle cx="26" cy="0" r="20"/><path d="M-6 0h12"/></g>`,
    s => r(-34, -42, 68, 86, '#fffdf2', 5) + rep(4, i => r(-22, -26 + i * 17, 44, 7, '#8a86a8', 3)) + text(20, 36, 'A+', 26, '#14805a')];
  const spots = [[210, 330], [430, 330], [650, 330], [320, 560], [540, 560], [760, 560], [870, 330]];
  const wall7 = (t, cross, heal = 0) => r(0, 0, 1080, 1920, grad(heal > .5 ? '#ffe2a8' : '#8a5a74', heal > .5 ? '#e9a070' : '#43264a')) + (heal > 0 && heal < 1 ? op(1 - heal, r(0, 0, 1080, 1920, grad('#8a5a74', '#43264a'))) : '') +
    jobs.map((j, i) => { const [x, y] = spots[i], q = S(t, cross + i * .3, cross + i * .3 + .16) * (1 - S(heal, i * .1, i * .1 + .3)); return at(x - 45, y, 1, r(-92, -92, 184, 184, '#6b4530', 10) + r(-78, -78, 156, 156, '#fff3dc', 4) + j() + (q > 0 ? op(q, p('-66 -66L66 66M66 -66L-66 66', '#e0283f', 17)) : '')); }).join('');

  K.mount(DATA, (t, c, lip) => {
    // 1. Week one, then week two, in the same room
    if (t < c.l_04.start - .3) {
      const two = t > 2.0, j = Math.abs(Math.sin(t * 6)) * 14;
      if (!two) return hall(t) + rep(16, i => o(70 + (i * 137) % 940, 200 + ((i * 211 + t * 150) % 900), 9, ['#e4572e', '#ffca55', '#2f9e8f', '#5a6fc0'][i % 4])) + person(t, { look: faisal, x: 280, y: 640, k: 1.42, legs: 'stand', mood: 'laugh', near: { x: 150, y: 200, pose: 'open' } }) + person(t, { look: sajna, x: 840, y: 650, k: 1.38, flip: 1, legs: 'stand', mood: 'laugh', seed: 1, near: { x: 110, y: 240, pose: 'open' } }) + kid(t, 560, 850 - j, .92, son, 'laugh', { l: [-130, 60], rt: [130, 60] }) + trunk(540, 1500, 1.1) + low(.4, '#4a1f2a');
      return cam(mix(1.12, 1.04, S(t, 2, 3.6)), 540, 860, hall(t, 0) + person(t, { look: faisal, x: 290, y: 640, k: 1.46, flip: 1, legs: 'stand', mood: 'angry', gaze: .1, near: { x: 92, y: 236, pose: 'fist' }, far: { x: -20, y: 246 } }) + person(t, { look: sajna, x: 800, y: 650, k: 1.42, legs: 'stand', mood: 'angry', gaze: .15, seed: 1, near: { x: 88, y: 240, pose: 'rest' }, far: { x: -20, y: 250 } }) + trunk(545, 1510, .95, 1, 0)) + low(.42, '#33182e');
    }
    // 2. Three questions
    if (t < c.l_05.start - .3) {
      const a = c.l_04.start, i = t < a + 1.62 ? 0 : t < a + 3.7 ? 1 : 2, b = [a - .2, a + 1.62, a + 3.7][i], pop = S(t, b, b + .22);
      const thing = [at(0, 0, 1.5, r(-60, -84, 120, 160, '#fffdf2', 6) + r(-44, -66, 66, 12, '#d45357', 4) + p('6 -34L-20 10H4L-6 46L26 -4H2Z', '#ffb02e') + r(-44, 54, 88, 8, '#a9a3c4', 3)), at(0, -62, .6, kid(t, 0, 0, 1, son, 'soft', { lookY: 1, sit: 1, l: [-34, 196], rt: [34, 196] }) + r(-44, 122, 88, 112, INK, 11) + r(-10, 142, 20, 20, '#8fe3ff', 10)), at(0, 0, 1.5, p('-78 -44H78V56H-78Z', '#8c5a3c') + p('-78 -44H78L66 -14H-66Z', '#6b4230') + p('-54 -44L-40 -78H40L54 -44', '#fff3dc') + r(-10, -4, 60, 26, '#6b4230', 6))][i];
      return cam(mix(1.03, 1.1, S(t, a, a + 5.2)), 540, 860, hall(t, 0) + r(690, 1010, 480, 320, '#8c5a3c', 14) + r(670, 990, 500, 34, '#c98a5c', 8) + person(t, { look: sajna, x: 860, y: 690, k: 1.36, flip: 1, mood: ['listen', 'worry', 'hurt'][i], gaze: [.1, .3, .55][i], seed: 1, near: { x: 86, y: 232, pose: 'rest' } }) + r(670, 990, 500, 34, '#c98a5c', 8) + r(690, 1024, 480, 306, '#8c5a3c') +
        person(t, { look: faisal, x: 270, y: 690, k: 1.72, legs: 'stand', mood: 'worry', lip: lip(t), gaze: .05, near: { x: 142, y: 190 + 10 * Math.sin(t * 5), pose: 'open' } }) + at(620, 440, .7 + .3 * pop, o(0, 0, 178, '#fffdf2') + p('-110 118L-170 220L-40 170Z', '#fffdf2') + clip('<circle cx="0" cy="0" r="166"/>', thing))) + low(.42, '#33182e');
    }
    // 3. What he means, then what she hears
    if (t < c.l_07.start - .35) {
      const a = c.l_05.start, hear = a + 3.1;
      if (t < hear) return cam(mix(1.4, 1.5, S(t, a, hear)), 420, 810, hall(t) + glow(400, 760, 560, lamp, .6) + person(t, { look: faisal, x: 400, y: 690, k: 1.72, legs: 'stand', mood: 'soft', gaze: .1, near: { x: 20, y: 236, pose: 'open' } }) ) + low(.45, '#4a1f2a');
      return wall7(t, hear + 1.5) + person(t, { look: sajna, x: 480, y: 900, k: 1.42, legs: 'stand', mood: t > hear + 2.6 ? 'hurt' : 'worry', gaze: -.25 + .75 * S(t, hear + 2.6, hear + 3.6), tear: S(t, hear + 3.2, hear + 4.6), seed: 1, near: { x: 44, y: 330 } }) + low(.42, '#1f0f2c');
    }
    // 4. Served tea like a visitor, his suitcase still by the chair
    if (t < c.w_05.start - .4) {
      const a = c.l_07.start, away = S(t, a + 1.5, a + 3.6);
      return cam(mix(1.12, 1, away), mix(480, 540, away), mix(900, 860, away), hall(t, 0) + r(560, 330, 420, 980, '#5a3a44') + r(580, 350, 380, 960, grad('#ffe7ae', '#f0b070')) + clip('<rect x="580" y="350" width="380" height="960"/>', bulb(770, 340, 90, lamp, .7) + person(t, { look: sajna, x: 690, y: 740, k: .92, mood: 'happy', seed: 1, near: { x: 120, y: 280, pose: 'open' } }) + kid(t + 1, 880, 880, .62, son, 'laugh') + r(560, 1150, 420, 40, '#8c5a3c')) +
        r(110, 900, 330, 470, '#7a4a3a', 40) + r(140, 930, 270, 260, '#a06a50', 30) + person(t, { look: faisal, x: 260, y: 790, k: 1.44, flip: 1, legs: 'sit', mood: 'sad', gaze: .62, near: { x: 20, y: 330 } }) + r(470, 1290, 180, 20, '#8c5a3c', 6) + r(548, 1306, 22, 210, '#6b4230') + e(560, 1286, 74, 15, '#dfe4f0') + cup(560, 1282, 1.05, '#fff6e0', t) + trunk(790, 1530, .82, 0, 0)) + low(.42, '#33182e');
    }
    // 5. The same man, a different question
    const table = (t, s) => r(0, 0, 1080, 1920, grad('#ffe0a0', '#eda06a')) + windowBox(400, 260, 280, 300, r(400, 260, 280, 300, grad('#2f3470', '#8a5a8a')) + palm(520, 440, .7, '#1d2150', 2 * Math.sin(t)), '#8c5a3c', 1) + glow(540, 760, 760, '#fff1c4', .6) + s + r(0, 1210, 1080, 710, grad('#a5603f', '#5a2f3a')) + r(0, 1210, 1080, 24, '#e0a070');
    const book = r => at(540, 1206, 1, p('-190 0L-150 -56Q-70 -76 0 -48Q70 -76 150 -56L190 0Q90 -20 0 8Q-90 -20 -190 0Z', '#fffdf2') + p('0 -48V8M-140 -34Q-80 -50 -22 -32M-150 -18Q-80 -34 -22 -14M22 -32Q80 -50 140 -34M22 -14Q80 -34 150 -18', '#a9a3c4', 5));
    if (t < c.w_06.start - .25) {
      const a = c.w_05.start, ask = a + 1.3, help = a + 4.25;
      return cam(mix(1, 1.07, S(t, a, a + 5)), 540, 860, table(t, person(t, { look: faisal, x: 280, y: 720, k: 1.55, mood: 'soft', lip: t > ask ? lip(t) : 0, gaze: t < ask + .9 ? .5 : 0, near: { x: mix(96, 146, S(t, help, help + .4)), y: mix(300, 220, S(t, help, help + .4)), pose: t > help ? 'open' : 'rest' } }) + person(t, { look: sajna, x: 800, y: 730, k: 1.5, flip: 1, mood: t < ask + 1.4 ? 'worry' : t < help + .2 ? 'listen' : 'soft', gaze: t < ask + 1.2 ? .5 : 0, seed: 1, near: { x: 100, y: 304, pose: 'rest' } })) + book()) + low(.4, '#4a1f2a');
    }
    // 6. Seven years, seen
    const a = c.w_06.start, end = a + 2.85;
    if (t < end) return wall7(t, -9, S(t, a + .3, a + 1.9)) + rep(7, i => { const q = S(t, a + .75 + i * .16, a + 1 + i * .16); return op(q, at(spots[i][0] - 45 + 62, spots[i][1] + 62, mix(1.5, 1, q), o(0, 0, 32, '#14805a') + p('-14 0L-3 12L16 -12', '#fff', 9))); }) + person(t, { look: sajna, x: 480, y: 900, k: 1.42, legs: 'stand', mood: 'soft', gaze: -.2, seed: 1, near: { x: 44, y: 330 } }) + low(.4, '#4a1f2a');
    return table(t, person(t, { look: faisal, x: 290, y: 720, k: 1.5, mood: 'happy', gaze: .02, near: { x: 150, y: 300 } }) + person(t, { look: sajna, x: 800, y: 730, k: 1.48, flip: 1, mood: t > end + .6 ? 'laugh' : 'happy', seed: 1, near: { x: 148, y: 296 } }) + kid(t, 545, 800, .86, son, 'happy')) + book() + low(.38, '#4a1f2a');
  });
})();
