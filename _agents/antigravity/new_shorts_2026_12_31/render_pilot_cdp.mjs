// Zero-dependency local Chrome CDP renderer for Anees's approved 3-pilot exception (AGENTS.md §4).
// Renders ONE Short at a time into videos/short-<slug>/ without Playwright or npm install.
import fs from 'fs';
import path from 'path';
import { execFileSync, spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../../..');
const V2 = path.join(ROOT, 'episodes/shorts/native-v2');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const FPS = 30;
const ZONE = { left: 70, right: 920, top: 220, bottom: 1480 };
const COVER = { left: 60, right: 1020, top: 240, bottom: 1680 };

const slug = process.argv[2];
const port = Number(process.argv[3] || 9333);
if (!slug) throw new Error('usage: node render_pilot_cdp.mjs <short-slug> [port]');

const artDir = path.join(ROOT, 'episodes', slug, 'art');
const outDir = path.join(ROOT, 'videos', slug);
const workDir = path.join(outDir, 'work');
const timingsPath = path.join(workDir, 'timings.json');
const mixPath = path.join(workDir, 'mix.wav');
const voiceWav = path.join(workDir, 'voice.wav');
const mp4Path = path.join(outDir, `${slug}.mp4`);

function csv(file) {
  const rows = [[]]; let cell = '', quoted = false;
  const s = fs.readFileSync(file, 'utf8').replace(/^\ufeff/, '');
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

function envelope(wav, fps) {
  if (!fs.existsSync(wav)) return [];
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', wav, '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  const x = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
  const hop = 24000 / fps, env = [];
  for (let i = 0; i + hop <= x.length; i += hop) {
    let s = 0;
    for (let j = 0; j < hop; j++) s += x[Math.floor(i) + j] ** 2;
    env.push(Math.sqrt(s / hop));
  }
  const loud = env.filter(v => v > 0).sort((a, b) => a - b);
  const top = loud[Math.floor(loud.length * 0.92)] || 1;
  return env.map(v => +Math.min(1, v / top).toFixed(2));
}

const font = (script, weight, range) =>
  `@font-face{font-family:KnitterML;font-weight:${weight};unicode-range:${range};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(V2, 'fonts', `noto-sans-malayalam-${script}-${weight}-normal.woff2`)).toString('base64')})}`;

const html = `<!doctype html><meta charset="utf-8"><style>${[700, 900].map(w =>
  font('malayalam', w, 'U+0D00-0D7F,U+200C-200D,U+25CC') +
  font('latin', w, 'U+0000-00FF,U+2000-206F,U+20B9')
).join('')}*{margin:0;padding:0;overflow:hidden}svg{display:block}</style>
<svg id="stage" viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"></svg>
${[path.join(V2, 'kit.js'), path.join(ROOT, 'tools/make-short/captions.js'), ...['look', 'scenes', 'thumb'].map(f => path.join(artDir, f + '.js'))]
  .filter(fs.existsSync).map(f => `<script>${fs.readFileSync(f, 'utf8')}</script>`).join('\n')}`;

const htmlPath = path.join(workDir, 'stage.html');
fs.writeFileSync(htmlPath, html, 'utf8');

const cues = csv(path.join(ROOT, 'scripts', slug, 'cues.csv'));
const q = JSON.parse(fs.readFileSync(timingsPath, 'utf8'));
const data = {
  fps: FPS,
  cues: Object.fromEntries(cues.map(c => [c.id, { start: q[c.id][0], end: q[c.id][1], who: c.who, text: c.display }])),
  env: envelope(voiceWav, FPS),
};

const mixDur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mixPath], { encoding: 'utf8' }).trim());
const totalFrames = Math.round(mixDur * FPS);

