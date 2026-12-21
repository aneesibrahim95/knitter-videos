"""Assemble standalone playable 1080x1920 HTML players + Studio Review Hub.
Pure text bundling (fonts + JS + JSON timing -> HTML). Zero video encoding!
"""
import base64, json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
BASE = Path(__file__).resolve().parent
FONTS = BASE / "fonts"
DATA = BASE / "data"
OUT = ROOT / "videos/native-shorts-v1"
OUT.mkdir(parents=True, exist_ok=True)

def b64(p):
    return base64.b64encode(p.read_bytes()).decode("ascii")

font_css = "\n".join([
    f"@font-face{{font-family:'KnitterML';font-weight:700;src:url(data:font/woff2;base64,{b64(FONTS/'noto-sans-malayalam-malayalam-700-normal.woff2')}) format('woff2');unicode-range:U+0D00-0D7F,U+200C-200D,U+25CC;}}",
    f"@font-face{{font-family:'KnitterML';font-weight:900;src:url(data:font/woff2;base64,{b64(FONTS/'noto-sans-malayalam-malayalam-900-normal.woff2')}) format('woff2');unicode-range:U+0D00-0D7F,U+200C-200D,U+25CC;}}",
    f"@font-face{{font-family:'KnitterML';font-weight:700;src:url(data:font/woff2;base64,{b64(FONTS/'noto-sans-malayalam-latin-700-normal.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+2000-206F,U+20B9;}}",
    f"@font-face{{font-family:'KnitterML';font-weight:900;src:url(data:font/woff2;base64,{b64(FONTS/'noto-sans-malayalam-latin-900-normal.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+2000-206F,U+20B9;}}",
])

engine_js = (BASE / "engine.js").read_text(encoding="utf-8")

PLAYER_CSS = """
*{box-sizing:border-box;margin:0;padding:0}
body{background:#090c14;color:#f1f5f9;font-family:system-ui,-apple-system,sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;gap:36px;padding:24px;flex-wrap:wrap}
.phone-wrap{position:relative;height:min(90vh,860px);aspect-ratio:9/16;border-radius:30px;overflow:hidden;box-shadow:0 24px 80px rgba(0,0,0,0.68),0 0 0 1px rgba(255,255,255,0.12);background:#000}
svg#stage{width:100%;height:100%;display:block}
.panel{width:360px;max-width:92vw;display:flex;flex-direction:column;gap:16px}
.badge{font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#ffd166}
h1{font-family:'KnitterML',sans-serif;font-size:26px;font-weight:900;line-height:1.3}
.sub{color:#94a3b8;font-size:14px}
.controls{display:flex;align-items:center;gap:12px}
#playBtn{background:#ffd166;color:#0f172a;border:none;border-radius:12px;padding:12px 22px;font-weight:800;font-size:15px;cursor:pointer}
#playBtn:hover{filter:brightness(1.06)}
#timeLbl{font-variant-numeric:tabular-nums;color:#cbd5e1;font-size:14px;font-weight:600}
#scrub{width:100%;accent-color:#ffd166}
.toggles{display:flex;gap:16px;font-size:13px;color:#cbd5e1}
.toggles label{display:flex;align-items:center;gap:6px;cursor:pointer}
.beats{display:flex;flex-wrap:wrap;gap:8px}
.beat-btn{background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:999px;padding:6px 12px;font-size:12px;font-weight:700;cursor:pointer}
.beat-btn:hover{border-color:#ffd166;color:#ffd166}
.note{font-size:13px;line-height:1.55;color:#94a3b8;border-top:1px solid #1e293b;padding-top:12px}
a.back{color:#67eed5;font-size:13px;font-weight:700;text-decoration:none}
body.export-mode{padding:0;margin:0;background:#000;display:block;overflow:hidden}
body.export-mode .panel{display:none}
body.export-mode .phone-wrap{width:1080px;height:1920px;border-radius:0;box-shadow:none}
"""

ITEMS = [
    ("g06_pravasi_loneliness", "G06_DATA", "g06_pravasi_loneliness.js"),
    ("m01_worry_time", "M01_DATA", "m01_worry_time.js"),
    ("s04_pause_without_ghosting", "S04_DATA", "s04_pause_without_ghosting.js"),
]

