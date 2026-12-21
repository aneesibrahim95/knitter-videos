// Cloud-ready Instagram Reels overlay & 1080x1920 cover generator.
// Do NOT run on Anees's laptop — run in Claude's cloud container with Chrome/Chromium.
// Zero network calls (bundles local @fontsource/noto-sans-malayalam woff2).
const fs = require('fs');
const os = require('os');
const path = require('path');

function loadPlaywright() {
  try { return require('playwright'); } catch (_) {}
  const codexPw = path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
  return require(codexPw);
}

const ROOT = path.resolve(__dirname, '../../..');
const SPEC_PATH = path.join(__dirname, 'ig_spec.json');
const OUT_ROOT = process.env.IG_OUT_ROOT ? path.resolve(process.env.IG_OUT_ROOT) : path.join(ROOT, 'videos/instagram-reels-v1');
const OV_ROOT = path.join(__dirname, 'work/overlays');
const LOCAL_FONT_DIR = path.join(__dirname, 'fonts');
const FALLBACK_FONT_DIR = path.join(ROOT, 'remotion-workspace/node_modules/@fontsource/noto-sans-malayalam/files');
const FONT_DIR = fs.existsSync(LOCAL_FONT_DIR) ? LOCAL_FONT_DIR : FALLBACK_FONT_DIR;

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
  return faces.map(([f, w, range]) =>
    `@font-face{font-family:'KnitterML';font-weight:${w};font-style:normal;src:url(data:font/woff2;base64,${fontB64(f)}) format('woff2');unicode-range:${range};}`
  ).join('\n');
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function colorize(text, accent, base) {
  const words = text.trim().split(/\s+/);
  return words.map((w, i) => {
    const hi = i === words.length - 1 || /[?!…—\d%]/.test(w);
    return `<span style="color:${hi ? accent : base}">${esc(w)}</span>`;
  }).join(' ');
}

function igIcon(cat, color) {
  if (cat === 'SHARE') {
    return `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
  }
  if (cat === 'SAVE') {
    return `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
  }
  if (cat === 'FOLLOW') {
    return `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>`;
  }
  if (cat === 'COMMENT') {
    return `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`;
  }
  // YOUTUBE (subtle play icon, no bell, no Subscribe, no downward arrow)
  return `<svg width="40" height="38" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="4"/><polygon points="10 9 15 12 10 15 10 9" fill="${color}"/></svg>`;
}

