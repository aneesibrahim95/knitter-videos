// Look B, chosen by Anees on 30 Dec 2026: veranda and phone. Six shots, tied to the lines.
const mixA = (A, B, q) => [[mix(A[0][0], B[0][0], q), mix(A[0][1], B[0][1], q)], [mix(A[1][0], B[1][0], q), mix(A[1][1], B[1][1], q)], mix(A[2], B[2], q), q < .5 ? A[3] : B[3]];
const DOWN_L = [[-140, 240], [-116, 366], 85, 'rest'], DOWN_R = [[140, 236], [120, 366], 95, 'rest'];
const breath = (t, s = 0) => 2.5 * Math.sin(t * 2.1 + s);

// ---- 1. Veranda: the son turns the pages of the album, Achan waits by the flower carpet ----
function album(t, flips) {
  const leaf = (x, dx, dy, k, a) => r(x < 0 ? -424 : 4, -134, 420, 556, '#fff3d2', 8) + print(x, 96, 330, 330, oldPhoto(), { a, dx, dy, k, margin: 60 });
  const L = leaf(-206, 60, 440, .34, -3), R = leaf(212, 372, 620, .66, 2);
  let turn = '';
  for (const f of flips) {
    const u = K.S(t, f, f + .75); if (u <= 0 || u >= 1) continue;
    const c = Math.cos(u * Math.PI), h = 34 * Math.sin(u * Math.PI);
    turn += p(`0 -134L${n(420 * c)} ${n(-134 - h)}V${n(422 - h)}L0 422Z`, c > 0 ? '#fff8e2' : '#ecd29a') + p(`${n(210 * c)} ${n(-60 - h / 2)}V${n(330 - h / 2)}`, '#d9b470', 5);
  }
  return g('translate(560 1450) rotate(-3)', r(-440, -120, 880, 560, INK, 18) + L + R + r(-4, -134, 8, 556, '#d9b470') + turn);
}
function veranda(t, c) {
  const a2 = c.a_02, q = K.S(t, a2.start, a2.end + .5), k = mix(1, 1.13, q), flips = [.05, mix(a2.start, a2.end, .45)];
  const early = t < a2.start - .1; BUB = { x: 640, y: early ? 545 : 540, think: early, tail: early ? 0 : 1 };
  return K.cam(k, mix(540, 545, q), mix(860, 960, q), yard({ now: 1, ground: 800 }) + pookkalam(330, 1190, 330, .24) + fig(210, 440 + breath(t), .75, ACHAN_NOW, 'happy', { t, seed: 1.3, lookX: .8, l: DOWN_L, q: DOWN_R }) +
    r(-60, 1290, 1200, 700, grad('#a8483f', '#5f2440')) + r(-60, 1276, 1200, 26, '#d9705a') + r(975, -60, 100, 1360, '#1f7f78') + r(955, 1230, 140, 70, INK, 6) +
    fig(640, 910 + breath(t, 1), 1.3, ME, early ? 'soft' : 'happy', { t, half: 1, lookX: -.5, lookY: 1, tilt: -5 + 2 * Math.sin(t * .8), l: [[-190, 250], [-230, 372], 70], q: [[180, 250], [150, 372], 110] }) + album(t, flips));
}

// ---- 2. Inside the photo: from the grin, down to the shadow of whoever holds the camera ----
function photo(t, c) {
  const a = c.a_03, b = c.a_04, push = K.S(t, a.start - .2, a.end), down = K.S(t, b.start + .2, b.end - .2);
  const k = mix(mix(1.75, 2.05, push), 1.06, down), W = 960 / k, cx = mix(640, 500, down), top = mix(782 - 330 / k, 860, down);
  BUB = { x: 495, y: 1348, tail: 0 };
  return page() + print(520, 670, 960, 1080, oldPhoto(), { a: -1.5, dx: cx - W / 2, dy: top, k, margin: 270 }) + print(560, 1930, 760, 460, yard({ now: 1 }) + pookkalam(540, 700, 420, .6), { a: 4, dy: 300, margin: 90 });
}

