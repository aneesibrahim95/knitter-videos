// s_01-s_10: how a young man left the job ladder. He is an anonymous stand-in, not a likeness.
import {stage, kit, MASK, key, wave, clamp, lerp, set} from './cast.js';
import * as P from './props.js';
const {NAVY, CREAM, RED, TEAL, add, show} = kit;
const scene = build => svg => { const S = stage(svg); build(S); return S.run; };
const PAINT = {'#ffffff': '#74988a', '#abc3d0': '#4f7466'};

export const s = {
  s_01: scene(S => {
    // An ordinary young man on an ordinary morning.
    const lane = S.view('street');
    const y = lane.person('young', {x: 560, y: 236});
    lane.play = t => {
      y(t, {x: key(t, [[0, -330], [1.5, 0]]), y: -13 * Math.abs(Math.sin(t * 7.4)) * key(t, [[1.1, 1], [1.6, 0]]), lips: 'smile',
        arm: [[1.15, 'down'], [1.6, 'wave'], [2.55, 'wave'], [2.95, 'offer']], bend: 11 * wave(t, 2.2) * key(t, [[1.5, 0], [1.7, 1], [2.4, 1], [2.6, 0]]),
        nod: [[1.3, 2], [1.7, -6], [2.3, 3]], look: [[1, [0, 0]], [1.3, [5, -1]]], brow: [[1.2, 'rest'], [1.6, 'up']]});
      lane.cam(640, 360, 1);
    };
    // Plus Two science: he studies, checks himself, reads on.
    const cls = S.view('campus', {desk: true, from: 3.0});
    const st = cls.person('young', {x: 470, y: 214, hand: 'grip', prop: 'book'}), mate = cls.person('green', {x: 1010, y: 246, left: true, s: .92, hand: 'grip', prop: 'pen'});
    cls.play = t => {
      st(t, {arm: [[3, [-22, 330]], [3.5, [-33, 335]]], tilt: -6, nod: [[3, 6], [3.5, 10], [3.8, 2]], look: [[3, [4, 9]], [3.6, [8, 9]], [3.85, [2, -5]]], lips: 'flat', brow: [[3.5, 'rest'], [3.8, 'worry']]});
      mate(t, {nod: 12, look: [2, 9], arm: [-20 + 3 * wave(t, 1.9), 300], lips: 'flat'});
      cls.cam(590, 340, 1.12);
    };
    S.banner('പ്ലസ് ടു സയൻസ്', 3.0, 4.1);
    // Hotel diploma: lifting the lid under an instructor's eye.
    const hotel = S.view('kitchen', {from: 4.1});
    hotel.add(`<rect x="468" y="477" width="20" height="133" fill="${NAVY}"/><rect x="797" y="477" width="20" height="133" fill="${NAVY}"/><rect x="451" y="465" width="380" height="26" rx="5" fill="#995343"/><rect x="451" y="462" width="380" height="8" fill="#ffc47b"/>`);
    const me = hotel.small('service', {x: 404, y: 610, s: 1, tint: {}}), boss = hotel.small('service', {x: 920, y: 612, s: 1.06, left: true});
    const food = hotel.add(P.dish + P.tray, hotel.mid), lid = hotel.add(P.dome);
    set(food, 'transform', 'translate(538 456) scale(.5)');
    hotel.play = t => {
      const up = key(t, [[4.55, 0], [5.15, 1], [6.3, 1], [6.6, .86]]), hx = lerp(538, 516, up), hy = lerp(368, 276, up);
      set(lid, 'transform', `translate(${hx} ${hy + 88}) rotate(${-13 * up} 0 -88) scale(.5)`);
      me(t, {hand: [hx - 404 - 4, hy - 610], elbow: 1, look: [[4.1, [1, 2]], [5.1, [1, 2]], [5.35, [3, -1]]], lean: 3 * up, nod: [[4.6, 6], [5.4, -4]], brow: [[4.8, 0], [5.3, 3]], mood: [[4.4, 'flat'], [5.3, 'smile']]});
      boss(t, {hand: [[4.8, [62, -160]], [5.35, [118, -238]], [6, [118, -232]]], nod: [[5.2, 0], [5.5, 9], [5.8, -2], [6.1, 8], [6.4, 0]], mood: 'smile'});
      hotel.cam(620, 420, 1.62);
    };
    S.banner('ഹോട്ടൽ ഡിപ്ലോമ', 4.25);
  }),

  s_02: scene(S => {
    const hall = S.view('hall', {desk: true}), y = hall.person('staff', {x: 520, y: 236, s: 1.06, hand: 'grip', prop: 'tray'});
    hall.play = t => {
      // The practised smile goes when he admits it to himself.
      y(t, {arm: [[0, [-30, 300]], [.6, [-34, 312]], [1.7, [-34, 312]], [2.5, [-22, 300]]], tilt: [[0, 0], [.4, -4], [.8, 2], [2.4, 7]], lips: [[1.5, 'smile'], [2, 'flat'], [2.8, 'worry']], brow: [[1.4, 'rest'], [2, 'worry']],
        nod: [[.2, -3], [1.5, -3], [2.2, 9], [3, 9], [3.6, -2]], look: [[1.4, [7, 0]], [1.8, [7, 8]], [2.9, [7, 8]], [3.2, [-7, -2]]], shut: [[2.55, 0], [2.7, .85], [2.95, .85], [3.1, 0]], y: [[2, 0], [2.7, 12]]});
      const z = key(t, [[1.5, 1], [2.6, 1.32]]);
      hall.cam(600, 280, z);
    };
    // He sets it down and walks out.
    const go = S.view('hall', {desk: true, from: 4.0}), g = go.person('staff', {x: 470, y: 236}), cl = go.add(P.tray + P.dome, go.front);
    go.play = t => {
      const down = key(t, [[4, 0], [4.28, 1]]), off = key(t, [[4.45, 0], [5.45, 1]]);
      set(cl, 'transform', `translate(270 ${lerp(470, 556, down)}) scale(.92)`);
      g(t, {x: 760 * off * off, y: -12 * Math.abs(Math.sin(t * 8)) * clamp(off * 6), lips: 'flat', nod: [[4, 8], [4.5, 0]], look: [[4, [-9, 8]], [4.4, [-9, 8]], [4.6, [7, 0]]], lean: 3 * off});
      go.cam(640, 360, 1);
    };
    // Corona: the shop shutters, the street empties, a different mask goes on.
    const shut = S.view('street', {from: 5.3}), sh = shut.add(`<rect width="262" height="540" fill="#557d8e"/>` + kit.range(0, 17).map(i => `<rect y="${i * 30}" width="262" height="27" fill="${i % 2 ? '#6f97a8' : '#7fa8b8'}"/>`).join('') + `<rect y="536" width="262" height="16" fill="${NAVY}"/>`);
    const h = shut.person('young', {x: 610, y: 236}), sm = add(h.head, P.surgical);
    shut.play = t => {
      set(sh, 'transform', `translate(0 ${lerp(-520, 0, key(t, [[5.3, .1], [6.05, 1]]))})`);
      const on = key(t, [[5.75, 0], [6.3, 1]]);
      set(sm, 'transform', `translate(${8 * (1 - on)} ${60 * (1 - on)})`);
      h(t, {arm: [[5.3, [-40, 250]], [5.75, [-49, 292]], [6.3, [-54, 345]], [6.6, [-54, 345]], [7.1, 'down']], nod: [[5.3, 2], [6.3, 5], [6.8, -2]], look: [[5.3, [-8, 0]], [5.8, [2, 5]], [6.6, [9, 0]]], brow: 'worry', lips: 'flat'});
      shut.cam(640, 360, 1);
    };
    S.banner('കൊറോണ', 6.0);
  }),

  s_03: scene(S => {
    const roller = `<path d="M0 8V-66L-20 -76V-104H16" stroke="${NAVY}" stroke-width="7" fill="none"/><rect x="-6" y="-24" width="12" height="38" rx="5" fill="${RED}"/><rect x="10" y="-117" width="72" height="26" rx="8" fill="#008e95"/>`;
    const bucket = `<path d="M-44 -72Q0 -150 44 -72" stroke="${NAVY}" stroke-width="7" fill="none"/><path d="M-50 -74H50L43 0H-43Z" fill="${TEAL}"/><rect x="-55" y="-82" width="110" height="14" rx="6" fill="${NAVY}"/>`;
    const build = from => {
      const v = S.view('wall', {from});
      const coat = v.add(`<rect x="744" y="0" fill="#60c3b8"/><rect x="744" y="0" fill="#60c3b8"/><rect x="0" y="517" width="1280" height="8" fill="#e3b483"/>`);
      const sky = v.add(`<rect x="204" y="89" width="206" height="279" fill="#fa814f"/><circle cx="352" cy="300" r="34" fill="#ffcc79"/><path d="M307 89V369M203 235H417" stroke="${TEAL}" stroke-width="11"/>`);
      const uncle = v.small('elder', {x: 520, y: 640, s: 1.08}), b = v.add(bucket), me = v.small('service', {x: 0, y: 634, s: 1.05, tint: PAINT, prop: roller});
      const paint = (x, low) => {
        const [a, c] = coat.children;
        set(a, 'width', Math.max(0, x - 40 - 744 + 3)); set(a, 'height', 523);
        set(c, 'x', Math.max(750, x - 40)); set(c, 'width', 78); set(c, 'height', low);
      };
      return {v, sky, uncle, b, me, paint};
    };
    // Close on the work: down-stroke, up-stroke, next strip.
    const near = build(0);
    near.v.play = t => {
      const n = Math.floor(t / 1.25), u = t / 1.25 - n, stroke = key(u, [[0, 0], [.42, 1], [.82, .05], [1, 0]]), x = 800 + 72 * (n + key(u, [[.8, 0], [1, 1]]));
      const hy = lerp(-318, -196, stroke), rx = x + 46;
      near.paint(rx, 634 + 1.05 * hy - 96 + (u > .42 ? 128 * (1 - stroke) : 0));
      show(near.sky, false); set(near.b, 'transform', 'translate(700 640)');
      near.me(t, {x: x - 78, hand: [76, hy], elbow: 1, lean: lerp(-3, 4, stroke), look: [2, lerp(-3, 1, stroke)], nod: lerp(-9, 6, stroke), mood: 'smile', walk: n + key(u, [[.8, 0], [1, 1]]), stride: key(u, [[.75, 0], [.88, .8], [1, 0]])});
      near.uncle(t, {x: 20, hand: [[.7, [62, -160]], [1.2, [128, -262]], [2.2, [128, -250]], [2.8, [62, -160]]], talk: [[.9, 2.3]], look: [2, -1], nod: [[.8, 0], [1.2, -5], [2.6, 5], [3.1, 0]]});
      near.v.cam(760, 390, 1.55);
    };
    // The same wall from morning light to evening light.
    const day = build(3.7);
    day.v.play = t => {
      const p = clamp((t - 3.7) / 2.5), x = lerp(850, 1190, p), stroke = .5 - .5 * Math.cos((t - 3.7) * 8.4), hy = lerp(-318, -196, stroke);
      day.paint(x + 122, 634 + 1.05 * hy - 60); set(day.sky, 'opacity', key(t, [[4.1, 0], [5.4, 1]])); show(day.sky, true);
      set(day.b, 'transform', `translate(${x - 110} 650)`);
      day.me(t, {x, hand: [76, hy], lean: lerp(-2, 4, stroke) + 2 * p, nod: lerp(-6, 5, stroke), walk: t * 1.4, stride: .5, mood: [[4.8, 'smile'], [5.6, 'flat']], brow: [[5, 0], [5.7, -2]]});
      day.uncle(t, {x: lerp(0, 330, p), walk: t * 1.2, stride: .5, hand: [100, -190]});
      day.v.cam(640, 360, 1);
    };
    S.banner('രാവിലെ', 3.7, 4.45); S.banner('വൈകുന്നേരം', 4.5);
  }),

  s_04: scene(S => {
    const v = S.view('wall'), u = v.person('ravi', {x: 1000, y: 232, left: true}), y = v.person('paint', {x: 400, y: 232, hand: 'grip', prop: 'roller'});
    v.play = t => {
      y(t, {arm: [[0, [-26, 330]], [.8, [-22, 330]], [2.2, [-10, 300]]], lips: [[.4, 'soft'], [.9, 'smile']], nod: [[.6, 0], [1.0, 7], [1.4, -3], [1.8, 6], [2.2, 0]], look: [7, 0], brow: [[.8, 'rest'], [1.2, 'up']]});
      u(t, {arm: [[.7, 'down'], [1.3, 'offer'], [2.4, 'offer']], lips: 'smile', nod: [[1, 0], [1.5, 6], [2, 0]], look: [5, 0]});
      v.cam(640, 360, 1);
    };
    // But his eyes keep leaving the wall.
    const c = S.view('wall', {from: 2.6}), w = c.person('paint', {x: 560, y: 240, s: 1.18});
    c.play = t => {
      w(t, {look: [[2.7, [8, 0]], [3.2, [-12, -4]], [4.9, [-12, -4]]], headX: [[2.9, 0], [3.5, -8]], nod: [[2.7, 2], [3.5, -8]], lips: [[3, 'flat'], [4, 'soft']], brow: [[3, 'rest'], [3.6, 'up']], y: [[3.6, 0], [4.2, -9], [4.9, 4]]});
      c.cam(520, 300, key(t, [[2.6, 1.12], [4.6, 1.24]]));
    };
    // Less time at work, more time that is his: he moves the line himself.
    const d = S.view('wood', {from: 5.2});
    d.add(`<g transform="translate(86 470) rotate(-7) scale(1.25)">${kit.art().book}</g>`);
    const bar = d.add(`<rect x="110" y="250" width="1060" height="190" rx="26" fill="${CREAM}"/><rect x="126" y="266" height="158" rx="16" fill="${NAVY}"/><rect y="266" height="158" rx="16" fill="#fa814f"/>` +
      P.text(0, 366, 50, 'ജോലി', CREAM, 'middle') + P.text(0, 366, 50, 'എനിക്കുവേണ്ടി', CREAM, 'middle')), hand = P.reach(d.mid);
    const [, a, b, ta, tb] = bar.children;
    d.play = t => {
      const x = key(t, [[5.4, 940], [6.4, 620], [6.9, 620], [7.9, 400]]);
      set(a, 'width', x - 134); set(b, 'x', x + 8); set(b, 'width', 1154 - x - 8);
      set(ta, 'x', (126 + x) / 2); set(tb, 'x', (x + 1154) / 2); set(tb, 'opacity', key(t, [[6.7, 0], [7.2, 1]]));
      const off = key(t, [[8.1, 0], [8.8, 1]]);
      hand(x - 4 + 260 * off, 400 + 330 * off + 6 * wave(t, .5), -4);
      d.cam(640, 360, 1);
    };
  }),

  s_05: scene(S => {
    const v = S.view('beach'), y = v.person('young', {x: 430, y: 250, s: 1.08});
    v.play = t => {
      y(t, {nod: [[0, 4], [.8, -11], [2.6, -11], [3.1, -3]], look: [[.3, [2, 3]], [.8, [12, -9]], [2.8, [12, -9]]], brow: [[.6, 'rest'], [1.5, 'up']], lips: [[1.4, 'flat'], [2.1, 'smile']], arm: [[.9, 'down'], [1.6, 'chin'], [2.7, 'chin'], [3.2, [-40, 330]]]});
      v.cam(690, 330, 1.06);
    };
    const c = S.view('shore', {from: 3.5}), mach = c.add(P.machine), me = c.small('young', {x: 400, y: 612, s: 1.02}), ma = c.small('elder', {x: 880, y: 616, s: 1.08, left: true});
    c.play = t => {
      set(mach, 'transform', 'translate(560 500) scale(.56)');
      ma(t, {hand: [[3.5, [70, -170]], [4, [126, -150]], [4.6, [116, -178]], [5.1, [128, -142]], [5.8, [122, -170]], [6.3, [70, -170]]], talk: [[3.7, 6.3]], lean: [[3.6, 0], [4.2, 5], [5.9, 5], [6.4, 0]], look: [[3.6, [1, 0]], [4.1, [2, 3]], [5.8, [2, 0]]]});
      me(t, {hand: [[4.4, [62, -160]], [5.1, [122, -178]], [6.1, [122, -178]]], lean: [[4.2, 0], [5, 7]], nod: [[4.2, 0], [4.9, 11], [5.6, 11], [6, 0]], look: [[4, [2, 0]], [4.6, [2, 3]], [5.9, [2, 0]]], x: [[4.3, 0], [4.9, 26]], walk: [[4.3, 0], [4.9, 1]], stride: [[4.3, 0], [4.6, .6], [4.9, 0]], brow: 2});
      c.cam(640, 428, 1.62);
    };
    S.banner('6 ദിവസത്തെ കോഴ്സ്', 4.0, 6.6);
    // Months beside a master: up the trunk in earnest, one clamp at a time.
    const k = S.view('shore', {from: 6.6});
    P.trunk(k.mid);
    const nut = k.add(P.coconut), cl = k.small('young', {x: 0, y: 0, s: 1, prop: P.clamp}), as = k.small('elder', {x: 960, y: 640, s: 1.1, left: true});
    P.climbing(cl);
    k.play = t => {
      // Each clamp: reach, then pull up.
      const n = (t - 6.6) / .78, i = Math.floor(n), u = n - i, pull = i + key(u, [[.45, 0], [.95, 1]]), y1 = 640 - 62 * pull, x1 = P.trunkX(y1 - 240);
      cl(t, {x: x1 - 92, y: y1, hand: [84, lerp(-300, -238, key(u, [[0, 1], [.42, 0], [.45, 0], [.95, 1]]))], walk: n / 2, stride: .55, lean: 3, look: [1, -4], nod: -10, mood: 'flat'});
      const fall = clamp((t - 9.2) / .62);
      set(nut, 'transform', `translate(800 ${lerp(-60, 640, fall * fall) - 26 * Math.sin(Math.PI * clamp((t - 9.82) / .4))}) rotate(${fall * 200}) scale(.72)`);
      as(t, {hand: [[6.7, [66, -165]], [7.2, [112, -318]], [8.6, [108, -326]], [9.3, [66, -170]]], nod: [[6.8, -4], [7.3, -15], [9.2, -15], [9.7, 9], [10.2, -6]], look: [[6.7, [1, -3]], [9.2, [1, -3]], [9.7, [2, 3]]], talk: [[7, 8.6]]});
      k.cam(720, 360, 1.06);
    };
  }),

  s_06: scene(S => {
    const v = S.view('home'), tick = P.clock(v.mid, 1084, 184, 1.02), y = v.small('young', {x: 0, y: 630, s: 1.12, prop: `<g transform="translate(0 34) scale(.62)">${P.coconut}</g>`});
    v.play = t => {
      tick(key(t, [[.5, 7.4], [2.2, 11]]));
      const p = key(t, [[0, 0], [1.9, 1]]);
      y(t, {x: lerp(130, 610, p), walk: p * 4.2, stride: key(t, [[1.5, 1], [2, 0]]), hand: [[0, [66, -150]], [2, [66, -150]], [2.5, [74, -168]]], nod: [[1.9, 0], [2.4, -9], [3, -3]], look: [[1.8, [1, 0]], [2.3, [3, -4]]], mood: 'smile'});
      v.cam(740, 360, 1.18);
    };
    S.banner('രാവിലെ 11 മണി', 1.6, 3.2);
    const rd = S.view('home', {from: 3.2}), b = rd.small('youngBook', {x: 560, y: 640, s: 1.1});
    rd.play = t => { b(t, {flip: key(t, [[3.5, 0], [4.15, 1]]), nod: 7, look: [[3.2, [-1, 3]], [3.8, [2, 3]]]}); rd.cam(570, 355, 3.1); };
    S.banner('വായന', 3.2, 4.45);
    const ex = S.view('shore', {from: 4.45}), e = ex.small('young', {x: 590, y: 640, s: 1.1});
    ex.play = t => {
      const q = .5 - .5 * Math.cos((t - 4.45) * Math.PI * 2 / .74);
      e(t, {hand: [[4.4, [0, 0]]].map(() => [0, [lerp(104, 58, q), lerp(-200, -332, q)]]), bob: lerp(26, 0, q), lean: lerp(5, 0, q), mood: 'flat', nod: lerp(5, -4, q)});
      ex.cam(610, 430, 1.75);
    };
    S.banner('വ്യായാമം', 4.45, 5.2);
    const f = S.view('veranda', {from: 5.2}), m = f.person('mother', {x: 880, y: 226, left: true, hand: 'grip', prop: 'tea'}), s0 = f.person('young', {x: 390, y: 236, hand: 'grip', prop: 'tea'});
    f.play = t => {
      m(t, {arm: [[5.2, [-30, 300]], [5.8, [-26, 318]]], lips: 'smile', talk: [[5.3, 6.3]], look: [5, 0]});
      s0(t, {arm: [[5.2, [-24, 300]], [5.7, [-40, 326]], [6.4, [-28, 300]]], lips: 'smile', nod: [[5.6, 0], [6, -6], [6.4, 3]], look: [6, 0]});
      f.cam(640, 360, 1);
    };
    S.banner('വീട്ടുകാർ', 5.2);
  }),

  s_07: scene(S => {
    const v = S.view('street'), L = v.crowd({x: 60, left: true}), R = v.crowd({x: 170}), y = v.person('young', {x: 610, y: 238});
    v.play = t => {
      const come = i => key(t, [[1.5 + i * .16, 0], [2.3 + i * .16, 1]]);
      const each = i => ({show: .95 * come(i), x: 120 * (1 - come(i))});
      L(t, {each, tilt: [[2.5, 0], [3.4, -5]]}); R(t, {each, tilt: [[2.5, 0], [3.4, -5]]});
      y(t, {x: [[0, -190], [1.4, 0]], y: -11 * Math.abs(Math.sin(t * 7.4)) * key(t, [[1, 1], [1.5, 0]]), lips: [[1.5, 'smile'], [2.4, 'flat'], [3.6, 'worry']], brow: [[1.6, 'rest'], [2.4, 'up'], [3.6, 'worry']],
        look: [[1.5, [3, 0]], [1.8, [11, 0]], [2.6, [11, 0]], [2.85, [-13, 0]], [3.6, [-13, 0]], [3.8, [10, -4]]], headX: [[2.6, 0], [3, -6], [3.7, 4]], lean: [[3, 0], [3.7, -2]]});
      v.cam(640, 360, key(t, [[2.8, 1], [4.6, 1.1]]));
    };
    [[150, 90], [1010, 60], [890, 230]].forEach(([x, yy], i) => S.bubble('?', 3.4 + i * .3, 99, {x, y: yy, tail: 40, size: 62}));
    S.banner('ആളുകളുടെ ചോദ്യങ്ങൾ', 3.0);
  }),

  s_08: scene(S => {
    // Three askers, one listener. His patience thins cut by cut.
    const a = S.view('street'), r1 = a.person('ravi', {x: 900, y: 226, s: 1.06, left: true}), y1 = a.person('young', {x: 330, y: 250});
    a.play = t => {
      r1(t, {talk: [[0, 2.3]], arm: [[0, 'low'], [.4, 'offer'], [1.2, 'lift'], [1.7, 'offer']], nod: [[0, 0], [.8, -5], [1.5, 5]], x: [[0, 0], [1.2, 34]], brow: [[.4, 'rest'], [1, 'up']], look: [5, 0]});
      y1(t, {lips: [[1, 'smile'], [2, 'soft']], look: [9, 0], nod: [[.6, 0], [1.1, 5], [1.7, 0]]});
      a.cam(660, 340, 1.06);
    };
    S.bubble('നല്ല ജോലി?', .9, 2.62, {x: 420, y: 34, tail: 250});
    const b = S.view('veranda', {from: 2.62}), f = b.person('friend', {x: 350, y: 226, s: 1.06}), y2 = b.person('young', {x: 930, y: 250, left: true});
    b.play = t => {
      f(t, {talk: [[2.7, 4.5]], arm: [[2.6, 'low'], [3, 'lift'], [3.6, 'offer'], [4.1, 'lift']], brow: 'up', lean: [[2.7, 0], [3.5, 3]], look: [6, 0]});
      y2(t, {lips: [[2.8, 'soft'], [3.5, 'flat']], look: [[3.3, [8, 0]], [3.7, [4, 6]]], nod: [[3.3, 0], [3.8, 6]], y: [[3.6, 0], [4.2, 8]]});
      b.cam(620, 340, 1.06);
    };
    S.bubble('ഗൾഫ്?', 2.8, 4.82, {x: 520, y: 40, tail: 30});
    const c = S.view('beach', {from: 4.82}), n = c.person('sand', {x: 930, y: 232, s: 1.08, left: true, hand: 'point'}), y3 = c.person('young', {x: 340, y: 252});
    c.play = t => {
      n(t, {talk: [[4.9, 6.35]], arm: [[4.8, 'low'], [5.2, 'offer'], [5.7, 'lift'], [6.1, 'offer']], brow: 'stern', x: [[4.9, 0], [5.8, 40]], look: [5, 0]});
      y3(t, {lips: 'worry', brow: 'worry', look: [[5.2, [8, 0]], [5.6, [-10, 5]]], headX: [[5.2, 0], [5.8, -8]], nod: [[5.2, 0], [5.8, 8]], shut: [[6.1, 0], [6.3, 1], [6.6, 1]], y: 8});
      c.cam(640, 340, 1.06);
    };
    S.bubble('UPSC?', 5.0, 99, {x: 560, y: 40, tail: 150});
  }),

  s_09: scene(S => {
    const v = S.view('stall'), o = v.small('elder', {x: 905, y: 640, s: 1.1, left: true}), o2 = v.small('service', {x: 1070, y: 636, s: 1.04, left: true, tint: {'#ffffff': '#c97b4a', '#abc3d0': '#8c4a34'}}), y = v.small('youngBook', {x: 560, y: 630, s: 1.08});
    v.add(`<rect x="437" y="479" width="20" height="150" fill="${NAVY}"/><rect x="700" y="479" width="20" height="150" fill="${NAVY}"/><rect x="420" y="467" width="320" height="26" rx="5" fill="#995343"/><rect x="420" y="464" width="320" height="8" fill="#ffc47b"/><g transform="translate(690 464) scale(.62)">${P.glass}</g>`);
    v.play = t => {
      y(t, {flip: key(t, [[1.3, 0], [2, 1]]), nod: [[0, 9], [3.6, 9], [4, -3]], look: [[0, [-1, 3]], [3.6, [-1, 3]], [3.8, [3, 0]]], mood: [[3.6, 'smile'], [4.1, 'flat']]});
      o(t, {hand: [[2.4, [64, -162]], [3, [116, -222]], [4, [116, -210]]], talk: [[3.4, 3.95]], look: [[1.8, [1, 0]], [2.2, [3, 1]]], nod: [[2.4, 0], [2.9, 6], [3.5, -4], [4, 3]], lean: [[2.4, 0], [3.1, 5]]});
      o2(t, {look: [2, 0], mood: 'smile', nod: [[3.4, 0], [3.7, -7], [3.95, 4], [4.2, -5]], bob: [[3.4, 0], [3.6, -4], [3.8, 0], [4, -4], [4.2, 0]]});
      v.cam(760, 430, key(t, [[1.8, 1.45], [2.6, 1.3]]));
    };
    S.bubble('ബുജി!', 3.4, 4.3, {x: 590, y: 14, tail: 190, size: 50});
    const h = S.view('veranda', {from: 4.3}), y2 = h.person('young', {x: 400, y: 258, s: 1.05, hand: 'grip', prop: 'book'}), n = h.person('friend', {x: 1010, y: 268, left: true});
    h.play = t => {
      const come = key(t, [[4.5, 260], [5.3, 0]]);
      y2(t, {arm: [-26, 318], tilt: -8, look: [[4.3, [5, 9]], [5.4, [5, 9]], [5.6, [11, -1]]], nod: [[4.3, 9], [5.4, 9], [5.8, -2]], brow: [[5.4, 'rest'], [5.8, 'up'], [6.9, 'worry']], lips: [[5.6, 'soft'], [6.6, 'flat']]});
      n(t, {x: -come, y: -9 * Math.abs(Math.sin(t * 7)) * clamp(come / 60), talk: [[5, 5.8], [5.9, 7.2]], arm: [[5.2, 'low'], [5.8, 'offer'], [6.4, 'lift'], [7.1, 'offer']], brow: 'up', lean: [[5.4, 0], [6.2, 3]], look: [5, 1]});
      h.cam(660, 350, 1.04);
    };
    S.bubble('എവിടെയും പോകുന്നില്ലേ?', 5.9, 99, {x: 560, y: 6, tail: 480, size: 36});
  }),

  s_10: scene(S => {
    const v = S.view('beach'), c = v.crowd({x: 170}), y = v.person('young', {x: 450, y: 256, s: 1.2});
    v.play = t => {
      // They stay out of focus; the hand on the chest is the point.
      c(t, {show: [[0, .55], [2, .75], [3.6, .75], [4.6, .12]], move: [[3.4, [0, 0, 1]], [5, [90, 0, 1]]], tilt: [[1.8, -3], [3, -5], [4, 2]]});
      y(t, {look: [[1.6, [9, -1]], [1.9, [11, 0]], [3.3, [11, 0]], [3.7, [0, 4]], [4.6, [0, 4]], [5.4, [4, -2]]], arm: [[3.4, 'down'], [4.2, 'chest'], [7.4, 'chest']], nod: [[1.9, -2], [2.8, 3], [3.7, 7], [4.7, 7], [5.6, -4], [6.6, 2]],
        lips: [[2, 'flat'], [3.8, 'flat'], [4.6, 'soft'], [5.9, 'smile']], brow: [[1.8, 'rest'], [2.5, 'worry'], [3.8, 'worry'], [5, 'rest'], [5.8, 'up']], shut: [[3.9, 0], [4.1, .9], [4.5, .9], [4.7, 0]], talk: [[.1, .1]]});
      v.cam(560, 320, key(t, [[3.6, 1.04], [5.4, 1.2]]));
    };
    S.banner('എന്റെ ഇഷ്ടം', 4.2, 5.6, {x: 'right', y: 330, size: 52}); S.banner('എന്റെ ആഗ്രഹം', 5.7, 99, {x: 'right', y: 330, size: 52, fill: '#fa814f'});
  }),
};
