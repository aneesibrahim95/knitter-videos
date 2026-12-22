// Kerala 01 short: he counted rooms. Nobody counted who would sleep in them.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const { anoop, teacher } = C, lampC = '#ffd27a';
  const sky = (t, d = 1) => r(-200, -200, 1500, 2400, d ? grad('#8fd0e6', '#fdeebf') : grad('#1c2352', '#8a6a8a')) + palm(30, 800, 1.6, d ? '#4f9a70' : '#16203f', 3 * Math.sin(t)) + palm(1050, 760, 1.7, d ? '#5aa878' : '#16203f', 3 * Math.sin(t + 1)) + r(-200, 1330, 1500, 900, d ? grad('#b58a5a', '#7a4a3a') : grad('#3a2f4a', '#1a1630'));
  // Cut-away: five bedrooms, who = figures inside
  const rooms = [[120, 520], [400, 520], [680, 520], [120, 850], [680, 850]];
  const cut = (t, lit, who = () => '', lab = () => '') => p('60 500L320 300H760L1010 500Z', '#a24b3c') + r(100, 500, 880, 830, '#5a3f50') + rooms.map(([x, y], i) => { const L = typeof lit === 'function' ? lit(i) : lit; return r(x, y, 260, 300, grad('#28305c', '#343c6c')) + op(L, r(x, y, 260, 300, grad('#ffe8b0', '#eeb070'))) + r(x + 24, y + 236, 212, 44, L > .5 ? '#fffaf0' : '#4a5488', 10) + r(x + 34, y + 214, 70, 30, L > .5 ? '#fff' : '#5a6498', 10) + who(i, x + 130, y) + lab(i, x + 130, y); }).join('') + r(400, 850, 260, 300, '#e9c890') + r(470, 920, 120, 230, '#7a4634', 4) + r(100, 1170, 880, 160, '#d9b88a') + r(100, 1160, 880, 16, '#5a3f50');
  const folk = [[teacher, 0], [anoop, 0], [{ ...C.meeraB }, 0], [C.son, 0], [C.leela, 0]];
  const pack = (i, x, y) => mini(x - 50, y + 70, 1, ['#3c6ea8', '#4f8f8a', '#e4572e', '#e9b04a', '#c9709a'][i], '#d9905f', i ? '#231a2c' : '#d9d5e6', i % 2 === 0) + mini(x + 54, y + 90, .84, ['#e4572e', '#c9709a', '#5a8fd8', '#8d6be0', '#5fb0a0'][i], '#e0a070', '#2a1b2c', i % 2);
  K.mount(DATA, (t, c, lip) => {
    if (t < c.s_05.start - .3) {
      const b = q => S(t, q, q + .5), num = (s, a, z) => op(S(t, a, a + .2) * (1 - S(t, z, z + .15)), chip(495, 262, s, { size: 70, bar: '#ffca55' }));
      return sky(t) + clip(`<rect x="0" y="${n(1330 - 1050 * S(t, .1, 3.2))}" width="1080" height="1100"/>`, cut(t, S(t, 3.4, 3.8))) + rep(5, i => t < 3.3 ? r(90 + i * 218, 1330 - 860 * b(.1), 12, 860 * b(.1), '#8a5a3c') : '') + person(t, { look: { ...anoop, hair: '#1f1a28' }, x: 250, y: 1010, k: 1.12, legs: 'stand', mood: 'happy', gaze: -.35, near: { x: 150, y: 120, pose: 'point' } }) + num('2 നില', 3.4, 4.1) + num('9 മുറി', 4.15, 4.8) + num('5 ബെഡ്റൂം', 4.85, 9) + low(.42, '#3a2424');
    }
    if (t < c.s_06.start - .3) { const a = c.s_05.start; return sky(t, 0) + stars(0, 0, 1080, 300, 24, '#fff', t) + cut(t, i => S(t, a + .2 + i * .5, a + .5 + i * .5), (i, x, y) => op(.92 * S(t, a + .4 + i * .5, a + .8 + i * .5), pack(i, x, y))) + low(.44, '#1a1630'); }
    if (t < c.m_10.start - .4) {
      const a = c.s_06.start, one = t > a + 2.75, out = S(t, a + .5, a + 1.7);
      if (!one) return sky(t, 0) + cut(t, i => 1 - S(out, i * .18, i * .18 + .2), (i, x, y) => op(.92 * (1 - S(out, i * .18, i * .18 + .2)), pack(i, x, y))) + low(.44, '#1a1630');
      const pook = (x, y, k) => at(x, y, k, rep(4, j => rep(12, i => o(Math.cos(i * .524 + j * .26) * (170 - j * 42), Math.sin(i * .524 + j * .26) * (170 - j * 42) * .5, 27 - j * 3, ['#ff9f1c', '#e4475a', '#ffd84a', '#ffffff'][j]))) + e(0, 0, 26, 15, '#8d3fa8'));
      return r(0, 0, 1080, 1920, grad('#c98a5c', '#8a4f3c')) + rep(16, j => rep(5, i => p(`${i * 270 - (j % 2) * 135} ${j * 130}h262v122h-262Z`, j % 3 ? 'rgba(255,230,190,.07)' : 'rgba(70,20,20,.08)'))) + rep(2, i => op(S(t, a + 2.8 + i * .4, a + 3 + i * .4), pook(495, 520 + i * 440, 1.7))) + low(.42, '#3a2424');
    }
    if (t < c.w_03.start - .4) {
      const a = c.m_10.start, q = t > a + 2.7, cnt = Math.min(9, Math.floor((t - a) / .27));
      const cell = (i, w = 180, h = 150) => [[-290, -230], [-95, -230], [100, -230], [-290, -65], [-95, -65], [100, -65], [-290, 100], [-95, 100], [100, 100]][i];
      return r(0, 0, 1080, 1920, grad('#1d3f7a', '#3f7fb8')) + rep(14, i => p(`${i * 84} 0V1920M0 ${i * 140}H1080`, 'rgba(255,255,255,.1)', 3)) + at(495, 560, 1.18, r(-310, -250, 610, 515, '#16315f', 8) + rep(9, i => { const [x, y] = cell(i), hit = i < cnt; return r(x, y, 185, 155, hit ? '#3f7fd0' : '#234a88', 4) + `<rect x="${x}" y="${y}" width="185" height="155" fill="none" stroke="#dff0ff" stroke-width="6"/>` + (q ? op(S(t, a + 2.7 + i * .08, a + 2.9 + i * .08), text(x + 92, y + 112, '?', 110, '#ffd166')) : hit ? text(x + 92, y + 104, String(i + 1), 76, '#fff') : ''); })) + person(t, { look: anoop, x: 230, y: 1060, k: 1.35, mood: q ? 'worry' : 'happy', gaze: -.35, near: { x: q ? 30 : 150, y: q ? 206 : 40, pose: q ? 'fist' : 'point' } }) + low(.44, '#0c1c3a');
    }
    // Write the names first
    const a = c.w_03.start, nm = ['അമ്മ', 'ഞങ്ങൾ', 'മോൻ'], x2 = S(t, a + 4.3, a + 5), sv = S(t, a + 6, a + 6.8);
    return wall('#f0d8a8', '#e8a878', '#8a5a44', '#4a2c34', 1330) + bulb(495, 0, 150, lampC, .5) + paper(495, 620, 720, 690, text(0, -250, '10 വർഷം കഴിഞ്ഞ്', 56, '#c0563f') + rep(5, i => { const y = -160 + i * 96, s = S(t, a + 2.3 + i * .35, a + 2.6 + i * .35); return r(-310, y, 620, 80, i > 2 && x2 > .5 ? '#f7d5cc' : '#efe6d2', 10) + text(-285, y + 54, `മുറി ${i + 1}`, 46, INK, { anchor: 'start' }) + (i < 3 ? op(s, text(270, y + 54, nm[i], 48, '#1f6f66', { anchor: 'end' })) : op(1 - x2, p(`70 ${y + 58}H270`, '#a89a88', 6)) + op(x2, cross(240, y + 40, 1))); }), -1.5) + person(t, { look: teacher, x: 200, y: 1010, k: 1.32, mood: sv > .4 ? 'happy' : 'listen', gaze: -.2, near: { x: 170, y: 200, pose: 'write' } }) + op(sv, at(780, 1130, 1.15, r(-120, -110, 240, 200, '#8d6be0', 30) + r(-60, -86, 120, 16, INK, 8) + text(0, 54, '₹', 110, '#ffe6a8')) + rep(3, i => { const u = clamp((t - a - 6 - i * .35) / .5); return u < 1 ? op(u > 0 ? 1 : 0, o(780, mix(880, 1030, u), 34, '#ffca55') + text(780, mix(896, 1046, u), '₹', 42, '#8a5a1c')) : ''; })) + low(.42, '#4a2420');
  });
})();
