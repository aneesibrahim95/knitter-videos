// General 05 short: Nikhil forgot the fever medicine. The same doorway, twice, with two different first sentences.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, person, front, bust, child, door, clock, stars, moon, windowBox, bulb, low, cam, clamp, cup } = K;
  const asha = { skin: '#f2aa7c', sh: '#c06a55', hair: '#2b1c22', hi: '#5a3940', blush: '#ee7565', cut: 'long', wear: 'kurta', top: ['#f3c14b', '#c98529'], shade: '#b07422', trim: '#fff0c9', legs: '#7a4b2c', leg2: '#fff0c9', lips: '#a3294b', bangle: '#e8603c' };
  const nikhil = { skin: '#cf8558', sh: '#98503e', hair: '#1f1b28', hi: '#433d55', blush: '#c25f48', cut: 'curly', beard: 'stubble', wear: 'shirt', top: ['#dfe8ee', '#9eb4c4'], shade: '#7f97aa', trim: '#ffffff', legs: '#2d4653', leg2: '#456473' };
  const teal = '#1f6f78', lampC = '#ffcf87';
  const kid = (x, y, k, sick = 1) => child(x, y, k, { top: '#ff8fa3', sick });

  // Hall of a small flat: front door on the left, sick-bed lamp on the right
  const hall = (t, { h = 8, m = 0, open = 0, extra = '', cl = '' } = {}) => r(0, 0, 1080, 1920, grad('#12505c', '#2f8c8a')) + glow(880, 700, 760, lampC, .5) + r(0, 1290, 1080, 630, grad('#0f3c49', '#092a36')) + r(0, 1290, 1080, 14, '#6fc3b6') +
    door(90, 470, 330, 826, '#b5633f', { open, inside: '#0b1f33', frame: '#0c3340' }) + (open > .3 ? op(open, bulb(255, 470, 60, '#ffdca0', .25)) : '') +
    r(560, 330, 200, 150, '#0c3340', 8) + r(574, 344, 172, 122, '#f6e4c0', 4) + p('590 452L640 392L676 426L704 404L736 452Z', '#e8603c') + o(702, 378, 13, '#f3c14b') + clock(850, 400, .9, h, m, { rim: '#0c3340', sec: t }) + extra;
  const sickbed = t => r(600, 1120, 560, 200, '#0c3340', 30) + r(590, 1070, 560, 90, '#f6e4c0', 36) + r(800, 1000, 230, 104, '#ffffff', 44) + at(940, 1010, .92, rot(6, 0, 0, front(t, { skin: '#f0a070', sh: '#bd6b52', hair: '#2a1b33', hi: '#54324f', cut: 'braid', blush: '#ff4b3e', lips: '#a3294b' }, 'sick') + r(-74, -78, 148, 48, '#d8f1ff', 14))) + p('560 1180Q650 1050 800 1090T1160 1100V1330H560Z', '#ff8fa3') + p('560 1180Q650 1050 800 1090T1160 1100', '#ffc4cf', 12);
  const kidBed = (t, c1, c2) => r(0, 0, 1080, 1920, grad(c1, c2)) + glow(760, 420, 800, lampC, .7) + r(90, 640, 900, 620, '#ffffff', 160) + r(120, 670, 840, 560, '#eaf6fb', 140) + at(495, 820, 2.1, rot(5, 0, 0, front(t, { skin: '#f0a070', sh: '#bd6b52', hair: '#2a1b33', hi: '#54324f', cut: 'braid', blush: '#ff4b3e', lips: '#a3294b' }, 'sick') + r(-76, -84, 152, 52, '#d8f1ff', 14))) + rot(18, 760, 860, r(640, 880, 230, 34, '#ffffff', 17) + r(720, 890, 140, 14, '#ff4b3e', 7)) + p('-20 1210Q260 1080 540 1120T1100 1110V1920H-20Z', '#ff8fa3') + p('-20 1210Q260 1080 540 1120T1100 1110', '#ffc4cf', 20) + rep(9, i => o(80 + i * 118, 1290 + (i % 2) * 130, 15, '#ffc4cf')) + low(.42, '#3a1024');
  const card = (c1, c2, ring) => r(0, 0, 1080, 1920, grad(c1, c2)) + rep(3, i => o(495, 780, 760 - i * 170, ring + ['22', '33', '55'][i]));

  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    // 0. Morning: a fever, and one request made twice
    if (t < c.s_04.start - .15) {
      const a = c.s_03.start, ask = a + 2.05, one = S(t, ask + .5, ask + .8), two = S(t, a + 4.95, a + 5.2);
      if (t < ask) return kidBed(t, '#ffd9a0', '#f0a07a');
      const pack = (x, y, k) => at(x, y, k, p('-30 70L-70 130L20 78Z', '#fffdf2') + r(-105, -80, 210, 160, '#fffdf2', 46) + r(-26, -52, 52, 22, '#e8603c', 6) + r(-34, -32, 68, 88, '#ff8f6b', 12) + r(-34, -8, 68, 38, '#ffffff') + r(-5, -4, 10, 30, '#1fa36b', 2) + r(-15, 6, 30, 10, '#1fa36b', 2));
      return r(0, 0, 1080, 1920, grad('#ffe2b0', '#f3a981')) + glow(255, 760, 640, '#fff6d6', .9) + r(0, 1290, 1080, 630, grad('#b5633f', '#6a3440')) + r(0, 1290, 1080, 14, '#ffe9c9') + door(90, 470, 330, 826, '#b5633f', { open: 1, inside: '#bfe9f0', frame: '#8a4a3a' }) + clock(850, 400, .9, 8, 30, { rim: '#8a4a3a' }) +
        person(t, { look: asha, x: 750, y: 690, k: 1.44, flip: 1, legs: 'stand', mood: 'worry', gaze: .05, lip: .2 + .4 * Math.abs(Math.sin(t * 8)), near: { x: 112, y: 214 - 14 * hump(t, ask + .4, ask + 1.2) - 14 * hump(t, a + 4.9, a + 5.7), pose: 'point' } }) +
        person(t, { look: nikhil, x: 255, y: 670, k: 1.44, flip: two > .5 && t < a + 6.1 ? 0 : 1, legs: 'stand', mood: 'soft', gaze: two > .5 ? .15 * Math.sin(t * 9) : .1, near: { x: 30, y: 330, pose: 'fist' }, heldNear: at(4, 14, 1, p('-34 0Q-34 -34 0 -34T34 0', INK, 9) + r(-70, 0, 140, 104, '#0c3340', 14) + r(-70, 40, 140, 9, '#2f8c8a')) }) +
        op(one, pack(560, 600 - 10 * one, .9)) + op(two, pack(585, 415 - 10 * two, .9)) + low(.36, '#5a2430');
    }
    // 1. Eight at night, empty hands
    if (t < c.s_05.start - .15) {
      const a = c.s_04.start, inn = S(t, a - .2, a + 1.3), show = S(t, a + 2, a + 2.6);
      return hall(t, { open: S(t, a - .3, a + .4), extra: sickbed(t) + person(t, { look: asha, x: 735, y: 700, k: 1.36, flip: 1, mood: show > .5 ? 'shock' : 'worry', gaze: show * .35 }) }) +
        person(t, { look: nikhil, x: mix(170, 250, inn), y: 640 - 8 * Math.abs(Math.sin(inn * 7)), k: 1.4, legs: 'stand', mood: show > .5 ? 'worry' : 'tired', near: { x: mix(20, 140, show), y: mix(335, 236, show), pose: show > .3 ? 'open' : 'rest' }, far: { x: mix(80, 190, show), y: mix(340, 262, show), pose: show > .3 ? 'open' : 'rest' } }) + chip(495, 250, 'രാത്രി 8:00', { size: 46, bar: '#f3c14b', bg: '#0b2a36', a: S(t, a, a + .3) }) + low(.4, '#06202b');
    }
    // 2. Three sentences, each a little lower than the last
    if (t < c.s_06.start - .15) {
      const a = c.s_05.start, bite = S(t, a + .7, a + 1);
      return card('#7a2436', '#d9563c', '#ffb15c') + person(t, { look: nikhil, x: 960, y: 1010, k: 1.7, flip: 1, legs: null, mood: bite > .5 ? 'hurt' : 'worry', gaze: .2 }) + person(t, { look: asha, x: 350 + 22 * bite, y: 740, k: 2.5, mood: bite > .4 ? 'angry' : 'worry', lip: on('s_05') && t > a + .9 ? lip(t) : 0, lean: 3 * bite, near: { x: mix(10, 118, bite), y: mix(330, 176, bite), pose: 'point', turn: -20 }, noBlink: 1 }) + low(.45, '#3a0c1c');
    }
    if (t < c.s_07.start - .15) {
      const a = c.s_06.start, bite = S(t, a + 1, a + 1.4);
      return card('#173f66', '#2f8c8a', '#9fe0e8') + person(t, { look: asha, x: 130, y: 1010, k: 1.7, mood: 'hurt', gaze: .1 }) + person(t, { look: nikhil, x: 690 - 20 * bite, y: 740, k: 2.5, flip: 1, mood: 'defend', lip: on('s_06') && t > a + 1.05 ? lip(t) : 0, lean: 2 * bite, near: { x: mix(20, 60, bite), y: mix(330, 200, bite), pose: 'open', turn: -60 }, noBlink: 1 }) + low(.45, '#071f33');
    }
    if (t < c.s_08.start - .15) {
      const a = c.s_07.start, jab = S(t, a + 2.7, a + 3), hit = S(t, a + 3.2, a + 3.8);
      const smirk = person(t, { look: { ...nikhil, brow: '#1f1b28' }, x: 330, y: 700, k: 2.05, mood: 'happy', gaze: -.4, tilt: -9 + 3 * Math.sin(t * 3), lip: on('s_07') && t > a + 2.7 ? lip(t) * .8 : 0, near: { x: mix(30, 128, jab), y: mix(330, 150, jab), pose: 'open', turn: -30 } });
      return card('#2a2350', '#5a3a78', '#a88bd8') + smirk + person(t, { look: asha, x: 815, y: 800 + 24 * hit, k: 1.72 - .1 * hit, flip: 1, mood: hit > .3 ? 'sad' : 'hurt', gaze: .2 + .6 * hit, seed: 1, near: { x: 6, y: 330, pose: 'fist' } }) + low(.45, '#140d30');
    }
    // 3. No more words. A door.
    if (t < c.a_01.start - .2) {
      const a = c.s_08.start, go = S(t, a + 1.2, a + 2.6), shut = S(t, a + 2.9, a + 3.5), mx = mix(430, 775, go);
      const mum = person(t, { look: asha, x: mx, y: 690, k: 1.3 - .06 * go, legs: 'stand', mood: 'sad', gaze: .3, near: { x: 80, y: 250, pose: 'rest' } }) + kid(mx + 62, 830, .8);
      return r(0, 0, 1080, 1920, grad('#0f3c49', '#1f6f78')) + r(0, 1290, 1080, 630, grad('#0a2d39', '#061d27')) + r(0, 1290, 1080, 12, '#3f8f8d') + r(580, 450, 350, 846, '#0c3340', 6) + r(600, 470, 310, 826, '#f3c98a') + clip('<rect x="600" y="470" width="310" height="826"/>', glow(755, 800, 520, '#fff0c9', .8) + (go >= .72 ? mum : '')) + (go < .72 ? mum : '') +
        r(600, 470, 310 * shut, 826, '#b5633f') + (shut > .9 ? r(640, 530, 230, 300, '#9c5232', 10) + r(640, 880, 230, 340, '#9c5232', 10) + o(640, 880, 13, '#ffca55') : '') +
        person(t, { look: nikhil, x: 230, y: 690, k: 1.34, legs: 'stand', mood: shut > .5 ? 'regret' : 'defend', gaze: shut * .5, near: { x: 20, y: 335, pose: 'rest' } }) + op(shut * .35, r(0, 0, 1080, 1920, '#061d27')) + low(.4, '#04161f');
    }
    // 4. Wind the evening back to eight
    if (t < c.a_03.start - .2) {
      const a = c.a_01.start, q = S(t, a + .3, a + 3.2), k = 1 - q;
      return r(0, 0, 1080, 1920, grad('#0f3c49', '#2f8c8a')) + rep(10, i => op(.25 * hump(t, a, c.a_03.start - .2), r(0, ((i * 197 - t * 900) % 1920 + 1920) % 1920, 1080, 26, '#bff3ea'))) + glow(495, 720, 760, '#ffcf87', .4) + clock(495, 720, 3.3, 8, 52 * k, { rim: '#0c3340' }) +
        p('250 330A460 460 0 0 1 760 350', '#fff0c9', 20) + p('300 262L238 336L334 352', '#fff0c9', 20) + low(.4, '#06202b');
    }
    // 5. Same doorway. She says what happened, what she feels, what she needs.
    if (t < c.a_05.start - .2) {
      const a = c.a_03.start, two = t > a + 1.35, ask = S(t, a + 5.9, a + 6.4), heart = hump(t, a + 4, a + 5.8, .3);
      if (!two) return hall(t, { open: 1, extra: sickbed(t) + person(t, { look: asha, x: 735, y: 700, k: 1.36, flip: 1, mood: 'worry', gaze: .1 }) }) + person(t, { look: nikhil, x: 250, y: 640, k: 1.4, legs: 'stand', mood: 'worry', near: { x: 140, y: 236, pose: 'open' }, far: { x: 190, y: 262, pose: 'open' } }) + chip(495, 250, 'രാത്രി 8:00', { size: 46, bar: '#f3c14b', bg: '#0b2a36' }) + low(.4, '#06202b');
      const kidShot = t > a + 2.65 && t < a + 4.45;
      if (kidShot) return kidBed(t, '#1f6f78', '#0f3c49');
      return cam(1.12, 520, 880, hall(t, { open: 1 }) + glow(700, 760, 640, lampC, .4) + person(t, { look: nikhil, x: 270, y: 680, k: 1.62, mood: 'listen', gaze: .1, near: { x: 20, y: 335, pose: 'rest' } }) + person(t, { look: asha, x: 760, y: 690, k: 1.66, flip: 1, mood: 'worry', gaze: .05 + .3 * heart, lip: on('a_03') ? lip(t) * .85 : 0, near: { x: mix(50, 126, ask), y: mix(300, 244, ask) - 90 * heart, pose: 'open', turn: -50 * heart } })) + low(.42, '#06202b');
    }
    // 6. "I forgot. Sorry." and he goes
    const a = c.a_05.start, off = S(t, a + 2.8, a + 3.5), out = t > c.a_05.end + .15;
    if (out) {
      const z = t - c.a_05.end - .15, x = mix(-180, 330, S(z, 0, 1));
      return r(0, 0, 1080, 1920, grad('#0b1f33', '#1f6f78')) + stars(0, 180, 1080, 420, 34, '#fff0c9', t) + r(560, 420, 560, 900, '#123f50') + r(600, 700, 430, 620, '#e9fbf4', 10) + r(600, 700, 430, 130, '#1fa36b', 10) + r(778, 560, 74, 230, '#1fe08a', 12) + r(700, 638, 230, 74, '#1fe08a', 12) + glow(815, 675, 420, '#1fe08a', .45) + rep(3, i => r(640, 880 + i * 120, 350, 12, '#8fb8b0') + rep(6, j => r(650 + j * 56, 820 + i * 120 + (j % 2) * 14, 38, 60 - (j % 2) * 14, ['#ff8fa3', '#f3c14b', '#5fb7d8'][(i + j) % 3], 6))) + r(0, 1310, 1080, 610, '#082231') + r(0, 1310, 1080, 14, '#3f8f8d') + person(t, { look: nikhil, x, y: 700 - 8 * Math.abs(Math.sin(z * 8)), k: 1.4, legs: 'stand', mood: 'soft', near: { x: 90, y: 280, pose: 'fist' } }) + low(.3, '#04161f');
    }
    return cam(1.12, 520, 880, hall(t, { open: 1 }) + glow(700, 760, 640, lampC, .4) + person(t, { look: asha, x: 760, y: 690, k: 1.66, flip: 1, mood: t > a + 3.3 ? 'soft' : 'listen', gaze: .05 }) + person(t, { look: nikhil, x: 270, y: 680, k: 1.62, mood: t < a + 3 ? 'sorry' : 'soft', gaze: .1 + .25 * hump(t, a + 2.6, a + 3.6), lip: on('a_05') && t > a + .9 ? lip(t) : 0, near: { x: mix(66, 120, off), y: mix(190, 250, off), pose: 'open', turn: mix(-46, 0, off) } })) + low(.42, '#06202b');
  });
})();