cards = []
for sid, var_name, js_name in ITEMS:
    data = json.loads((DATA / f"{sid}.json").read_text(encoding="utf-8"))
    scene_js = (BASE / js_name).read_text(encoding="utf-8")
    html = f"""<!doctype html><html lang="ml"><head><meta charset="utf-8"><title>Knitter Native 9:16 — {data['title']}</title>
<style>{font_css}\n{PLAYER_CSS}</style></head><body>
<div class="phone-wrap"><svg id="stage" viewBox="0 0 1080 1920" width="1080" height="1920" xmlns="http://www.w3.org/2000/svg"></svg></div>
<div class="panel">
  <a class="back" href="index.html">← All 3 Native 9:16 Prototypes</a>
  <div class="badge">TRUE NATIVE 1080×1920 · YT + IG</div>
  <h1>{data['title']}</h1>
  <div class="sub">{data['subtitle']} · {data['duration']:.1f} s · 0 ElevenLabs credits</div>
  <audio id="vo" src="{data['audioFile']}" preload="auto"></audio>
  <div class="controls"><button id="playBtn">▶ Play</button><span id="timeLbl">0:00 / 0:00</span></div>
  <input id="scrub" type="range" min="0" max="1000" value="0"/>
  <div class="toggles">
    <label><input id="capToggle" type="checkbox" checked/> Malayalam Captions</label>
    <label><input id="safeToggle" type="checkbox"/> Safe Zone Guide</label>
  </div>
  <div class="beats" id="beats"></div>
  <div class="note">
    Zero dead space · Zero 16:9 crop · Zero platform-specific buttons.<br/>
    Toggle <b>Safe Zone Guide</b> to inspect overlap with YouTube Shorts &amp; Instagram Reels UI chrome.<br/>
    Exported at 1080×1920 30fps via Claude cloud after your approval.
  </div>
</div>
<script>window.{var_name} = {json.dumps(data, ensure_ascii=False)};</script>
<script>{engine_js}</script>
<script>{scene_js}</script>
</body></html>"""
    (OUT / f"{sid}.html").write_text(html, encoding="utf-8")
    cards.append(f"""<a class="card" href="{sid}.html">
      <div class="tag">{data['subtitle']}</div>
      <h2>{data['title']}</h2>
      <p>{data['duration']:.1f} s · Native 1080×1920 vector animation + synced Amal voice</p>
      <span class="cta">Open Live Player →</span>
    </a>""")
    print(f"[HTML] {OUT / (sid + '.html')}")

index_html = f"""<!doctype html><html lang="ml"><head><meta charset="utf-8"><title>Knitter — Native 9:16 Vertical Prototypes</title>
<style>{font_css}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:#090c14;color:#f8fafc;font-family:system-ui,-apple-system,sans-serif;padding:48px 24px;max-width:980px;margin:0 auto}}
.eyebrow{{font-size:12px;font-weight:800;letter-spacing:3px;color:#ffd166;margin-bottom:10px}}
h1{{font-size:32px;font-weight:900;margin-bottom:10px}}
p.lead{{color:#94a3b8;font-size:15px;line-height:1.6;margin-bottom:32px;max-width:680px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}}
.card{{background:#111827;border:1px solid #1f2937;border-radius:20px;padding:24px;text-decoration:none;color:inherit;display:flex;flex-direction:column;gap:10px;transition:transform .15s,border-color .15s}}
.card:hover{{transform:translateY(-3px);border-color:#ffd166}}
.tag{{font-size:12px;font-weight:700;color:#67eed5;letter-spacing:.6px}}
.card h2{{font-family:'KnitterML',sans-serif;font-size:22px;font-weight:900;line-height:1.35}}
.card p{{font-size:13px;color:#94a3b8;line-height:1.5;flex:1}}
.cta{{font-size:13px;font-weight:800;color:#ffd166;margin-top:6px}}
</style></head><body>
<div class="eyebrow">KNITTER · NATIVE VERTICAL v1</div>
<h1>True 1080×1920 Vertical Prototypes</h1>
<p class="lead">Built natively for portrait — zero 16:9 letterbox, zero blurry dead space, zero baked YouTube/Instagram buttons. Works identically on both <b>YouTube Shorts</b> and <b>Instagram Reels</b>. Click any card below to play live at 60 fps with synced Amal Suresh narration.</p>
<div class="grid">{''.join(cards)}</div>
</body></html>"""
(OUT / "index.html").write_text(index_html, encoding="utf-8")
print(f"[HUB] {OUT / 'index.html'}")
