// Shared plumbing for one native 1080x1920 Short. It holds no look: people, places, colours, captions and covers belong to the Short.
// The files in episodes/short-<slug>/art/ call it, and tools/make-video/make_video.py calls those:
//   film.cjs   <timings.json> <out> <fps> [from-to | mid[.5] | t1,t2]   film frames, one still per shot, or stills at exact seconds
//   shoot.cjs  <out> [board ...]                                        still boards, before there is a voice
//   thumb.cjs  <out> <names>                                            covers, 1080x1920 and 2160x3840
if (process.platform === 'win32') { console.error('Laptop rule: drawing runs in the cloud. Use tools/make-video/submit_render.py.'); process.exit(2); }
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), { chromium } = require('playwright');
const ROOT = path.join(__dirname, '../..'), V2 = path.join(ROOT, 'episodes/shorts/native-v2');
const ZONE = { left: 70, right: 920, top: 220, bottom: 1480 };       // clear of both apps' buttons
const COVER = { left: 60, right: 1020, top: 240, bottom: 1680 };     // Instagram's profile grid cuts the rest

const font = (script, weight, range) => `@font-face{font-family:KnitterML;font-weight:${weight};unicode-range:${range};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(V2, 'fonts', `noto-sans-malayalam-${script}-${weight}-normal.woff2`)).toString('base64')})}`;
const page = art => `<!doctype html><meta charset="utf-8"><style>${[700, 900].map(w => font('malayalam', w, 'U+0D00-0D7F,U+200C-200D,U+25CC') + font('latin', w, 'U+0000-00FF,U+2000-206F,U+20B9')).join('')}*{margin:0}svg{display:block}</style>
<svg id="stage" viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"></svg>
${[path.join(V2, 'kit.js'), path.join(__dirname, 'captions.js'), ...['look', 'scenes', 'thumb'].map(f => path.join(art, f + '.js'))].filter(fs.existsSync).map(f => `<script>${fs.readFileSync(f, 'utf8')}</script>`).join('\n')}`;

async function open(browser, art, scale = 1) {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  p.on('pageerror', e => { console.error('PAGE ERROR', e.message); process.exitCode = 1; });
  await p.setContent(page(art));
  await p.evaluate(() => Promise.all([700, 900].map(w => document.fonts.load(`${w} 40px KnitterML`, 'അA1'))));
  return p;
}

// Text that is cut off or sits under the apps' buttons. An element marked data-decor is scenery, not something to read.
const outside = (p, zone) => p.evaluate(z => [...document.querySelectorAll('#stage text')].filter(el => {
  let a = 1; for (let q = el; q && q.id !== 'stage'; q = q.parentNode) { if (q.dataset?.decor != null) return false; a *= +(q.getAttribute('opacity') ?? 1); }
  const b = el.getBoundingClientRect(); return a > .5 && (b.left < z.left || b.right > z.right || b.top < z.top || b.bottom > z.bottom);
}).map(el => el.textContent), zone);

function csv(file) {
  const rows = [[]]; let cell = '', quoted = false; const s = fs.readFileSync(file, 'utf8').replace(/^\ufeff/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) { if (c !== '"') cell += c; else if (s[i + 1] === '"') { cell += c; i++; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ',' || c === '\n') { rows.at(-1).push(cell.replace(/\r$/, '')); cell = ''; if (c === '\n') rows.push([]); }
    else cell += c;
  }
  if (cell) rows.at(-1).push(cell);
  const [head, ...body] = rows.filter(r => r.length > 1);
  return body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

/** How loud the voice is in each frame, 0 to 1, for lip sync. */
function envelope(wav, fps) {
  if (!fs.existsSync(wav)) return [];
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', wav, '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  const x = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), hop = 24000 / fps, env = [];
  for (let i = 0; i + hop <= x.length; i += hop) { let s = 0; for (let j = 0; j < hop; j++) s += x[Math.floor(i) + j] ** 2; env.push(Math.sqrt(s / hop)); }
  const loud = env.filter(v => v > 0).sort((a, b) => a - b), top = loud[Math.floor(loud.length * .92)] || 1;
  return env.map(v => +Math.min(1, v / top).toFixed(2));
}

