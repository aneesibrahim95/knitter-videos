// Renders crisp transparent 1080x1920 RGBA PNG overlays (hook, captions, CTA, seamless bg)
// using local bundled Noto Sans Malayalam woff2 + headless Chrome. Zero network calls.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium } = require(path.join(
  os.homedir(),
  '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'
));

const ROOT = path.resolve(__dirname, '../../..');
const WORK = path.join(__dirname, 'work');
const FONT_DIR = path.join(ROOT, 'remotion-workspace/node_modules/@fontsource/noto-sans-malayalam/files');

function fontB64(file) {
  return fs.readFileSync(path.join(FONT_DIR, file)).toString('base64');
}

function buildFontCss() {
  const faces = [
    ['noto-sans-malayalam-malayalam-700-normal.woff2', 700, 'U+0D00-0D7F,U+200C-200D,U+25CC'],
    ['noto-sans-malayalam-malayalam-900-normal.woff2', 900, 'U+0D00-0D7F,U+200C-200D,U+25CC'],
    ['noto-sans-malayalam-latin-700-normal.woff2', 700, 'U+0000-00FF,U+2000-206F,U+20B9'],
    ['noto-sans-malayalam-latin-900-normal.woff2', 900, 'U+0000-00FF,U+2000-206F,U+20B9'],
  ];
  return faces.map(([f, w, range]) => {
    const b64 = fontB64(f);
    return `@font-face{font-family:'KnitterML';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${b64}) format('woff2');unicode-range:${range};}`;
  }).join('\n');
}

function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function colorizeHook(text, accent, defaultCol) {
  const words = text.trim().split(/\s+/);
  return words.map((w, i) => {
    const hi = i === words.length - 1 || /[?!…—\d%]/.test(w);
    return `<span style="color:${hi ? accent : defaultCol}">${escHtml(w)}</span>`;
  }).join(' ');
}

