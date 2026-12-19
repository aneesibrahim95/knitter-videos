import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig, Img} from 'remotion';
import '@fontsource/manjari/400.css';
import '@fontsource/manjari/700.css';
import {Birds, Clouds, Grass, Hall, Hills, Palm, Pandal, Person, PersonKind, W, H} from './art';

const FPS = 30;
const sec = (s: number) => Math.round(s * FPS);
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

type Cam = {x: number; y: number; z: number};
const Layer: React.FC<{cam: Cam; depth: number; children: React.ReactNode; style?: React.CSSProperties}> = ({cam, depth, children, style}) => (
  <svg
    width={W}
    height={H}
    viewBox={`0 0 ${W} ${H}`}
    style={{
      position: 'absolute',
      inset: 0,
      overflow: 'visible',
      transformOrigin: `${W / 2}px ${H / 2}px`,
      transform: `translate(${-cam.x * depth}px, ${-cam.y * depth}px) scale(${1 + (cam.z - 1) * depth})`,
      ...style,
    }}
  >
    {children}
  </svg>
);

const Glow: React.FC<{x: number; y: number; r: number; color: string; opacity?: number}> = ({x, y, r, color, opacity = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: x - r,
      top: y - r,
      width: r * 2,
      height: r * 2,
      borderRadius: '50%',
      background: `radial-gradient(circle, ${color} 0%, ${color}00 70%)`,
      opacity,
    }}
  />
);

const Haze: React.FC<{color: string; top: number; height: number; opacity: number}> = ({color, top, height, opacity}) => (
  <div style={{position: 'absolute', left: -400, right: -400, top, height, background: `linear-gradient(to bottom, ${color}00, ${color} 55%, ${color}00)`, opacity}} />
);

