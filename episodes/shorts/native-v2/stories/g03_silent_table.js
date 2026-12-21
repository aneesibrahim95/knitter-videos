// General 03 short: Anu and Jithin never fight. The water just keeps rising under the dinner table.
(() => {
  const { S, hump, mix, INK, g, at, flip, rot, op, r, e, o, p, rep, grad, glow, clip, text, chip, bubble, person, front, bust, door, clock, stars, moon, windowBox, bulb, low, cam, clamp, cup, phone, palm } = K;
  const anu = { skin: '#eda878', sh: '#b9654f', hair: '#33202c', hi: '#6a4052', blush: '#ea7464', cut: 'bun', wear: 'kurta', top: ['#f28c6a', '#b84f5a'], shade: '#a2444f', trim: '#ffe9c9', legs: '#7a3450', leg2: '#ffe9c9', lips: '#a3294b', stud: '#ffd166' };
  const jithin = { skin: '#c98055', sh: '#8f4b3b', hair: '#1c1a28', hi: '#43405a', blush: '#bd5c46', cut: 'short', beard: 'full', wear: 'tee', top: ['#5fb0c9', '#2f6f96'], shade: '#2a6488', trim: '#dff6ff', legs: '#2a2f52', leg2: '#474e7c' };
  const lampC = '#ffcf87', sea = '#2f9fc4';

  const plate = (x, y, k, full = 1) => at(x, y, k, e(0, 0, 120, 26, '#f4efe4') + e(0, -5, 92, 17, '#fffdf8') + (full ? e(-10, -12, 50, 15, '#ffffff') + e(34, -8, 26, 10, '#d8763a') + e(-48, -7, 18, 8, '#6fae5a') : ''));
  // One dining room, sliced open like a boat. w = water depth 0..1
  function dining(t, { w = 0, warm = 1, him, her, sway = 0, hang = 1 }) {
    const y = 1500 - 560 * w, wave = (yy, amp, sp, c, a) => op(a, p(`-80 ${yy}${rep(9, i => `q75 ${(amp * Math.sin(t * sp + i * 1.7)).toFixed(1)} 150 0`)}V2000H-80Z`, c));
    return rot(sway * Math.sin(t * 1.1), 540, 1300, r(-80, -80, 1240, 2100, warm > .5 ? grad('#8a4a5e', '#d98a64') : grad('#232c58', '#4a5a86')) + rep(6, i => r(-20 + i * 200, -80, 8, 1700, warm > .5 ? '#7a4056' : '#2a3462')) + windowBox(340, 420, 310, 300, r(340, 420, 310, 300, grad('#161b4a', '#4a5596')) + stars(340, 420, 310, 220, 14, '#fff', t) + moon(570, 510, 30), warm > .5 ? '#4a2436' : '#171d42', 1) +
      p(`495 -80V250`, INK, 6) + p('420 316Q430 250 495 250Q560 250 570 316Z', INK) + o(495, 318, 24, warm > .5 ? '#fff6cf' : '#dfeaff') + glow(495, 420, 640, warm > .5 ? lampC : '#8fb8ff', warm > .5 ? .7 : .3)) +
      r(-80, 1500, 1240, 500, warm > .5 ? '#6b3448' : '#1c2348') + rot(sway * .6 * Math.sin(t * 1.1), 540, 1300, him + her +
      r(170, 1130, 650, 40, warm > .5 ? '#a8644a' : '#5a5f8c', 16) + r(230, 1170, 34, 360, warm > .5 ? '#8a4e3e' : '#474c78') + r(726, 1170, 34, 360, warm > .5 ? '#8a4e3e' : '#474c78') + plate(320, 1122, .95) + plate(670, 1122, .95)) +
      (w > .005 ? wave(y, 26, 1.7, '#8fdcf0', .55) + wave(y + 22, 22, 1.4, sea, .62) + wave(y + 90, 20, 1.1, '#1b6a96', .5) + rep(9, i => { const q = (t * .35 + i * .31) % 1; return op(.5 * (1 - q), o(90 + (i * 233) % 900, 1900 - q * (1880 - y), 7 + (i % 3) * 4, '#dff8ff')); }) : '');
  }
  const seat = (t, look, x, f, a) => person(t, { look, x, y: 770, k: 1.42, flip: f, legs: 'sit', ...a });
  const scroll = (t, s) => ({ gaze: .75, near: { x: 128, y: 232 + 3 * Math.sin(t * 6 + s), pose: 'rest' }, heldNear: at(6, -24, 1, phone(.95, '#bfe4ff')) });
  const phoneGlow = () => glow(395, 960, 210, '#bfe4ff', .4) + glow(620, 960, 210, '#bfe4ff', .4);

  K.mount(DATA, (t, c, lip) => {
    // 1. Six months in: they cannot stop talking
    if (t < c.c_05.start - .2) {
      const late = c.c_03.start, laugh = t > c.c_04.start - .1, talk = Math.floor(t / .8) % 2;
      if (t < late - .1 || laugh) return cam(laugh ? 1.24 : 1, 500, laugh ? 900 : 860, dining(t, { warm: 1, him: seat(t, jithin, 245, 0, { mood: laugh ? 'laugh' : 'happy', tilt: laugh ? 3 * Math.sin(t * 12) : 0, lip: !laugh && talk ? .5 + .4 * Math.sin(t * 13) : 0, near: { x: laugh ? 60 : 120, y: laugh ? 260 : 190, pose: 'open' } }), her: seat(t, anu, 755, 1, { mood: laugh ? 'laugh' : 'happy', tilt: laugh ? 3 * Math.sin(t * 13 + 1) : 0, lip: !laugh && !talk ? .5 + .4 * Math.sin(t * 13) : 0, near: { x: 96, y: 262, pose: 'open' }, seed: 1 }) })) + low(.38, '#3a1430');
      // on the terrace long past midnight
      return r(0, 0, 1080, 1920, grad('#171d4e', '#8a5a86')) + stars(0, 180, 1080, 620, 60, '#fff1c9', t) + moon(800, 400, 64, '#fff1c9', '#232a62') + palm(80, 760, 1.4, '#12173f', 3 * Math.sin(t)) + palm(1000, 820, 1.1, '#161b45', 3 * Math.sin(t + 1)) + r(0, 1180, 1080, 740, grad('#6b3f62', '#33203f')) + r(0, 1060, 1080, 130, '#8a5270') + r(0, 1050, 1080, 24, '#c98a8a') + glow(500, 960, 520, lampC, .4) + person(t, { look: jithin, x: 310, y: 740, k: 1.44, legs: 'sit', mood: talk ? 'happy' : 'soft', lip: talk ? .4 + .4 * Math.sin(t * 12) : 0, near: { x: 116, y: 190, pose: 'open' } }) + person(t, { look: anu, x: 735, y: 750, k: 1.42, flip: 1, legs: 'sit', mood: talk ? 'soft' : 'happy', lip: talk ? 0 : .4 + .4 * Math.sin(t * 12), seed: 1 }) + low(.4, '#1c1030');
    }
    // 2. Two years
    if (t < c.c_06.start - .2) {
      const a = c.c_05.start - .2, q = clamp((t - a) / 1.3);
      return dining(t, { warm: 1 - S(t, a + .5, a + .6), him: '', her: '' }) + at(495, 790, 1, r(-240, -270, 480, 560, INK, 34) + r(-222, -190, 444, 462, '#fffdf2', 18) + r(-222, -252, 444, 96, '#e8505b', 24) + rep(6, i => o(-170 + i * 68, -252, 15, '#c5cbdc')) + text(0, 116, String(Math.min(24, 6 + Math.floor(q * 20))), 230, INK) + text(0, 214, 'മാസം', 64, '#a2444f')) + low(.38, '#161236');
    }
    const calmHim = { mood: 'listen', ...scroll(t, 0) }, calmHer = { mood: 'listen', ...scroll(t, 2), seed: 1 };
    // 3. Dinner, now
    if (t < c.c_09.start - .15) {
      const w = .1 * S(t, c.c_07.start, c.c_09.start), k = mix(1, 1.12, S(t, c.c_06.start, c.c_09.start));
      return cam(k, 510, 880, dining(t, { warm: 0, w, him: seat(t, jithin, 245, 0, calmHim), her: seat(t, anu, 755, 1, calmHer) }) + phoneGlow()) + low(.4, '#10143a');
    }
    // 4. From outside it looks like peace
    if (t < c.h_07.start - .15) {
      const a = c.c_09.start, n1 = { ...anu, cut: 'bun', hair: '#8f8a9c', hi: '#c9c4d2', brow: '#77718a', wear: 'setmundu', top: ['#3f8f6b', '#23604c'], shade: '#1f5746', drape: '#fbf3dd', drape2: '#efe2c2', trim: '#e2b04a', specs: '#3a2f45' }, n2 = { ...jithin, cut: 'bald', beard: 'mous', hair: '#8f93a3', hi: '#c5c9d6', mous: '#c5c9d6', brow: '#7d8192', wear: 'shirt', top: ['#d9a86b', '#a5703f'], shade: '#946338', trim: '#fff0cf' };
      return r(0, 0, 1080, 1920, grad('#1a2050', '#4f4a80')) + stars(0, 0, 1080, 300, 24, '#fff', t) + r(80, 200, 860, 1240, '#6d6796') + windowBox(230, 330, 560, 560, clip('<rect x="230" y="330" width="560" height="560"/>', g('translate(230 330) scale(.62) translate(-45 -330)', dining(t, { warm: 0, w: .18, him: seat(t, jithin, 245, 0, calmHim), her: seat(t, anu, 755, 1, calmHer) }))), '#2a2456', 1) + r(0, 1430, 1080, 490, '#1c1f48') + rep(12, i => e(40 + i * 95, 1440, 80, 70, i % 2 ? '#24506a' : '#1f4460')) +
        person(t, { look: n1, x: 250, y: 960, k: 1.22, mood: 'happy', gaze: -.35, lip: t > a + .8 && t < c.c_09.end ? lip(t) : 0, near: { x: 110, y: 170, pose: 'open' } }) + person(t, { look: n2, x: 770, y: 960, k: 1.22, flip: 1, mood: 'happy', gaze: -.3 + .1 * Math.sin(t * 5), seed: 1 }) + low(.42, '#10143a');
    }
    // 5. What stops, one small thing at a time
    if (t < c.h_13.start - .2) {
      const w = mix(.18, .5, S(t, c.h_07.start, c.h_13.start)), one = t < c.h_08.start - .1, two = t < c.h_09.start - .1;
      if (one) { const re = hump(t, c.h_07.start, c.h_07.end + .2, .5); return cam(1.5, 500, 1020, dining(t, { warm: 0, w: w * .9, him: seat(t, jithin, 245, 0, calmHim), her: seat(t, anu, 755, 1, { mood: 'worry', gaze: .4, seed: 1, near: { x: mix(80, 168, re), y: mix(300, 262, re), pose: 'rest' } }) })) + low(.42, '#0c1a3a'); }
      if (two) return cam(1.12, 510, 880, dining(t, { warm: 0, w, him: seat(t, jithin, 245, 0, calmHim), her: seat(t, anu, 755, 1, { mood: 'hurt', gaze: .02, seed: 1, near: { x: 60, y: 300, pose: 'rest' } }) })) + low(.42, '#0c1a3a');
      const q = S(t, c.h_09.start, c.h_09.start + .8);
      return r(0, 0, 1080, 1920, grad('#232c58', '#3f7fa8')) + glow(495, 640, 700, '#8fb8ff', .35) + person(t, { look: anu, x: 495, y: 760, k: 2.35, flip: 1, mood: 'sad', gaze: .6, near: { x: 84, y: mix(320, 176, q), pose: 'open', turn: -60 }, far: { x: 116, y: mix(330, 190, q), pose: 'rest' }, farFront: 0 }) + op(.7, p(`-80 1330${rep(9, i => `q75 ${(26 * Math.sin(t * 1.7 + i * 1.7)).toFixed(1)} 150 0`)}V2000H-80Z`, sea)) + low(.42, '#0c1a3a');
    }
    // 6. The room is a boat, and it is taking on water
    if (t < c.t_12.start - .3) {
      const w = mix(.5, .84, S(t, c.h_13.start, c.t_12.start)), out = S(t, c.h_14.start - .1, c.h_14.start + 1.3);
      const inner = dining(t, { warm: 0, w, sway: 2.2, him: seat(t, jithin, 245, 0, calmHim), her: seat(t, anu, 755, 1, { mood: 'hurt', gaze: .3, seed: 1, near: { x: 60, y: 300, pose: 'rest' } }) });
      if (out < .02) return inner + low(.42, '#0c1a3a');
      const k = mix(1, .56, out), wv = (y, c1, a, s) => op(a, p(`-80 ${y}${rep(9, i => `q75 ${(34 * Math.sin(t * s + i * 1.3)).toFixed(1)} 150 0`)}V2000H-80Z`, c1));
      return r(0, 0, 1080, 1920, grad('#10163e', '#3a5a8a')) + stars(0, 0, 1080, 700, 50, '#fff', t) + moon(820, 330, 54) + wv(1010, '#2a6a94', 1, 1.2) + rot(3 * Math.sin(t * 1.1) * out, 540, 1100, op(out, p('60 980Q110 1370 340 1400H740Q970 1370 1020 980Z', '#5a2f30') + p('60 980Q110 1370 340 1400H740Q970 1370 1020 980', '#a8644a', 18)) + clip(`<path d="M${mix(-80, 180, out)} ${mix(-80, 330, out)}H${mix(1160, 900, out)}V${mix(2000, 1230, out)}H${mix(-80, 180, out)}Z"/>`, g(`translate(${n(540 - 540 * k)} ${n(mix(0, 330, out))}) scale(${k.toFixed(3)})`, inner)) + op(out, p('130 340L540 180L950 340Z', '#7a3f42') + p('60 1000H1020', '#c98a5a', 26))) + wv(1220, '#1b5a86', .92, 1.5) + low(.42, '#0c1a3a');
    }
    // 7. Drop by drop, over years; so there is time
    if (t < c.t_14.start - .15) {
      const a = c.t_12.start, q = (t * 1.1) % 1, hit = Math.exp(-((q + .25) % 1) * 5), lvl = mix(1260, 1060, S(t, a, c.t_13.end));
      return r(0, 0, 1080, 1920, grad('#1a2350', '#3f6f98')) + glow(495, 520, 700, '#8fb8ff', .3) + g('translate(0 -110)', r(-20, 330, 430, 52, '#c5cbdc', 12) + p('380 356H470Q495 356 495 392', '#c5cbdc', 52) + r(300, 300, 34, 60, '#8d96b5', 8) + r(262, 276, 110, 34, '#e8505b', 17) + g('translate(0 180)', p(`495 ${n(240 + 14 * q)}q-17 28 0 42q19 -12 0 -42`, '#bfeefa') + (q > .3 ? p(`495 ${n(280 + (q - .3) / .7 * (lvl - 480))}q-19 34 0 50q21 -14 0 -50`, '#bfeefa') : '')) + clip('<path d="M250 760H740L700 1330Q690 1370 640 1370H350Q300 1370 290 1330Z"/>', r(200, 700, 600, 700, '#ffffff', 0).replace('/>', ' opacity=".12"/>') + op(.9, p(`180 ${n(lvl)}${rep(5, i => `q65 ${(16 * Math.sin(t * 3 + i * 1.7)).toFixed(1)} 130 0`)}V1400H180Z`, sea)) + rep(2, i => `<ellipse cx="495" cy="${n(lvl + 4)}" rx="${n(30 + (1 - hit) * 130 + i * 40)}" ry="${n(6 + (1 - hit) * 14)}" fill="none" stroke="#dff8ff" stroke-width="5" opacity="${(hit * .7).toFixed(2)}"/>`)) + p('250 760H740L700 1330Q690 1370 640 1370H350Q300 1370 290 1330Z', '#dff4ff', 12) + rep(4, i => p(`${n(300 + i * 8)} ${1280 - i * 110}h54`, '#dff4ff', 7))) + low(.36, '#0c1a3a');
    }
    // 8. He puts the phone down first
    const a = c.t_14.start, down = S(t, a + .9, a + 1.5), look = S(t, a + 1.3, a + 1.8), drain = S(t, a + 1.6, a + 3.6), she = S(t, a + 2.1, a + 2.7), hold = S(t, a + 2.8, a + 3.4);
    return cam(mix(1.2, 1.1, drain), 505, 890, op(1, dining(t, { warm: drain > .55 ? 1 : 0, w: mix(.62, 0, drain),
      him: seat(t, jithin, 245, 0, { mood: look > .5 ? (hold > .5 ? 'happy' : 'worry') : 'listen', gaze: mix(.75, .05, look), near: { x: mix(128, 166, hold), y: mix(232, 256, down), pose: 'rest' }, heldNear: down < .8 ? rot(80 * down, 0, 0, at(6, -24, 1, phone(.95, '#bfe4ff'))) : '' }),
      her: seat(t, anu, 755, 1, { mood: hold > .5 ? 'happy' : she > .5 ? 'soft' : 'sad', gaze: mix(.6, .02, she), seed: 1, near: { x: mix(60, 160, hold), y: mix(300, 258, hold), pose: 'rest' } }) })) + (down > .8 ? r(430, 1108, 104, 18, INK, 9) : '')) + low(.4, drain > .55 ? '#3a1430' : '#0c1a3a');
  });
  function n(v) { return Math.round(v * 10) / 10; }
})();