async function film(art, [timings, out, fps, only]) {
  const slug = path.basename(path.dirname(art)), cues = csv(path.join(ROOT, 'scripts', slug, 'cues.csv')), q = JSON.parse(fs.readFileSync(timings));
  const data = { fps: +fps, cues: Object.fromEntries(cues.map(c => [c.id, { start: q[c.id][0], end: q[c.id][1], who: c.who, text: c.display }])), env: envelope(path.join(path.dirname(timings), 'voice.wav'), +fps) };
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(), range = /^[\d.]+-[\d.]+$/.test(only || '');
  const pages = await Promise.all(Array.from({ length: range || !only ? 4 : 1 }, () => open(browser, art)));
  const shots = await Promise.all(pages.map(p => p.evaluate(d => FILM.load(d), data))).then(r => r[0]);
  const end = Math.max(...Object.values(q).map(v => v[1])) + shots.tail;
  let jobs;
  if (only && !range) {
    const f = /^mid/.test(only) ? +(only.slice(3) || .5) : null;
    jobs = f == null ? only.split(',').map(t => [+t, `t${(+t).toFixed(2).padStart(6, '0')}`]) : shots.list.map((s, i) => [s.a + ((shots.list[i + 1]?.a ?? end) - s.a) * f, `${String(i).padStart(2, '0')}_${s.name}`]);
  } else {
    const [a, b] = range ? only.split('-').map(Number) : [0, end];
    jobs = Array.from({ length: Math.round(b * fps) - Math.round(a * fps) }, (_, i) => Math.round(a * fps) + i).map(i => [i / fps, String(i).padStart(5, '0')]);
  }
  const bad = new Map();
  await Promise.all(pages.map(async (p, w) => {
    for (let i = w; i < jobs.length; i += pages.length) {
      const [t, name] = jobs[i];
      if (await p.evaluate(t => FILM.frame(t), t)) { console.error(`t=${t.toFixed(2)}: NaN or undefined in the drawing`); process.exitCode = 1; }
      if (!range || i % 6 === w) for (const s of await outside(p, ZONE)) if (!bad.has(s)) bad.set(s, t);
      await p.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 94 });
    }
  }));
  for (const [s, t] of bad) console.log(`OUTSIDE THE SAFE ZONE at ${t.toFixed(1)} s: ${s}`);
  console.log(jobs.length, 'frames');
  await browser.close();
}

async function boards(art, [out, ...names]) {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch(), p = await open(browser, art);
  for (const n of names.length ? names : await p.evaluate(() => Object.keys(BOARDS))) {
    await p.evaluate(n => FILM.show(BOARDS[n]), n);
    for (const s of await outside(p, ZONE)) console.log(`${n}: OUTSIDE THE SAFE ZONE: ${s}`);
    await p.screenshot({ path: path.join(out, n + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await browser.close();
}

async function covers(art, [out, names]) {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const k of [1, 2]) {
    const p = await open(browser, art, k);
    for (const n of names.split(',')) {
      await p.evaluate(n => FILM.show(COVERS[n]), n);
      if (k === 1) for (const s of await outside(p, COVER)) console.log(`cover ${n}: CUT OFF IN THE INSTAGRAM GRID: ${s}`);
      await p.screenshot({ path: path.join(out, `cover_${n}_${1080 * k}x${1920 * k}.jpg`), type: 'jpeg', quality: 92 });
    }
  }
  await browser.close();
}

const start = job => art => job(art, process.argv.slice(2)).catch(e => { console.error(e); process.exit(1); });
module.exports = { film: start(film), boards: start(boards), covers: start(covers) };
