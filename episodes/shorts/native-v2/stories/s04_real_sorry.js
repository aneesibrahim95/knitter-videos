// Series 04 short: "I was angry" explains him. It does not yet apologise to her.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const { manu, meera } = C;
  const room = (t, mood = 0) => r(0, 0, 1080, 1920, mood ? grad('#7a4f86', '#e39a78') : grad('#3a3270', '#7a66b4')) + glow(500, 380, 760, '#ffdf9c', mood ? .55 : .28) + windowBox(340, 250, 330, 330, r(340, 250, 330, 330, grad('#242669', '#5989cb')) + palm(520, 400, .7, '#27245b', 2 * Math.sin(t)) + (mood > 1 ? moon(420, 340, 26) : rain(t, 340, 250, 330, 330, mood ? 10 : 26)), INK, 1) + r(0, 1480, 1080, 440, grad('#5b4a94', '#3a2c6d')) + sofa(40, 930, 1000);
  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    if (t < c.h_10.start - .2) { const k = S(t, .1, .5); return cam(1.08, 540, 880, room(t) + person(t, { look: meera, x: 290, y: 800, k: 1.5, flip: 1, legs: 'sit', mood: 'hurt', gaze: .45, seed: 1, near: { x: 30, y: 320, pose: 'fist' } }) + person(t, { look: manu, x: 760, y: 760, k: 1.56, flip: 1, legs: 'sit', mood: 'worry', lip: on('h_07') ? lip(t) : 0, gaze: 0, near: { x: mix(40, 150, k), y: mix(320, 220, k), pose: 'open' } })) + low(.42, '#140f3a'); }
    if (t < c.h_11.start - .45) { const a = c.h_10.start; return r(0, 0, 1080, 1920, grad('#2b2560', '#6a4f98')) + glow(480, 640, 760, '#ffb7a0', .3) + person(t, { look: meera, x: 460, y: 830, k: 2.7, mood: 'hurt', gaze: mix(.4, -.05, S(t, a - .3, a)), lip: on('h_10') ? lip(t) : 0, tear: S(t, a + .9, a + 2), near: { x: 10, y: 330, pose: 'fist' } }) + low(.5, '#140f3a'); }
    if (t < c.e_01.start - .4) {
      // The sentence has already left; his hand arrives late
      const a = c.h_11.start, k = S(t, a, a + 3), rc = S(t, a + .5, a + 1.2);
      return r(0, 0, 1080, 1920, grad('#1b1740', '#53407f')) + rain(t, 0, 0, 1080, 1400, 60, '#9fc4ff', .3) + rep(5, i => op(.5 - i * .09, p(`${n(560 + k * 60 - i * 46)} ${n(620 - k * 130 + i * 24)}l-40 22`, '#ff8a7a', 8))) + g(`translate(${n(mix(600, 690, k))} ${n(mix(560, 380, k))}) rotate(${n(-8 - 4 * k)}) scale(${n(mix(1, .8, k))})`, chip(0, 0, 'തെറ്റ്', { size: 92, bg: '#ff5876', c: '#fff' })) +
        person(t, { look: manu, x: 330, y: 830, k: 2.05, mood: 'regret', gaze: -.35, near: { x: mix(40, 196, rc), y: mix(320, 40, rc), pose: 'open' } }) + low(.5, '#0e0b2c');
    }
    if (t < c.e_02.start - .4) {
      const a = c.e_01.start, x = S(t, a + 1.1, a + 1.5);
      return r(0, 0, 1080, 1920, grad('#40357c', '#a4749c')) + glow(495, 500, 700, '#ffdf9c', .35) + bubble(495, 420, ['ഞാൻ ദേഷ്യത്തിൽ', 'പറഞ്ഞതാ.'], { size: 60, tail: 1 }) + op(x, p(`240 520L${n(mix(240, 750, x))} ${n(mix(520, 320, x))}`, '#e23d4f', 18)) + op(S(t, a + 1.5, a + 1.9), text(495, 690, '?', 150, '#fff1b0')) + person(t, { look: manu, x: 520, y: 1010, k: 1.8, mood: 'worry', gaze: -.45 }) + low(.45, '#1a1144');
    }
    if (t < c.e_04.start - .4) {
      const a = c.e_02.start, b = c.e_03.start, close = t > b - .25;
      if (!close) return cam(1.1, 540, 900, room(t, 1) + person(t, { look: meera, x: 275, y: 800, k: 1.5, legs: 'sit', mood: 'hurt', gaze: .1, seed: 1 }) + person(t, { look: manu, x: 780, y: 850, k: 1.5, flip: 1, legs: 'sit', mood: 'sorry', lip: on('e_02') ? lip(t) : 0, gaze: -.05, near: { x: 60, y: 318, pose: 'rest' } })) + low(.42, '#2a1440');
      const h = S(t, b, b + .5);
      return r(0, 0, 1080, 1920, grad('#7a4f86', '#e39a78')) + glow(520, 600, 820, '#ffdf9c', .5) + person(t, { look: meera, x: 120, y: 1010, k: 1.75, mood: t > b + 2 ? 'listen' : 'hurt', gaze: 0, seed: 1 }) + person(t, { look: manu, x: 680, y: 830, k: 2.35, flip: 1, mood: 'sorry', lip: on('e_03') ? lip(t) : 0, tilt: 3, near: { x: mix(40, 6, h), y: mix(330, 206, h), pose: 'open', turn: -40 } }) + low(.46, '#3a1a34');
    }
    // No demand that she be fine by now: he leaves the tea, and room
    const a = c.e_04.start, put = S(t, a, a + .8), off = S(t, a + 1.2, a + 2.4), look = S(t, a + 3.4, a + 4.4);
    return cam(1.02, 540, 880, room(t, 2) + person(t, { look: meera, x: 280, y: 790, k: 1.5, legs: 'sit', mood: look > .5 ? 'soft' : 'sad', gaze: mix(.6, .25, look), seed: 1, near: { x: 40, y: 322 } }) + person(t, { look: manu, x: mix(740, 850, off), y: 800, k: 1.46, flip: 1, legs: 'sit', mood: 'soft', gaze: .25, near: { x: mix(150, 30, Math.max(off, 0)), y: mix(250, 322, off), pose: 'rest' } }) + r(410, 1230, 250, 26, '#8a5a6a', 8) + r(440, 1256, 24, 200, '#6a4258') + r(606, 1256, 24, 200, '#6a4258') + cup(535, 1228, 1.15, '#fff1b0', t)) + low(.4, '#2a1440');
  });
})();
