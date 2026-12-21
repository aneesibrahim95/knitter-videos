// Cloud-only 1080x1920 30fps vector -> H.264 MP4 exporter for Knitter Native Vertical v1.
// HARD SAFETY: Refuses to run locally unless --cloud-approved (or ALLOW_RENDER=1) is set.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn } = require('child_process');
const { once } = require('events');

function loadPlaywright() {
  try { return require('playwright'); } catch (_) {}
  return require(path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'));
}

const BASE = __dirname;
const ROOT = process.env.KNITTER_ROOT ? path.resolve(process.env.KNITTER_ROOT) : path.resolve(BASE, '../../..');
const IN_DIR = process.env.NATIVE_DIR ? path.resolve(process.env.NATIVE_DIR) : path.join(ROOT, 'videos/native-shorts-v1');
const OUT_DIR = process.env.NATIVE_OUT ? path.resolve(process.env.NATIVE_OUT) : path.join(IN_DIR, 'mp4');

async function exportOne(browser, id) {
  const htmlPath = path.join(IN_DIR, `${id}.html`);
  const audioPath = path.join(IN_DIR, 'audio', `${id}.mp3`);
  const outMp4 = path.join(OUT_DIR, `${id}_native_9x16.mp4`);
  const outCover = path.join(OUT_DIR, `${id}_cover.png`);
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + htmlPath.replace(/\\/g, '/'));
  await page.evaluate(() => document.body.classList.add('export-mode'));
  await page.waitForFunction(() => window.KNITTER_EXPORT && window.KNITTER_EXPORT.ready, null, { timeout: 30000 });
  const dur = await page.evaluate(() => window.KNITTER_EXPORT.duration);
  const fps = 30;
  const totalFrames = Math.ceil(dur * fps);

  // Save clean cover frame (mid emotional beat, without caption)
  await page.evaluate((t) => window.KNITTER_EXPORT.renderAt(t, false), Math.min(2.2, dur * 0.1));
  await page.screenshot({ path: outCover, type: 'png' });

  const ff = spawn('ffmpeg', [
    '-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', 'pipe:0',
    '-i', audioPath,
    '-map', '0:v', '-map', '1:a',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
    '-colorspace', 'bt709', '-color_trc', 'bt709', '-color_primaries', 'bt709',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2',
    '-shortest', '-movflags', '+faststart', outMp4,
  ], { stdio: ['pipe', 'ignore', 'inherit'] });

  const closed = once(ff, 'close');
  try {
    for (let f = 0; f < totalFrames; f++) {
      await page.evaluate((t) => window.KNITTER_EXPORT.renderAt(t, true), f / fps);
      const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
      if (!ff.stdin.write(buf)) await once(ff.stdin, 'drain');
    }
  } finally {
    ff.stdin.end();
  }
  const [code] = await closed;
  await page.close();
  if (code !== 0) throw new Error(`ffmpeg failed for ${id} (code ${code})`);
  console.log(`[EXPORTED] ${outMp4} (${totalFrames} frames, ${dur.toFixed(2)}s)`);
}

async function main() {
  if (!process.env.ALLOW_RENDER && !process.argv.includes('--cloud-approved')) {
    console.error('Refusing to render MP4s locally (laptop rule). Run in Claude cloud with --cloud-approved.');
    process.exit(2);
  }
  const arg = process.argv[2] || 'all';
  const all = ['g06_pravasi_loneliness', 'm01_worry_time', 's04_pause_without_ghosting'];
  const list = arg === 'all' ? all : arg.split(',');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-background-networking'] });
  try {
    for (const id of list) await exportOne(browser, id);
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
