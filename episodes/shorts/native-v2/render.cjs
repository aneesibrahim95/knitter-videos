// Cloud-only: build a self-contained page per story, then grab stills or the full 1080x1920 30 fps MP4.
// node render.cjs still <id> <outDir> t1,t2,... [guide]   |   node render.cjs check <id>   |   node render.cjs video <id> <OUT>  (OUT/audio/<id>.m4a must exist)
if (process.platform === 'win32') { console.error('Laptop rule: renders run in the cloud only.'); process.exit(2); }
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process'), { once } = require('events');
const { chromium } = require('playwright');
const B = __dirname, b64 = f => fs.readFileSync(path.join(B, 'fonts', f)).toString('base64');
const ML = 'U+0D00-0D7F,U+200C-200D,U+25CC', LA = 'U+0000-00FF,U+2000-206F,U+20B9,U+2190-21FF';
const face = (s, w, u) => `@font-face{font-family:KnitterML;font-weight:${w};unicode-range:${u};src:url(data:font/woff2;base64,${b64(`noto-sans-malayalam-${s}-${w}-normal.woff2`)})}`;
const page = id => `<!doctype html><meta charset="utf-8"><style>${face('malayalam', 900, ML)}${face('latin', 900, LA)}${face('malayalam', 700, ML)}${face('latin', 700, LA)}*{margin:0}body{width:1080px;height:1920px;overflow:hidden;background:#000}svg{display:block}</style>
<svg id="stage" viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"></svg>
<script>${fs.readFileSync(path.join(B, 'kit.js'), 'utf8')}</script><script>${fs.readFileSync(path.join(B, 'cast.js'), 'utf8')}</script><script>const DATA=${fs.readFileSync(path.join(B, 'data', id + '.json'), 'utf8')}</script><script>${fs.readFileSync(path.join(B, 'stories', id + '.js'), 'utf8')}</script>`;
async function open(browser, id) {
  const pg = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('pageerror', e => { console.error('PAGE ERROR', id, e.message); process.exitCode = 1; });
  await pg.setContent(page(id)); await pg.waitForFunction(() => window.KNITTER && window.KNITTER.ready, null, { timeout: 20000 });
  return pg;
}
(async () => {
  const [mode, id, out, times, guide] = process.argv.slice(2);
  const browser = await chromium.launch();
  if (mode === 'still') {
    fs.mkdirSync(out, { recursive: true });
    const pg = await open(browser, id), dur = await pg.evaluate(() => KNITTER.duration);
    const ts = /^every/.test(times) ? Array.from({ length: Math.floor(dur / +times.slice(5)) + 1 }, (_, i) => +(i * +times.slice(5) + .3).toFixed(2)).filter(t => t < dur) : times.split(',').map(Number);
    for (const t of ts) { await pg.evaluate(([t, g]) => KNITTER.frame(t, true, g), [t, !!guide]); await pg.screenshot({ path: path.join(out, `${id}_${t.toFixed(2).padStart(6, '0')}.jpg`), type: 'jpeg', quality: 88 }); }
  } else if (mode === 'check') {
    // Every 0.2 s: any readable text outside the shared YouTube + Instagram safe zone (x 70-920, y 220-1480)?
    const pg = await open(browser, id);
    const bad = await pg.evaluate(() => {
      const out = {};
      for (let t = 0; t < KNITTER.duration; t += .2) {
        KNITTER.frame(t);
        for (const el of document.querySelectorAll('#stage text')) {
          const b = el.getBoundingClientRect(); let a = 1;
          for (let q = el; q && q.id !== 'stage'; q = q.parentNode) a *= +(q.getAttribute('opacity') || 1);
          if (a > .5 && (b.left < 70 || b.right > 920 || b.top < 215 || b.bottom > 1485)) out[el.textContent] = out[el.textContent] || `t=${t.toFixed(1)} x ${b.left | 0}-${b.right | 0} y ${b.top | 0}-${b.bottom | 0}`;
        }
      }
      return out;
    });
    console.log(id, Object.keys(bad).length ? JSON.stringify(bad, null, 1) : 'text inside safe zone');
  } else {
    const pg0 = await open(browser, id), dur = await pg0.evaluate(() => KNITTER.duration), total = Math.floor(dur * 30), W = +process.env.WORKERS || 4;
    await pg0.close(); fs.mkdirSync(path.join(out, 'mp4'), { recursive: true });
    const part = i => path.join(out, 'mp4', `.${id}_${i}.mp4`);
    await Promise.all(Array.from({ length: W }, async (_, w) => {
      const a = Math.floor(total * w / W), z = Math.floor(total * (w + 1) / W), pg = await open(browser, id);
      const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_trc', 'bt709', '-color_primaries', 'bt709', '-color_range', 'tv', '-threads', '1', part(w)], { stdio: ['pipe', 'ignore', 'inherit'] });
      const done = once(ff, 'close');
      for (let f = a; f < z; f++) { await pg.evaluate(t => KNITTER.frame(t), f / 30); const b = await pg.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(b)) await once(ff.stdin, 'drain'); }
      ff.stdin.end(); await done; await pg.close();
    }));
    const list = path.join(out, 'mp4', `.${id}.txt`); fs.writeFileSync(list, Array.from({ length: W }, (_, i) => `file '${part(i)}'`).join('\n'));
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', list, '-i', path.join(out, 'audio', id + '.m4a'), '-map', '0:v', '-map', '1:a', '-c', 'copy', '-shortest', '-movflags', '+faststart', path.join(out, 'mp4', id + '.mp4')]);
    for (let i = 0; i < W; i++) fs.unlinkSync(part(i)); fs.unlinkSync(list);
    console.log('done', id, dur);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