const profileDir = path.join(workDir, 'chrome-prof');
fs.mkdirSync(profileDir, { recursive: true });
const chrome = spawn(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--hide-scrollbars',
  '--disable-extensions',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profileDir}`,
  '--window-size=1080,1920',
  'about:blank',
], { stdio: 'ignore' });

async function waitJson(url) {
  for (let i = 0; i < 60; i++) {
    try { const r = await fetch(url); if (r.ok) return await r.json(); } catch {}
    await new Promise(r => setTimeout(r, 150));
  }
  throw new Error('Chrome CDP did not start');
}

function cdpClient(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let nextId = 1;
    const pending = new Map();
    const errs = [];
    ws.onopen = () => resolve({
      errs,
      close: () => ws.close(),
      send: (method, params = {}) => new Promise((res, rej) => {
        const id = nextId++;
        pending.set(id, { res, rej });
        ws.send(JSON.stringify({ id, method, params }));
      }),
    });
    ws.onerror = reject;
    ws.onmessage = ev => {
      const m = JSON.parse(ev.data);
      if (m.method === 'Runtime.exceptionThrown') errs.push(m.params.exceptionDetails.text || 'JS error');
      if (m.id && pending.has(m.id)) {
        const p = pending.get(m.id); pending.delete(m.id);
        if (m.error) p.rej(new Error(m.error.message));
        else p.res(m.result);
      }
    };
  });
}

async function main() {
  const targets = await waitJson(`http://127.0.0.1:${port}/json/list`);
  const pageTarget = targets.find(t => t.type === 'page') || targets[0];
  const cdp = await cdpClient(pageTarget.webSocketDebuggerUrl);
  try {
    await cdp.send('Runtime.enable');
    await cdp.send('Page.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
    await cdp.send('Page.navigate', { url: 'file:///' + htmlPath.replace(/\\/g, '/') });
    await new Promise(r => setTimeout(r, 400));

    const evalJS = async expr => {
      const r = await cdp.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result?.value;
    };

    await evalJS(`Promise.all([700, 900].map(w => document.fonts.load(w + ' 40px KnitterML', 'അA1')))`);
    await evalJS(`FILM.load(${JSON.stringify(data)})`);
    if (cdp.errs.length) throw new Error('Page errors on load: ' + cdp.errs.join('; '));

    // 1. Render covers A & B + safe-zone check
    const coverNames = await evalJS(`Object.keys(COVERS)`);
    for (const cname of coverNames) {
      await evalJS(`FILM.show(COVERS[${JSON.stringify(cname)}])`);
      const bad = await evalJS(`[...document.querySelectorAll('#stage text')].filter(el=>{let a=1;for(let q=el;q&&q.id!=='stage';q=q.parentNode){if(q.dataset?.decor!=null)return false;a*=+(q.getAttribute('opacity')??1);}const b=el.getBoundingClientRect();return a>.5&&(b.left<${COVER.left}||b.right>${COVER.right}||b.top<${COVER.top}||b.bottom>${COVER.bottom});}).map(el=>el.textContent)`);
      if (bad.length) console.log(`  COVER ${cname} OUTSIDE GRID:`, bad);
      const shot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
      fs.writeFileSync(path.join(outDir, `cover_${cname}.jpg`), Buffer.from(shot.data, 'base64'));
    }

    // 2. Render video frames piped directly into ffmpeg (tiny RAM & zero temp JPEG clutter!)
    const ff = spawn('ffmpeg', [
      '-v', 'error', '-y',
      '-f', 'image2pipe', '-vcodec', 'mjpeg', '-framerate', String(FPS), '-i', '-',
      '-i', mixPath,
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
      '-movflags', '+faststart', '-shortest',
      mp4Path,
    ], { stdio: ['pipe', 'inherit', 'inherit'] });

    const ffDone = new Promise((res, rej) => {
      ff.on('exit', code => code === 0 ? res() : rej(new Error('ffmpeg exited ' + code)));
    });

    const badZone = new Map();
    let badSvg = 0;
    const t0 = Date.now();
    for (let i = 0; i < totalFrames; i++) {
      const t = i / FPS;
      const hasBad = await evalJS(`FILM.frame(${t.toFixed(4)})`);
      if (hasBad) badSvg++;
      if (i % 15 === 0) {
        const bad = await evalJS(`[...document.querySelectorAll('#stage text')].filter(el=>{let a=1;for(let q=el;q&&q.id!=='stage';q=q.parentNode){if(q.dataset?.decor!=null)return false;a*=+(q.getAttribute('opacity')??1);}const b=el.getBoundingClientRect();return a>.5&&(b.left<${ZONE.left}||b.right>${ZONE.right}||b.top<${ZONE.top}||b.bottom>${ZONE.bottom});}).map(el=>el.textContent)`);
        for (const s of bad) if (!badZone.has(s)) badZone.set(s, t);
      }
      const shot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
      const buf = Buffer.from(shot.data, 'base64');
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i > 0 && i % 150 === 0) {
        console.log(`  ${slug}: ${i}/${totalFrames} frames (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
      }
    }
    ff.stdin.end();
    await ffDone;
    console.log(`DONE ${slug}: ${totalFrames} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s, badSvg=${badSvg}, mp4=${(fs.statSync(mp4Path).size / 1e6).toFixed(2)} MB`);
    if (badZone.size) {
      for (const [s, t] of badZone) console.log(`  OUTSIDE SAFE ZONE at ${t.toFixed(1)}s: ${s}`);
    }
    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch(e => { console.error(e); try { chrome.kill('SIGKILL'); } catch {} process.exit(1); });
