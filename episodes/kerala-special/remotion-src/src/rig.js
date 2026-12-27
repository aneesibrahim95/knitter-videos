// Turns the approved StoryStrip SVGs into jointed puppets. Every pose is a pure function of time,
// so frames can render in any order.
const NS = 'http://www.w3.org/2000/svg';
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, p) => a + (b - a) * p;
const smooth = p => p * p * (3 - 2 * p);
// key(t, [[time, value], ...]) eases between held values. Values may be numbers or arrays.
export const key = (t, ks) => {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (t < ks[i][0]) {
      const [a, u] = ks[i - 1], [b, v] = ks[i], p = smooth((t - a) / (b - a));
      return Array.isArray(u) ? u.map((x, n) => lerp(x, v[n], p)) : lerp(u, v, p);
    }
  }
  return ks[ks.length - 1][1];
};
export const wave = (t, hz, phase = 0) => Math.sin(t * hz * Math.PI * 2 + phase);
// 0 open, 1 shut. A blink takes about a fifth of a second.
export const blink = (t, times) => Math.max(0, ...times.map(b => 1 - Math.abs(t - b) / .1));
// Uneven syllables, so talking never looks like a metronome.
export const talk = (t, spans, seed = 0) => {
  const on = Math.max(0, ...spans.map(([a, b]) => Math.min(clamp((t - a) / .12), clamp((b - t) / .12))));
  return on * clamp(.42 + .38 * wave(t, 3.7, seed) + .3 * wave(t, 5.9, seed * 2.3));
};

export const el = (tag, attrs) => {
  const n = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  return n;
};
export const set = (n, k, v) => n.setAttribute(k, v);
export const byD = (root, start) => {
  const n = [...root.querySelectorAll('path')].find(p => p.getAttribute('d').startsWith(start));
  if (!n) throw Error('Missing artwork path ' + start);
  return n;
};
export const group = nodes => {
  const g = el('g', {});
  nodes[0].before(g);
  g.append(...nodes);
  return g;
};
const r = n => Math.round(n * 100) / 100;
const quad = m => `M${r(m[0])} ${r(m[1])}Q${r(m[2])} ${r(m[3])} ${r(m[4])} ${r(m[5])}`;
const withBase = node => {
  const base = node.getAttribute('transform') || '';
  return extra => set(node, 'transform', base + ' ' + extra);
};
const headTurn = node => {
  const m = node.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\) rotate\(([-\d.]+)\)/);
  return {x: +m[1], y: +m[2], base: +m[3]};
};