function goalIcon(goal, color) {
  if (goal === 'watch') {
    return `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>`;
  }
  if (goal === 'subscribe') {
    return `<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`;
  }
  return `<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
}

async function main() {
  const manifestPath = path.join(WORK, 'render_manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
  const onlyArg = process.argv[2];
  const targets = onlyArg && onlyArg !== 'all' ? new Set(onlyArg.split(',')) : null;

  const fontCss = buildFontCss();
  const baseHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
${fontCss}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;background:transparent;overflow:hidden;font-family:'KnitterML',sans-serif;}
#root{position:relative;width:1080px;height:1920px;}
</style></head><body><div id="root"></div></body></html>`;

  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: ['--renderer-process-limit=1', '--disable-background-networking', '--no-sandbox']
  });

  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    await page.setContent(baseHtml);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await document.fonts.load('900 72px KnitterML', 'അആഇഈഉഊകഖഗഘങച');
      await document.fonts.load('700 48px KnitterML', 'അആഇഈഉഊകഖഗഘങച');
    });

    const renderEl = async (html, outFile, omitBg = true) => {
      await page.evaluate((h) => { document.getElementById('root').innerHTML = h; }, html);
      await page.screenshot({ path: outFile, omitBackground: omitBg, type: 'png' });
    };

    let count = 0;
    for (const item of manifest) {
      if (targets && !targets.has(item.id)) continue;
      const dir = path.join(WORK, 'overlays', item.id);
      fs.mkdirSync(dir, { recursive: true });
      const th = item.theme;
      const isLight = !!th.light;
      const strokeCol = isLight ? '#fffdf8' : '#06080d';
      const shadowCol = isLight ? 'rgba(30,30,24,0.22)' : 'rgba(0,0,0,0.85)';

      // 1. Background canvas (for tall / seamless full-screen framing)
      const bgFile = path.join(dir, 'bg.png');
      const gridCss = th.grid
        ? `background-image: linear-gradient(rgba(80,75,65,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(80,75,65,0.09) 1px, transparent 1px); background-size: 40px 40px;`
        : '';
      const glow = isLight
        ? `radial-gradient(circle at 50% 48%, rgba(255,255,255,0.45), rgba(${th.bgRgb},0.0) 68%)`
        : `radial-gradient(circle at 50% 48%, ${th.accent}18, rgba(${th.bgRgb},0.0) 64%)`;
      const vig = isLight
        ? `radial-gradient(ellipse at 50% 50%, transparent 56%, rgba(45,42,34,0.22) 100%)`
        : `radial-gradient(ellipse at 50% 50%, transparent 52%, rgba(0,0,0,0.52) 100%)`;
      await renderEl(
        `<div style="position:absolute;inset:0;background:${th.bg};${gridCss}">
           <div style="position:absolute;inset:0;background:${glow};"></div>
           <div style="position:absolute;inset:0;background:${vig};"></div>
         </div>`,
        bgFile,
        false
      );

      // 2. Hook title overlay (persistent subtle brand eyebrow + strong hook headline)
      const hookFile = path.join(dir, 'hook.png');
      const eyebrowColor = isLight ? 'rgba(31,41,55,0.78)' : 'rgba(255,255,255,0.82)';
      const topScrim = isLight
        ? `linear-gradient(180deg, rgba(${th.bgRgb},0.94) 0%, rgba(${th.bgRgb},0.78) 54%, rgba(${th.bgRgb},0.0) 100%)`
        : `linear-gradient(180deg, rgba(6,8,14,0.88) 0%, rgba(${th.bgRgb},0.62) 56%, rgba(${th.bgRgb},0.0) 100%)`;
      const hookFontSize = item.hookTitle.length > 34 ? 56 : (item.hookTitle.length > 26 ? 64 : 72);
      await renderEl(
        `<div style="position:absolute;top:0;left:0;width:1080px;height:440px;background:${topScrim};display:flex;flex-direction:column;align-items:center;padding-top:96px;">
           <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px;">
             <span style="width:42px;height:4px;border-radius:2px;background:${th.accent};display:inline-block;"></span>
             <span style="font-size:25px;font-weight:700;letter-spacing:6px;color:${eyebrowColor};">KNITTER</span>
             <span style="width:42px;height:4px;border-radius:2px;background:${th.accent2};display:inline-block;"></span>
           </div>
           <div style="width:940px;text-align:center;font-size:${hookFontSize}px;font-weight:900;line-height:1.24;color:${th.text};-webkit-text-stroke:${isLight ? '0px' : '10px ' + strokeCol};paint-order:stroke fill;text-shadow:0 8px 24px ${shadowCol};">
             ${colorizeHook(item.hookTitle, th.accent, th.text)}
           </div>
         </div>`,
        hookFile
      );

      // 3. Caption PNGs (strictly 1-2 crisp lines, well above YouTube Shorts bottom UI)
      const botScrim = isLight
        ? `linear-gradient(0deg, rgba(${th.bgRgb},0.94) 0%, rgba(${th.bgRgb},0.78) 54%, rgba(${th.bgRgb},0.0) 100%)`
        : `linear-gradient(0deg, rgba(6,8,14,0.88) 0%, rgba(${th.bgRgb},0.62) 56%, rgba(${th.bgRgb},0.0) 100%)`;
      const capTopY = 1320;
      for (let i = 0; i < item.chunks.length; i++) {
        const ch = item.chunks[i];
        const capFile = path.join(dir, `cap_${String(i).padStart(3, '0')}.png`);
        const maxLineLen = Math.max(...ch.text.split('\n').map(l => l.length));
        const fz = maxLineLen > 28 ? 44 : (maxLineLen > 22 ? 49 : 54);
        const capColor = isLight ? '#141a1a' : '#ffffff';
        const linesHtml = escHtml(ch.text).replace(/\n/g, '<br/>');
        await renderEl(
          `<div style="position:absolute;bottom:0;left:0;width:1080px;height:620px;background:${botScrim};"></div>
           <div style="position:absolute;top:${capTopY}px;left:50px;width:960px;text-align:center;display:flex;align-items:center;justify-content:center;min-height:160px;">
             <div style="display:inline-block;padding:8px 18px;font-size:${fz}px;font-weight:900;line-height:1.36;color:${capColor};-webkit-text-stroke:${isLight ? '8px rgba(255,253,248,0.92)' : '9px #05070c'};paint-order:stroke fill;text-shadow:0 6px 22px ${shadowCol};max-width:950px;">
               ${linesHtml}
             </div>
           </div>`,
          capFile
        );
      }

      // 4. End-card CTA pill overlay (last ~3s; crisp, compact, safe above YouTube chrome)
      const ctaFile = path.join(dir, 'cta.png');
      const pillBg = item.goal === 'watch' ? th.accent : (item.goal === 'subscribe' ? th.accent2 : th.accent);
      const pillTextCol = (item.goal === 'subscribe' && th.accent2 === '#2dd4bf') ? '#061313' : th.ctaText;
      const ctaSub = item.goal === 'watch'
        ? 'ചാനൽ പേരിന് താഴെയുള്ള ലിങ്കിൽ'
        : (item.goal === 'subscribe' ? 'മലയാളത്തിൽ മനസ്സിന്റെയും സമൂഹത്തിന്റെയും സയൻസ്' : 'നിങ്ങളുടെ അനുഭവം താഴെ എഴുതൂ');
      const ctaFz = item.ctaText.length > 38 ? 37 : (item.ctaText.length > 30 ? 40 : 44);
      await renderEl(
        `<div style="position:absolute;bottom:0;left:0;width:1080px;height:640px;background:${botScrim};"></div>
         <div style="position:absolute;top:1430px;left:60px;width:920px;display:flex;flex-direction:column;align-items:center;gap:16px;">
           <div style="display:inline-flex;align-items:center;justify-content:center;gap:16px;background:${pillBg};color:${pillTextCol};padding:20px 38px;border-radius:64px;box-shadow:0 16px 40px rgba(0,0,0,0.45);border:3px solid rgba(255,255,255,0.22);max-width:900px;">
             ${goalIcon(item.goal, pillTextCol)}
             <span style="font-size:${ctaFz}px;font-weight:900;line-height:1.25;text-align:center;">${escHtml(item.ctaText)}</span>
           </div>
           <div style="font-size:28px;font-weight:700;color:${isLight ? '#1f2937' : 'rgba(255,255,255,0.9)'};text-shadow:${isLight ? 'none' : '0 3px 12px rgba(0,0,0,0.85)'};text-align:center;">
             ${escHtml(ctaSub)}
           </div>
         </div>`,
        ctaFile
      );

      // 5. Persistent subtle bottom scrim for hook-only / gaps
      const scrimFile = path.join(dir, 'scrim.png');
      await renderEl(
        `<div style="position:absolute;bottom:0;left:0;width:1080px;height:460px;background:${botScrim};"></div>`,
        scrimFile
      );

      count++;
      console.log(`[overlays] ${item.id} (${item.chunks.length} caps)`);
    }
    console.log(`Done overlays for ${count} Shorts.`);
  } finally {
    await browser.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