// ---- 3. What stood behind the camera ----
const camera = r(-86, -58, 172, 112, INK, 18) + r(-86, -30, 172, 14, '#c9ccd8') + o(0, 6, 43, '#c9ccd8') + o(0, 6, 32, '#2c2350') + o(-10, -6, 10, '#8fd6ee') + r(38, -76, 40, 24, INK, 6) + r(-70, -50, 34, 16, '#ffd23c', 4);
const kidBack = t => { const j = 7 * Math.abs(Math.sin(t * 9)); return at(840, 1400 - j, 1.5, p('-112 420Q-130 130 -40 104H40Q130 130 112 420Z', '#1fa37c') + p('-112 420Q-130 130 -40 104Q-84 240 -70 420Z', '#12705f') + r(-26, 60, 52, 60, NILA.sh, 14) + e(-92, 12, 15, 23, NILA.skin) + e(92, 12, 15, 23, NILA.skin) + o(0, 0, 92, NILA.hair) + p('-50 -52Q0 -84 52 -50', NILA.hi, 9) + p('-44 106Q0 124 44 106', '#ffe9a8', 12)); };
function behind(t, c) {
  const a = c.a_05, pull = K.S(t, mix(a.start, a.end, .45), mix(a.start, a.end, .62)), w = pull * Math.sin(t * 11), z = mix(1, 1.07, K.S(t, a.start, a.end));
  BUB = { x: 495, y: 318, tail: 0 };
  return K.cam(z, 540, 860, r(-60, -60, 1200, 2040, grad('#ffcf73', '#f0935a')) + glow(540, 700, 760, '#fff3c0', .8) + palm(90, 440, 2.0, '#8f8a35', -5 + Math.sin(t)) + palm(1000, 500, 1.7, '#7c8f3c', 6 + Math.sin(t + 1)) + p('-60 1040Q300 960 560 1000T1140 980V1980H-60Z', '#c9a04a') + r(-60, 1100, 1200, 900, grad('#eab56a', '#b9683f')) +
    fig(480, 700 + breath(t), 1.12, AMMA, 'happy', { t, l: mixA([[-150, 236], [-66, 300], 0, 'fist'], [[-190, 210], [-128, 34], -70, 'open'], pull), q: [[176, 260], [96, 300], 200, 'fist'], mouth: pull > .5 ? sillyFace(AMMA) : '', tilt: mix(0, -9, pull) + w * 3, front: at(66, 296, 1, camera) }) +
    pookkalam(480, 1800, 520, .24) + kidBack(pull > .5 ? t : 0));
}

// ---- 4 and 5. Today: Amma asks for the phone, and the son calls her in ----
const TODAY = 1.36;
const yardNow = () => yard({ now: 1, ground: 1130 });
const held = (x, y, a = 0) => at(x, y, 1.3, rot(a, 0, 0, phoneBack()));
function asks(t, c) {
  const a = c.a_06, reach = K.S(t, mix(a.start, a.end, .55), mix(a.start, a.end, .75)), beg = reach * 8 * Math.sin(t * 7);
  BUB = { x: 495, y: 330, tail: 0 };
  return yardNow() + fig(215, 690 + breath(t), TODAY, ACHAN_NOW, 'happy', { t, seed: 1.3, lookX: .8 * reach, l: DOWN_L, q: DOWN_R }) +
    fig(505, 770 + breath(t, 1), TODAY, ME, reach > .5 ? 'soft' : 'happy', { t, seed: .6, lookX: reach, l: DOWN_L, q: [[150, 226], [104, 196], -120, 'fist'] }) + held(646, 1010, 8) + rep(3, i => p(`${676} ${1012 + i * 22}h-28`, ME.skin, 19)) +
    fig(mix(960, 880, K.S(t, a.start, a.start + 1.4)), 800 + breath(t, 2), TODAY, AMMA_NOW, 'happy', { t, seed: 2.1, lookX: -1, l: mixA(DOWN_L, [[-128, 226], [-92, 150 + beg], 200, 'open'], reach), q: DOWN_R }) + pookkalam(500, 1840, 560, .17);
}
function calls(t, c, lip) {
  const a = c.a_07, come = K.S(t, a.start + .35, a.end + .1), wave = 9 * Math.sin(t * 9) * (1 - come), x = mix(960, 850, come);
  BUB = { x: 470, y: 400, tail: 1 };
  const hx = mix(118, 236, come);
  return yardNow() + fig(215, 690 + breath(t), TODAY, ACHAN_NOW, 'happy', { t, seed: 1.3, lookX: .8, l: DOWN_L, q: DOWN_R }) +
    fig(x, 800 + breath(t, 2), TODAY, AMMA_NOW, 'soft', { t, seed: 2.1, lookX: -.9, l: mixA([[-128, 226], [-92, 150], 200, 'open'], [[-130, 250], [-70, 330], 40, 'rest'], come), q: DOWN_R, tilt: -3 * come }) +
    fig(505, 770 + breath(t, 1), TODAY, ME, 'happy', { t, seed: .6, lookX: 1, lip: lip('a_07'), l: DOWN_L, q: [[mix(160, 170, come), mix(226, 210, come)], [hx, mix(150 + wave, 226, come)], mix(-70, 20, come), 'open'] }) + pookkalam(500, 1840, 560, .17);
}