const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const c = pa.map((v, i) => Math.round(v + (pb[i] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

// ---------- Text overlays ----------
const font = 'Manjari, sans-serif';
const BigNumber: React.FC<{x: number; y: number; value: string; label: string; color?: string; opacity: number; align?: 'left' | 'center'; dy?: number}> = ({
  x,
  y,
  value,
  label,
  color = '#ffffff',
  opacity,
  align = 'left',
  dy = 0,
}) => (
  <div
    style={{
      position: 'absolute',
      left: align === 'center' ? x - 400 : x,
      width: align === 'center' ? 800 : undefined,
      top: y + dy,
      opacity,
      textAlign: align,
      fontFamily: font,
      color,
      textShadow: '0 2px 24px rgba(0,0,0,0.35)',
    }}
  >
    <div style={{fontSize: 132, fontWeight: 700, lineHeight: 1}}>{value}</div>
    <div style={{fontSize: 46, fontWeight: 700, marginTop: 6, color: '#fff'}}>{label}</div>
  </div>
);

const LocationTag: React.FC<{text: string; opacity: number}> = ({text, opacity}) => (
  <div
    style={{
      position: 'absolute',
      left: 72,
      bottom: 104,
      opacity,
      fontFamily: font,
      fontWeight: 700,
      fontSize: 38,
      color: '#fff',
      letterSpacing: 0.5,
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      textShadow: '0 2px 16px rgba(0,0,0,0.45)',
    }}
  >
    <div style={{width: 6, height: 44, background: '#fff', borderRadius: 3}} />
    {text}
  </div>
);

// ---------- Scene 1: Karanthur dawn, the camp ----------
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const dur = sec(TM.A2 + 0.4);
  const p = interpolate(f, [0, dur], [0, 1], clamp);
  const cam: Cam = {x: interpolate(p, [0, 1], [-40, 90]), y: interpolate(p, [0, 1], [0, 18]), z: interpolate(ease(p), [0, 1], [1.0, 1.16])};
  const sky1 = '#f2c39b';
  const sky2 = '#fae6c8';
  const walkers: {k: PersonKind; x0: number; h: number}[] = [
    {k: 'manMundu', x0: -120, h: 118},
    {k: 'womanSaree', x0: -220, h: 110},
    {k: 'manPants', x0: 60, h: 120},
    {k: 'manMundu', x0: 200, h: 116},
    {k: 'manPants', x0: -380, h: 122},
    {k: 'child', x0: -300, h: 118},
  ];
  return (
    <AbsoluteFill style={{background: `linear-gradient(to bottom, ${sky1}, ${sky2} 70%)`, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `translate(${-cam.x * 0.05}px,0)`}}>
        <Glow x={1320} y={430} r={520} color="#fff6e0" opacity={0.9} />
        <div style={{position: 'absolute', left: 1240, top: 350, width: 160, height: 160, borderRadius: '50%', background: '#fff8ea'}} />
      </div>
      <Layer cam={cam} depth={0.08}>
        <Clouds t={t} color="#fff1df" seed="c1" y0={140} y1={330} count={7} />
        <Birds t={t} color="#9a6a55" x={420} y={250} n={5} seed="b1" />
      </Layer>
      <Layer cam={cam} depth={0.15}>
        <Hills y={600} amp={60} fill="#e7b893" seed="h1" />
      </Layer>
      <Haze color="#fbe3c6" top={520} height={200} opacity={0.6} />
      <Layer cam={cam} depth={0.3}>
        <Hills y={690} amp={40} fill="#d39c79" seed="h2" freq={1.4} />
        {[-200, -60, 120, 260, 1500, 1640, 1820, 2000, 2150].map((x, i) => (
          <Palm key={i} x={x} y={720} h={300 + random('p1' + i) * 120} lean={(random('pl' + i) - 0.5) * 120} fill="#b97d61" seed={'p1' + i} sway={Math.sin(t)} />
        ))}
      </Layer>
      <Haze color="#f6d3b0" top={640} height={160} opacity={0.5} />
      <Layer cam={cam} depth={0.6}>
        <Grass y={860} x0={-800} x1={W + 1200} hMin={10} hMax={40} density={0.5} fill="#8b5a49" seed="g0" t={t} />
        {[380, 540, 1820, 1960].map((x, i) => (
          <Palm key={i} x={x} y={866} h={520 + random('p2' + i) * 140} lean={(random('pm' + i) - 0.5) * 160} fill="#7d4e40" seed={'p2' + i} sway={Math.sin(t * 0.8)} />
        ))}
        <Hall x={1120} y={866} w={560} fill="#5e3a33" light="#ffd9a0" />
        <Pandal x={590} y={872} w={440} h={260} fill="#4d2f2a" canopy="#6a423a" banner="വിവാഹ രജിസ്ട്രേഷൻ ക്യാമ്പ്" bannerColor="#f7dcb4" textColor="#5a3530" />
        {walkers.map((w, i) => {
          const x = w.x0 + t * 70;
          return <Person key={i} kind={w.k} x={x} y={872} h={w.h} fill="#4a2c28" phase={t * 6.2 + i} walk={1} />;
        })}
      </Layer>
      <Layer cam={cam} depth={1.25}>
        <Grass y={1100} x0={-600} x1={W + 600} hMin={90} hMax={260} density={0.45} fill="#2e1c1b" seed="g1" t={t} heads />
      </Layer>
    </AbsoluteFill>
  );
};

// ---------- Scene 2: 1,500 forms ----------
const S2: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const p = interpolate(f, [0, sec(TM.A3 - TM.A2 + 0.2)], [0, 1], clamp);
  const cam: Cam = {x: interpolate(p, [0, 1], [30, -30]), y: 0, z: interpolate(ease(p), [0, 1], [1.04, 1.14])};
  // narration local: "1,500 forms" lands ~2.3s after scene start
  const nBundles = 15;
  const bundleStart = sec(0.5);
  const bundleEnd = sec(3.2);
  const shown = interpolate(f, [bundleStart, bundleEnd], [0, nBundles], clamp);
  const count = interpolate(f, [bundleStart, bundleEnd], [0, 1500], {...clamp, easing: Easing.out(Easing.cubic)});
  const numOpacity = interpolate(f, [sec(0.4), sec(0.9)], [0, 1], clamp);
  const bundles: React.ReactNode[] = [];
  for (let i = 0; i < nBundles; i++) {
    const stack = i % 3;
    const level = Math.floor(i / 3);
    const appear = interpolate(shown - i, [0, 1], [0, 1], clamp);
    const bx = 760 + stack * 190 + (random('bx' + i) - 0.5) * 10;
    const by = 700 - level * 30;
    bundles.push(
      <g key={i} opacity={appear} transform={`translate(0, ${(1 - appear) * -40})`}>
        <rect x={bx} y={by - 28} width={170} height={28} rx={2} fill="#f6ead6" />
        <rect x={bx} y={by - 8} width={170} height={8} fill="#e2cfb0" />
        <rect x={bx + 76} y={by - 28} width={16} height={28} fill="#c96a4a" />
      </g>,
    );
  }
  return (
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, #3a2622, #24171a)', overflow: 'hidden'}}>
      <Layer cam={cam} depth={0.2}>
        {/* back wall window */}
        <rect x={1180} y={170} width={420} height={330} fill="#ffcf93" opacity={0.95} />
        {[1, 2, 3].map((i) => (
          <rect key={i} x={1180 + i * 105 - 4} y={170} width={8} height={330} fill="#3a2622" />
        ))}
        <rect x={1180} y={330} width={420} height={8} fill="#3a2622" />
        {/* palms outside window */}
        <g opacity={0.35}>
          <Palm x={1330} y={520} h={300} lean={-40} fill="#b06a48" seed="wp" sway={Math.sin(t)} />
        </g>
      </Layer>
      {/* light shafts */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(115deg, rgba(255,210,150,0) 30%, rgba(255,210,150,0.16) 45%, rgba(255,210,150,0) 60%)',
          transform: `translate(${-cam.x * 0.4}px,0)`,
        }}
      />
      <Glow x={1390} y={330} r={600} color="#ffbf7a" opacity={0.35} />
      <Layer cam={cam} depth={0.7}>
        {/* organiser behind table */}
        <Person kind="manMundu" x={1520} y={900} h={520} fill="#160e0f" dir={-1} phase={0} walk={0.15} />
        {/* table */}
        <rect x={620} y={700} width={1060} height={26} fill="#120b0c" />
        <rect x={660} y={726} width={22} height={300} fill="#120b0c" />
        <rect x={1620} y={726} width={22} height={300} fill="#120b0c" />
        {bundles}
      </Layer>
      <Layer cam={cam} depth={1.2}>
        {/* foreground: blurred chair back */}
        <rect x={120} y={640} width={60} height={500} rx={10} fill="#0d0809" />
        <rect x={120} y={640} width={300} height={40} rx={10} fill="#0d0809" />
      </Layer>
      <BigNumber x={150} y={200} value={fmt(count)} label="ഫോമുകൾ തയ്യാറാക്കി" opacity={numOpacity} />
    </AbsoluteFill>
  );
};

