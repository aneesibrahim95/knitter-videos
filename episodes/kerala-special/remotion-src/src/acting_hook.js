// Performance for h_01-h_05. Times are seconds from the shot's own start, placed on the spoken words.
import {key, wave, blink, talk, coast, steam, figure, asha, friend, watchers, camera, byD, el, set, clamp} from './rig.js';
const {MOUTH} = figure, {LIPS, BROWS} = asha;
const fig = (svg, name, n = 0) => figure([...svg.querySelectorAll(`[data-figure="${name}"]`)][n]);
const breathe = (t, p) => .9 * wave(t, .3, p);

// Reuse the approved veranda, silhouettes and friend as props, without loading later performances.
export function hookArt(dict, shots) {
  const part = (name, first, last, tail = 0) => {
    const body = shots.find(s => s.id === name).body;
    const begin = body.indexOf(first), end = body.indexOf(last, begin);
    if (begin < 0 || end < 0) throw Error('Missing hook art in ' + name);
    return body.slice(begin,end+1+tail).map(i=>dict[i]).join('\n');
  };
  return {home:part('w_12',464,498), street:part('h_04',211,227,1), friend:part('h_02',183,206,2)};
}
function layer(parent, markup) {
  const g = el('g', {});
  g.innerHTML = markup;
  parent.append(g);
  return g;
}
function h_01(svg) {
  const sea = coast(svg), cam = camera(svg);
  const reader = fig(svg, 'asha'), young = fig(svg, 'customer'), elder = fig(svg, 'older');
  const awning = [...svg.querySelectorAll('rect[y="-25"]')].map(n => [n, +n.getAttribute('x')]);
  // Steam over the two glasses on the counter and table.
  const wisps = [[136, 312], [765, 390]].map(([x, y]) => {
    const n = el('path', {fill: 'none', stroke: '#fff9ea', 'stroke-width': 4, opacity: .7});
    byD(svg, 'M0 485').parentNode.append(n);
    return [n, x, y];
  });
  return (t, T) => {
    sea(t, T);
    awning.forEach(([n], i) => set(n, 'height', 89 + 3.5 * wave(T, .4, i * .55)));
    wisps.forEach(([n, x, y], k) => set(n, 'd', Array.from({length: 8}, (_, i) =>
      `${i ? 'L' : 'M'}${(x + (2 + i * .7) * wave(T, .55, k * 2 - i * .7)).toFixed(1)} ${y - i * 4.4}`).join('')));
    // He tells them something true. She stops reading to listen. The older man weighs it.
    young({bob: breathe(t, 0), look: key(t, [[0,[-1,1.5]],[.44,[1.3,0]],[2.6,[1.3,0]],[3.2,[0,0]]]), shut: blink(t, [1.52, 4.6]),
      nod: key(t, [[0, 0], [.6, 4], [1.5, -5], [2.4, 3], [3.4, 0], [4.2, -4], [5.2, 4], [6.6, 0]]),
      lean: key(t, [[0, 0], [1.4, 2.5], [3.4, 0], [4.4, 3], [6.8, 1]]),
      hand: key(t, [[0, [0, 0]], [.5, [0, 0]], [1.2, [10, -15]], [2, [2, -4]], [2.6, [12, -13]], [3.4, [0, 0]], [4.1, [12, -17]], [4.7, [2, -4]], [5.3, [11, -14]], [6.4, [0, 0]]]),
      brow: key(t, [[.9, 0], [1.4, 2.5], [3.2, 0], [4, 3], [6.4, 0]])});
    elder({bob: breathe(t, 2), shut: blink(t, [1.1, 3.35, 6.1]),
      nod: key(t, [[1.3,0],[1.8,-6],[2.45,4],[3.3,0],[4.6,0],[5.3,9],[6.4,4]]),
      mood: key(t, [[4.4, MOUTH.smile], [5.6, MOUTH.flat]]), brow: key(t, [[1.9, 0], [2.3, 2], [5, 2], [5.6, -1]]),
      point: key(t, [[0,22],[1.1,-14],[2.1,-14],[3.2,9],[4.2,9],[5.6,49]])});
    reader({bob: breathe(t, 4), flip: key(t, [[3.2,0],[3.85,.41],[4.6,.46],[5.22,1]]),
      shut: Math.max(blink(t, [4.03, 5.95]), key(t, [[0, .25], [3.95, .25], [4.2, 0]])),
      nod: key(t, [[0, 11], [3.98, 11], [4.49, -3], [5.1, -3], [5.85, 2]]),
      look: key(t, [[0, [-2, 3]], [3.9, [-2, 3]], [4.15, [1.6, 0]]]), brow: key(t, [[2, 0], [2.5, 3], [4.4, 1], [5.2, 3]]),
      mood: key(t, [[3.9, MOUTH.smile], [4.55, MOUTH.flat], [5.12, MOUTH.flat], [5.94, MOUTH.frown]]),
      hand: key(t, [[.2,[0,0]], [1.1,[2,-7]], [2.1,[2,-7]], [2.9,[-5,13]], [5.3,[-5,13]], [6,[-1,6]]]), lean: key(t, [[2, 0], [2.7, 1.5]])});
    // At "we all", cut from the speaker to the listener rather than trailing the speaker.
    if (t < 106 / 30) cam(663,344,4.15);
    else cam(389,347,3.42);
  };
}