// ---- 6. Inside the phone: 3, 2, 1, the old face, and the first photo with everybody in it ----
const HOLD = 1.9, TAIL = 4.6;
const brackets = [[60, 170, 1, 1], [1020, 170, -1, 1], [1020, 1750, -1, -1], [60, 1750, 1, -1]].map(([x, y, i, j]) => g(`translate(${x} ${y}) scale(${i} ${j})`, p('0 110V0H110', '#fffdf6', 12))).join('');
function family(t, lip = 0, pull = 0, laugh = 0) {
  const w = pull * Math.sin(t * 11), j = laugh * 5 * Math.abs(Math.sin(t * 8));
  return yard({ now: 1, ground: 1130 }) + fig(215, 690 + breath(t) - j, TODAY, ACHAN_NOW, laugh > .5 ? 'laugh' : 'happy', { t, seed: 1.3, lookX: laugh ? 0 : .5, l: DOWN_L, q: DOWN_R, tilt: 4 * laugh }) +
    fig(850, 800 + breath(t, 2), TODAY, AMMA_NOW, pull ? 'happy' : 'shock', { t, seed: 2.1, lookX: -.3, l: mixA([[-128, 250], [-60, 316], 20, 'rest'], [[-150, 196], [-92, 26], -70, 'open'], pull), q: mixA([[142, 246], [112, 370], 95, 'rest'], [[150, 196], [92, 26], 250, 'open'], pull), mouth: pull > .5 ? sillyFace(AMMA) : '', tilt: -4 + 8 * pull + w * 3 }) +
    fig(505, 770 + breath(t, 1) - j, TODAY, ME, laugh > .5 ? 'laugh' : 'happy', { t, seed: .6, lookX: laugh ? 0 : .5, lip, l: DOWN_L, q: [[150, 240], [116, 340], 80, 'rest'], tilt: 6 * laugh }) + pookkalam(500, 1840, 560, .17);
}
function inPhone(t, c, lip) {
  const a = c.a_08, T = a.end + HOLD, pull = K.S(t, a.end + .55, a.end + .85), laugh = t > a.end + 1.05 ? 1 : 0;
  BUB = { x: 370, y: 360, tail: 1 };
  if (t < T) {
    const left = Math.min(3, Math.ceil(T - t)), f = K.clamp((T - t) / 3), an = f * 6.2832, X = n(840 + 80 * Math.sin(an)), Y = n(330 - 80 * Math.cos(an));
    const ring = f > .985 ? o(840, 330, 80, 'none') : p(`840 250A80 80 0 ${f > .5 ? 1 : 0} 1 ${X} ${Y}`, '#ffd23c', 14);
    const late = K.S(t, a.end + .3, a.end + .5), cx = 840, disc = op(.92, o(cx, 330, 92, INK)) + ring + text(cx, 372, String(left), 118, '#fffdf6');
    return family(t, lip('a_08'), pull, laugh) + brackets + g(`translate(${n(-345 * late)} 0)`, disc);
  }
  const u = K.S(t, T + .15, T + .95), k = mix(1, .74, u), shot = family(T, 0, 1, 1);
  const W = 1080 * k, H = mix(1920, 1125, u), flash = 1 - K.S(t, T, T + .4);
  return page() + op(u, print(300, 190, 520, 400, oldPhoto(), { a: -6, dx: 30, dy: 420, k: .52, margin: 80 }) + print(800, 1880, 640, 460, yard({ now: 1 }) + pookkalam(540, 700, 420, .6), { a: 5, dy: 300, margin: 90 })) +
    print(540, mix(960, 900, u), W, H, shot, { a: 2.5 * u, dx: 0, dy: mix(0, 380 / 1, u), k, margin: 26 + 70 * u, corners: u > .6 }) + op(flash, r(0, 0, 1080, 1920, '#fffdf6'));
}

const SHOTS = [
  ['a_01', 'veranda', veranda], ['a_03', 'photo', photo], ['a_05', 'behind', behind],
  ['a_06', 'asks', asks], ['a_07', 'calls', calls], ['a_08', 'phone', inPhone],
];
const BOARDS = {};
