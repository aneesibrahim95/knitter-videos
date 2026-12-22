// Series 04 short: a lab game where the winner sets how loud the loser's noise will be.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const A = C.diya, B = C.kiran;
  const dial = (x, y, k, v, c) => at(x, y, k, o(0, 0, 118, INK) + o(0, 0, 104, '#fffdf2') + rep(10, i => rot(-135 + i * 30, 0, 0, r(-6, -94, 12, 26, i < v ? (i > 6 ? '#e23d4f' : i > 3 ? '#ff9f1c' : '#39a98f') : '#d9d3e6', 5))) + rot(-150 + v * 30, 0, 0, p('0 6V-60', INK, 12)) + o(0, 0, 34, c) + text(0, 15, String(Math.round(v)), 42, '#fff'));
  const horn = (x, y, k, t, v, dir) => at(x, y, k, (v > 0 ? rep(Math.ceil(v / 2.2), i => { const u = (t * 1.6 + i * .3) % 1; return op(.8 * (1 - u), p(`${n(dir * (70 + u * 150))} ${n(-50 - u * 60)}Q${n(dir * (110 + u * 200))} 0 ${n(dir * (70 + u * 150))} ${n(50 + u * 60)}`, '#ffd166', 10 + v)); }) : '') + p(`${-dir * 40} -30H${dir * 6}L${dir * 62} -74V74L${dir * 6} 30H${-dir * 40}Z`, INK));
  // Two booths, one above the other
  const booths = (t, { va, vb, ma, mb, na = 0, nb = 0, xa = '', xb = '', ga = 0, gb = 0 }) => clip('<rect width="1080" height="700"/>', r(0, 0, 1080, 800, grad('#463a92', '#8a6fd0')) + rep(5, i => r(i * 240 - 30, 0, 14, 800, '#53459f')) + horn(150, 370, 1, t, na, 1) + person(t, { look: A, x: 470 + (na > 5 ? 5 * Math.sin(t * 50) : 0), y: 370, k: 1.36, mood: ma, gaze: ga, near: { x: 140, y: 206, pose: 'point' } }) + dial(790, 520, 1.05, va, '#8d6be0') + xa) +
    clip('<rect y="700" width="1080" height="1220"/>', r(0, 700, 1080, 1220, grad('#b8542f', '#ffb545')) + rep(5, i => r(i * 240 - 30, 700, 14, 1220, '#c4622f')) + horn(890, 1000, 1, t, nb, -1) + person(t, { look: B, x: 560 + (nb > 5 ? 5 * Math.sin(t * 50) : 0), y: 920, k: 1.36, flip: 1, mood: mb, gaze: gb, near: { x: 140, y: 206, pose: 'point' } }) + dial(230, 1090, 1.05, vb, '#d9782d') + xb) + r(0, 688, 1080, 24, '#fffdf2') + low(.42, '#3a1a24');
  const star = (x, y, k) => at(x, y, k, p(rep(10, i => `${i ? 'L' : ''}${n(Math.sin(i * .628) * (i % 2 ? 26 : 60))} ${n(-Math.cos(i * .628) * (i % 2 ? 26 : 60))}`) + 'Z', '#ffd166'));
  K.mount(DATA, (t, c, lip) => {
    if (t < c.p_03.start - .2) { const w = t > 2.9, sn = t > 3.7 ? 2 : 0; return booths(t, { va: 2, vb: 1, ma: w ? 'happy' : 'soft', mb: sn ? 'shock' : w ? 'worry' : 'soft', nb: sn, xa: op(S(t, 2.7, 3), star(790, 300, 1 + .05 * Math.sin(t * 8))) + (w ? '' : at(790, 330, 1, r(-86, -50, 172, 100, INK, 30) + o(-40, 0, 24, '#39d39f') + o(38 + 6 * Math.sin(t * 9), 0, 24, '#ff5876'))), xb: w ? '' : at(230, 860, 1, r(-86, -50, 172, 100, INK, 30) + o(-40, 0, 24, '#39d39f') + o(38 + 6 * Math.sin(t * 9 + 2), 0, 24, '#ff5876')) }); }
    if (t < c.p_04.start - .2) { const a = c.p_03.start, v = mix(2, 5, S(t, a + .6, a + 2.4)); return r(0, 0, 1080, 1920, grad('#463a92', '#8a6fd0')) + glow(495, 560, 700, '#ffd166', .3) + dial(495, 640, 3, v, '#8d6be0') + at(610 + 26 * Math.sin(v), 900, 2.4, K.hand(0, 0, -118, 'point', A.skin, A.sh) + p('34 62L120 240', A.top[0], 62)) + horn(170, 1100, .9, t, v, 1) + low(.42, '#2a1a5a'); }
    if (t < c.p_05.start - .3) {
      const a = c.p_04.start, st = clamp(Math.floor((t - a) / .62), 0, 5), v = [3, 4, 6, 7, 9, 10][st], up = st % 2 === 0;
      return booths(t, { va: up ? v : Math.max(2, v - 1), vb: up ? Math.max(1, v - 1) : v, ma: up ? 'angry' : 'shock', mb: up ? 'shock' : 'angry', nb: up ? v : 0, na: up ? 0 : v });
    }
    if (t < c.p_07.start - .3) {
      // The button waits
      const a = c.p_05.start, b = c.p_06.start, wait = S(t, a + 1.8, a + 2.2), q = clamp((t - b - .1) / 2.3), left = Math.max(1, 5 - Math.floor(q * 5)), press = hump(t, a + .7, a + 1.3, .25);
      return r(0, 0, 1080, 1920, grad('#1f4f66', '#4fb0a5')) + glow(495, 620, 760, '#eafff4', .3) + (t < b - .15 ? person(t, { look: A, x: 330, y: 640, k: 1.9, mood: wait > .5 ? 'shock' : 'angry', gaze: .35, near: { x: 142, y: 250 - 30 * press, pose: 'open', turn: 50 } }) + r(600, 1190, 330, 60, INK, 20) + r(650, 1130 + 10 * press, 230, 70, wait > .5 ? '#8f98a8' : '#e23d4f', 26) + op(wait, at(765, 1040, 1, r(-52, -30, 104, 84, '#ffca55', 14) + p('-32 -30V-62Q-32 -96 0 -96T32 -62V-30', '#ffca55', 15) + o(0, 8, 11, INK)))
        : o(495, 700, 300, '#0f3446') + `<circle cx="495" cy="700" r="256" fill="none" stroke="#ffd166" stroke-width="38" stroke-linecap="round" stroke-dasharray="${n(1608 * (1 - q))} 1700" transform="rotate(-90 495 700)"/>` + at(495, 700, 1 + .12 * (1 - (q * 5) % 1), text(0, 96, String(left), 280, '#fffdf2')) + at(495, 1160, 1, '')) + low(.4, '#0b2a36');
    }
    if (t < c.p_08.start - .4) { const a = c.p_07.start, v = mix(9, 3, S(t, a + .9, a + 2.6)); return booths(t, { va: v, vb: mix(9, 4, S(t, a + 1.2, a + 2.8)), ma: v < 6 ? 'soft' : 'listen', mb: v < 5 ? 'soft' : 'worry', nb: t > a + 1.4 ? 1.5 : 0 }); }
    const a = c.p_08.start, home = t > a + 1.05, br = S(t, a + 1.9, a + 3.2), m = br > .5 ? 'listen' : 'angry';
    if (!home) return booths(t, { va: 3, vb: 3, ma: 'happy', mb: 'happy' });
    return wall('#5b4a94', '#c98a9a', '#6a3f5a', '#3a2440') + windowBox(350, 260, 300, 320, r(350, 260, 300, 320, grad('#242669', '#5989cb')) + stars(350, 260, 300, 200, 12, '#fff', t) + moon(570, 350, 28), INK, 1) + clock(820, 400, .95, 8, 30 + 8 * br, { sec: t }) + sofa(40, 960, 1000) + person(t, { look: A, x: 270, y: 800, k: 1.5, legs: 'sit', flip: 1, mood: br > .5 ? 'tired' : 'angry', gaze: .1 + .3 * br, near: { x: 50, y: 300, pose: 'fist' } }) + person(t, { look: B, x: 790, y: 800, k: 1.5, legs: 'sit', mood: br > .7 ? 'worry' : m, gaze: .1 + .2 * br, seed: 1, near: { x: 50, y: 310, pose: 'fist' } }) + low(.42, '#22102a');
  });
})();
