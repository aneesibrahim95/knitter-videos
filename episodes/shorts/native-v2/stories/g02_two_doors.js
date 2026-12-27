// General 02 short: one forwarded message lands in two neighbouring houses, a green door and a red door.
(() => {
  const { S, hump, mix, rnd, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, person, bust, stars, moon, windowBox, bulb, low, cam, clamp, cup, phone, palm } = K;
  const raghu = { skin: '#d08c5c', sh: '#985440', hair: '#5b5566', hi: '#8a8496', brow: '#4a4456', blush: '#c86a4c', cut: 'short', beard: 'mous', mous: '#4a4456', wear: 'shirt', top: ['#f3ead2', '#cdbd97'], shade: '#b9a77f', trim: '#fffaf0', legs: '#f6eedb', leg2: '#e2b04a' };
  const suma = { skin: '#e09a68', sh: '#ab5e49', hair: '#3a2c40', hi: '#6b5a72', blush: '#dc7058', cut: 'bun', wear: 'saree', top: ['#2f9a72', '#1e6a53'], shade: '#1b5c49', trim: '#f0c659', drape: '#5bbf8e', drape2: '#2f8f6c', legs: '#247a5d', leg2: '#f0c659', bangle: '#f0c659', lips: '#a8485a' };
  const vivek = { skin: '#d8895a', sh: '#9c4f3e', hair: '#241a2e', hi: '#4a3a56', blush: '#cc6048', cut: 'curly', beard: 'stubble', wear: 'tee', top: ['#e8a33a', '#b8702a'], shade: '#a25f26', trim: '#fff0c8', legs: '#3a3f66', leg2: '#565c88' };
  const nisha = { skin: '#eda472', sh: '#bb614c', hair: '#2c1a30', hi: '#5a3654', blush: '#ea6a5a', cut: 'long', wear: 'kurta', top: ['#d8405e', '#982a4c'], shade: '#872645', trim: '#ffd6b8', legs: '#4a2c4e', leg2: '#e79a8b', bangle: '#ffd166', lips: '#a3294b' };
  const uncle = { skin: '#c98a5e', sh: '#94523f', hair: '#d8d4e0', hi: '#ffffff', brow: '#b8b2c6', blush: '#c0644a', cut: 'bald', beard: 'mous', mous: '#d8d4e0', wear: 'shirt', top: ['#8fb8d8', '#5f88b0'], shade: '#527aa0', trim: '#e6f2fb', legs: '#fffaf0', leg2: '#c9a24a', specs: '#3a2f45' };
  const G = '#2f9a68', R = '#cf3f4a', lamp = '#ffd27a';
  const heart = (x, y, k, c) => at(x, y, k, p('0 30C-60 -14 -34 -58 0 -30C34 -58 60 -14 0 30Z', c));

  const dusk = t => r(-400, -500, 1900, 3000, grad('#2a2a66', '#f0906c')) + stars(0, -100, 1080, 560, 34, '#fff1c9', t) + moon(850, 250, 40) + palm(40, 560, 1.7, '#241f52', 3 * Math.sin(t * .9)) + palm(1000, 640, 1.4, '#241f52', 3 * Math.sin(t * .9 + 1));
  // One narrow house. lit: window light 0..1; who: what is seen through the window; open: door
  const house = (x, c, roof, lit, who = '', open = 0, ping = 0) => p(`${x - 30} 640L${x + 210} 430L${x + 450} 640Z`, roof) + rep(6, i => r(x - 24 + i * 78, 626, 70, 34, i % 2 ? '#a5483f' : '#b8584a', 12)) + r(x, 650, 420, 740, grad('#e9d3b4', '#b9917a')) +
    r(x + 34, 722, 214, 232, '#4a2f3e', 8) + r(x + 48, 736, 186, 204, '#27264f') + op(lit, r(x + 48, 736, 186, 204, grad('#ffe7ac', '#f2ad68'))) + clip(`<rect x="${x + 48}" y="736" width="186" height="204"/>`, who) + r(x + 137, 736, 8, 204, '#4a2f3e') +
    (ping ? op(ping, glow(x + 141, 860, 220, '#9fe6ff', .95)) : '') + K.door(x + 262, 900, 130, 470, c, { open, inside: '#ffd79a', frame: '#4a2f3e' }) + r(x - 8, 1370, 436, 40, '#7a4a48');
  const lane = (t, a = {}) => dusk(t) + house(60, G, '#7a3338', a.lit ?? .6, a.left || '', a.open || 0, a.ping || 0) + house(600, R, '#5e2f4a', a.lit ?? .6, a.right || '', a.open || 0, a.ping || 0) + r(-400, 1400, 1900, 1100, grad('#5a3650', '#2b1c3e')) + p('360 1400H720L980 1920H120Z', '#75485a') + r(486, 1080, 108, 330, '#8f6a62') + r(478, 1066, 124, 24, '#a98174', 6);
  const room = (c1, c2, floor, s) => r(0, 0, 1080, 1920, grad(c1, c2)) + r(0, 1330, 1080, 590, floor) + s;
  const greenRoom = (t, s) => room('#cfe6bd', '#e8b877', grad('#8a4b3c', '#4d2830'), windowBox(110, 270, 270, 340, r(110, 270, 270, 340, grad('#3b3a7a', '#d9786a')) + palm(300, 420, .8, '#28265a', 3 * Math.sin(t)), '#2a7a58', 1) + s);
  const redRoom = (t, s) => room('#6f3a63', '#d9705e', grad('#5a2a40', '#33182e'), windowBox(690, 270, 250, 330, r(690, 270, 250, 330, grad('#1f2252', '#6a4a86')) + stars(690, 270, 250, 240, 9, '#fff', t), '#8f2f42', 1) + s);
  // College-days photograph on the red house wall
  const photo = (x, y, k) => at(x, y, k, r(-130, -110, 260, 220, '#fff3dc', 8) + clip('<rect x="-114" y="-94" width="228" height="170"/>', r(-114, -94, 228, 170, grad('#8fd8e6', '#f6e7a8')) + bust(.8, -46, 10, .38, { ...vivek, beard: null }, 'laugh') + bust(.8, 52, 18, .36, nisha, 'laugh')));

  K.mount(DATA, (t, c, lip) => {
    // 1. Two houses, one message
    if (t < c.c_12.start - .15) {
      const a = c.c_11.end - .55, png = hump(t, a, a + 1.6, .2), z = mix(1.16, 1, S(t, 0, 2.2));
      return cam(z, 540, 880, lane(t, { ping: png, lit: .7 })) + rep(2, i => op(png, at(201 + i * 540, 700 - 26 * S(t, a, a + .5), 1 + .05 * Math.sin(t * 20), r(-62, -46, 124, 84, '#fffdf2', 24) + p('-14 34L0 62L18 34Z', '#fffdf2') + rep(3, j => r(-40, -26 + j * 18, [80, 66, 44][j], 8, i ? R : G, 4))))) + low(.42, '#1a1236');
    }
    // 2. The same words land differently in each house
    if (t < c.c_13.start - .25) {
      const a = c.c_12.start, sink = S(t, a + 1.3, a + 2.6), rise = S(t, a + 3.2, a + 5), sci = S(t, a + 5.3, a + 5.6), love = t < a + 2.5;
      const box = (y, h, s) => clip(`<rect x="0" y="${y}" width="1080" height="${h}"/>`, s);
      const read = { x: 110, y: 214, pose: 'rest', turn: -70 };
      return box(0, 800, r(0, 0, 1080, 800, grad('#cfe6bd', '#e8b877')) + person(t, { look: suma, x: 250, y: 420, k: 1.25, mood: rise > .4 ? 'happy' : 'listen', gaze: .4 }) + person(t, { look: raghu, x: 800, y: 400, k: 1.28, flip: 1, mood: rise > .4 ? 'happy' : 'listen', gaze: rise > .7 ? 0 : .6, near: read, heldNear: rot(20, 0, 0, phone(.9, '#d9f6ff')) }) + op(love ? .5 : 0, r(0, 0, 1080, 800, '#142a2a')) + heart(525, 560, .6 + 1.5 * rise, G)) +
        box(800, 1120, r(0, 800, 1080, 1120, grad('#7a3f68', '#d9705e')) + person(t, { look: vivek, x: 270, y: 1010, k: 1.3, mood: sink > .5 ? 'worry' : 'listen', gaze: .6, near: read, heldNear: rot(20, 0, 0, phone(.9, '#d9f6ff')) }) + person(t, { look: nisha, x: 800, y: 1010, k: 1.27, flip: 1, mood: sink > .5 ? 'hurt' : 'listen', gaze: sink > .5 ? .55 : .3, seed: 1 }) + op(!love && t < a + 5.2 ? .5 : 0, r(0, 800, 1080, 1120, '#1c0f2c')) + heart(525, 1150, 1.9 - 1.45 * sink, R)) +
        r(0, 788, 1080, 24, '#fff3dc') + op(sci, at(495, 800, mix(1.5, 1, sci), rot(-5, 0, 0, r(-330, -66, 660, 132, '#c62f3d', 18) + r(-316, -52, 632, 104, '#fff3dc', 12) + text(0, 24, 'ശാസ്ത്രം തെളിയിച്ചത്', 58, '#c62f3d', { max: 580 })))) + low(.4, '#2a0f2a');
    }
    // 3. Behind the green door, an uncle reads it out loud
    if (t < c.c_15.start - .2) {
      const a = c.c_13.start;
      return greenRoom(t, person(t, { look: suma, x: 830, y: 690, k: 1.18, flip: 1, mood: 'worry', gaze: .25, seed: 1 }) + person(t, { look: raghu, x: 640, y: 660, k: 1.18, flip: 1, mood: 'soft', gaze: .1, seed: 2 }) + r(0, 1200, 1080, 60, '#6b3a34', 14) +
        person(t, { look: uncle, x: 330, y: 700, k: 1.72, mood: 'happy', lip: t > a ? .25 + .55 * Math.abs(Math.sin(t * 8.5)) : 0, gaze: .1 + .12 * Math.sin(t * 2), tilt: -3, near: { x: 138, y: 176, pose: 'rest', turn: -40 }, heldNear: rot(16, 0, 0, phone(1, '#d9f6ff')) })) + low(.42, '#3a1a24');
    }
    // 4. Behind the red door, nobody says a word
    if (t < c.c_17.start - .2) {
      const a = c.c_15.start, z = S(t, a, a + 3), look = hump(t, a + 1.5, a + 2.9, .4);
      return cam(mix(1, 1.12, z), 540, mix(860, 830, z), redRoom(t, photo(290, 390, .95) + K.sofa(70, 960, 930, ['#4a2348', '#6b3560', '#83466f']) + person(t, { look: vivek, x: 270, y: 720, k: 1.4, flip: 1, legs: 'sit', mood: 'sad', gaze: .7, near: { x: 60, y: 330, pose: 'rest' }, heldNear: rot(80, 0, 0, phone(.9, '#9fdcf0')) }) + person(t, { look: nisha, x: 800, y: 720, k: 1.38, legs: 'sit', mood: 'hurt', gaze: .6 - .3 * look, tilt: 3, seed: 1 })) + r(-100, -100, 1300, 2200, 'rgba(24,12,44,.22)')) + low(.42, '#1c0f2c');
    }
    // 5. The study behind it: fifty couples, seen against a whole country of homes
    if (t < c.tk_01.start - .3) {
      const a = c.c_18.start, out = S(t, a + .9, a + 3.6), z = mix(1, .3, out);
      const tiny = (x, y, i) => at(x, y, 1, o(-11, -40, 10, ['#c98a5e', '#e09a68', '#b87850'][i % 3]) + r(-22, -30, 22, 46, i % 2 ? G : R, 9) + o(13, -36, 10, ['#e09a68', '#c98a5e'][i % 2]) + r(3, -26, 22, 42, ['#f0c659', '#f6eedb', '#8fb8d8'][i % 3], 9) + r(-18, 14, 14, 20, INK, 4) + r(7, 14, 14, 20, INK, 4));
      const homes = rep(23 * 41, i => { const x = -1230 + (i % 23) * 160, y = -1980 + Math.floor(i / 23) * 160; if (x > 60 && x < 940 && y > 420 && y < 1190) return ''; return p(`${x - 58} ${y}L${x} ${y - 46}L${x + 58} ${y}Z`, ['#8f3f48', '#7a3a58', '#a5533f'][i % 3]) + r(x - 46, y, 92, 66, ['#6a568c', '#7a6496', '#5c4c80'][(i * 7) % 3]) + r(x - 12, y + 18, 24, 26, rnd(i) > .3 ? lamp : '#3a3266', 3); });
      const show = S(t, c.c_17.start + .5, c.c_17.start + 1.2);
      if (t < a - .1) return r(0, 0, 1080, 1920, grad('#3b2f6b', '#8f4a72')) + at(495, 800, mix(1.35, 1, S(t, c.c_17.start - .2, a)), r(-230, -430, 460, 860, INK, 54) + r(-206, -396, 412, 792, '#e6f4ea', 30) + r(-176, -330, 330, 250, '#ffffff', 26) + rep(5, i => r(-148, -296 + i * 42, [270, 240, 276, 220, 140][i], 16, '#9aa6b8', 8)) +
        op(show, at(20 + 60 * show, 60 - 40 * show, 1, rot(7, 0, 0, r(-190, -230, 400, 520, '#fff8e6', 8) + r(-150, -186, 320, 26, '#4a3a5e', 8) + r(-150, -144, 210, 18, '#9a8ea8', 8) + p('-140 210V-60M-140 210H170', '#4a3a5e', 8) + p('-120 -20Q0 40 150 170', R, 13) + p('-120 170Q20 110 150 -30', G, 13))))) + low(.42, '#1c0f2c');
      return r(0, 0, 1080, 1920, '#2f2750') + g(`translate(${540 - 500 * z} ${mix(860, 800, out) - 800 * z}) scale(${z})`, homes + r(60, 420, 880, 770, grad('#ffe0a0', '#efa868'), 40) + rep(50, i => tiny(130 + (i % 10) * 82, 520 + Math.floor(i / 10) * 150 + 3 * Math.sin(t * 3 + i), i))) + low(.6, '#1c1236');
    }
    // 6. Green house, late evening: love that grows because somebody does something
    if (t < c.tk_06.start - .25) {
      const a = c.tk_01.start, come = S(t, a - .3, a + 1.2), give = S(t, a + 1.7, a + 2.3), smile = t > a + 2.4;
      return greenRoom(t, bulb(560, 0, 260, lamp, .55) + person(t, { look: raghu, x: mix(1250, 750, come), y: 610, k: 1.42, flip: 1, legs: 'stand', mood: 'soft', gaze: .35, near: { x: mix(110, 178, give), y: mix(230, 262, give), pose: 'rest' }, heldNear: at(26, 4, 1.15, cup(0, 0, 1, '#fff6e0', t)) }) +
        person(t, { look: suma, x: 290, y: 770, k: 1.48, mood: smile ? 'happy' : 'tired', gaze: smile ? -.12 : .7, near: { x: 136, y: 300, pose: 'rest' }, seed: 1 }) + r(40, 1290, 660, 44, '#7a4238', 12) + r(90, 1330, 34, 400, '#5b2f30') + r(620, 1330, 34, 400, '#5b2f30') + p('300 1290Q330 1190 470 1215Q590 1235 610 1290Z', '#e2b04a') + p('360 1290Q420 1230 560 1262', '#c58a30', 7)) + low(.38, '#3a1a24');
    }
    // 7. Red house: the rush settles, the two of them do not disappear
    if (t < c.tk_07.start - .3) {
      const a = c.tk_06.start, q = a + 2.5, near = S(t, q + .3, q + 1.4), warm = S(t, q + .6, q + 1.8);
      if (t < a + 2.35) { const f = S(t, a + .9, a + 2.2); return redRoom(t, op(1 - .75 * f, glow(495, 720, 700, '#ffd27a', .9)) + at(495, 740, 3.2, r(-130, -110, 260, 220, '#fff3dc', 8) + clip('<rect x="-114" y="-94" width="228" height="170"/>', r(-114, -94, 228, 170, grad('#8fd8e6', '#f6e7a8')) + p('-114 44H114V80H-114Z', '#7fae72') + bust(t, -46, 10, .38, { ...vivek, beard: null }, 'laugh') + bust(t + 1, 52, 18, .36, nisha, 'laugh') + op(.6 * f, r(-114, -94, 228, 170, '#8a7f9c'))))) + low(.42, '#1c0f2c'); }
      return redRoom(t, op(warm * .8, glow(540, 760, 800, lamp, .7)) + photo(290, 390, .95) + K.sofa(70, 960, 930, ['#4a2348', '#6b3560', '#83466f']) + person(t, { look: nisha, x: mix(800, 730, near), y: 720, k: 1.4, flip: 1, legs: 'sit', mood: warm > .5 ? 'soft' : 'worry', gaze: mix(.6, -.05, warm), seed: 1, near: { x: 90, y: 318, pose: 'rest' } }) + person(t, { look: vivek, x: mix(270, 330, near), y: 720, k: 1.42, legs: 'sit', mood: warm > .5 ? 'soft' : 'sad', gaze: mix(.6, .05, warm), near: { x: mix(60, 186, near), y: 316, pose: 'rest' } })) + low(.4, '#1c0f2c');
    }
    // 8. Whichever door, it is the inside that counts; the neighbours share a bowl over the wall
    const a = c.tk_07.start, inn = a + 2.55, out = S(t, inn - .25, inn + .3);
    const pairG = bust(t, 162, 850, .4, raghu, 'laugh') + bust(t + 1, 246, 868, .38, suma, 'happy'), pairR = bust(t + 2, 702, 854, .4, vivek, 'happy') + bust(t, 786, 868, .38, nisha, 'laugh');
    if (out < 1) return cam(mix(1, 1.5, S(t, a + .4, inn)), 540, mix(880, 1080, S(t, a + .4, inn)), lane(t, { lit: 1, open: .75 * S(t, a + .6, a + 1.8), left: pairG, right: pairR })) + op(out, r(0, 0, 1080, 1920, '#ffe2a8')) + low(.4, '#1a1236');
    const giv = S(t, inn + 1, inn + 1.9);
    return op(1, dusk(t) + r(0, 380, 470, 940, grad('#e9d3b4', '#b9917a')) + r(610, 380, 470, 940, grad('#f0c9b0', '#b07c78')) + K.door(40, 520, 200, 800, G, { open: .8, inside: '#ffd79a', frame: '#4a2f3e' }) + K.door(850, 520, 200, 800, R, { open: .8, inside: '#ffd79a', frame: '#4a2f3e' }) + glow(540, 640, 760, lamp, .55) +
      person(t, { look: raghu, x: 190, y: 640, k: 1.2, mood: 'happy', seed: 2 }) + person(t, { look: vivek, x: 905, y: 640, k: 1.2, flip: 1, mood: 'laugh', seed: 3 }) +
      person(t, { look: suma, x: 330, y: 730, k: 1.42, mood: 'happy', near: { x: mix(120, 172, giv), y: mix(250, 214, giv), pose: 'rest' }, heldNear: at(34, 0, 1, p('-52 -34H52Q46 24 0 26Q-46 24 -52 -34Z', '#dfe4f0') + e(0, -34, 52, 12, '#fff3dc')) }) + person(t, { look: nisha, x: 765, y: 730, k: 1.4, flip: 1, mood: giv > .6 ? 'laugh' : 'happy', seed: 1, near: { x: mix(70, 158, giv), y: mix(310, 226, giv), pose: 'open' } }) +
      r(0, 1210, 1080, 710, grad('#a97a6c', '#5a3a50')) + r(0, 1190, 1080, 40, '#c99a86', 6) + rep(24, i => r((i % 6) * 190 - (Math.floor(i / 6) % 2) * 95, 1250 + Math.floor(i / 6) * 86, 176, 72, 'rgba(255,225,190,.09)', 6))) + low(.36, '#2a1436') + op(1 - S(t, inn + .3, inn + .7), r(0, 0, 1080, 1920, '#ffe2a8'));
  });
})();
