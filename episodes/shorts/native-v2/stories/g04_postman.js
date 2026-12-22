// General 04 short: Arun stops carrying complaints between two rooms. One Kerala house, mother, wife, son.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, bust, clock, palm, stars, moon, windowBox, cup, bulb, low, cam, hand, clamp } = K;
  const amma = { skin: '#e39a66', sh: '#ad5f48', hair: '#8f8a9c', hi: '#c9c4d2', brow: '#77718a', blush: '#dd7258', cut: 'bun', wear: 'setmundu', top: ['#3f8f6b', '#23604c'], shade: '#1f5746', trim: '#e2b04a', drape: '#fbf3dd', drape2: '#efe2c2', legs: '#f4e9cc', leg2: '#e2b04a', specs: '#4a3550', bangle: '#e2b04a', lips: '#a8485a' };
  const meera = { skin: '#f0a06c', sh: '#c2624c', hair: '#2a1a2e', hi: '#54324f', blush: '#ee6c5a', cut: 'braid', wear: 'kurta', top: ['#e4572e', '#a8322f'], shade: '#962c32', trim: '#ffd9a0', legs: '#59324a', leg2: '#e79a6b', bangle: '#ffca55', lips: '#a3294b', bindi: '#8c1f3f' };
  const arun = { skin: '#d9895a', sh: '#a2533f', hair: '#231a2c', hi: '#473752', blush: '#cf6450', cut: 'short', beard: 'mous', wear: 'shirt', top: ['#4a7fd0', '#2c4f98'], shade: '#28498c', trim: '#bcd6ff', legs: '#3b3550', leg2: '#575070' };
  const sun = '#ffdf8e';

  const wall = (a, b) => r(0, 0, 1080, 1920, grad(a, b));
  const kitchen = t => wall('#ffd98f', '#f2a765') + windowBox(150, 260, 330, 420, r(150, 260, 330, 420, grad('#bfe9e4', '#eaf6c6')) + palm(250, 470, 1, '#3f8f6b', 3 * Math.sin(t)) + p('150 620Q300 560 480 610V680H150Z', '#6fae72'), '#8c4a34', 2) +
    r(560, 330, 420, 20, '#8c4a34', 6) + rep(4, i => r(590 + i * 96, 250 - (i % 2) * 14, 66, 80 + (i % 2) * 14, ['#d8553d', '#3f8f6b', '#e2b04a', '#7a4a6a'][i], 12) + r(596 + i * 96, 242 - (i % 2) * 14, 54, 12, '#6b3a34', 5)) +
    r(0, 1180, 1080, 740, grad('#b8593f', '#74333a')) + r(0, 1180, 1080, 26, '#ffe9c2') + r(80, 1500, 420, 400, '#9c4839', 14) + r(560, 1500, 420, 400, '#9c4839', 14);
  const pot = (x, y, k, t) => at(x, y, k, rep(3, i => op(.5 * Math.sin(((t * .45 + i * .33) % 1) * Math.PI), p(`${-60 + i * 60} ${-120 - ((t * .45 + i * .33) % 1) * 110}q22 -34 0 -70`, '#fff8e8', 13))) + r(-190, -62, 380, 22, '#5a5570', 11) + p('-160 -52H160Q170 90 90 106H-90Q-170 90 -160 -52Z', grad('#c5cbdc', '#7f86a3')) + e(0, -54, 160, 26, '#5a5570') + e(0, -54, 144, 20, '#c0491f') + rep(5, i => o(-90 + i * 44, -56 + (i % 2) * 7, 9, i % 2 ? '#7fae3f' : '#ffb347')));

  // One lit room, drawn into any box; used for the stacked house and the two-room split
  const room = (x, y, w, h, c1, c2, who, dark = 0) => clip(`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`, r(x, y, w, h, grad(c1, c2)) + who + (dark ? op(dark, r(x, y, w, h, '#120d30')) : ''));
  const cot = (x, y, w, c) => r(x, y, w, 60, c, 20) + r(x - 14, y - 90, 26, 230, '#5b2f30', 10) + r(x + w - 12, y - 30, 26, 170, '#5b2f30', 10) + r(x, y + 48, w, 26, '#7a4238');

  // Living room for the two honest conversations
  const veranda = t => wall('#ffcf8a', '#f0925f') + glow(820, 420, 700, '#fff3c4', .8) + o(820, 430, 88, '#fff3c4') + p('0 900Q300 790 620 860T1080 820V1250H0Z', '#7fae72') + palm(180, 560, 1.4, '#3f8f6b', 3 * Math.sin(t)) + palm(960, 700, 1, '#4f9a70', 3 * Math.sin(t + 1)) +
    p('0 0H1080V150L540 60L0 150Z', '#74333a') + rep(14, i => r(i * 80, 100, 68, 62, i % 2 ? '#b8593f' : '#cc6c4a', 18)) + r(26, 160, 62, 1150, grad('#fff0d0', '#d9a877', 1)) + r(0, 1240, 1080, 680, grad('#a94f3f', '#6b2f38')) + r(0, 1240, 1080, 16, '#ffc58a') + r(90, 1130, 900, 120, '#7a3a36', 24) + r(90, 1130, 900, 20, '#a65a48', 10);

  K.mount(DATA, (t, c, lip) => {
    // 1. Pulled from both sides
    if (t < c.s_04.start - .15) {
      const sw = Math.sin(t * 2.3), L = sw > 0;
      return wall('#7a3b4d', '#d9704d') + rep(9, i => rot(i * 40 + t * 5, 495, 720, p('495 720L330 -700H660Z', i % 2 ? '#8d4652' : '#a5524f'))) +
        bust(t, 495, 640, 1.75, arun, 'worry', { lookX: -sw * 1.1, lookY: .1, tilt: -4 * sw }) +
        person(t, { look: amma, x: 175, y: 950, k: 1.42, mood: L ? 'angry' : 'hurt', lip: L ? .3 + .4 * Math.abs(Math.sin(t * 9)) : 0, lean: L ? 5 : 0, near: { x: L ? 122 : 40, y: L ? 190 : 320, pose: L ? 'open' : 'rest' } }) +
        person(t, { look: meera, x: 835, y: 960, k: 1.42, flip: 1, mood: L ? 'hurt' : 'angry', lip: L ? 0 : .3 + .4 * Math.abs(Math.sin(t * 9)), lean: L ? 0 : 5, near: { x: L ? 40 : 122, y: L ? 320 : 190, pose: L ? 'rest' : 'open' }, seed: 1 }) + low(.44, '#3a1024');
    }
    // 2. A spoon of salt too many
    if (t < c.s_05.start - .15) {
      const a = c.s_04.start, tip = S(t, a + 2.1, a + 2.7);
      return kitchen(t) + person(t, { look: meera, x: 330, y: 700, k: 1.62, mood: t > a + 3.1 ? 'shock' : 'soft', gaze: .55, near: { x: 150, y: mix(210, 176, tip), pose: 'rest', turn: 30 * tip }, heldNear: rot(24 * tip, 0, 0, p('20 0H92', '#c5cbdc', 9) + e(104, 0, 24, 11, '#c5cbdc') + e(104, -5, 18, 7, '#ffffff')) }) +
        rep(14, i => { const q = (t * 1.6 + i / 14) % 1; return op(t > a + 2.3 && t < a + 3.7 ? 1 : 0, o(748 + (K.rnd(i) - .5) * 44, 1000 + q * 110, 5, '#ffffff')); }) + pot(730, 1180, 1.12, t) + low(.4, '#4a1a26');
    }
    // 3. Nothing is said. The look is enough.
    if (t < c.s_08.start - .15) {
      const a = c.s_05.start, look = S(t, a + 1.1, a + 1.5), seen = t > a + 1.7;
      return kitchen(t) + person(t, { look: meera, x: 800, y: 660, k: 1.3, flip: 1, mood: seen ? 'hurt' : 'worry', gaze: seen ? .55 : 0, seed: 1 }) + r(0, 1130, 1080, 100, '#8c4a34') +
        person(t, { look: amma, x: 330, y: 720, k: 1.82, mood: look > .5 ? 'angry' : 'listen', gaze: mix(.75, -.12, look), noBlink: look > .4, near: { x: 96, y: mix(150, 268, look), pose: 'rest' }, heldNear: p('20 0H80', '#dfe4f0', 8) + e(92, 0, 20, 10, '#dfe4f0') }) +
        r(0, 1218, 1080, 702, grad('#8c4a34', '#4f2530')) + r(0, 1218, 1080, 22, '#c07a55') + e(470, 1222, 150, 26, '#dfe4f0') + e(470, 1216, 118, 17, '#fffdf2') + e(486, 1212, 60, 11, '#c0491f') + low(.4, '#4a1a26');
    }
    // 4. One son, two rooms, two different sentences
    if (t < c.s_11.start - .2) {
      const b = c.s_09.start, go = S(t, b - .45, b + .15), top = go < .5;
      return r(0, 0, 1080, 1920, '#3a1a2a') +
        room(0, 0, 1080, 790, '#ffdc98', '#eb9a5f', windowBox(720, 250, 200, 230, r(720, 250, 200, 230, '#4a4f8a') + stars(720, 250, 200, 200, 8, '#fff', t), '#8c4a34') + cot(40, 730, 1000, '#fbf3dd') +
          person(t, { look: amma, x: 270, y: 440, k: 1.08, mood: 'hurt', gaze: .3 }) + (go < 1 ? person(t, { look: arun, x: 690 + 500 * go, y: 410, k: 1.12, flip: 1, mood: 'soft', lip: t < c.s_08.end ? lip(t) : 0, near: { x: 110, y: 230, pose: 'open' } }) : ''), .62 * go) +
        r(0, 790, 1080, 36, '#5b2f30') +
        room(0, 826, 1080, 1094, '#e9836a', '#8f3f56', windowBox(150, 930, 200, 210, r(150, 930, 200, 210, '#3d437c') + moon(280, 1000, 24), '#5b2f30') + cot(40, 1400, 1000, '#f0b9a0') +
          person(t, { look: meera, x: 760, y: 1010, k: 1.12, flip: 1, mood: 'hurt', gaze: .35, seed: 1 }) + (go > 0 ? person(t, { look: arun, x: mix(-260, 340, go), y: 985, k: 1.14, mood: 'soft', lip: t > b && t < c.s_09.end ? lip(t) : 0, near: { x: 112, y: 232, pose: 'open' } }) : ''), .62 * (1 - go)) + low(.44, '#2a0f24');
    }
    // 5. Three lit rooms, three people alone
    if (t < c.e_02.start - .3) {
      const a = c.s_11.start, on = i => S(t, a + .9 + i * .55, a + 1.3 + i * .55);
      const bed = (y, L, i, f) => room(190, y, 640, 262, ['#6f5a9c', '#54639c', '#8a4f78'][i], '#3a2f66', r(210, y + 184, 600, 60, '#8f86c4', 26) + r(f ? 650 : 220, y + 150, 150, 62, '#d5cff0', 30) +
        (f ? flip : at)(f ? 720 : 300, y + 128, .53, K.front(t + i, L, 'sad', { lookX: .2, lookY: -.6 })) + p(`${f ? 640 : 380} ${y + 206}Q${f ? 440 : 600} ${y + 128} ${f ? 240 : 790} ${y + 204}V${y + 262}H${f ? 240 : 380}Z`, ['#e2b04a', '#4a7fd0', '#e4572e'][i]), .8 * (1 - on(i)));
      return cam(mix(1.1, 1, S(t, a, a + 4)), 510, 760, r(-200, -200, 1500, 2400, grad('#141a48', '#3f3a78')) + stars(0, 0, 1080, 700, 50, '#fff1c9', t) + moon(900, 260, 44) + palm(60, 720, 1.7, '#10143a', 2 * Math.sin(t)) + palm(985, 860, 1.3, '#12173f', 2 * Math.sin(t + 1)) +
        p('120 330L510 150L900 330Z', '#6b2f38') + rep(9, i => r(140 + i * 84, 316, 70, 36, '#8f4340', 14)) + r(160, 346, 700, 1180, '#4a2436') + bed(372, amma, 0) + bed(662, arun, 1, 1) + bed(952, meera, 2) + r(-200, 1330, 1500, 800, '#1c1a48')) + low(.5, '#0d0c30');
    }
    // 6. Next time the complaint stays in the room it was said in
    if (t < c.e_03.start - .1) {
      const a = c.e_02.start, turn = hump(t, a + 1.7, a + 3.1, .35);
      return veranda(t) + K.door(810, 520, 190, 610, '#8c4a34', { open: .35, inside: '#4a2436', frame: '#5b2f30' }) + person(t, { look: amma, x: 285, y: 740, k: 1.46, legs: 'sit', mood: t < a + 1.8 ? 'angry' : 'hurt', lip: t > a + .6 && t < a + 1.7 ? .5 * Math.abs(Math.sin(t * 8)) : 0, near: { x: 110, y: mix(320, 220, hump(t, a + .4, a + 1.8)), pose: 'open' } }) +
        (turn > .5 ? person(t, { look: arun, x: 700, y: 640, k: 1.44, legs: 'stand', mood: 'worry', gaze: .1 }) : person(t, { look: arun, x: 700, y: 640, k: 1.44, flip: 1, legs: 'stand', mood: 'listen', gaze: .4 })) + chip(495, 262, 'അടുത്ത തവണ', { size: 50, bar: '#3f8f6b', bg: '#4a2030', a: S(t, a, a + .3) }) + low(.36, '#4a1a26');
    }
    if (t < c.t_06.start - .15) {
      const a = c.e_03.start, close = t > c.e_03.start + 1.35, hold = S(t, a + 2.3, a + 3);
      const two = person(t, { look: amma, x: 300, y: 740, k: 1.46, legs: 'sit', mood: 'sad', gaze: .25, tear: close ? S(t, a + 1.8, a + 3.4) : 0, lip: close && t < a + 2.6 ? lip(t) * .5 : 0, near: { x: 108, y: 300, pose: 'rest' } }) + person(t, { look: arun, x: 740, y: mix(660, 740, S(t, a - .1, a + .6)), k: 1.46, flip: 1, legs: 'sit', mood: 'listen', gaze: .28, near: { x: mix(40, 152, hold), y: mix(320, 292, hold), pose: 'rest' } });
      return cam(close ? 1.3 : 1, close ? 510 : 540, close ? 905 : 860, veranda(t) + two) + low(.36, '#4a1a26');
    }
    // 7. Straight to each of them; then one table
    const a = c.t_06.start, ii = a + 3.05, iii = a + 5.1;
    if (t < ii) return cam(1.2, 520, 890, veranda(t) + person(t, { look: amma, x: 300, y: 740, k: 1.46, legs: 'sit', mood: 'soft' }) + person(t, { look: arun, x: 740, y: 740, k: 1.46, flip: 1, legs: 'sit', mood: 'soft', gaze: .05, lip: lip(t) * .7, near: { x: 118, y: 250, pose: 'open' } })) + low(.36, '#4a1a26');
    if (t < iii) return cam(1.2, 520, 890, wall('#f08f6e', '#93415a') + windowBox(370, 300, 280, 330, r(370, 300, 280, 330, grad('#3d437c', '#7a6aa8')) + moon(560, 400, 30) + stars(370, 300, 280, 200, 9, '#fff', t), '#5b2f30', 1) + r(60, 1130, 960, 220, '#6b2f38', 50) + person(t, { look: arun, x: 310, y: 740, k: 1.46, legs: 'sit', mood: 'soft', lip: lip(t) * .7, near: { x: 118, y: 250, pose: 'open' } }) + person(t, { look: meera, x: 745, y: 750, k: 1.44, flip: 1, legs: 'sit', mood: t > ii + 1 ? 'soft' : 'listen', gaze: .05, seed: 1 })) + low(.4, '#3a1024');
    const nod = Math.sin(t * 3);
    return kitchen(t) + person(t, { look: arun, x: 480, y: 640, k: 1.34, mood: 'happy', gaze: .1 + .1 * nod }) + person(t, { look: amma, x: 235, y: 760, k: 1.5, mood: t > iii + 1 ? 'laugh' : 'happy', near: { x: 120, y: 236, pose: 'rest' }, heldNear: p('18 0H76', '#dfe4f0', 8) + e(90, 0, 20, 10, '#c0491f') }) + person(t, { look: meera, x: 790, y: 760, k: 1.5, flip: 1, mood: t > iii + 1.2 ? 'laugh' : 'happy', seed: 1, near: { x: 60, y: 300, pose: 'rest' } }) +
      r(0, 1200, 1080, 720, grad('#8c4a34', '#4f2530')) + r(0, 1200, 1080, 22, '#c07a55') + pot(500, 1190, .92, t) + low(.4, '#4a1a26');
  });
})();
