// General 04 short: the line between two homes is the son's to draw, with love and limit in one breath.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, kid, child, door, clock, palm, rain, stars, moon, windowBox, sofa, phone, cup, bulb, low, cam, clamp, n } = K;
  const { wall, cloud, paper, frame, heart, suitcase, plane, table, tick, cross, mini, house } = C;
  const { arun, amma, meeraB: meera } = C;
  const hall = (t, warm = 0) => wall(warm ? '#f0c890' : '#6f8f94', warm ? '#e49a72' : '#c9b89a', '#8a4a44', '#4a2838', 1330, '#ffe6bd') + windowBox(350, 250, 290, 330, r(350, 250, 290, 330, grad('#cdeef0', '#f6efbe')) + palm(520, 430, .85, '#3f8f6b', 3 * Math.sin(t)), '#7a4a34', 1);
  const kettle = (x, y, k) => at(x, y, k, p('-60 0Q-76 -86 -40 -100H44Q78 -86 62 0Z', '#91b5df') + p('58 -76Q92 -76 100 -104', '#74aada', 14) + p('-34 -104Q0 -168 38 -104', INK, 10) + e(2, -101, 42, 9, '#e8f7ff'));
  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    if (t < c.f_01.start - .35) {
      // Pulled between two people: every side he takes costs him the other
      const b = c.h_03.start, d = c.h_04.start, side = t < b - .2 ? mix(0, -1, S(t, 0, .5)) : t < d - .2 ? mix(-1, 1, S(t, b - .2, b + .3)) : mix(1, 0, S(t, d - .2, d + .2)), q = t > d;
      return hall(t) + (side < -.4 ? r(540, 0, 540, 1920, 'rgba(30,20,60,.42)') : side > .4 ? r(0, 0, 500, 1920, 'rgba(30,20,60,.42)') : '') +
        person(t, { look: amma, x: 170, y: 850, k: 1.38, mood: q ? 'angry' : side < 0 ? 'happy' : 'hurt', gaze: q ? 0 : side < 0 ? 0 : .5, near: { x: 120, y: 250, pose: 'open' } }) + person(t, { look: meera, x: 890, y: 850, k: 1.38, flip: 1, mood: q ? 'angry' : side < 0 ? 'hurt' : 'happy', gaze: q ? 0 : side < 0 ? .5 : 0, seed: 1, near: { x: 120, y: 250, pose: 'open' } }) +
        at(520 + side * 60, 720, 1, (side < 0 ? flip : at)(0, 0, 1, person(t, { look: arun, x: 0, y: 0, k: 1.55, mood: q ? 'worry' : 'listen', gaze: q ? .5 : .1, near: { x: q ? 20 : 120, y: q ? 310 : 230, pose: q ? 'fist' : 'open' } }))) + low(.44, '#3a1a24');
    }
    if (t < c.f_11.start - .3) return r(0, 0, 1080, 1920, grad('#2f4a6a', '#8a6a7a')) + glow(500, 560, 760, '#ffdf9c', .45) + person(t, { look: arun, x: 480, y: 800, k: 2.6, mood: 'worry', gaze: -.35 - .1 * S(t, c.f_01.start, c.f_01.end), near: { x: 24, y: 200, pose: 'fist', turn: -60 } }) + low(.45, '#1a1a34');
    if (t < c.f_12.start - .3) {
      const a = c.f_11.start, who = S(t, a + 1.7, a + 2.5), other = t > a + 3.6;
      if (other) { const k = S(t, a + 3.7, a + 4.3); return wall('#7a9a8a', '#e8d09a', '#7a4a3a', '#3f2634', 1330, '#fff0c8') + door(360, 330, 380, 1000, '#4f7f6f', { open: 1, inside: '#ffe2a0' }) + person(t, { look: arun, x: 910, y: 860, k: 1.3, flip: 1, mood: 'soft', gaze: 0 }) + person(t, { look: C.uncle, x: 190, y: 780, k: 1.46, mood: 'listen', gaze: 0 }) + person(t, { look: meera, x: 590, y: 760, k: 1.52, flip: 1, mood: 'soft', gaze: 0, lip: .5 * Math.abs(Math.sin(t * 7)) * k, near: { x: mix(40, 124, k), y: mix(320, 220, k), pose: 'open' } }) + low(.42, '#3a1a24'); }
      return hall(t, 1) + person(t, { look: amma, x: 215, y: 800, k: 1.48, mood: 'listen', gaze: 0 }) + person(t, { look: meera, x: mix(640, 930, who), y: 850, k: 1.4, flip: 1, mood: who > .5 ? 'soft' : 'worry', gaze: 0, seed: 1, near: { x: mix(120, 40, who), y: mix(240, 320, who), pose: 'open' } }) + (who > .02 ? person(t, { look: arun, x: mix(1300, 650, who), y: 745, k: 1.58, flip: 1, mood: 'soft', gaze: 0, near: { x: mix(40, 120, S(t, a + 2.4, a + 2.9)), y: mix(320, 236, S(t, a + 2.4, a + 2.9)), pose: 'open' } }) : '') + low(.42, '#4a1f1a');
    }
    if (t < c.f_14.start - .35) {
      // Same sentence, two mouths
      const a = c.f_12.start, two = t > c.f_12.start + 2.5, war = S(t, a + 3.6, a + 4.2), sh = war * 6 * Math.sin(t * 46);
      return r(0, 0, 1080, 1920, two ? grad('#8a2f3f', '#e0744f') : grad('#4f8f8a', '#f0d59a')) + glow(520, 620, 760, two ? '#ffb15c' : '#fff6cf', .5) + g(`translate(${n(sh)} 0)`, person(t, { look: amma, x: 790, y: 800, k: 1.7, flip: 1, mood: two ? (war > .4 ? 'angry' : 'shock') : 'listen', gaze: 0, near: { x: two ? 50 : 40, y: two ? 200 : 322, pose: two ? 'fist' : 'rest' } })) + person(t, { look: two ? meera : arun, x: 270, y: two ? 820 : 760, k: 1.66, mood: two ? 'worry' : 'soft', gaze: 0, near: { x: 122, y: 236, pose: 'open' } }) + bubble(two ? 330 : 330, 360, ['ഇത് ഇങ്ങനെ', 'ചെയ്യാം.'], { size: 54, tail: -1 }) + low(.44, two ? '#3a0f1c' : '#2a3a34');
    }
    const a = c.f_14.start, z = c.f_15.start;
    if (t < z - .35) { const b = a + 2.4, cl = t < b; return cl ? cam(1.04, 540, 880, hall(t, 1) + person(t, { look: amma, x: 280, y: 820, k: 1.72, mood: 'soft', gaze: 0 }) + person(t, { look: arun, x: 770, y: 750, k: 1.86, flip: 1, mood: 'soft', lip: lip(t), gaze: 0, near: { x: 190, y: 252, pose: 'open', turn: 20 } })) + low(.42, '#4a1f1a')
      : hall(t, 1) + person(t, { look: amma, x: 200, y: 810, k: 1.45, mood: t > a + 5 ? 'soft' : 'listen', gaze: 0 }) + person(t, { look: meera, x: 890, y: 840, k: 1.4, flip: 1, mood: 'soft', gaze: 0, seed: 1 }) + person(t, { look: arun, x: 580, y: 740, k: 1.6, flip: 1, mood: 'listen', lip: on('f_14') ? lip(t) : 0, gaze: 0, near: { x: 110, y: 250, pose: 'open' }, far: { x: -40, y: 300, pose: 'open' } }) + low(.42, '#4a1f1a'); }
    // Love first, then the limit, in one line
    const l1 = S(t, z + .05, z + .35), l2 = S(t, z + 1.1, z + 1.4), jn = S(t, z + 2.4, z + 2.9);
    return wall('#f0c890', '#e08a6a', '#8a4a44', '#4a2838', 1330, '#ffe6bd') + op(l1, chip(262, 330, 'സ്നേഹം', { size: 64, bg: '#c2324e', c: '#fff' })) + op(l2, chip(720, 330, 'അതിര്', { size: 64, bg: '#2c4f98', c: '#fff' })) + op(jn, p('150 420Q495 470 850 420', '#fff6cf', 12)) + person(t, { look: amma, x: 230, y: 800, k: 1.46, mood: 'happy', gaze: 0, near: { x: 100, y: 262, pose: 'rest' }, heldNear: at(24, 6, 1, cup(0, 0, .8, '#fff')) }) + person(t, { look: arun, x: 540, y: 730, k: 1.46, mood: 'happy', gaze: .1, near: null }) + person(t, { look: meera, x: 840, y: 800, k: 1.42, flip: 1, mood: 'happy', gaze: 0, seed: 1, near: { x: 100, y: 262, pose: 'rest' } }) + table(1190, '#a5603f', '#5a2f3a', '#ffe0ae') + kettle(520, 1184, 1.05) + low(.42, '#3a1a24');
  });
})();
