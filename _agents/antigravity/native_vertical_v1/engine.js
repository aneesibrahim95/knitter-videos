// Shared deterministic 1080x1920 SVG player engine for Knitter Native Vertical v1.
// Same renderScene(t) function drives live 60fps browser review AND cloud 30fps MP4 export.
(function () {
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, p) => a + (b - a) * clamp(p);
  const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const easeInOut = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const easeBack = (x) => { x = clamp(x); const c = 1.70158; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const seg = (t, a, b) => clamp((t - a) / Math.max(0.001, b - a));
  const win = (t, a, b, fadeIn = 0.45, fadeOut = 0.45) => {
    if (t < a - 0.01 || t > b + 0.01) return 0;
    const fi = fadeIn > 0 ? easeOut((t - a) / fadeIn) : 1;
    const fo = fadeOut > 0 ? easeOut((b - t) / fadeOut) : 1;
    return Math.min(fi, fo);
  };
  const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function chunkText(text, maxLine = 22) {
    const words = text.trim().split(/\s+/);
    const lines = [];
    let cur = '';
    for (const w of words) {
      if (cur && cur.length + 1 + w.length > maxLine) { lines.push(cur); cur = w; }
      else cur = cur ? cur + ' ' + w : w;
    }
    if (cur) lines.push(cur);
    const out = [];
    for (let i = 0; i < lines.length; i += 2) out.push(lines.slice(i, i + 2));
    return out;
  }

  function buildCaptionTimeline(lines) {
    const caps = [];
    for (const ln of lines) {
      const chunks = chunkText(ln.text, 22);
      const totalLen = chunks.reduce((s, c) => s + Math.max(1, c.join(' ').length), 0);
      let cur = ln.start;
      for (const ch of chunks) {
        const dur = (ln.end - ln.start) * (Math.max(1, ch.join(' ').length) / totalLen);
        caps.push({ start: cur, end: cur + dur, lines: ch });
        cur += dur;
      }
    }
    return caps;
  }

  function activeCaption(caps, t) {
    for (const c of caps) {
      if (t >= c.start - 0.04 && t <= c.end + 0.16) return c;
    }
    return null;
  }

  // Draws restrained, crisp Malayalam subtitle inside universal cross-platform safe zone (x=70..910, y<=1440)
  function captionSvg(cap, t, opts = {}) {
    if (!cap) return '';
    const yBase = opts.y || 1390;
    const cx = opts.x || 495;
    const accent = opts.accent || '#ffd166';
    const ink = opts.light ? '#14181e' : '#ffffff';
    const stroke = opts.light ? '#fbf8f1' : '#06080f';
    const fz = opts.fontSize || 46;
    const a = win(t, cap.start - 0.04, cap.end + 0.16, 0.12, 0.14);
    const dy = (1 - easeOut((t - cap.start + 0.04) / 0.18)) * 10;
    const ls = cap.lines;
    const topY = ls.length === 1 ? yBase : yBase - 58;
    const tspans = ls.map((l, idx) =>
      `<text x="${cx}" y="${topY + idx * 62 + dy}" text-anchor="middle" font-family="KnitterML, sans-serif" font-weight="900" font-size="${fz}" fill="${idx === ls.length - 1 && opts.accentLast ? accent : ink}" stroke="${stroke}" stroke-width="11" stroke-linejoin="round" paint-order="stroke fill">${esc(l)}</text>`
    ).join('');
    return `<g opacity="${a.toFixed(3)}">${tspans}</g>`;
  }

  // Subtle top/bottom vignette + film grain dots so darks & skies look rich and cinematic
  function safeGuideSvg(show) {
    if (!show) return '';
    return `<g pointer-events="none">
      <rect x="0" y="0" width="1080" height="220" fill="#ff3b5c" opacity="0.16"/>
      <rect x="0" y="1480" width="1080" height="440" fill="#ff3b5c" opacity="0.18"/>
      <rect x="920" y="220" width="160" height="1260" fill="#ff3b5c" opacity="0.16"/>
      <rect x="0" y="220" width="70" height="1260" fill="#ff3b5c" opacity="0.12"/>
      <rect x="70" y="220" width="850" height="1260" fill="none" stroke="#4ade80" stroke-width="4" stroke-dasharray="16 10"/>
      <text x="86" y="256" font-family="system-ui" font-size="24" font-weight="700" fill="#4ade80">YT SHORTS + IG REELS SAFE ZONE</text>
    </g>`;
  }

  function rainLayer(t, count = 48, x0 = 0, x1 = 1080, y0 = 0, y1 = 1920, col = '#a8c8ff', op = 0.22) {
    let s = '';
    const w = x1 - x0, h = y1 - y0;
    for (let i = 0; i < count; i++) {
      const seed = rnd(i * 1.7 + 3.1);
      const speed = 780 + rnd(i * 2.3) * 520;
      const len = 32 + rnd(i * 4.1) * 44;
      const x = x0 + ((seed * w - t * 140) % w + w) % w;
      const y = y0 + (((rnd(i * 5.9) * h) + t * speed) % h);
      s += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - 10).toFixed(1)}" y2="${(y + len).toFixed(1)}" stroke="${col}" stroke-width="${(1.5 + rnd(i) * 1.6).toFixed(1)}" opacity="${(op * (0.45 + 0.55 * rnd(i * 9))).toFixed(2)}" stroke-linecap="round"/>`;
    }
    return s;
  }

  function steamLayer(t, x, y, count = 3, col = '#fff8e8', op = 0.26) {
    let s = '';
    for (let i = 0; i < count; i++) {
      const ph = ((t * 0.55 + i / count) % 1);
      const dx = Math.sin(t * 2.2 + i * 2.4) * 10 + (i - 1) * 14;
      const cy = y - ph * 76;
      const a = Math.sin(ph * Math.PI) * op;
      s += `<path d="M${(x + dx).toFixed(1)} ${cy.toFixed(1)} q ${(Math.sin(t * 3 + i) * 12).toFixed(1)} -22 0 -42" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${a.toFixed(3)}"/>`;
    }
    return s;
  }

  function mountPlayer(cfg) {
    const svgEl = document.getElementById('stage');
    const audio = document.getElementById('vo');
    const playBtn = document.getElementById('playBtn');
    const scrub = document.getElementById('scrub');
    const timeLbl = document.getElementById('timeLbl');
    const safeToggle = document.getElementById('safeToggle');
    const capToggle = document.getElementById('capToggle');
    const beatBar = document.getElementById('beats');

    const caps = buildCaptionTimeline(cfg.data.lines);
    let showSafe = false;
    let showCaps = true;
    let curT = 0;
    let playing = false;
    let rafId = null;

    function fmt(s) {
      const m = Math.floor(s / 60);
      const sec = Math.floor(s % 60);
      return `${m}:${String(sec).padStart(2, '0')}`;
    }

    function draw(t) {
      curT = clamp(t, 0, cfg.data.duration);
      const cap = showCaps ? activeCaption(caps, curT) : null;
      const content = cfg.render(curT, cap) + safeGuideSvg(showSafe);
      svgEl.innerHTML = content;
      scrub.value = String((curT / cfg.data.duration) * 1000);
      timeLbl.textContent = `${fmt(curT)} / ${fmt(cfg.data.duration)}`;
    }

    // Export deterministic renderer for headless cloud MP4 export
    window.KNITTER_EXPORT = {
      id: cfg.data.id,
      duration: cfg.data.duration,
      speechEnd: cfg.data.speechEnd,
      renderAt(t, withCaps = true) {
        const cap = withCaps ? activeCaption(caps, t) : null;
        svgEl.innerHTML = cfg.render(clamp(t, 0, cfg.data.duration), cap);
        return true;
      },
      ready: false,
    };

    if (beatBar && cfg.beats) {
      beatBar.innerHTML = '';
      for (const b of cfg.beats) {
        const btn = document.createElement('button');
        btn.className = 'beat-btn';
        btn.textContent = b.label;
        btn.onclick = () => { audio.currentTime = b.t; draw(b.t); };
        beatBar.appendChild(btn);
      }
    }

    function tick() {
      if (!playing) return;
      draw(audio.currentTime);
      if (audio.ended || audio.currentTime >= cfg.data.duration) {
        playing = false;
        playBtn.textContent = '▶ Play';
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    playBtn.onclick = () => {
      if (playing) {
        audio.pause(); playing = false; playBtn.textContent = '▶ Play';
        if (rafId) cancelAnimationFrame(rafId);
      } else {
        if (audio.currentTime >= cfg.data.duration - 0.1) audio.currentTime = 0;
        audio.play().catch(() => {});
        playing = true; playBtn.textContent = '⏸ Pause';
        tick();
      }
    };
    scrub.oninput = () => {
      const nt = (Number(scrub.value) / 1000) * cfg.data.duration;
      audio.currentTime = nt;
      draw(nt);
    };
    safeToggle.onchange = () => { showSafe = safeToggle.checked; draw(curT); };
    capToggle.onchange = () => { showCaps = capToggle.checked; draw(curT); };

    document.fonts.ready.then(() => {
      draw(cfg.previewTime || 0);
      window.KNITTER_EXPORT.ready = true;
    });
  }

  window.KN = { clamp, lerp, easeOut, easeInOut, easeBack, seg, win, rnd, esc, captionSvg, rainLayer, steamLayer, mountPlayer, buildCaptionTimeline, activeCaption };
})();