function h_02(svg, art) {
  const sea = coast(svg), mist = steam(svg), cam = camera(svg);
  const a = asha(svg.querySelector('g[data-look="A"]')), f = friend(svg.querySelector('g[data-look="C"]'));
  const actor = svg.querySelector('g[data-look="A"]').parentNode;
  const companion = svg.querySelector('g[data-look="C"]').parentNode;
  const home = layer(actor.parentNode,art.home + `
    <path fill="#10486f" d="M893 178H1175V465H893Z"/>
    <path fill="#a0e6ff" d="M907 192H1161V451H907Z"/>
    <path fill="#0a706b" d="M907 411Q932 326 1004 388Q1093 278 1161 364V451H907Z"/>
    <path stroke="#10486f" stroke-width="13" d="M1030 189V458M900 315H1161"/>
    <path fill="#934847" d="M857 458H1205V478H857Z"/>
    <path fill="#0a706b" d="M878 720V530H1200V720Z"/>
    <path fill="#50e8f0" d="M902 550H1176V720H902Z"/>
    <path fill="#fa814f" d="M924 569L1055 557L1068 689L939 700Z"/>`);
  const street = layer(actor.parentNode,art.street);
  actor.before(home,street);
  const passers = watchers(street);
  const cards = ['കൂട്ടുകാർക്കൊപ്പം', 'വീട്ടിൽ', 'പുറത്ത്'].map(label => {
    const card = layer(svg, `<rect y="-53" height="81" rx="10" fill="#10486f"/>
      <text x="22" y="0" fill="#fff9ea" font-family="Noto Sans Malayalam" font-weight="900" font-size="43">${label}</text>`);
    set(card.firstElementChild,'width',Math.ceil(card.lastElementChild.getComputedTextLength()) + 44);
    set(card,'transform','translate(36 655)');
    return card;
  });
  return (t, T) => {
    sea(t, T); mist(T);
    // Exact phrase entries in the master at 7.164, 8.665 and 9.763.
    // Preserve Asha's head and the book across two match cuts.
    const place = t < 1.50 ? 0 : t < 2.63 ? 1 : 2;
    cards.forEach((card,i)=>set(card,'visibility',place===i?'visible':'hidden'));
    [companion,home,street].forEach((node,k)=>set(node,'display',place===k?'inline':'none'));
    passers([0,1,2,3,4].map(i=>({show:[.87,.6,.8,0,.45][i],
      x:key(t,[[2.63,42+i*8],[3.86+i*.09,-27]]), tilt:key(t,[[2.71+i*.11,1],[3.28+i*.13,-4]])})));
    a({lean: key(t, [[0,0],[.52,2.6],[1.25,1.2],[1.85,-1.6],[2.45,-1.6],[3.1,0]]), y: 1.6 * wave(t, .3), sway: .7 * wave(t, .3, 1), shut: Math.max(blink(t, [1.32, 2.42, 3.9]), key(t, [[.2, 0], [.45, .3], [.95, .3], [1.2, 0]])),
      say: talk(t, [[.1, .95]], 2) * .8,
      nod: key(t, [[0, 0], [.35, -5], [.7, 1], [1, -3], [1.6, 7], [2.3, 7], [2.75, -3]]),
      look: key(t, [[0, [2, 0]], [1.3, [2, 0]], [1.6, [-7, 7]], [2.56, [-7, 7]], [2.78, [3, -2]]]),
      lips: key(t, [[0, LIPS.smile], [1.26, LIPS.smile], [1.67, LIPS.flat], [2.58, LIPS.flat], [2.94, LIPS.tight],[3.52,LIPS.soft]]),
      brow: key(t, [[0, BROWS.up], [1.2, BROWS.up], [1.65, BROWS.worry], [2.4, BROWS.worry], [2.8, BROWS.rest]]),
      hold: key(t, [[0, [0, 0]], [.3, [0, -4]], [.6, [0, 3]], [.9, [0, 0]], [1.7, [-6, -10]], [2.4, [-6, -10]], [2.9, [0, 10]]]),
      tip: key(t, [[0, 0], [.42, -2], [.7, 1], [1.7, -3], [2.4, -3], [2.9, 1]])});
    f({x: key(t, [[.8,0],[1.45,12],[2.35,12],[3.3,-7]]), y: 1.6 * wave(t, .27, 2), say: talk(t, [[0, .5], [.75, 1.3]], 4), shut: blink(t, [1.05, 3.2]),
      nod: key(t, [[0, 0], [.35, 4], [.8, -4], [1.3, 1], [1.8, 5], [2.5, 5], [3, -2]]),
      look: key(t, [[1.4, [0, 0]], [1.75, [3, 5]], [2.5, [3, 5]], [2.9, [4, -1]]]), brow: key(t, [[0, 6], [1.1, 6], [1.7, 0], [2.9, 4]]),
      tap: key(t, [[0, -8], [.35, 0], [.55, -5], [.75, 0], [1.4, 0], [1.9, 9], [2.6,9],[3.3,-4],[4,1]])});
    cam(640, 360, 1);
  };
}

