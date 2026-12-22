// General 03 short: one couple, one boat. The hull, the weather, and the way they row.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const { anu, jithin } = C;
  const NAV = '#3a2434';
  // The vallam. crack = hull damage, dir: 1 same rhythm, -1 opposite; persons sit inside
  const boat = (t, x, y, k, { tilt = 0, crack = 0, ma = 'soft', mb = 'soft', row = 0, anti = 0, bags = 0, fa = 0, fb = 1, look = 0 } = {}) => at(x, y, k, rot(tilt, 0, 0, (() => {
    const ph = t * 3.2, a1 = row ? Math.sin(ph) : 0, a2 = row ? (anti ? Math.sin(ph * 1.27 + 2) : Math.sin(ph)) : 0;
    const oar = (ox, s, d) => g(`translate(${ox} -10) rotate(${n(d * (26 + 20 * s))})`, p('0 -210V190', '#8a5a3c', 14) + p('-20 170Q-26 260 0 290Q26 260 20 170Z', '#c98a4a'));
    return person(t, { look: anu, x: -190, y: -330, k: .92, legs: 'none', mood: ma, gaze: look, flip: fa, near: { x: 110, y: 236 + 18 * a1, pose: 'fist' } }) + person(t, { look: jithin, x: 190, y: -350, k: .95, legs: 'none', mood: mb, gaze: look, flip: fb, seed: 1, near: { x: 110, y: 236 + 18 * a2, pose: 'fist' } }) + (bags ? rep(2, i => at(-40 + i * 84, -46, .5 * bags, r(-60, -90, 120, 130, ['#c0563f', '#5a6fc0'][i], 24) + p('-26 -90Q0 -130 26 -90', INK, 10))) : '') +
      p('-470 -120Q-400 40 -240 60H240Q400 40 470 -120Q430 -60 360 -40H-360Q-430 -60 -470 -120Z', NAV) + p('-360 -40H360Q430 -60 456 -96Q410 10 240 18H-240Q-410 10 -456 -96Q-430 -60 -360 -40Z', '#7a4634') + p('-330 -14H330', '#e2b04a', 8) + rep(9, i => o(-280 + i * 70, 30, 6, '#e2b04a')) + (crack ? op(crack, p('-60 -40L-34 -8L-58 14L-28 56M-34 -8L4 6', '#170d16', 11) + p('-40 40Q-60 80 -40 100Q-20 80 -40 40', '#8fd8f0')) : '') + (row ? oar(-60, a1, fa ? -1 : 1) + oar(anti ? 330 : 310, a2, anti ? -1 : 1) : '');
  })()));
  const water = (t, y, c1, c2, amp = 10) => rep(4, i => p(`-60 ${y + i * 90}` + rep(9, j => `q${70} ${n(-amp * (1 + .3 * i) * Math.sin(t * 1.6 + i + j * .6) - amp)} ${140} 0`) + 'V2100H-60Z', i % 2 ? c1 : c2).replace('/>', ` opacity="${1 - i * .12}"/>`));
  const day = t => r(0, 0, 1080, 1920, grad('#8fd8e8', '#fdeec4')) + o(800, 380, 70, '#fffbe0') + p('0 820Q200 760 420 810T860 790T1100 820V1000H0Z', '#6fae7a') + rep(5, i => palm(80 + i * 240, 700 + (i % 2) * 30, .95, '#4f8f5a', 3 * Math.sin(t + i)));
  const storm = t => r(0, 0, 1080, 1920, grad('#1b2240', '#5a6a86')) + rep(6, i => e(90 + i * 200, 260 + (i % 2) * 70, 210, 96, i % 2 ? '#3a4464' : '#2c3452')) + (Math.sin(t * 2.3) > .93 ? r(0, 0, 1080, 1920, 'rgba(230,240,255,.35)') : '') + p('700 340L640 520H710L650 700', '#ffe27a', Math.sin(t * 2.3) > .85 ? 14 : .01) + rain(t, 0, 200, 1080, 1100, 60, '#cfe0ff', .55);
  const top = (t, y = 1120) => water(t, y, '#2f8f9a', '#3fa6ae');
  const num = (s, a) => op(a, chip(495, 262, s, { size: 60, bar: '#ffca55' }));
  K.mount(DATA, (t, c, lip) => {
    const bob = 3 * Math.sin(t * 1.5);
    if (t < c.v_05.start - .3) return cam(mix(1.12, 1, S(t, 0, 3)), 540, 960, day(t) + water(t, 1060, '#2f8f9a', '#4fb4ba') + boat(t, mix(430, 520, S(t, 0, 6)), 1190 + bob * 2, .95, { tilt: bob * .6, ma: 'happy', mb: 'happy', row: 1 })) + top(t, 1250) + low(.42, '#0f3a44');
    if (t < c.v_13.start - .3) {
      const a = c.v_05.start, b = c.v_06.start, bg = S(t, b + .4, b + 1.2), old = S(t, b + 2, b + 2.6);
      return day(t) + water(t, 1080, '#2f8f9a', '#4fb4ba') + num('1. വള്ളത്തിന്റെ പണി', S(t, a, a + .3)) + boat(t, 520, 1200 + bob, 1.02, { tilt: bob * .4, bags: bg, ma: 'listen', mb: 'listen' }) + op(old, cloud(250, 560, .78, 1, 1, clip('<circle r="118"/>', r(-130, -130, 260, 260, '#f3d9a8') + mini(0, -10, 1.3, '#f28c6a', '#eda878', '#33202c', 1, 1))) + cloud(740, 540, .78, 1, -1, clip('<circle r="118"/>', r(-130, -130, 260, 260, '#c9dce8') + mini(0, -10, 1.3, '#5fb0c9', '#c98055', '#1c1a28', 0, 1)))) + top(t, 1250) + low(.42, '#0f3a44');
    }
    if (t < c.v_16.start - .3) {
      const a = c.v_13.start, b = c.v_14.start, tl = 7 * Math.sin(t * 2.1);
      const ic = [r(-34, -20, 68, 50, '#8a5a3c', 8) + p('-14 -20V-36H14V-20', '#8a5a3c', 8), text(0, 26, '₹', 72, '#1f6f66'), r(-10, -36, 20, 72, '#e23d4f', 4) + r(-36, -10, 72, 20, '#e23d4f', 4), p('-44 6L0 -36L44 6Z', '#b5563f') + r(-30, 6, 60, 34, '#e9b04a')];
      return storm(t) + num('2. കാലാവസ്ഥ', S(t, a, a + .3)) + ic.map((s, i) => op(S(t, b + [0, .55, 1.05, 1.6][i], b + .2 + [0, .55, 1.05, 1.6][i]), at(165 + i * 220, 500 + 14 * Math.sin(t * 3 + i), 1.05, o(0, 0, 72, '#fffdf2') + s))).join('') + water(t, 1060, '#26425f', '#32567a', 26) + boat(t, 520, 1190 + tl * 2.4, .9, { tilt: tl, ma: 'worry', mb: 'worry' }) + water(t, 1250, '#26425f', '#32567a', 22) + low(.42, '#0c1a2c');
    }
    if (t < c.v_20.start - .35) {
      const a = c.v_16.start, b = c.v_17.start, an = t > b + 3.1, sp = an ? (t * 26) % 360 : 0;
      return (an ? r(0, 0, 1080, 1920, grad('#c9785a', '#f3cf9a')) + rep(5, i => palm(80 + i * 240, 720, .95, '#5a5a4a', 3)) + p('0 820Q200 760 420 810T860 790T1100 820V1000H0Z', '#7a7a54') : day(t)) + num('3. തുഴയുന്ന രീതി', S(t, a, a + .3)) + water(t, 1060, '#2f8f9a', '#4fb4ba') + boat(t, 520 + (an ? 14 * Math.sin(t * 4) : 0), 1180 + bob, .98, { tilt: an ? 5 * Math.sin(t * 3.4) : bob * .4, row: t > a + .3 ? 1 : 0, anti: an, ma: an ? 'angry' : 'happy', mb: an ? 'angry' : 'happy', fa: an, fb: an ? 0 : 1 }) + (an ? p('330 520H170M206 484L166 520L206 556M700 520H860M824 484L864 520L824 556', '#c2324e', 18) : op(S(t, b + .6, b + 1), p('280 520H720M684 484L724 520L684 556', '#1f6f66', 18))) + top(t, 1260) + low(.42, '#0f3a44');
    }
    if (t < c.v_21.start - .3) { const tl = 13 * Math.sin(t * 2.6); return storm(t) + water(t, 1000, '#26425f', '#32567a', 46) + boat(t, 520, 1140 + tl * 4, .96, { tilt: tl, row: 1, ma: 'worry', mb: 'worry' }) + water(t, 1240, '#26425f', '#32567a', 34) + low(.42, '#0c1a2c'); }
    if (t < c.t_07.start - .35) { const a = c.v_21.start; return cam(mix(1.2, 1, S(t, a + .9, a + 2.6)), 540, 1140, r(0, 0, 1080, 1920, grad('#9fc4e0', '#fbe3c4')) + o(300, 420, 70, '#fff6d4') + p('0 860Q300 810 620 850T1100 840V1000H0Z', '#8aa89a') + water(t, 1060, '#4f9aa8', '#66b0ba', 3) + boat(t, 520, 1170 + bob * .5, .98, { crack: 1, ma: 'soft', mb: 'soft' }), 1) + water(t, 1270, '#4f9aa8', '#66b0ba', 3) + low(.42, '#1a3a44'); }
    // They stop glaring at each other and look the same way: at the weather
    const a = c.t_07.start, k = S(t, a + .7, a + 1.1), tl = mix(7, 3, k) * Math.sin(t * 2.2);
    return storm(t) + op(k * .8, glow(900, 520, 500, '#ffdf9c', .8)) + water(t, 1060, '#26425f', '#32567a', 22) + boat(t, 520, 1180 + tl * 2, 1.02, { tilt: tl, row: k > .3 ? 1 : 0, ma: k > .3 ? 'soft' : 'angry', mb: k > .3 ? 'soft' : 'angry', fa: 0, fb: k > .3 ? 0 : 1 }) + water(t, 1250, '#26425f', '#32567a', 18) + low(.42, '#0c1a2c');
  });
})();
