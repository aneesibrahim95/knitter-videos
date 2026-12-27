// Series 03 short: an online ball game where two others stop throwing to you.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const P = C.priya;
  // The on-screen game. seq = [from, to, start]; hand positions follow the three stick players
  const H = [[250, 560], [740, 560], [495, 900]];
  const player = (i, t, bot, sad) => { const [x, y] = H[i], c = ['#4f8fd8', '#e4774e', '#39a98f'][i]; return bot && i < 2 ? at(x, y - 40, 1, r(-60, -70, 120, 100, '#9fb0c8', 22) + r(-46, -50, 92, 54, INK, 14) + o(-20, -24, 9, '#54edcf') + o(20, -24, 9, '#54edcf') + p('0 -70V-100', '#9fb0c8', 8) + o(0, -108, 11, '#ff5876') + r(-70, 40, 140, 130, '#7f93b0', 20) + rep(3, j => r(-40, 64 + j * 30, 80, 12, '#5a6e8c', 5))) : mini(x, y - 60, 1.55, c, '#e0a070', '#2a1b2c', i === 2, sad); };
  const ball = (x, y, k = 1) => at(x, y, k, o(0, 0, 36, '#ffca55') + p('-34 -8Q0 14 34 -8M-6 -35Q12 0 -6 35', '#e2762d', 6));
  const throwAt = (t, seq) => { let s = seq[0]; for (const q of seq) if (t >= q[2]) s = q; const u = S(t, s[2], s[2] + .62), [a, b] = H[s[0]], [d, f] = H[s[1]]; return ball(mix(a, d, u) + (s[1] === 2 ? 70 : 0) * u, mix(b, f, u) - 230 * Math.sin(u * 3.14) + 78, 1.1); };
  const screen = (t, inner, k = 1) => r(0, 0, 1080, 1920, grad('#1b2352', '#5a4a8a')) + r(70, 220, 850, 960, INK, 44) + r(94, 244, 802, 912, grad('#cfeefa', '#8fd0b8'), 28) + r(94, 980, 802, 176, '#6fb090', 28) + inner;
  const you = (a = 1) => op(a, chip(495, 1092, 'നിങ്ങൾ', { size: 50, bar: '#ffca55' }));
  K.mount(DATA, (t, c, lip) => {
    if (t < c.k2_03.start - .25) { const s = S(t, 1.7, 2.2); return wall('#2f5a74', '#a8c4b8', '#4a4458', '#262238', 1330) + person(t, { look: { ...C.anoop, hair: '#8a5a3a', hi: '#b5825a', skin: '#f0bc98', sh: '#c07a60', brow: '#8a5a3a', specs: '#33293f' }, x: 280, y: 720, k: 1.62, mood: s > .5 ? 'happy' : 'listen', gaze: .12, near: { x: 160, y: 286, pose: 'write' } }) + table(1210, '#7a5a4a', '#3f2c38', '#c9a07a') + r(520, 760, 400, 300, INK, 22) + r(538, 778, 364, 264, grad('#cfeefa', '#8fd0b8'), 10) + r(690, 1060, 60, 100, INK) + r(630, 1150, 180, 24, INK, 10) + op(s, mini(610, 890, .75, '#4f8fd8') + mini(830, 890, .75, '#e4774e') + mini(720, 960, .75, '#39a98f', '#e0a070', '#2a1b2c', 1) + ball(720 + 90 * Math.sin(t * 5), 850 - 30 * Math.abs(Math.cos(t * 5)), .5)) + low(.42, '#1a1a2c'); }
    if (t < c.k2_04.start - .3) { const a = c.k2_03.start; return screen(t, player(0, t) + player(1, t) + player(2, t) + throwAt(t, [[0, 1, a], [1, 2, a + .9], [2, 0, a + 1.8], [0, 2, a + 2.7], [2, 1, a + 3.6]]) + you(S(t, a + 3.2, a + 3.5))) + low(.4, '#14183a'); }
    if (t < c.k2_06.start - .3) {
      const a = c.k2_04.start, z = S(t, a + 1.4, a + 4), seq = [[1, 2, a - .3], [2, 0, a + .5], [0, 1, a + 1.4], [1, 0, a + 2.15], [0, 1, a + 2.9], [1, 0, a + 3.65], [0, 1, a + 4.4]];
      return screen(t, player(0, t) + player(1, t) + (z > .3 ? op(z, p('440 960L380 800M550 960L610 800', '#e0a070', 26)) : '') + player(2, t, 0, z > .3) + throwAt(t, seq) + you()) + op(z * .4, r(94, 700, 802, 456, '#1b2352', 28)) + low(.4, '#14183a');
    }
    if (t < c.k2_07.start - .3) {
      const a = c.k2_06.start, fall = S(t, a + 2.2, a + 3.4), out = t > a + 3.7;
      if (!out) return r(0, 0, 1080, 1920, grad('#2a2f5c', '#6a5a8a')) + op(.6, glow(900, 760, 600, '#cfeefa', .6)) + person(t, { look: P, x: 420, y: 800, k: 2.05, mood: fall > .4 ? 'hurt' : 'worry', gaze: .15 + .3 * fall }) + at(850, 700, 1, r(-46, -330, 92, 660, INK, 46) + r(-30, -314, 60, 628, '#fffdf2', 30) + r(-30, mix(-200, 170, fall), 60, 314 - mix(-200, 170, fall), fall > .5 ? '#6f8fd8' : '#ffb545', 30)) + low(.44, '#14183a');
      const k = S(t, a + 3.8, a + 5.6);
      return r(0, 0, 1080, 1920, grad('#1b2046', '#4a4a7a')) + op(.85, glow(760, 640, 420, '#ffe2a0', .8)) + mini(690, 640, 1.6, '#4f8fd8') + mini(860, 640, 1.6, '#e4774e') + ball(775, 560, .8) + rep(12, i => op(.75, o(495 - 420 + i * 78, 980 - i * 6, 7, '#8fa0d0'))) + person(t, { look: P, x: mix(330, 230, k), y: 800, k: 1.36, flip: 1, legs: 'stand', mood: 'sad', gaze: .6 }) + low(.44, '#10132e');
    }
    if (t < c.k2_08.start - .3) {
      const a = c.k2_07.start, z = t > a + 3.5;
      if (!z) return screen(t, player(0, t, 1) + player(1, t, 1) + player(2, t, 0, 1) + throwAt(t, [[0, 1, a - .2], [1, 0, a + .55], [0, 1, a + 1.3], [1, 0, a + 2.05], [0, 1, a + 2.8]]) + op(S(t, a + 1.1, a + 1.4), chip(495, 330, 'കമ്പ്യൂട്ടർ', { size: 60, bar: '#54edcf' }))) + low(.4, '#14183a');
      return r(0, 0, 1080, 1920, grad('#2a2f5c', '#8a4a6a')) + person(t, { look: P, x: 480, y: 800, k: 2.4, mood: 'hurt', gaze: .35, tear: S(t, a + 3.6, a + 4.6), near: { x: 30, y: 262, pose: 'open', turn: -50 } }) + glow(560, 1230, 260, '#ff3b5c', .5 + .2 * Math.sin(t * 6)) + low(.46, '#1a1230');
    }
    const a = c.k2_08.start, w = t > a + 2.4, th = S(t, a + 4.3, a + 5.1);
    const ch = [[C.kiran, 200], [C.meeraB, 790]];
    return r(0, 0, 1080, 1920, w ? grad('#ffb978', '#fdeab8') : grad('#7a94b8', '#d9d4c0')) + rep(5, i => o(90 + i * 230, 960, 150, w ? '#7fae6a' : '#6f8f7a')) + r(0, 960, 1080, 380, w ? '#93b86a' : '#82a07a') + r(0, 1330, 1080, 590, grad('#c98a5a', '#6a3f38')) + person(t, { look: ch[0][0], x: 200, y: 800, k: 1.25, legs: 'stand', mood: w ? 'happy' : 'soft', gaze: 0, near: { x: 130, y: 220, pose: 'open' } }) + person(t, { look: ch[1][0], x: 850, y: 800, k: 1.25, flip: 1, legs: 'stand', mood: w ? 'laugh' : 'soft', gaze: 0, seed: 2, near: { x: 130, y: 220, pose: 'open' } }) + person(t, { look: P, x: 520, y: 860, k: 1.3, flip: 1, legs: 'stand', mood: th > .8 ? 'laugh' : w ? 'soft' : 'hurt', gaze: w ? 0 : .5, seed: 1, near: { x: w ? 120 : 40, y: w ? 200 : 322, pose: 'open' } }) + (th > 0 ? ball(mix(340, 380, th), mix(1040, 1110, th) - 260 * Math.sin(th * 3.14), 1.2) : ball(mix(330, 700, .5 + .5 * Math.sin(t * 2.6)), 1000 - 420 * Math.abs(Math.cos(t * 2.6)) * .6 - 60, 1.2)) + low(.42, '#3a2024');
  });
})();