// A hand brings a phone into the foreground. The two accounts are represented
// by the coast and a clapperboard. No likenesses, handles, counts or quoted posts.
function followPhone(svg) {
  const panel = layer(svg, `
    <path fill="#ae4945" d="M-156 796L-194 557Q-225 449 -197 343L-137 283L140 295L190 503L141 784Z"/>
    <path fill="#df8a5f" d="M-155 847L-187 557Q-213 435 -188 371L-147 324H140L156 667L139 850Z"/>
    <rect x="-167" y="0" width="334" height="595" rx="48" fill="#121c3b"/>
    <rect x="-152" y="15" width="304" height="559" rx="35" fill="#fff9ea"/>
    <rect x="-46" y="24" width="92" height="12" rx="6" fill="#121c3b"/>
    <g stroke="#10486f" stroke-width="6" fill="none">
      <rect x="-127" y="55" width="46" height="46" rx="13"/>
      <circle cx="-104" cy="78" r="11"/><circle cx="-90" cy="65" r="1"/>
      <path d="M76 70Q89 49 104 70Q118 49 130 70Q133 80 104 100Q74 80 76 70Z"/>
    </g>
    <path fill="#63c8fa" d="M-152 122H152V360H-152Z"/>
    <circle cx="65" cy="195" r="38" fill="#fff9ea"/>
    <path fill="#0a8bd5" d="M-152 262H152V360H-152Z"/>
    <path fill="#fa814f" d="M-152 260L-54 267L-35 323L23 360H-152Z"/>
    <path fill="#0a706b" d="M-152 252L-58 251L-51 269L-152 274Z"/>
    <use href="#palm" transform="translate(-84 167) rotate(9) scale(.25)"/>
    <path d="M41 289H100M87 314H129" stroke="#e7faf3" stroke-width="7"/>
    <circle cx="-82" cy="445" r="52" fill="#50e8f0"/>
    <g fill="#10486f"><path d="M-115 432H-49V469H-115ZM-116 425L-55 405L-51 417L-112 437Z"/>
    <path d="M-102 422L-94 429M-81 415L-73 422" stroke="#fff9ea" stroke-width="6"/></g>
    <g class="follow"><path d="M-4 455Q-5 435 15 435Q35 435 35 455V463H-4Z" fill="#0a706b"/>
    <circle cx="15" cy="415" r="14" fill="#0a706b"/>
    <path d="M51 443L68 460L105 417" stroke="#0a706b" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <path d="M-47 550H47" stroke="#10486f" stroke-width="8" stroke-linecap="round"/>
    <path d="M-166 377L-129 310M167 315L148 321M171 367L146 376M170 422L145 432" stroke="#df8a5f" stroke-width="42" fill="none" stroke-linecap="round"/>
  `);
  const follow=panel.querySelector('.follow');
  return t=>{
    const lift=key(t,[[2.82,0],[3.62,1]]);
    set(panel,'transform',`translate(${305+43*lift} ${928-861*lift}) rotate(${-14+10*lift})`);
    set(follow,'opacity',key(t,[[3.8,0],[4.26,1]]));
    set(follow,'transform',`translate(0 ${key(t,[[3.8,17],[4.26,0]])})`);
  };
}

