// Series 03 short: Sneha sends three sarees and a long message. Rahul sends back "OK".
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, clock, stars, moon, windowBox, bulb, low, cam, clamp, cup, phone, sofa } = K;
  const sneha = { skin: '#f3ae84', sh: '#c46f5c', hair: '#3a1f2e', hi: '#6b3b50', blush: '#f07a6c', cut: 'long', wear: 'tee', top: ['#ff7a6b', '#c94367'], shade: '#ad3a60', trim: '#ffe3d1', legs: '#3b3a78', leg2: '#6a68b8', lips: '#a3294b' };
  const rahul = { skin: '#cf8a5e', sh: '#985443', hair: '#1f1b2b', hi: '#474060', blush: '#c5644d', cut: 'crop', wear: 'shirt', top: ['#6aa9e8', '#3a6bb8'], shade: '#345f9f', trim: '#e6f3ff', legs: '#2a2f52', leg2: '#474e7c', specs: '#20203a' };
  const clientA = { skin: '#c47a50', sh: '#8c4838', hair: '#5f5a6c', hi: '#8f8a9c', cut: 'short', wear: 'shirt', top: ['#4a4f6a', '#2f3350'], shade: '#2a2d46', trim: '#c9cfe6', beard: 'mous' };
  const clientB = { skin: '#eda06e', sh: '#bb604c', hair: '#2a1822', hi: '#5a3244', cut: 'bun', wear: 'kurta', top: ['#3f9c8f', '#256a68'], shade: '#22605f', trim: '#dff5ee', lips: '#8d2348' };
  const SAREE = [['#e8476a', '#ffd166'], ['#2f9e8f', '#fff0c9'], ['#6b5bd6', '#ffb1c8']];
  const saree = (x, y, k, i) => at(x, y, k, r(-100, -150, 200, 300, '#fffaf2', 20) + r(-88, -138, 176, 276, ['#ffe0d6', '#d9f3ec', '#e4e0ff'][i], 14) + p('-8 -112q16 -20 24 0', INK, 6) + p('-62 -92Q0 -122 66 -92L58 116H-54Z', SAREE[i][0]) + p('-62 -92L20 116H-20Q-50 20 -62 -92Z', SAREE[i][1]) + rep(4, j => p(`${-30 + j * 26} -30V108`, SAREE[i][1], 3)));
  const OK = 'ഓക്കെ';

  // The chat, filling the frame
  function chat(t, { shots, msg, reply, scroll = 0 }) {
    const lines = ['കസിന്റെ കല്യാണത്തിന് ഉടുക്കാൻ', 'ഇതിൽ ഏതാണ് നല്ലത്?', 'നിനക്ക് ഏതാണ് ഇഷ്ടമായത്?'];
    return r(0, 0, 1080, 1920, grad('#ffe9dd', '#f7c6c0')) + rep(16, i => o((i * 271) % 1080, (i * 389) % 1900, 26, '#f9d6cd')) + g('translate(0 84)', r(0, -90, 1080, 320, '#c94367') + clip('<circle cx="180" cy="160" r="50"/>', o(180, 160, 50, '#dff0ff') + at(180, 160, .4, front(t, rahul, 'soft'))) + text(256, 178, 'രാഹുൽ', 52, '#fff', { anchor: 'start' }) +
      g(`translate(0 ${-scroll})`, r(150, 300, 770, 400, '#fffaf2', 40) + rep(3, i => op(shots(i), saree(290 + i * 245, 500 + 24 * (1 - shots(i)), 1.08, i))) +
        op(msg, r(230, 730, 690, 300, '#ffd9c9', 40) + lines.map((l, i) => text(268, 812 + i * 82, l, 37, '#5a2338', { anchor: 'start', w: 700, max: 610 })).join('')) +
        op(reply, at(210, 1130, .7 + .3 * reply, r(-100, -56, 250, 112, '#ffffff', 38) + text(25, 18, OK, 54, INK)))));
  }
  const office = (t, eve = 0) => r(0, 0, 1080, 1920, grad(eve ? '#5b3b78' : '#cfeaf2', eve ? '#e27d6a' : '#8fc3da')) + windowBox(110, 270, 760, 470, r(110, 270, 760, 470, eve ? grad('#6a4a9a', '#ff9d7a') : grad('#8fd3f0', '#e8f8ff')) + (eve ? o(640, 640, 74, '#ffe0a0') : o(740, 380, 52, '#fffbe0')) + rep(7, i => r(110 + i * 112, 520 + ((i * 83) % 130), 96, 300, eve ? (i % 2 ? '#4a3270' : '#5a3b80') : (i % 2 ? '#6aa7c6' : '#7fb8d2')) + (eve ? rep(4, j => r(128 + i * 112 + (j % 2) * 36, 560 + ((i * 83) % 130) + Math.floor(j / 2) * 50, 18, 24, '#ffd98f')) : '')), eve ? '#3a2558' : '#3f6f8c', 2);
  const desk = (c1, c2) => r(0, 1190, 1080, 730, grad(c1, c2)) + r(0, 1190, 1080, 20, '#fff0dc');

  K.mount(DATA, (t, c, lip) => {
    const on = id => t >= c[id].start - .02 && t < c[id].end + .02;
    // 1. A long message; two syllables back
    if (t < c.s_07.start - .2) return chat(t, { shots: i => S(t, -.3 + i * .25, .1 + i * .25), msg: S(t, .75, 1.15), reply: S(t, 3.05, 3.3), scroll: 60 * S(t, 2.8, 3.3) }) + (t > 3.3 ? op(.5 * S(t, 3.6, 4.6), r(0, 0, 1080, 1070, '#5a2338')) : '') + low(.3, '#c94367');
    // 2. Opens it again, and again
    if (t < c.s_08.start - .1) {
      const a = c.s_07.start, u = (t - a) / .82, lit = (u % 1) < .68, n = Math.floor(clamp(u, 0, 2.9));
      return office(t) + desk('#e8a08a', '#a5475f') + person(t, { look: sneha, x: 400, y: 690, k: 1.85, mood: 'worry', gaze: lit ? .6 : .15, tilt: lit ? 3 : 0, near: { x: 150, y: lit ? 210 : 262, pose: 'rest' }, heldNear: at(6, -26, 1.2, phone(1, lit ? '#fff7e0' : '#33305a') + (lit ? text(0, -14, OK, 17, INK, { max: 42 }) : '')) }) + r(0, 1195, 1080, 725, grad('#e8a08a', '#a5475f')) + r(0, 1195, 1080, 18, '#fff0dc') + cup(860, 1200, 1.5, '#fffdf2') + low(.42, '#4a1630');
    }
    // 3. The word grows while she explains it to herself
    if (t < c.s_13.start - .25) {
      const a = c.s_08.start, b = c.s_09.start, grow = S(t, a, c.s_09.end), eve = S(t, b - .3, b + 1), sure = S(t, b + 2.6, b + 3.6);
      const th1 = hump(t, a + .5, a + 2.7), th2 = hump(t, a + 2.7, b + .2);
      return op(1, office(t)) + op(eve, office(t, 1)) + op(.92, at(495, mix(560, 640, grow), 1, rot(-3 + 1.5 * Math.sin(t * 1.3), 0, 0, text(0, 60, OK, mix(150, 400, grow), eve > .5 ? '#3a1a48' : '#c94367', { max: 830 })))) +
        op(th1, bubble(330, 330, ['ഇന്നലെ പറഞ്ഞത്', 'ഇഷ്ടപ്പെട്ടില്ല?'], { size: 40 }) + o(440, 470, 14, '#fffdf2') + o(462, 510, 9, '#fffdf2')) + op(th2, bubble(660, 330, ['എന്റെ', 'വീട്ടുകാരോ?'], { size: 40 }) + o(560, 470, 14, '#fffdf2') + o(540, 510, 9, '#fffdf2')) +
        person(t, { look: sneha, x: 470, y: mix(730, 800, grow), k: mix(1.75, 1.5, grow), mood: sure > .5 ? 'angry' : 'hurt', gaze: mix(.3, .1, sure), lip: 0, near: { x: mix(80, 40, sure), y: mix(110, 326, S(t, b, b + .8)), pose: sure > .5 ? 'fist' : 'rest', turn: -30 } }) + r(0, 1290, 1080, 630, grad(eve > .5 ? '#6b2f58' : '#e8a08a', eve > .5 ? '#33163a' : '#a5475f')) + r(0, 1290, 1080, 16, '#ffd9c9') + low(.46, '#2a0e2c');
    }
    // 4. Back to noon, on his side of the phone
    if (t < c.s_14.start - .15) {
      const a = c.s_13.start - .25, q = S(t, a + .1, a + 1.9);
      return r(0, 0, 1080, 1920, grad('#22345c', '#4f86b8')) + rep(8, i => op(.22, r(0, ((i * 240 - t * 800) % 1920 + 1920) % 1920, 1080, 22, '#dff0ff'))) + clock(495, 730, 3.2, mix(18, 12, q), 0, { rim: '#16203f' }) + p('250 340A460 460 0 0 1 760 360', '#dff0ff', 20) + p('300 272L238 346L334 362', '#dff0ff', 20) + low(.4, '#0e1838');
    }
    if (t < c.a_11.start - .3) {
      const a = c.s_14.start, b = c.s_15.start, buzz = hump(t, a + 1.7, a + 2.6, .1), look = S(t, a + 2.6, a + 3.1) - S(t, b + 2.6, b + 3.2), type = t > b + .3 && t < b + 1.6;
      const board = r(140, 270, 720, 440, '#16203f', 16) + r(158, 288, 684, 404, '#f4f9ff', 8) + rep(5, i => r(220 + i * 120, 640 - [110, 170, 140, 230, 280][i] * S(t, a - .2 + i * .12, a + .5 + i * .12), 74, [110, 170, 140, 230, 280][i] * S(t, a - .2 + i * .12, a + .5 + i * .12), ['#6aa9e8', '#ff7a6b', '#6aa9e8', '#ffd166', '#2f9e8f'][i], 6)) + p('200 640H800', '#16203f', 6);
      if (t > b - .1) { // his hands under the table
        return r(0, 0, 1080, 1920, grad('#2a2f52', '#171b38')) + r(0, 0, 1080, 330, '#8a5a48') + r(0, 330, 1080, 34, '#5f3a34') + glow(500, 780, 600, '#dff0ff', .4) + rot(-6, 495, 820, r(275, 440, 440, 780, '#0d1024', 60) + r(297, 462, 396, 736, '#fff3ea', 44) + r(297, 462, 396, 96, '#c94367', 44) + r(297, 510, 396, 48, '#c94367') + text(495, 528, 'സ്നേഹ', 40, '#fff') + rep(3, i => saree(390 + i * 105, 650, .46, i)) + r(330, 750, 330, 110, '#ffd9c9', 22) + rep(3, i => r(352, 774 + i * 26, 270 - i * 50, 10, '#c98a86', 5)) +
          op(S(t, b + 1.4, b + 1.6), r(500, 900, 170, 84, '#cfe6ff', 28) + text(585, 958, OK, 42, INK)) + r(320, 1040, 350, 84, '#ffffff', 30) + (type ? text(350, 1096, [...'ഓക്കെ'].slice(0, Math.max(1, Math.round((t - b - .3) * 5))).join('').replace(/\u0d4d$/, ''), 42, INK, { anchor: 'start' }) : '')) +
          at(860 - (type ? 14 * Math.abs(Math.sin(t * 13)) : 0), 1210, 1.5, rot(-128, 0, 0, r(-40, -44, 290, 88, rahul.skin, 44) + r(196, -26, 44, 50, '#eab48c', 20))) + low(.42, '#0a0d22');
      }
      return r(0, 0, 1080, 1920, grad('#d6e6f2', '#8fb3cf')) + board + person(t, { look: clientA, x: 190, y: 610, k: 1.18, mood: 'listen', lip: .4 + .4 * Math.sin(t * 10), near: { x: 120, y: 230, pose: 'point' } }) + person(t, { look: clientB, x: 860, y: 640, k: 1.12, flip: 1, mood: 'soft', seed: 1 }) +
        r(0, 1060, 1080, 60, '#a86f55') + person(t, { look: rahul, x: 470, y: 760, k: 1.6, mood: look > .4 ? 'worry' : 'listen', gaze: look * .95, near: { x: 60, y: 300, pose: look > .3 ? 'rest' : 'write' } }) + r(0, 1235, 1080, 685, grad('#8a5a48', '#4a2c38')) + r(0, 1235, 1080, 20, '#d9a98a') + r(90, 1212, 250, 26, '#ffffff', 5) + r(110, 1200, 230, 18, '#dfeaf5', 4) +
        at(735, 1206, 1, rot(buzz * 3 * Math.sin(t * 90), 0, 0, r(-70, -14, 150, 26, '#16203f', 12) + op(buzz, p('-96 -40q-22 22 0 48M106 -40q22 22 0 48', '#c94367', 9)))) + low(.42, '#1a1430');
    }
    // 5. Evening. The accusation stays unsent; the feeling gets said
    const a = c.a_11.start, first = t < a + 2.35, tell = S(t, a + 2.4, a + 2.9), ease = S(t, a + 4.4, a + 5.1), end = S(t, c.a_11.end - .1, c.a_11.end + .4);
    const home = r(0, 0, 1080, 1920, grad('#4a2f6b', '#c9607a')) + windowBox(120, 260, 290, 340, r(120, 260, 290, 340, grad('#1f2358', '#7a5aa8')) + stars(120, 260, 290, 200, 10, '#fff', t) + moon(320, 360, 30), '#2f1c48', 1) + bulb(690, 0, 260, '#ffe1b0', .5) + r(0, 1320, 1080, 600, grad('#5a2a50', '#2a1436')) + sofa(80, 940, 900, ['#33204e', '#5a3a7c', '#6e4a92']);
    const cross = S(t, a + 1.5, a + 2);
    return home + person(t, { look: rahul, x: 760, y: 800, k: 1.46, flip: 1, legs: 'sit', mood: end > .5 ? 'laugh' : ease > .5 ? 'happy' : tell > .5 ? 'listen' : 'tired', gaze: .05, near: { x: mix(40, 130, end), y: mix(322, 196, end), pose: 'rest' }, heldNear: end > .1 ? at(4, -26, 1.15, phone(1, '#fff3ea') + r(-18, -58, 12, 30, SAREE[0][0]) + r(-4, -58, 12, 30, SAREE[1][0]) + r(10, -58, 12, 30, SAREE[2][0])) : '' }) +
      person(t, { look: sneha, x: 310, y: 800, k: 1.46, legs: 'sit', mood: first ? 'angry' : end > .5 ? 'laugh' : ease > .6 ? 'soft' : 'worry', gaze: .05, lip: !first && on('a_11') ? lip(t) : 0, near: { x: mix(40, 100, tell - end), y: mix(322, 190, tell - end), pose: 'open', turn: -40 * tell } }) +
      op((1 - S(t, a + 2.3, a + 2.7)) * S(t, a - .1, a + .3), bubble(390, 500, ['നീ എന്താ ഇങ്ങനെ?'], { size: 48, tail: -1, bg: '#ffd9d9' }) + (cross ? p(`180 500H${180 + 420 * cross}`, '#e8304e', 14) : '')) + low(.44, '#1c0a28');
  });
})();