// ---- Coast shared by every outdoor shot ----
export function coast(svg) {
  const leaves = [...svg.querySelectorAll('#palm use')].map(n =>
    [n, +((n.getAttribute('transform') || '').match(/rotate\(([-\d.]+)/)?.[1] ?? 0)]);
  const palms = [...svg.querySelectorAll('use[href="#palm"]')].map((n, i) => [withBase(n), i]);
  const cloudShapes = byD(svg, 'M530 115').parentNode;
  const cloudShade = byD(svg, 'M538 114');
  const birds = byD(svg, 'M636 198');
  const stars = [byD(svg, 'M714 374'), byD(svg, 'M783 358')];
  const horizon = byD(svg, 'M522 352');
  const glints = [[635, 371, 112], [785, 382, 26], [694, 402, 75], [611, 420, 61]].map(([x, y, w]) => {
    const n = horizon.cloneNode();
    horizon.after(n);
    return [n, x, y, w];
  });
  set(horizon, 'd', 'M522 352H950');
  const bird = (x, y, w, f) => `M${r(x - w)} ${r(y - 9 * f)}Q${r(x - w * .35)} ${r(y - 13 * f)} ${x} ${y}` +
    `Q${r(x + w * .3)} ${r(y - 16 * f)} ${r(x + w)} ${r(y - 10 * f)}`;
  return (t, T) => { // T is film time, so weather carries across cuts
    leaves.forEach(([n, a], i) => set(n, 'transform', `rotate(${r(a + 2.6 * wave(T, .34, i * .8))})`));
    palms.forEach(([put, i]) => put(`rotate(${r(1.5 * wave(T, .19, i * 1.3))} -13 370)`));
    set(cloudShapes, 'transform', `translate(${r(T * 2.4)} 0)`);
    set(cloudShade, 'transform', `translate(${r(T * 2.4)} 0)`);
    const flap = p => .55 + .65 * wave(T, 1.5, p) * clamp(.4 + wave(T, .17, p));
    set(birds, 'd', bird(661 + T * 5, 207 - T * 1.1, 25, flap(0)) + bird(713 + T * 5.6, 175 - T * 1.2, 18, flap(1.6)));
    glints.forEach(([n, x, y, w], i) => {
      const s = w * (.8 + .3 * wave(T, .27, i * 1.9)), c = x + w / 2 + 9 * wave(T, .13, i);
      set(n, 'd', `M${r(c - s / 2)} ${y}H${r(c + s / 2)}`);
    });
    stars.forEach((n, i) => set(n, 'opacity', r(clamp(.55 + .6 * wave(T, .45, i * 2.4)))));
  };
}

export function steam(svg) {
  const n = byD(svg, 'M151 418');
  const wisp = (x, y0, y1, t, p) => Array.from({length: 9}, (_, i) => {
    const f = i / 8;
    return (i ? 'L' : 'M') + r(x + (3 + 7 * f) * wave(t, .55, p - f * 5)) + ' ' + r(lerp(y0, y1, f));
  }).join('');
  return T => {
    set(n, 'd', wisp(153, 418, 376, T, 0) + wisp(180, 424, 394, T, 2));
    set(n, 'opacity', r(.55 + .15 * wave(T, .4)));
  };
}

// ---- Small standing figures ----
const MOUTH = {smile: [7, 18, 17, 30, 28, 16], flat: [9, 21, 18, 22, 26, 21], frown: [9, 24, 17, 17, 27, 23]};
export function figure(root) {
  const kids = [...root.children];
  const back = kids.findIndex(n => (n.getAttribute('d') || '').startsWith('M45 -238'));
  const put = withBase(group(kids.slice(back)));
  const head = root.querySelector('g[transform^="translate(0 -306)"]');
  const turn = headTurn(head);
  const eyes = [...head.querySelectorAll('ellipse')].filter(n => ['3.3', '2.9'].includes(n.getAttribute('rx')))
    .map(n => [n, +n.getAttribute('cx'), +n.getAttribute('ry')]);
  const brows = byD(head, 'M2 -10');
  const mouth = [...head.querySelectorAll('path')].find(n => n.getAttribute('stroke') === '#763830');
  const open = el('ellipse', {cx: 18, fill: '#763830'});
  mouth.after(open);
  const paths = [...root.querySelectorAll('path')];
  const starts = s => paths.find(n => n.getAttribute('d').startsWith(s));
  const cupArm = starts('M-51 -223L-46'), bookArm = starts('M-53 -219L-33'), reach = starts('M45 -238L75');
  const prop = cupArm?.nextElementSibling ?? bookArm?.nextElementSibling;
  const thumb = prop?.nextElementSibling;
  const putThumb = thumb && withBase(thumb);
  // The rim, thumb and wrist travel as one rigid unit in shoulder space.
  const grip = cupArm && group([prop, thumb]);
  if (grip) head.after(grip);
  let page;
  if (bookArm) {
    page = el('path', {fill: '#fffdf4', stroke: '#c2d7d0', 'stroke-width': 7});
    prop.append(page);
  }
  return ({lean = 0, bob = 0, nod = 0, look = [0, 0], shut = 0, brow = 0, mood = MOUTH.smile, say = 0,
    sip = 0, hand = [0, 0], point = 0, flip = -1}) => {
    put(`translate(0 ${r(bob)}) rotate(${r(lean)} 0 -165)`);
    set(head, 'transform', `translate(${turn.x} ${turn.y}) rotate(${r(turn.base + nod)} 0 32)`);
    eyes.forEach(([n, x, ry]) => {
      set(n, 'cx', r(x + look[0])); set(n, 'cy', r(-1 + look[1])); set(n, 'ry', r(ry * (1 - .88 * shut)));
    });
    set(brows, 'transform', `translate(0 ${r(-brow)})`);
    set(mouth, 'd', quad(mood)); set(mouth, 'opacity', say > .12 ? 0 : 1);
    set(open, 'cy', r(21 + say)); set(open, 'rx', r(7.5 - say * 1.5)); set(open, 'ry', r(1.2 + 5.2 * say));
    set(open, 'opacity', say > .12 ? 1 : 0);
    const dx = hand[0] - 8 * sip, dy = hand[1] - 47 * sip;
    if (cupArm) {
      const angle = -24 * sip, a = angle * Math.PI / 180;
      const theta = (turn.base + nod) * Math.PI / 180;
      const lipX = 18 * Math.cos(theta) + 11 * Math.sin(theta);
      const lipY = -274 + 18 * Math.sin(theta) - 11 * Math.cos(theta);
      const x = lerp(48 + hand[0], lipX, sip), y = lerp(-242 + hand[1], lipY, sip);
      set(grip, 'transform', `translate(${r(x)} ${r(y)}) rotate(${r(angle)}) translate(-48 242)`);
      const wx = x + 6*Math.cos(a) - 30*Math.sin(a), wy = y + 6*Math.sin(a) + 30*Math.cos(a);
      // Solve the elbow on the lower side of the shoulder-to-wrist line.
      const u = wx + 51, v = wy + 223, dist = Math.hypot(u, v);
      const along = (45**2 - 105**2 + dist**2) / (2 * dist);
      const perp = Math.sqrt(Math.max(0, 45**2 - along**2));
      set(cupArm, 'd', `M-51 -223L${r(-51 + (along*u - perp*v)/dist)} ${r(-223 + (along*v + perp*u)/dist)}L${r(wx)} ${r(wy)}`);
    }
    if (bookArm) {
      set(bookArm, 'd', `M-53 -219L-33 -174L${r(59 + dx)} ${r(-200 + dy)}`);
      set(prop, 'transform', `translate(${r(53+dx)} ${r(-224+dy)}) rotate(-9) scale(.18)`);
      putThumb(`translate(${r(dx)} ${r(dy)})`);
      const a = clamp(flip) * Math.PI, ex = 240 * Math.cos(a), up = 95 * Math.sin(a);
      set(page, 'd', `M0 -8Q${r(ex * .5)} ${r(-60 - up)} ${r(ex)} ${r(-52 - up)}L${r(ex * 1.1)} ${r(150 - up)}Q${r(ex * .55)} ${r(125 - up)} 0 187Z`);
      set(page, 'opacity', r(clamp(Math.min(flip, 1-flip)*9)));
    }
    if (reach) {
      const q = point * Math.PI / 180, rot = (x, y) => {
        const c = Math.cos(q), s = Math.sin(q);
        return `${r(75 + dx + x * c - y * s)} ${r(-199 + dy + x * s + y * c)}`;
      };
      set(reach, 'd', `M45 -238L${r(75 + dx)} ${r(-199 + dy)}L${rot(33, -24)}L${rot(51, -26)}`);
    }
  };
}
figure.MOUTH = MOUTH;

// ---- Close portraits: Asha (look A) and her friend (look C) ----
const LIPS = {
  smile: [32, 59, 53, 77, 72, 57], soft: [35, 61, 53, 69, 70, 60], flat: [36, 63, 52, 63, 68, 62],
  worry: [34, 66, 52, 58, 69, 64], tight: [38, 65, 52, 62, 67, 65],
};
const BROWS = {rest: [-3, -34, 13, -44, 31, -37], worry: [-3, -29, 14, -36, 31, -42], up: [-3, -40, 14, -51, 31, -45]};
export function asha(root) {
  const placed = root.parentNode, put = withBase(placed);
  const head = [...root.children].find(n => n.tagName === 'g');
  const turn = headTurn(head);
  const [hairBack, hairFront] = head.querySelectorAll(':scope > g');
  const whites = head.querySelector('g[fill^="var(--tone-fff2cd"]');
  const pupils = [...head.querySelectorAll('g[fill="var(--p-hair,#26194c)"] ellipse')].map(n =>
    [n, +n.getAttribute('cx'), +n.getAttribute('ry')]);
  const eyeWhites = [...whites.children].map(n => [n, +n.getAttribute('ry')]);
  const lids = el('path', {d: 'M5 5Q21 14 37 5M75 4Q88 13 101 4', fill: 'none', stroke: 'var(--p-hair,#26194c)', 'stroke-width': 6});
  whites.after(lids);
  const brows = [...head.querySelectorAll('path')].find(n => /^M-3 -(34|29)/.test(n.getAttribute('d')));
  const mouth = [...head.querySelectorAll('path')].find(n => n.getAttribute('stroke') === '#602037');
  const open = el('path', {d: '', fill: '#602037'});
  mouth.after(open);
  const ring = head.querySelector('circle[r="13"][cx="-65"]');
  const near = [...root.querySelectorAll('path')].find(n => n.getAttribute('d').startsWith('M-159 303'));
  const far = [...root.querySelectorAll('path')].find(n => n.getAttribute('d').startsWith('M173 302'));
  const book = near && [...root.children].find(n => (n.getAttribute('transform') || '').startsWith('translate(22 -24)'));

  let page;
  if (book) {
    page = el('path', {fill: '#fffdf4', stroke: '#e2d3b4', 'stroke-width': 4});
    book.firstElementChild.after(page);
  }
  return ({x = 0, y = 0, lean = 0, nod = 0, headX = 0, look = [0, 0], shut = 0, wide = 0, brow = BROWS.rest,
    lips = LIPS.smile, say = 0, hold = [0, 0], tip = 0, flip = -1, sway = 0}) => {
    put(`translate(${r(x)} ${r(y)}) rotate(${r(lean)} 0 520)`);
    set(head, 'transform', `translate(${r(turn.x + headX)} ${turn.y}) rotate(${r(turn.base + nod)} 0 125)`);
    set(hairBack, 'transform', `rotate(${r(sway)} 0 60)`);
    set(hairFront, 'transform', `rotate(${r(sway * .4)} 0 60)`);
    set(ring, 'transform', `rotate(${r(-nod * 1.4 - sway * 5)} -65 38)`);
    const gap = 1 - shut;
    eyeWhites.forEach(([n, ry]) => set(n, 'ry', r(ry * gap * (1 + .14 * wide))));
    pupils.forEach(([n, cx, ry]) => {
      set(n, 'ry', r(ry * gap));
    });
    // Keep gaze inside the whites, especially during the blink.
    pupils.forEach(([n, cx, ry], i) => {
      const white = eyeWhites[i][0], center = +white.getAttribute('cx');
      const radius = +white.getAttribute('rx') - +n.getAttribute('rx') + 1;
      set(n, 'cx', r(center + clamp(cx + look[0] - center, -radius, radius)));
      set(n, 'cy', r(+white.getAttribute('cy') + .44 * look[1] * gap));
      set(n, 'opacity', r(clamp(gap*3)));
    });
    set(lids, 'opacity', shut > .75 ? 1 : 0);
    set(brows, 'd', quad(brow) + `M74 ${r(-35 + (brow[1] + 34) * .5)}Q87 ${r(-40 + (brow[1] + 34) * .6)} 98 ${r(-32 + (brow[5] + 37) * .4)}`);
    set(brows, 'fill', 'none');
    set(mouth, 'd', quad(lips)); set(mouth, 'opacity', say > .12 ? 0 : 1);
    const [a, b, , , c, d] = lips, drop = 8 + 26 * say;
    set(open, 'd', `M${r(a + 3 * say)} ${r(b - 1)}Q${(a + c) / 2} ${r((b + d) / 2 - 3)} ${r(c - 3 * say)} ${r(d - 1)}Q${(a + c) / 2} ${r((b + d) / 2 + drop)} ${r(a + 3 * say)} ${r(b - 1)}Z`);
    set(open, 'opacity', say > .12 ? 1 : 0);
    if (book) {
      const [dx, dy] = hold;
      const qTip = tip * Math.PI / 180;
      const anchor = (x, y) => {
        const u = x - 182, v = y - 336;
        return `${r(182 + dx + u*Math.cos(qTip) - v*Math.sin(qTip))} ${r(336 + dy + u*Math.sin(qTip) + v*Math.cos(qTip))}`;
      };
      set(near, 'd', `M-159 303L-164 427Q-164 473 -107 464L${anchor(90,404)}`);
      set(far, 'd', `M173 302L205 431L${anchor(309,367)}`);
      set(book, 'transform', `translate(${r(22 + dx)} ${r(-24 + dy)}) rotate(${r(-7 + tip)} 160 360)`);
      const q = clamp(flip) * Math.PI, ex = 157 + 152 * Math.cos(q), up = 62 * Math.sin(q);
      set(page, 'd', `M157 480L157 345Q${r(lerp(157, ex, .5))} ${r(312 - up)} ${r(ex)} ${r(312 - up)}L${r(ex)} 440Z`);
      set(page, 'opacity', r(clamp(Math.min(flip, 1-flip)*9)));
    }
  };
}
Object.assign(asha, {LIPS, BROWS});

export function friend(root) {
  const placed = root.parentNode, put = withBase(placed);
  const head = [...root.children].find(n => n.tagName === 'g');
  const turn = headTurn(head);
  const whites = byD(head, 'M-6 -4'), lash = byD(head, 'M-8 -7'), pupils = byD(head, 'M28 -4');
  const brows = byD(head, 'M-3 -27'), mouth = byD(head, 'M33 51');
  const arm = byD(root, 'M-155 294'), hand = byD(root, 'M154 364');
  return ({x = 0, y = 0, nod = 0, look = [0, 0], shut = 0, brow = 0, say = 0, tap = 0}) => {
    put(`translate(${r(x)} ${r(y)})`);
    set(head, 'transform', `translate(${turn.x} ${turn.y}) rotate(${r(turn.base + nod)} 0 140)`);
    set(whites, 'transform', `translate(0 ${r(6 * shut)}) scale(1 ${r(1 - .95 * shut)})`);
    set(pupils, 'transform', `translate(${r(look[0])} ${r(look[1])})`); set(pupils, 'opacity', shut > .6 ? 0 : 1);
    set(lash, 'transform', `translate(0 ${r(11 * shut)})`);
    set(brows, 'transform', `translate(0 ${r(-brow)})`);
    set(mouth, 'd', `M33 51Q55 ${r(62 - 9 * say)} 79 50Q59 ${r(82 + 24 * say)} 33 51`);
    // Forearm and hand swing together from the elbow, so the finger lands on the page edge.
    set(hand, 'transform', `rotate(${r(tap)} -120 430)`);
    const q = tap * Math.PI / 180, ax = 296, ay = -72;
    set(arm, 'd', `M-155 294L-157 406Q-155 455 -98 437L${r(-120 + ax * Math.cos(q) - ay * Math.sin(q))} ${r(430 + ax * Math.sin(q) + ay * Math.cos(q))}`);
  };
}

// ---- Translucent onlookers ----
export function watchers(svg) {
  const at = d => byD(svg, d);
  const spec = at('M1110 296').parentNode;
  const people = [
    [[at('M806 720'), at('M895 370')], 870], [[at('M1040 720')], 1130, spec], [[at('M888 720')], 970],
    [[at('M1098 720')], 1210], [[at('M889 720'), at('M990 488')], 1040],
  ];
  const cap = [at('M1171 308'), at('M1187 445')];
  const moves = people.map(([nodes, cx, extra], i) => {
    const all = i === 3 ? [...nodes, ...cap] : extra ? [...nodes, extra] : nodes;
    return p => all.forEach(n => {
      set(n, 'transform', `translate(${r(p.x ?? 0)} ${r((p.y ?? 0) + (1 - p.show) * 24)}) rotate(${r(p.tilt ?? 0)} ${cx} 720)`);
      set(n, 'opacity', r(clamp(p.show)));
    });
  });
  return poses => poses.forEach((p, i) => moves[i](p));
}

// Camera over a finished 1280x720 board: centre point and zoom, never past the drawn edge.
export function camera(svg) {
  const stage = [...svg.children].find(n => n.tagName === 'g' && n.getAttribute('stroke-linecap'));
  const g = el('g', {});
  stage.before(g); g.append(stage);
  return (cx, cy, z) => {
    const x = clamp(cx, 640 / z, 1280 - 640 / z), y = clamp(cy, 360 / z, 720 - 360 / z);
    set(g, 'transform', `translate(${r(640 - x * z)} ${r(360 - y * z)}) scale(${Math.round(z * 1e4) / 1e4})`);
  };
}