function h_03(svg) {
  const sea = coast(svg), cam = camera(svg);
  const phone = followPhone(svg);
  const elderL = fig(svg, 'older', 0), reader = fig(svg, 'asha'), young = fig(svg, 'customer'), elderR = fig(svg, 'older', 1);
  return (t, T) => {
    sea(t, T);
    phone(t);
    // The neighbour recognises a familiar customer. Echo the greeting with a raised glass.
    young({bob: breathe(t, .4), shut: blink(t, [.48, 2.96, 5.82]),
      lean: key(t, [[0,-1],[.8,3],[1.9,1],[3.8,1],[4.3,3],[5.6,0]]),
      point: key(t, [[0,42],[.26,42],[.87,-39],[1.19,-23],[1.44,-36],[2.26,26],[4.5,26],[5.2,7],[6.4,35]]),
      nod: key(t, [[.32,0],[.82,-7],[1.52,6],[2.1,0],[4.2,0],[4.55,7],[5,1]]),
      brow: key(t, [[.25,0],[.67,3],[1.7,3],[2.25,0]])});
    elderR({bob: breathe(t, 2.2), shut: blink(t, [.24, 2.45, 4.94]),
      hand: key(t, [[.84,[0,0]],[1.48,[7,-26]],[1.97,[7,-26]],[2.61,[0,0]]]),
      nod: key(t, [[.78,2],[1.15,-6],[1.76,8],[2.19,1],[3.1,1],[3.95,-5],[4.7,1]]),
      look: key(t, [[2.8,[0,0]],[3.56,[2,2]]]),
      mood: key(t, [[.74,MOUTH.flat],[1.37,MOUTH.smile]])});
    elderL({bob: breathe(t, 1), shut: blink(t, [1.9, 5.1]),
      nod: key(t, [[0,4],[1.42,4],[2.17,-5],[3.15,2],[4.1,0]]),
      say: talk(t, [[2.4,3.33]], 3), brow:key(t, [[1.7,0],[2.2,2],[3.6,0]])});
    reader({bob: breathe(t, 3), shut: blink(t, [1.2, 3.8, 5.7]),
      nod: key(t, [[2,4],[2.55,-5],[3.41,6],[4.05,0],[5.45,0],[6.46,10]]),
      look: key(t, [[3.7,[1,0]],[4,[-3,0]],[5.45,[-3,0]],[5.72,[-2,3]]]),
      hand: key(t, [[3.9,[0,0]],[4.5,[-6,-14]],[5.4,[-6,-14]],[6.3,[0,3]]])});
    cam(640,360,1);
  };
}

function h_04(svg) {
  const sea = coast(svg), mist = steam(svg), cam = camera(svg), crowd = watchers(svg);
  const a = asha(svg.querySelector('g[data-look="A"]'));
  const arrive = [3.87, 4.28, 4.08, 4.46, 4.68];
  return (t, T) => {
    sea(t, T); mist(T);
    crowd(arrive.map((s, i) => ({show: key(t, [[s, 0], [s + .52, 1]]), tilt: key(t, [[s, 3], [s + .8, 0], [5.8+i*.09, 0], [6.7+i*.11, -3.2]]) + .5 * wave(t, .21, i), x: key(t, [[s, 95+i*8], [s+.65, 0], [5.5,-14],[6.5,-57]])})));
    a({y: 1.6 * wave(t, .3), sway: .7 * wave(t, .3, 1), flip: clamp((t - .5) / .85) || -1,
      shut: Math.max(blink(t, [1.75, 3.35, 5.05, 6.6]), key(t, [[1.6, .3], [2, .3], [3.1, .3], [3.3, 0]])),
      nod: key(t, [[0, 8], [3.1, 8], [3.6, -2], [4.7, -2], [5.3, 3], [6.8, 1]]), headX: key(t, [[5.4, 0], [6.4, -7]]),
      look: key(t, [[0, [-14, 8]], [.6, [-14, 8]], [1.3, [-5, 8]], [2.4, [-10, 8]], [3.1, [-10, 8]], [3.4, [3, -1]], [4.5, [3, -1]], [4.65, [1, 2]], [5, [4, -2]], [6, [4, -2]], [6.2, [-12, 7]], [7, [-12, 7]], [7.2, [4, 0]]]),
      wide: key(t, [[3.3, 0], [3.5, 1], [5, .5], [7, .7]]), brow: key(t, [[0, BROWS.rest], [3.2, BROWS.rest], [3.5, BROWS.up], [4.6, BROWS.worry]]),
      lips: key(t, [[0, LIPS.soft], [3.2, LIPS.soft], [3.8, LIPS.flat], [5, LIPS.worry]]),
      hold: key(t, [[0, [0, -6]], [3.1, [0, -6]], [3.7, [0, 12]], [5.2, [0, 12]], [6.4, [-35, -31]], [7.25,[-31,-25]]]), tip: key(t, [[3.1, -2], [3.7, 3], [5.2, 3], [6.4, -8],[7.25,-6]])});
    cam(640, 360, 1);
  };
}

