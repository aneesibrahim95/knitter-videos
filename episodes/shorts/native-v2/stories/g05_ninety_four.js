// General 05 short: the famous 94 per cent came from seven divorces, tested on the same couples.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const { vinod, priya } = C;
  const gauge = (x, y, k, v, lab, c = '#e23d4f') => at(x, y, k, `<path d="M-230 0A230 230 0 0 1 230 0" fill="none" stroke="#2a2350" stroke-width="66"/><path d="M-230 0A230 230 0 0 1 230 0" fill="none" stroke="${c}" stroke-width="46" stroke-dasharray="${n(722 * v)} 800"/>` + rot(-90 + 180 * v, 0, 0, p('0 10V-170', '#fffdf2', 14)) + o(0, 0, 26, '#fffdf2') + (lab ? text(0, 128, lab, 130, '#fff1b0', { stroke: INK, sw: 18 }) : ''));
  const pair = (x, y, k, i, ap = 0, sad = 0) => mini(x - 34 * k - ap, y, k, ['#5a8fd8', '#39a98f', '#d9782d', '#8d6be0', '#c0563f', '#3f8f6b', '#b85a8a'][i % 7], ['#c98055', '#d9905f', '#b9734c'][i % 3], '#231a2c', 0, sad) + mini(x + 38 * k + ap, y + 8 * k, k * .96, ['#ff8f7a', '#f3c14b', '#c9709a', '#6fc3b6', '#e9b04a', '#ff5876', '#7fa8e8'][i % 7], ['#eba475', '#f0ad80', '#dc9563'][i % 3], '#2a1b2c', 1, sad);
  K.mount(DATA, (t, c, lip) => {
    if (t < c.m_02.start - .3) {
      const s = S(t, 2.7, 3.2), v = .94 * S(t, 4.3, 5.4);
      return r(0, 0, 1080, 1920, grad('#1b2352', '#5a4a8a')) + glow(495, 560, 760, '#8fb8ff', .4) + sofa(40, 1010, 1000, ['#2a2350', '#3d3570', '#4d4488']) + person(t, { look: vinod, x: 250, y: 900, k: 1.45, mood: v > .5 ? 'worry' : 'listen', gaze: -.1, near: { x: 130, y: 250, pose: 'rest' } }) + person(t, { look: priya, x: 800, y: 905, k: 1.43, flip: 1, mood: v > .5 ? 'shock' : 'listen', gaze: -.1, seed: 1 }) +
        r(200, 230, 600, 470, INK, 36) + r(216, 246, 568, 438, grad('#3a2a6a', '#6a3f7a'), 26) + (t < 2.7 ? o(500, 440, 90, '#ffffff22') + p('475 390L560 440L475 490Z', '#fffdf2') + r(250, 620, 500, 12, '#ffffff44', 6) + r(250, 620, 500 * t / 7.7, 12, '#ff5876', 6) : op(s, text(500, 318, 'ഡിവോഴ്സ്?', 58, '#ffd1da') + gauge(500, 540, .84, v, v > .05 ? Math.round(v * 100) + '%' : ''))) + low(.42, '#0f1238');
    }
    if (t < c.m_03.start - .3) {
      const a = c.m_02.start, b = a + 3.1, one = S(t, a, a + 2);
      return r(0, 0, 1080, 1920, grad('#f4dcae', '#e39a78')) + r(0, 1330, 1080, 590, '#8c4a44') + (t < b ? at(495, 740, mix(1.5, .9, one), r(-250, -330, 500, 660, '#fffaf0', 18) + r(-190, -260, 380, 30, '#8a7ab8', 8) + rep(9, i => r(-190, -190 + i * 48, [380, 340, 370, 300, 380, 330, 360, 380, 240][i], 16, '#d9cfe0', 6)) + text(0, 300, '94%', 90, '#e23d4f')) + op(one, `<g transform="translate(620 930)"><circle r="150" fill="#cfeefa66" stroke="${INK}" stroke-width="22"/>${p('110 110L240 250', INK, 40)}</g>`)
        : rep(7, i => { const s = S(t, b + i * .17, b + .15 + i * .17), k = S(t, b + 1.3, b + 2), x = i < 4 ? 165 + i * 220 : 275 + (i - 4) * 220, y = i < 4 ? 480 : 830; return op(s, pair(x, y, .98, i, 16 * k, k > .5) + op(k, p(`${x + 2} ${y - 60}l14 60l-26 54l22 90`, '#e23d4f', 8))); }) + chip(495, 1190, '7 ദമ്പതികൾ', { size: 72, bar: '#e23d4f', a: S(t, b + 1, b + 1.3) })) + low(.42, '#5a2a24');
    }
    if (t < c.m_04.start - .3) {
      const a = c.m_03.start, b = a + 2.75, k = S(t, a + .3, a + 1.2);
      if (t < b) return wall('#cfe6dc', '#8fc3b6', '#7a5a4a', '#4a3438') + person(t, { look: C.uncle, x: 330, y: 720, k: 1.75, mood: 'happy', gaze: .45, near: { x: 176, y: 262 + 8 * Math.sin(t * 13), pose: 'write', turn: 26 } }) + table(1170, '#a5684a', '#5a3438', '#e0a878') + paper(690, 1080, 350, 300, text(0, -92, 'ചോദ്യം', 46, INK) + rep(4, i => r(-130, -50 + i * 44, 260 * clamp(k * 4 - i), 14, '#8a7ab8', 6)), 4) + op(S(t, a + .1, a + .4), paper(690, 560, 330, 300, text(0, -84, 'ഉത്തരം', 46, '#1fa36b') + rep(3, i => tick(-100, -28 + i * 58, .62) + r(-66, -34 + i * 58, 180, 14, '#9fd8b8', 6)), -5)) + low(.42, '#24403c');
      const q = t - b;
      return r(0, 0, 1080, 1920, grad('#3a2a6a', '#8a4a7a')) + gauge(495, 560, .95, .94, '94%') + rep(7, i => pair(130 + i * 122, 930, .56, i)) + `<g transform="rotate(${n(q * 70)} 495 930)"></g>` + p('150 860Q100 640 250 500', '#ffd166', 16) + p('218 500L262 486L262 536', '#ffd166', 16) + p('740 500Q890 640 840 850', '#ffd166', 16) + p('808 820L842 864L872 816', '#ffd166', 16) + low(.42, '#1f1240');
    }
    const a = c.m_04.start, fall = S(t, a + 1, a + 2.2), v = mix(.94, .3, fall) + .05 * Math.sin(t * 5) * fall, z = t > c.m_04.end + .1;
    if (z) return wall('#5a4a8a', '#e39a88', '#5a3450', '#33203c', 1330, '#ffd9c0') + bulb(495, 0, 260, '#ffcf87', .5) + sofa(40, 960, 1000) + person(t, { look: vinod, x: 290, y: 800, k: 1.52, legs: 'sit', mood: 'happy', gaze: 0 }) + person(t, { look: priya, x: 770, y: 805, k: 1.5, flip: 1, legs: 'sit', mood: 'laugh', gaze: 0, seed: 1 }) + low(.38, '#2a1440');
    return r(0, 0, 1080, 1920, grad('#1f5a62', '#5fb0a0')) + gauge(495, 600, 1.05, v, '', '#ffb545') + op(fall, text(495, 762, '?', 150, '#fff1b0', { stroke: INK, sw: 18 })) + rep(4, i => { const x = mix(1200 + i * 220, 170 + i * 216, S(t, a + i * .1, a + 1 + i * .1)); return pair(x, 990 - 8 * Math.abs(Math.sin(t * 6 + i)), .9, i + 2); }) + low(.42, '#0f343c');
  });
})();