async function main() {
  if (!process.env.ALLOW_RENDER && process.argv.indexOf('--cloud-approved') === -1) {
    console.error('Refusing to run Chromium renders without --cloud-approved (or ALLOW_RENDER=1). Run in Claude cloud only.');
    process.exit(2);
  }
  const modeArg = process.argv[2] || 'test3'; // 'test3' | 'all' | 'id1,id2'
  const spec = JSON.parse(fs.readFileSync(SPEC_PATH, 'utf-8'));
  const sz = spec.safeZone; // {top:220, bottom:420, left:80, right:160}
  const safeW = 1080 - sz.left - sz.right; // 840

  const targets = spec.reels.filter((r) => {
    if (modeArg === 'all') return true;
    if (modeArg === 'test3') return r.isTestSample;
    return modeArg.split(',').includes(r.id);
  });

  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-background-networking', '--renderer-process-limit=1'],
  });
  const fontCss = buildFontCss();
  const baseHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss}*{box-sizing:border-box;margin:0;padding:0}html,body{width:1080px;height:1920px;background:transparent;overflow:hidden;font-family:'KnitterML',sans-serif}#root{position:relative;width:1080px;height:1920px}</style></head><body><div id="root"></div></body></html>`;

  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    await page.setContent(baseHtml);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await document.fonts.load('900 72px KnitterML', 'അആഇഈഉഊകഖഗഘങച');
      await document.fonts.load('700 44px KnitterML', 'അആഇഈഉഊകഖഗഘങച');
    });

    const shot = async (html, file, omitBg = true) => {
      await page.evaluate((h) => { document.getElementById('root').innerHTML = h; }, html);
      await page.screenshot({ path: file, omitBackground: omitBg, type: 'png' });
    };

    for (const r of targets) {
      const dir = path.join(OV_ROOT, r.id);
      fs.mkdirSync(dir, { recursive: true });
      const th = r.theme;
      const isLight = !!th.light;
      const stroke = isLight ? '#fffdf8' : '#05070c';
      const shadow = isLight ? 'rgba(20,20,16,0.22)' : 'rgba(0,0,0,0.88)';
      const topScrim = isLight
        ? `linear-gradient(180deg,rgba(${th.bgRgb},0.94) 0%,rgba(${th.bgRgb},0.78) 60%,rgba(${th.bgRgb},0) 100%)`
        : `linear-gradient(180deg,rgba(6,8,14,0.90) 0%,rgba(${th.bgRgb},0.62) 60%,rgba(${th.bgRgb},0) 100%)`;
      const botScrim = isLight
        ? `linear-gradient(0deg,rgba(${th.bgRgb},0.95) 0%,rgba(${th.bgRgb},0.80) 58%,rgba(${th.bgRgb},0) 100%)`
        : `linear-gradient(0deg,rgba(6,8,14,0.92) 0%,rgba(${th.bgRgb},0.66) 58%,rgba(${th.bgRgb},0) 100%)`;

      // 1. Opening Hook (within safe zone: y >= 220, x = 80..920)
      const hSize = r.igHook.length > 32 ? 50 : (r.igHook.length > 24 ? 58 : 66);
      await shot(
        `<div style="position:absolute;top:0;left:0;width:1080px;height:520px;background:${topScrim};"></div>
         <div style="position:absolute;top:${sz.top}px;left:${sz.left}px;width:${safeW}px;display:flex;flex-direction:column;align-items:center;gap:14px;">
           <div style="display:flex;align-items:center;gap:12px;">
             <span style="width:30px;height:3px;background:${th.accent};border-radius:2px;"></span>
             <span style="font-size:21px;font-weight:700;letter-spacing:5px;color:${isLight ? '#1f2937cc' : 'rgba(255,255,255,0.82)'};">KNITTER</span>
             <span style="width:30px;height:3px;background:${th.accent2};border-radius:2px;"></span>
           </div>
           <div style="width:${safeW}px;text-align:center;font-size:${hSize}px;font-weight:900;line-height:1.25;color:${th.text};-webkit-text-stroke:${isLight ? '0px' : '9px ' + stroke};paint-order:stroke fill;text-shadow:0 6px 20px ${shadow};">
             ${colorize(r.igHook, th.accent, th.text)}
           </div>
           ${r.contextNote ? `<div style="margin-top:4px;font-size:22px;font-weight:700;color:${isLight ? '#1f2937' : '#e2e8f0'};background:${isLight ? 'rgba(255,255,255,0.82)' : 'rgba(8,12,20,0.72)'};padding:6px 18px;border-radius:20px;border:1px solid ${th.accent}55;">${esc(r.contextNote)}</div>` : ''}
         </div>`,
        path.join(dir, 'hook.png')
      );

      // 2. Burned-in Malayalam Captions (strictly y <= 1480, x = 80..920)
      for (let i = 0; i < r.chunks.length; i++) {
        const ch = r.chunks[i];
        const maxLen = Math.max(...ch.text.split('\n').map((l) => l.length));
        const fz = maxLen > 24 ? 42 : (maxLen > 19 ? 46 : 51);
        await shot(
          `<div style="position:absolute;bottom:0;left:0;width:1080px;height:740px;background:${botScrim};"></div>
           <div style="position:absolute;top:1255px;left:${sz.left}px;width:${safeW}px;height:210px;display:flex;align-items:center;justify-content:center;text-align:center;">
             <div style="font-size:${fz}px;font-weight:900;line-height:1.36;color:${isLight ? '#141a1a' : '#ffffff'};-webkit-text-stroke:${isLight ? '7px rgba(255,253,248,0.94)' : '8px #05070c'};paint-order:stroke fill;text-shadow:0 5px 18px ${shadow};">
               ${esc(ch.text).replace(/\n/g, '<br/>')}
             </div>
           </div>`,
          path.join(dir, `cap_${String(i).padStart(3, '0')}.png`)
        );
      }

      // 3. Single Primary Instagram CTA (subtle, integrated, NO YouTube bell/Subscribe/down-arrow, strictly above y = 1500)
      const bgPill = r.ctaCat === 'SAVE' ? th.accent2 : (r.ctaCat === 'FOLLOW' ? th.accent2 : th.accent);
      const fgPill = (r.ctaCat === 'FOLLOW' && th.accent2 === '#2dd4bf') ? '#051515' : th.ctaText;
      const handleLine = r.ctaCat === 'FOLLOW' ? '@knit_ter__' : (r.ctaCat === 'YOUTUBE' ? '@knitterchannel' : '');
      const cfz = r.ctaText.length > 36 ? 32 : (r.ctaText.length > 26 ? 36 : 40);
      await shot(
        `<div style="position:absolute;bottom:0;left:0;width:1080px;height:720px;background:${botScrim};"></div>
         <div style="position:absolute;top:1310px;left:${sz.left}px;width:${safeW}px;display:flex;flex-direction:column;align-items:center;gap:12px;">
           <div style="display:inline-flex;align-items:center;justify-content:center;gap:14px;background:${bgPill};color:${fgPill};padding:18px 34px;border-radius:56px;box-shadow:0 12px 30px rgba(0,0,0,0.42);border:2px solid rgba(255,255,255,0.20);max-width:${safeW}px;">
             ${igIcon(r.ctaCat, fgPill)}
             <span style="font-size:${cfz}px;font-weight:900;line-height:1.25;text-align:center;">${esc(r.ctaText)}</span>
           </div>
           ${handleLine ? `<div style="font-size:26px;font-weight:700;color:${isLight ? '#1f2937' : 'rgba(255,255,255,0.9)'};letter-spacing:0.6px;text-shadow:${isLight ? 'none' : '0 2px 10px rgba(0,0,0,0.85)'};">${esc(handleLine)}</div>` : ''}
         </div>`,
        path.join(dir, 'cta.png')
      );

      // 4. Dedicated 1080x1920 Cover Overlay (composited over extracted scene frame by build_ig_reels.py)
      // All essential artwork/text stays strictly inside centered 900x900 crop-safe square (y=510..1410, x=90..990)
      const covLines = r.coverText.split('\n').map((l) => esc(l)).join('<br/>');
      const covFz = r.coverText.replace(/\n/g, '').length > 26 ? 68 : 78;
      await shot(
        `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(${th.bgRgb},0.88) 0%,rgba(${th.bgRgb},0.18) 38%,rgba(${th.bgRgb},0.28) 62%,rgba(${th.bgRgb},0.94) 100%);"></div>
         <div style="position:absolute;top:535px;left:90px;width:900px;height:850px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:24px 16px;">
           <div style="display:inline-flex;align-items:center;gap:14px;background:${isLight ? 'rgba(255,253,248,0.88)' : 'rgba(6,10,18,0.70)'};padding:10px 26px;border-radius:40px;border:2px solid ${th.accent};">
             <span style="font-size:24px;font-weight:900;letter-spacing:4px;color:${th.accent};">KNITTER</span>
             <span style="font-size:20px;font-weight:700;letter-spacing:2px;color:${isLight ? '#1f2937' : '#e2e8f0'};">${esc(th.label)}</span>
           </div>
           <div style="text-align:center;font-size:${covFz}px;font-weight:900;line-height:1.22;color:${th.text};-webkit-text-stroke:${isLight ? '12px #fffdf8' : '12px #05070c'};paint-order:stroke fill;text-shadow:0 10px 30px ${shadow};max-width:860px;">
             ${covLines}
           </div>
         </div>`,
        path.join(dir, 'cover_ov.png')
      );

      console.log(`[ig-overlays] ${r.id} (${r.chunks.length} caps, cta=${r.ctaCat})`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