function h_05(svg, art) {
  const sea = coast(svg), mist = steam(svg), cam = camera(svg), crowd = watchers(svg);
  const a = asha(svg.querySelector('g[data-look="A"]'));
  const wrap = byD(svg, 'M806 720').closest('g[transform="translate(155 15) rotate(0) scale(1 1)"]');
  const known = layer(wrap.parentNode,art.friend);
  const neighbour = friend(known.querySelector('[data-look="C"]'));
  // Match the first friend's scarf. Her gaze drops too.
  set(known,'transform','translate(263 200) scale(.76)');
  return (t, T) => {
    sea(t, T); mist(T);
    // Hold / who are they / how do we get out / look ahead.
    const press = key(t, [[0,90],[2.58,-66],[3.5,-66],[5.24,0],[7.5,160]]);
    set(wrap, 'transform', `translate(${press.toFixed(1)} 15)`);
    crowd([0,1,2,3,4].map(i=>({
      show:key(t,[[3.28+i*.09,1],[4.48+i*.09,i===1?.09:.3],[5.6+i*.12,.08],[7.3+i*.14,0]]),
      x:key(t,[[3.49,0],[4.93,i%2?88:-42]]),
      tilt:key(t,[[0,-2],[2.24+i*.12,-6],[3.54+i*.09,-4],[4.16+i*.12,3]])})));
    set(known,'opacity',key(t,[[3.46,0],[4.15,1],[6.32,1],[7.68,0]]));
    neighbour({x:key(t,[[3.45,-55],[4.38,0],[5.56,0],[7.6,-130]]), y:wave(t,.3,2)*2,
      nod:key(t,[[3.45,0],[4.39,7],[4.95,7],[5.42,-3],[6.19,1]]),
      look:key(t,[[3.5,[1,0]],[4.23,[-4,4]],[4.87,[-4,4]],[5.23,[1,0]]]),
      shut:blink(t,[4.87,6.48]),brow:key(t,[[4,1],[4.48,-3],[5.34,4]]),
      tap:key(t,[[3.5,15],[5,15],[5.77,-3],[6.46,1]])});
    a({lean: key(t, [[0,0],[1.9,-1.9],[3.1,.4],[5.4,-1.25],[7.3,0]]), y: key(t, [[0,0],[1.7,13],[3.4,2],[5.7,15],[7.4,-7]]) + 2 * wave(t, .32), sway: .6 * wave(t, .3, 1), shut: blink(t, [.9, 2.55, 4.75, 6.95, 8.9]),
      nod: key(t, [[0, 0], [1.4, 3], [2.6, 3], [3.2, -3], [4.7, -3], [5.4, 4], [6.6, 4], [7.4, 1], [8.3, 5], [8.7, 1]]),
      headX: key(t, [[0, 0], [1.8, -8], [3.1, 4], [5.2, 0]]),
      look: key(t, [[0, [2, 0]], [.75, [2, 0]], [.9, [-14, 2]], [1.7, [-14, 2]], [1.85, [3, -1]], [2.8, [3, -1]], [3, [4, -3]], [3.6, [0, 1]], [4, [4, -1]], [5.6, [4, -1]], [5.9, [-9, 5]], [6.59, [-9, 5]], [7.08, [-8, 0]], [9.8,[-8,0]]]),
      wide: key(t, [[0, .6], [2.8, .3], [3.1, 1], [4.7, .4], [6, 0]]),
      brow: key(t, [[0, BROWS.worry], [2.7, BROWS.worry], [3.1, BROWS.up], [4.7, BROWS.up], [5.3, BROWS.worry], [6.8, BROWS.worry], [7.4, BROWS.rest]]),
      lips: key(t, [[0, LIPS.worry], [1.2, LIPS.tight], [2.7, LIPS.worry], [4.8, LIPS.flat], [7, LIPS.flat], [7.8, LIPS.soft]])});
    cam(640,360,1);
  };
}

export const hook = {h_01, h_02, h_03, h_04, h_05};