// ---------- Scene 3: ~7,000 came, ~80% men ----------
const QUEUE = (() => {
  const n = 64;
  const nMen = Math.round(n * 0.8);
  const idx = Array.from({length: n}, (_, i) => i);
  // deterministic shuffle to place women through the queue
  idx.sort((a, b) => random('q' + a) - random('q' + b));
  const womenSet = new Set(idx.slice(0, n - nMen));
  return Array.from({length: n}, (_, i) => {
    const female = womenSet.has(i);
    const r = random('k' + i);
    const kind: PersonKind = female ? (r < 0.6 ? 'womanSaree' : 'womanChuridar') : r < 0.55 ? 'manMundu' : 'manPants';
    return {kind, female, x: 520 + i * 62 + (random('qx' + i) - 0.5) * 18, h: 150 + random('qh' + i) * 22};
  });
})();

const TEAL = '#1d9a94';
const AMBER = '#f0a63a';

const S3: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const pan = interpolate(f, [0, sec(TM.tint)], [0, 1], {...clamp, easing: ease});
  const pull = interpolate(f, [sec(TM.tint), sec(TM.s3dur)], [0, 1], {...clamp, easing: ease});
  const cam: Cam = {x: interpolate(pan, [0, 1], [-80, 1500]) + pull * 380, y: interpolate(pull, [0, 1], [0, 20]), z: interpolate(pull, [0, 1], [1.12, 0.92])};
  const count = interpolate(f, [sec(0.15), sec(2.2)], [0, 7000], {...clamp, easing: Easing.out(Easing.cubic)});
  const tintStart = sec(TM.tint);
  const numOp = interpolate(f, [sec(0.1), sec(0.5), sec(TM.tint - 0.2), sec(TM.tint + 0.2)], [0, 1, 1, 0], clamp);
  const pctOp = interpolate(f, [sec(TM.tint + 0.3), sec(TM.tint + 0.8)], [0, 1], clamp);
  const dark = '#2b1c1c';
  return (
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, #eecdb0, #f6e0c6 70%)', overflow: 'hidden'}}>
      <Glow x={560} y={360} r={420} color="#fff4e2" opacity={0.85} />
      <Layer cam={cam} depth={0.08}>
        <Clouds t={t} color="#fff3e4" seed="c3" y0={120} y1={300} count={9} speed={12} />
        <Birds t={t} color="#a26f5c" x={900} y={210} n={6} seed="b3" />
      </Layer>
      <Layer cam={cam} depth={0.18}>
        <Hills y={620} amp={55} fill="#e2b08f" seed="h3" x0={-2500} x1={6000} />
      </Layer>
      <Haze color="#f9dfc2" top={540} height={200} opacity={0.6} />
      <Layer cam={cam} depth={0.4}>
        <Hills y={720} amp={30} fill="#cf9676" seed="h4" x0={-2500} x1={7000} freq={1.6} />
        {Array.from({length: 18}, (_, i) => (
          <Palm key={i} x={-600 + i * 330 + random('p3' + i) * 120} y={760} h={260 + random('p3h' + i) * 120} lean={(random('p3l' + i) - 0.5) * 120} fill="#b5785d" seed={'p3' + i} sway={Math.sin(t)} />
        ))}
      </Layer>
      <Layer cam={cam} depth={1}>
        <Grass y={905} x0={-1400} x1={6500} hMin={8} hMax={30} density={0.4} fill="#7e5143" seed="g3" t={t} />
        <Pandal x={60} y={910} w={420} h={260} fill="#4d2f2a" canopy="#6a423a" banner="രജിസ്ട്രേഷൻ" bannerColor="#f7dcb4" textColor="#5a3530" />
        {QUEUE.map((q, i) => {
          const local = interpolate(f, [tintStart + i * 0.9, tintStart + i * 0.9 + sec(0.4)], [0, 1], clamp);
          const fill = mix(dark, q.female ? AMBER : TEAL, local);
          return <Person key={i} kind={q.kind} x={q.x} y={910} h={q.h} fill={fill} dir={-1} phase={t * 1.3 + i} walk={0.12} />;
        })}
      </Layer>
      <Layer cam={cam} depth={1.35}>
        <Grass y={1150} x0={-1400} x1={7000} hMin={80} hMax={230} density={0.35} fill="#2e1c1b" seed="g4" t={t} heads />
      </Layer>
      <BigNumber x={150} y={170} value={`≈ ${fmt(count)}`} label="പേർ എത്തി" opacity={numOp} />
      <div style={{position: 'absolute', left: 150, top: 170, opacity: pctOp, fontFamily: font, textShadow: '0 2px 24px rgba(0,0,0,0.3)'}}>
        <div style={{fontSize: 132, fontWeight: 700, lineHeight: 1, color: TEAL}}>~80%</div>
        <div style={{fontSize: 46, fontWeight: 700, marginTop: 6, color: '#fff'}}>പുരുഷന്മാർ</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Scene 4: Payyavoor, 3,000+ men vs ~200 women ----------
const CROWD = (() => {
  const out: {x: number; y: number; h: number; kind: PersonKind; row: number; dir: 1 | -1}[] = [];
  const rows = 10;
  const perRow = 15;
  for (let r = 0; r < rows; r++) {
    // r=0 back row
    const depth = r / (rows - 1);
    const y = 715 + depth * 280;
    const h = 44 + depth * 120;
    const spread = 800 + depth * 350;
    const cx = 680;
    for (let i = 0; i < perRow; i++) {
      const x = cx - spread / 2 + (i + 0.5 + (random('cx' + r + i) - 0.5) * 0.6) * (spread / perRow);
      out.push({x, y: y + (random('cy' + r + i) - 0.5) * 10, h: h * (0.92 + random('ch' + r + i) * 0.14), kind: random('ck' + r + i) < 0.5 ? 'manMundu' : 'manPants', row: r, dir: random('cd' + r + i) < 0.5 ? 1 : -1});
    }
  }
  return out;
})();
const WOMEN = Array.from({length: 10}, (_, i) => {
  const row = i < 5 ? 0 : 1;
  const depth = row === 0 ? 0.55 : 0.95;
  return {
    x: 1500 + (i % 5) * 72 + row * 30 + (random('wx' + i) - 0.5) * 16,
    y: 715 + depth * 280,
    h: (44 + depth * 120) * (0.95 + random('wh' + i) * 0.08),
    kind: (random('wk' + i) < 0.6 ? 'womanSaree' : 'womanChuridar') as PersonKind,
    dir: (random('wd' + i) < 0.5 ? 1 : -1) as 1 | -1,
  };
});

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const {durationInFrames} = useVideoConfig();
  const p = interpolate(f, [0, durationInFrames], [0, 1], clamp);
  // first part: drift over landscape; at 5.9s pull back to reveal
  const reveal = interpolate(f, [sec(TM.men - 0.3), sec(TM.men + 2.3)], [0, 1], {...clamp, easing: ease});
  const cam: Cam = {x: interpolate(p, [0, 1], [120, 40]), y: interpolate(reveal, [0, 1], [-30, 20]), z: interpolate(reveal, [0, 1], [1.18, 1.0]) - p * 0.03};
  const menStart = sec(TM.men);
  const womenStart = sec(TM.women);
  const labelOp = interpolate(f, [sec(0.5), sec(1.2), sec(TM.men - 0.7), sec(TM.men - 0.1)], [0, 1, 1, 0], clamp);
  const menOp = interpolate(f, [sec(TM.men + 0.4), sec(TM.men + 0.9)], [0, 1], clamp);
  const womenOp = interpolate(f, [sec(TM.women + 0.2), sec(TM.women + 0.7)], [0, 1], clamp);
  const keyOp = interpolate(f, [sec(TM.women + 1.1), sec(TM.women + 1.6)], [0, 1], clamp);
  const men = interpolate(f, [sec(TM.men + 0.4), sec(TM.men + 2.3)], [0, 3000], {...clamp, easing: Easing.out(Easing.cubic)});
  const women = interpolate(f, [sec(TM.women + 0.2), sec(TM.women + 1.1)], [0, 200], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, #a98aab, #e9c7c6 72%)', overflow: 'hidden'}}>
      <Glow x={1060} y={560} r={420} color="#ffe2cf" opacity={0.85} />
      <div style={{position: 'absolute', left: 1000, top: 500, width: 120, height: 120, borderRadius: '50%', background: '#ffeede'}} />
      <Layer cam={cam} depth={0.08}>
        <Clouds t={t} color="#f3d9e0" seed="c4" y0={110} y1={330} count={8} speed={10} />
        <Birds t={t} color="#6e4f73" x={300} y={230} n={7} seed="b4" />
      </Layer>
      <Layer cam={cam} depth={0.15}>
        <Hills y={610} amp={70} fill="#b892b0" seed="h5" />
      </Layer>
      <Haze color="#eccbd0" top={540} height={180} opacity={0.6} />
      <Layer cam={cam} depth={0.3}>
        <Hills y={680} amp={38} fill="#937094" seed="h6" freq={1.3} />
        {Array.from({length: 12}, (_, i) => (
          <Palm key={i} x={-300 + i * 230 + random('p4' + i) * 90} y={705} h={220 + random('p4h' + i) * 110} lean={(random('p4l' + i) - 0.5) * 110} fill="#7a5a80" seed={'p4' + i} sway={Math.sin(t)} />
        ))}
      </Layer>
      <Layer cam={cam} depth={0.7}>
        <rect x={-1500} y={700} width={W + 3000} height={600} fill="#5d4466" />
        <Grass y={704} x0={-1500} x1={W + 1500} hMin={6} hMax={22} density={0.35} fill="#5d4466" seed="g5" t={t} />
        {CROWD.map((c, i) => {
          const appear = interpolate(f, [menStart + (9 - c.row) * 2.2 + (i % 15) * 0.3, menStart + (9 - c.row) * 2.2 + (i % 15) * 0.3 + 6], [0, 1], clamp);
          const fade = 1 - (1 - c.row / 9) * 0.35; // back rows hazier
          return appear > 0 ? (
            <g key={i} opacity={appear * fade} transform={`translate(0, ${(1 - appear) * 12})`}>
              <Person kind={c.kind} x={c.x} y={c.y} h={c.h} fill={TEAL} dir={c.dir} phase={t + i} walk={0.08} />
            </g>
          ) : null;
        })}
        {WOMEN.map((w, i) => {
          const appear = interpolate(f, [womenStart + i * 2, womenStart + i * 2 + 6], [0, 1], clamp);
          return appear > 0 ? (
            <g key={i} opacity={appear} transform={`translate(0, ${(1 - appear) * 12})`}>
              <Person kind={w.kind} x={w.x} y={w.y} h={w.h} fill={AMBER} dir={w.dir} phase={t + i} walk={0.08} />
            </g>
          ) : null;
        })}
      </Layer>
      <Layer cam={cam} depth={1.3}>
        <Grass y={1160} x0={-1000} x1={W + 1000} hMin={70} hMax={200} density={0.32} fill="#2c1f33" seed="g6" t={t} heads />
      </Layer>
      <LocationTag text="പയ്യാവൂർ മംഗല്യം · കണ്ണൂർ · 2025 മുതൽ" opacity={labelOp} />
      <BigNumber x={680} y={150} align="center" value={`${fmt(men)}+`} label="പുരുഷന്മാർ" color={TEAL} opacity={menOp} />
      <BigNumber x={1560} y={300} align="center" value={`~${fmt(women)}`} label="സ്ത്രീകൾ" color={AMBER} opacity={womenOp} />
      <div style={{position: 'absolute', left: 1360, width: 400, textAlign: 'center', top: 520, opacity: keyOp, fontFamily: font, fontSize: 30, fontWeight: 700, color: '#fff', textShadow: '0 2px 12px rgba(0,0,0,0.4)'}}>
        ഒരു രൂപം = 20 പേർ
      </div>
    </AbsoluteFill>
  );
};

