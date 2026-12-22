// General 05 short: the silent one is not calm. A wall goes up, and only a return time brings it down.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const { vinod, priya } = C, lampC = '#ffcf87';
  const bricks = (x, y0, w, h, k, c = '#a8574a') => rep(Math.ceil(h / 62 * k), j => rep(Math.ceil(w / 118) + 1, i => { const x0 = x + i * 118 - (j % 2) * 59, a = Math.max(x, x0), b = Math.min(x + w, x0 + 112); return b > a ? r(a, y0 - (j + 1) * 62, b - a, 56, (i + j) % 3 ? c : '#b8675a', 7) : ''; }));
  const room = (t, o1 = {}) => wall('#2e4a63', '#7a8fa0', '#3a3550', '#1f1c33', 1330, '#c3d2dc') + (o1.extra || '');
  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    if (t < 1.65) { const sh = S(t, .15, .5), j = hump(t, .5, .9, .1) * 8 * Math.sin(t * 60); return g(`translate(${n(j)} 0)`, wall('#c98a5c', '#f0c08a', '#7a4a4a', '#4a2c3c') + door(350, 330, 430, 1000, '#4f6f8f', { open: 1 - sh, inside: '#22304a' }) + (sh < .75 ? person(t, { look: vinod, x: 590, y: 640, k: 1.3, mood: 'angry', gaze: .1, legs: 'stand', near: { x: 60, y: 260, pose: 'fist' } }) : r(400, 400, 330, 380, '#456382', 12) + r(400, 850, 330, 400, '#456382', 12)) + person(t, { look: priya, x: 190, y: 800, k: 1.5, mood: 'shock', gaze: 0 })) + low(.42, '#3a1a24'); }
    if (t < c.k4_04.start - .2) {
      // Days pass behind him; his face never leaves the phone
      const a = 1.65, d = c.k4_03.start, day = clamp((t - a) / 3.6) * 3, light = .5 - .5 * Math.cos(day * 6.283), out = t > d - .2;
      const him = person(t, { look: vinod, x: 520, y: out ? 860 : 800, k: out ? 2.3 : 1.75, legs: out ? null : 'sit', mood: out ? 'listen' : 'tired', gaze: out ? 0 : .95, near: { x: 120, y: 236, pose: 'rest' }, heldNear: out ? '' : rot(10, 0, 0, phone(1.15, '#cfe6ff')) });
      if (!out) return r(0, 0, 1080, 1920, grad('#33466e', '#7a86a8')) + op(light, r(0, 0, 1080, 1920, grad('#ffd9a0', '#e8a07a'))) + windowBox(330, 260, 330, 330, r(330, 260, 330, 330, grad('#1a2152', '#46568f')) + op(light, r(330, 260, 330, 330, grad('#a8dcf0', '#fff0c0'))) + o(350 + (day % 1) * 290, 400 - 80 * Math.sin((day % 1) * 3.14), 30, light > .5 ? '#ffb13b' : '#fff1c9'), '#2c2440', 1) + rep(3, i => op(day >= i + .1 ? 1 : .25, at(750 + i * 62, 330, 1, r(-26, -30, 52, 60, '#fffaf0', 8) + r(-26, -30, 52, 16, '#e23d4f', 6) + cross(0, 10, .55, INK)))) + r(0, 1500, 1080, 420, '#3a3550') + sofa(110, 930, 860, ['#2f3f5f', '#46597f', '#5a6e96']) + him + low(.42, '#141a34');
      return r(0, 0, 1080, 1920, grad('#7fa6b8', '#cfe0dc')) + rep(3, i => mini(180 + i * 330, 420, 1.35, ['#c0563f', '#5a8f6a', '#8a5a9a'][i], '#c98055', '#2a2030', i % 2)) + op(.35, r(0, 0, 1080, 1920, '#cfe0dc')) + bubble(495, 330, ['"ഒരു കുലുക്കവുമില്ല!"'], { size: 48, a: S(t, d + 1.3, d + 1.6), tail: 1 }) + him + low(.42, '#1f3a48');
    }
    if (t < c.k4_06.start - .3) {
      const a = c.k4_04.start, x = S(t, a + 1.8, a + 2.5), beat = 1 + .16 * Math.pow(Math.abs(Math.sin(t * 7.4)), 6);
      const ecg = rep(4, i => { const q = 260 * i - ((t * 330) % 260); return ` L${n(q)} 0h90l22 -34 26 96 34 -190 34 176 20 -48h34`; });
      return r(0, 0, 1080, 1920, grad('#7fa6b8', '#cfe0dc')) + op(x, r(0, 0, 1080, 1920, grad('#1b1740', '#5a1f4c')) + g('translate(0 330)', p(`-200 0${ecg}`, '#ff5876', 12))) + person(t, { look: vinod, x: 510, y: 800, k: 2.45, mood: 'listen', gaze: 0, noBlink: 1, near: null, far: null }) + op(x, glow(505, 1190, 380 * beat, '#ff3b5c', .9) + heart(505, 1190, 2 * beat)) + low(.36, '#1a0c2c');
    }
    if (t < c.a_11.start - .4) {
      const a = c.k4_06.start, up = S(t, a + .1, a + 2.6), her = S(t, a + 3.2, a + 3.8);
      return cam(mix(1.02, 1.1, her), mix(540, 620, her), 880, r(-100, -100, 560, 2100, grad('#2b3f66', '#4c6690')) + r(440, -100, 800, 2100, grad('#8a5a6a', '#d99a7a')) + r(-100, 1330, 1300, 700, '#33253f') + person(t, { look: vinod, x: 215, y: 830, k: 1.42, flip: 1, legs: 'sit', mood: 'tired', gaze: .7, near: { x: 30, y: 300, pose: 'fist' } }) + person(t, { look: priya, x: 745, y: 850, k: 1.5, flip: 1, legs: 'sit', mood: her > .3 ? 'sad' : 'worry', gaze: .2 + .4 * her, seed: 1, near: { x: 40, y: 318 } }) + bricks(392, 1330, 118, 1240, up)) + op(her, bubble(710, 380, ['എന്നെ', 'ഉപേക്ഷിച്ചോ?'], { size: 50, tail: 1 })) + low(.44, '#1f1230');
    }
    const a = c.a_11.start, b = c.a_13.start;
    if (t < b - .3) {
      const s = a + 2.35, k = S(t, s - .3, s + .2);
      if (t < s - .3) return wall('#c98a5c', '#f0c08a', '#7a4a4a', '#4a2c3c') + door(350, 330, 430, 1000, '#4f6f8f', { open: 1 - S(t, a + .2, a + .7), inside: '#22304a' }) + at(565, 800, 2.6, op(S(t, a + .9, a + 1.3), cross(0, 0, 2.4))) + low(.42, '#3a1a24');
      return cam(1.05, 540, 880, wall('#3d5f78', '#b0c4c4', '#5a4a5a', '#33283f', 1330, '#dfeae6') + clock(740, 360, 1.25, 8, mix(10, 30, S(t, s + 2.4, s + 3.4)), { sec: t }) + `<path d="M740 360L${n(740 + 92 * Math.sin(1.047))} ${n(360 - 92 * Math.cos(1.047))}A92 92 0 0 1 740 452Z" fill="#39a98f" opacity="${n(.55 * S(t, s + 2.2, s + 2.8))}"/>` + person(t, { look: priya, x: 800, y: 830, k: 1.42, flip: 1, mood: t > s + 3 ? 'soft' : 'worry', gaze: 0, seed: 1 }) + person(t, { look: vinod, x: 310, y: 760, k: 1.72, mood: t > s + 2.4 ? 'worry' : 'tired', lip: on('a_11') && t < s + 4.3 ? lip(t) : 0, near: { x: mix(40, 130, k), y: mix(320, 176, k), pose: 'open', turn: -50 } }) + bricks(495, 1390, 118, 1240, .12)) + low(.42, '#1f1a34');
    }
    const w = b + 4.55, back = t > c.a_13.end + .25;
    if (t < w || back) { const sit = S(t, b + .1, b + 1.1); return wall('#8a5a6a', '#f0b488', '#6b3a4a', '#3a2034', 1330, '#ffe0b8') + bulb(500, 0, 250, lampC, .55) + clock(800, 330, .85, 8, 30) + person(t, { look: vinod, x: mix(-60, 270, back ? 1 : sit), y: 810, k: 1.5, legs: 'sit', mood: 'soft', gaze: 0, lip: 0, near: { x: 128, y: 270, pose: 'open' } }) + person(t, { look: priya, x: 790, y: 815, k: 1.48, flip: 1, legs: 'sit', mood: t > b + 2.4 ? 'soft' : 'listen', gaze: 0, seed: 1 }) + bricks(400, 1430, 236, 1240, .16) + cup(460, 1240, .9, '#fff1b0', t) + cup(575, 1240, .9, '#ff8f7a', t + .5) + low(.4, '#3a1430'); }
    const up = S(t, w, w + 1.6);
    return wall('#2b3354', '#5a5a80', '#2a2138', '#18132a', 1330) + clock(820, 330, .95, 9, 20) + r(120, 960, 300, 400, '#3d4a70', 60) + r(150, 990, 240, 230, '#4d5c88', 50) + person(t, { look: priya, x: 790, y: 830, k: 1.46, flip: 1, legs: 'sit', mood: 'sad', gaze: .5, seed: 1 }) + bricks(440, 1390, 118, 1180, up) + low(.44, '#100c22');
  });
})();
