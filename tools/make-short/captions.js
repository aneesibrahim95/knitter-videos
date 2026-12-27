// Runs in the page: finds the shot for a moment, draws it, and puts the caption on top in the Short's own style (CAPTION in art/look.js).
(() => {
  const { S, r, text, width, op } = K, MAX = 30;
  let data, phrases, list;

  /** Cut a line into phrases of similar length, at spaces, preferring commas. "|" in PHRASES overrides it. */
  function split(s) {
    const words = s.split(' '), out = []; let left = Math.ceil(s.length / MAX);
    while (left > 1 && words.length > 1) {
      const goal = words.join(' ').length / left; let best = 1, score = 1e9;
      for (let i = 1; i < words.length; i++) { const v = Math.abs(words.slice(0, i).join(' ').length - goal) - (/[,?.!]$/.test(words[i - 1]) ? 7 : 0); if (v < score) { score = v; best = i; } }
      out.push(words.splice(0, best).join(' ')); left--;
    }
    return [...out, words.join(' ')];
  }

  /** Share the line's time by how much is spoken, so a pause inside a take does not move the captions. */
  function time(cue, parts) {
    const from = Math.floor(cue.start * data.fps), n = Math.max(1, Math.round((cue.end - cue.start) * data.fps));
    const sums = [0]; for (let i = 0; i < n; i++) sums.push(sums[i] + Math.max(.02, (data.env[from + i] ?? 1) > .05 ? 1 : 0));
    const total = parts.join('').length; let done = 0;
    const at = share => cue.start + sums.findIndex(v => v >= share * sums[n] - 1e-6) / data.fps;
    return parts.map(p => { const a = at(done / total); done += p.length; return { a, b: Math.min(cue.end, at(done / total)), text: p, who: cue.who }; });
  }

  function wrap(s, size, max) {
    if (width(s, size) <= max || !s.includes(' ')) return [s];
    const w = s.split(' '); let best = [s], wide = 1e9;
    for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(' '), w.slice(i).join(' ')], v = Math.max(...l.map(x => width(x, size))); if (v < wide) { wide = v; best = l; } }
    return best;
  }

  function caption(t) {
    if (CAPTION === false) return '';
    const i = phrases.findLastIndex(p => t >= p.a - .05), p = phrases[i];
    if (!p || t > Math.min(p.b + .35, phrases[i + 1]?.a ?? 1e9)) return '';
    if (typeof CAPTION === 'function') return CAPTION(p, t);
    const c = { x: 495, y: 1400, size: 58, color: '#fff', max: 800, anchor: 'middle', ...CAPTION };
    const lines = wrap(p.text, c.size, c.max), size = Math.min(c.size, ...lines.map(l => c.size * c.max / width(l, c.size))), step = size * 1.32;
    const w = Math.max(...lines.map(l => width(l, size))) + size * 1.1, x0 = c.anchor === 'start' ? c.x - size * .55 : c.x - w / 2, y0 = c.y - (lines.length - 1) * step;
    return op(S(t, p.a - .06, p.a + .06), (c.plate ? r(x0, y0 - size * 1.12, w, lines.length * step + size * .38, c.plate, c.round ?? 14) : '') +
      lines.map((l, j) => text(c.x, y0 + j * step, l, size, c.color, { anchor: c.anchor, stroke: c.stroke, sw: 14 })).join(''));
  }

  const stage = () => document.getElementById('stage');
  window.FILM = {
    load(d) {
      data = d; const own = typeof PHRASES === 'undefined' ? {} : PHRASES;
      phrases = Object.entries(d.cues).flatMap(([id, c]) => time(c, own[id] ? own[id].split('|') : split(c.text)));
      for (const [id, s] of Object.entries(own)) if (s.replaceAll('|', ' ') !== d.cues[id]?.text) throw Error(`PHRASES ${id} does not match the script`);
      list = SHOTS.map(([id, name, draw], i) => { if (!d.cues[id]) throw Error(`shot ${name}: no line ${id}`); return { a: i ? d.cues[id].start - .2 : 0, name, draw }; });
      return { list: list.map(({ a, name }) => ({ a, name })), tail: typeof TAIL === 'undefined' ? 1.5 : TAIL };
    },
    frame(t) {
      const i = list.findLastIndex(s => t >= s.a), lip = id => { const c = data.cues[id]; return t >= c.start && t <= c.end ? data.env[Math.floor(t * data.fps)] || 0 : 0; };
      const svg = K.page(() => list[i].draw(t, data.cues, lip, t - list[i].a) + caption(t));
      stage().innerHTML = svg; return /NaN|undefined/.test(svg);
    },
    show(draw) { stage().innerHTML = K.page(() => draw()); },
  };
})();