// ---------- Fades between scenes ----------
const Fade: React.FC<{children: React.ReactNode; inFrames?: number; outFrames?: number}> = ({children, inFrames = 12, outFrames = 0}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const o = Math.min(
    inFrames ? interpolate(f, [0, inFrames], [0, 1], clamp) : 1,
    outFrames ? interpolate(f, [durationInFrames - outFrames, durationInFrames], [1, 0], clamp) : 1,
  );
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

export type Props = {starts: number[]; durs: number[]; end: number; audio: string};
const TM = {A2: 6.2, A3: 10.55, A4: 16, tint: 2.6, s3dur: 5.4, men: 5.9, women: 9.3, end: 28.2, s1Loc: 6.2};
const setTiming = (p: Props) => {
  const s = p.starts;
  TM.A2 = s[1] - 0.2;
  TM.A3 = s[2] - 0.15;
  TM.A4 = s[4];
  TM.tint = s[3] - TM.A3 - 0.1;
  TM.s3dur = TM.A4 - TM.A3;
  TM.men = s[5] - TM.A4;
  TM.women = s[5] + 0.68 * p.durs[5] - TM.A4;
  TM.end = p.end;
};
export const TOTAL = sec(28.2);

export const Video: React.FC<Props> = (props) => {
  setTiming(props);
  const f = useCurrentFrame();
  const s1Loc = interpolate(f, [sec(0.6), sec(1.2), sec(TM.A2 - 0.6), sec(TM.A2)], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Sequence from={0} durationInFrames={sec(TM.A2 + 0.4)}>
        <Fade inFrames={15}>
          <S1 />
        </Fade>
      </Sequence>
      <Sequence from={sec(TM.A2)} durationInFrames={sec(TM.A3 - TM.A2 + 0.2)}>
        <Fade inFrames={12}>
          <S2 />
        </Fade>
      </Sequence>
      <Sequence from={sec(TM.A3)} durationInFrames={sec(TM.A4 - TM.A3 + 0.3)}>
        <Fade inFrames={12}>
          <S3 />
        </Fade>
      </Sequence>
      <Sequence from={sec(TM.A4)} durationInFrames={sec(TM.end) - sec(TM.A4)}>
        <Fade inFrames={14} outFrames={20}>
          <S4 />
        </Fade>
      </Sequence>
      <LocationTag text="കാരന്തൂർ, കോഴിക്കോട് · 1 നവംബർ 2026" opacity={s1Loc} />
      {/* film grain + vignette */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.28) 100%)'}} />
      <Img src={staticFile('grain.png')} style={{position: 'absolute', inset: 0, width: W, height: H, opacity: 0.07, mixBlendMode: 'overlay', transform: `translate(${(f * 37) % 13}px, ${(f * 53) % 11}px) scale(1.02)`}} />
      <div style={{position: 'absolute', left: 72, bottom: 48, fontFamily: font, fontSize: 22, color: 'rgba(255,255,255,0.8)', textShadow: '0 1px 8px rgba(0,0,0,0.5)'}}>
        Source: The Federal, 20 Nov 2026 (organisers' figures)
      </div>
      <div style={{position: 'absolute', right: 40, top: 32, fontFamily: font, fontSize: 18, color: 'rgba(255,255,255,0.7)'}}>TEST · AI voice</div>
      <Audio src={staticFile(props.audio)} />
    </AbsoluteFill>
  );
};
