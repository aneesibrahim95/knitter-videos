import React from 'react';
import {AbsoluteFill, Img, random, staticFile} from 'remotion';
import '@fontsource/manjari/400.css';
import '@fontsource/manjari/700.css';
import {Bus, Clouds, Grass, Hills, Nilavilakku, Palm, Pandal, Person, PersonKind, Rain, Stars, W, H} from './art';

const font = 'Manjari, sans-serif';
const t = 1.3;

const Glow: React.FC<{x: number; y: number; r: number; color: string; opacity?: number}> = ({x, y, r, color, opacity = 1}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, ${color} 0%, ${color}00 70%)`, opacity}} />
);
const Haze: React.FC<{color: string; top: number; height: number; opacity: number}> = ({color, top, height, opacity}) => (
  <div style={{position: 'absolute', left: -400, right: -400, top, height, background: `linear-gradient(to bottom, ${color}00, ${color} 55%, ${color}00)`, opacity}} />
);
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
    <defs>
      <filter id="paper" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="4" result="n" />
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.3  0 0 0 0.09 0" result="tex" />
        <feComposite in="tex" in2="SourceGraphic" operator="in" result="tex2" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="tex2" />
        </feMerge>
      </filter>
      <filter id="rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="w" />
        <feDisplacementMap in="SourceGraphic" in2="w" scale="3" />
      </filter>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="6" dy="10" stdDeviation="10" floodColor="#000" floodOpacity="0.35" />
      </filter>
    </defs>
    {children}
  </svg>
);

// The recurring paper object: the camp application form, drawn in a tactile paper style
const Form: React.FC<{x: number; y: number; w: number; rot: number; filled?: number; copy?: boolean; title?: boolean}> = ({x, y, w, rot, filled = 0, copy = false, title = true}) => {
  const h = w * 1.38;
  const lines = 9;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot})`} filter="url(#shadow)">
      <g filter="url(#rough)">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={copy ? '#e9e4da' : '#f6eedd'} filter="url(#paper)" />
      </g>
      {title && (
        <text x={0} y={-h / 2 + w * 0.13} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={w * 0.085} fill={copy ? '#55514c' : '#6b3a2c'}>
          അപേക്ഷാ ഫോം
        </text>
      )}
      <rect x={-w * 0.42} y={-h / 2 + w * 0.18} width={w * 0.84} height={2} fill="#b9a688" />
      {Array.from({length: lines}, (_, i) => {
        const ly = -h / 2 + w * 0.32 + i * (h * 0.075);
        const isFilled = i < filled;
        return (
          <g key={i}>
            <rect x={-w * 0.42} y={ly} width={w * 0.2} height={w * 0.018} fill="#a8957a" opacity={0.8} />
            <rect x={-w * 0.18} y={ly + w * 0.018} width={w * 0.6} height={1.5} fill="#c2b296" />
            {isFilled && (
              <path
                d={`M${-w * 0.16},${ly + w * 0.01} ${Array.from({length: 8}, (_, k) => `q${w * 0.02},${-w * 0.025 * (random('f' + i + k) + 0.3)} ${w * 0.045},0`).join(' ')}`}
                stroke="#2f3f6b"
                strokeWidth={2}
                fill="none"
                opacity={0.8}
              />
            )}
          </g>
        );
      })}
      <rect x={w * 0.22} y={-h / 2 + w * 0.26} width={w * 0.18} height={w * 0.22} fill="none" stroke="#b9a688" strokeWidth={1.5} strokeDasharray="4 3" />
      {copy && <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#none)" opacity={0} />}
    </g>
  );
};

const Tag: React.FC<{x: number; y: number; text: string; dark?: boolean}> = ({x, y, text, dark}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      fontFamily: font,
      fontWeight: 700,
      fontSize: 26,
      padding: '6px 16px 2px',
      borderRadius: 4,
      color: dark ? '#2a1d1a' : '#fff',
      background: dark ? 'rgba(246,238,221,0.92)' : 'rgba(0,0,0,0.28)',
      border: dark ? 'none' : '1.5px solid rgba(255,255,255,0.7)',
    }}
  >
    {text}
  </div>
);
const Loc: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 72, bottom: 104, fontFamily: font, fontWeight: 700, fontSize: 38, color: '#fff', display: 'flex', alignItems: 'center', gap: 18, textShadow: '0 2px 16px rgba(0,0,0,0.45)'}}>
    <div style={{width: 6, height: 44, background: '#fff', borderRadius: 3}} />
    {text}
  </div>
);
const Source: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 60, bottom: 40, fontFamily: font, fontSize: 22, padding: '6px 12px 2px', borderRadius: 4, background: 'rgba(20,12,12,0.55)', color: 'rgba(255,255,255,0.9)'}}>{text}</div>
);
const Finish: React.FC<{label: string}> = ({label}) => (
  <>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.3) 100%)'}} />
    <Img src={staticFile('grain.png')} style={{position: 'absolute', inset: 0, width: W, height: H, opacity: 0.07, mixBlendMode: 'overlay'}} />
    <div style={{position: 'absolute', right: 40, top: 32, fontFamily: font, fontSize: 18, color: 'rgba(255,255,255,0.7)'}}>STYLE FRAME · {label}</div>
  </>
);

const BusStop: React.FC<{x: number; y: number; s: number; fill: string}> = ({x, y, s, fill}) => (
  <g>
    <rect x={x} y={y - 150 * s} width={6 * s} height={150 * s} fill={fill} />
    <rect x={x + 170 * s} y={y - 150 * s} width={6 * s} height={150 * s} fill={fill} />
    <path d={`M${x - 20 * s},${y - 150 * s} L${x + 196 * s},${y - 162 * s} L${x + 196 * s},${y - 146 * s} L${x - 20 * s},${y - 136 * s} Z`} fill={fill} />
    <rect x={x + 10 * s} y={y - 62 * s} width={156 * s} height={8 * s} fill={fill} />
    <rect x={x + 230 * s} y={y - 190 * s} width={5 * s} height={190 * s} fill={fill} />
    <circle cx={x + 232 * s} cy={y - 200 * s} r={22 * s} fill={fill} />
  </g>
);

// ---------- Frame 1: 7 am, the queue past two bus stops ----------
export const Frame1: React.FC = () => {
  const queue: React.ReactNode[] = [];
  const kinds: PersonKind[] = ['manPants', 'manMundu', 'manPants', 'manMundu', 'womanChuridar', 'manPants', 'manMundu', 'womanSaree', 'manPants', 'manMundu'];
  for (let i = 0; i < 64; i++) {
    // receding diagonal queue from foreground right to the pandal far left
    const p = i / 63;
    const x = 1880 - p * 1380 + Math.sin(i * 1.7) * 6;
    const y = 1010 - p * 250;
    const h = 210 - p * 150;
    const fill = p < 0.35 ? '#1c0a26' : p < 0.7 ? '#2e1240' : '#4c1d55';
    queue.push(<Person key={i} kind={kinds[i % kinds.length]} x={x} y={y} h={h} fill={fill} dir={-1} phase={i} walk={0.08} />);
  }
  return (
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, #2b1b5a 0%, #8a2f7a 30%, #e8516a 52%, #ff9a4a 70%, #ffd36b 86%)', overflow: 'hidden'}}>
      <Glow x={430} y={470} r={560} color="#ffe08a" opacity={0.95} />
      <div style={{position: 'absolute', left: 360, top: 400, width: 140, height: 140, borderRadius: '50%', background: '#fff6cf'}} />
      <Svg>
        <Clouds t={t} color="#ff9db0" seed="fc" y0={120} y1={300} count={6} />
        <Hills y={640} amp={50} fill="#b8406f" seed="fh1" />
      </Svg>
      <Haze color="#ff8a6a" top={560} height={180} opacity={0.55} />
      <Svg>
        <Hills y={720} amp={30} fill="#7a2a63" seed="fh2" freq={1.3} />
        {[80, 230, 1180, 1320, 1460, 1700].map((x, i) => (
          <Palm key={i} x={x} y={760} h={260 + random('fp' + i) * 120} lean={(random('fl' + i) - 0.5) * 120} fill="#5e2258" seed={'fp' + i} sway={0.3} />
        ))}
        {/* National Highway */}
        <path d="M0,820 L1920,760 L1920,830 L0,905 Z" fill="#2e1240" />
        <path d="M0,862 L1920,795" stroke="#ffb27a" strokeWidth={3} strokeDasharray="40 36" opacity={0.6} />
        <Pandal x={260} y={765} w={340} h={200} fill="#3a1446" canopy="#52205c" banner="വിവാഹ രജിസ്ട്രേഷൻ ക്യാമ്പ്" bannerColor="#ffd36b" textColor="#3a1446" />
        <BusStop x={760} y={790} s={0.75} fill="#3a1446" />
        <BusStop x={1280} y={850} s={1.05} fill="#240c30" />
        <Bus x={1380} y={812} w={330} fill="#c7323a" window="#ffd36b" />
        {queue}
        {/* police near the road */}
        <Person kind="manPants" x={1060} y={846} h={150} fill="#1c0a26" dir={1} phase={0} walk={0} />
        <rect x={1050} y={846 - 150 * 1.02} width={22} height={8} fill="#1c0a26" />
        <Grass y={1100} x0={-200} x1={W + 200} hMin={80} hMax={230} density={0.4} fill="#12061a" seed="fg" t={t} heads />
      </Svg>
      <Loc text="കാരന്തൂർ, കോഴിക്കോട് · ഞായർ, 7:00 am" />
      <Source text="Source: Deccan Chronicle, 2 Nov 2026; NewsX, 4 Nov 2026" />
      <Finish label="Cold open · dawn" />
    </AbsoluteFill>
  );
};

// ---------- Frame 2: the mother, and the age-gap squeeze in the queue ----------
export const Frame2: React.FC = () => {
  const teal = '#0a8fa3';
  const amber = '#ff9a10';
  const grooms = 20;
  const brides = 17.4; // 870 per 1,000
  const row = (n: number, y: number, color: string, kind: PersonKind) =>
    Array.from({length: Math.ceil(n)}, (_, i) => {
      const part = Math.min(1, n - i);
      return (
        <g key={kind + i} opacity={part < 1 ? 0.35 : 1}>
          <Person kind={kind} x={860 + i * 50} y={y} h={92} fill={color} dir={-1} phase={i} walk={0.05} />
        </g>
      );
    });
  return (
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, #1677c9, #4fb8ee 50%, #b9ecf7)', overflow: 'hidden'}}>
      <Glow x={1600} y={260} r={620} color="#fffbe0" opacity={0.9} />
      <Svg>
        <Hills y={600} amp={40} fill="#3fae6a" seed="m1" />
        {[620, 760, 1840].map((x, i) => (
          <Palm key={i} x={x} y={640} h={240 + random('mp' + i) * 80} lean={(random('ml' + i) - 0.5) * 100} fill="#1f7a45" seed={'mp' + i} sway={0.2} />
        ))}
      </Svg>
      <Haze color="#d6f5e8" top={540} height={160} opacity={0.5} />
      <Svg>
        <rect x={0} y={700} width={W} height={400} fill="#f4d9a0" />
        {/* the queue becomes the chart: grooms (teal) vs brides (amber) */}
        {row(grooms, 760, teal, 'manPants')}
        {row(brides, 900, amber, 'womanChuridar')}
        {/* mother in the foreground, holding her son's form */}
        <Person kind="womanSaree" x={430} y={1120} h={640} fill="#26150f" dir={1} phase={0} walk={0} />
        <Form x={500} y={800} w={120} rot={-6} filled={3} title={false} />
        <Grass y={1100} x0={-200} x1={W + 200} hMin={60} hMax={160} density={0.35} fill="#1d5c32" seed="mg" t={t} heads />
      </Svg>
      <Tag x={340} y={420} text="ഒരു ഉദാഹരണം" dark />
      <div style={{position: 'absolute', left: 860, top: 200, whiteSpace: 'nowrap', fontFamily: font, color: '#2a1d1a', background: '#fbf3e0', padding: '28px 40px 18px', transform: 'rotate(-1.5deg)', boxShadow: '8px 12px 24px rgba(0,40,70,0.3)'}}>
        <div style={{fontSize: 120, fontWeight: 700, lineHeight: 1}}>
          <span style={{color: amber}}>870</span>
          <span style={{fontSize: 70, color: '#5a463e'}}> / </span>
          <span style={{color: teal}}>1000</span>
        </div>
        <div style={{fontSize: 38, fontWeight: 700, marginTop: 10}}>വധുക്കൾ / വരന്മാർ</div>
      </div>
      <div style={{position: 'absolute', left: 860, top: 640, fontFamily: font, fontWeight: 700, fontSize: 28, color: teal}}>25–30 വയസ്സ് · ആൺ</div>
      <div style={{position: 'absolute', left: 860, top: 925, fontFamily: font, fontWeight: 700, fontSize: 28, color: '#a86a12'}}>5 വയസ്സ് ഇളയവർ · പെൺ</div>
      <Source text="Source: Census 2011, Table C-14 (Kerala), cohorts aged forward to 2026" />
      <Finish label="Section 2 · mid-morning" />
    </AbsoluteFill>
  );
};

// ---------- Frame 3: night, the forms table ----------
export const Frame3: React.FC<{bare?: boolean}> = ({bare}) => (
  <AbsoluteFill style={{background: 'linear-gradient(to bottom, #0b1440, #1b2a6b 55%, #2b3d86)', overflow: 'hidden'}}>
    <Svg>
      <Stars t={t} color="#ffffff" seed="ns" n={90} maxY={420} />
      <Hills y={560} amp={40} fill="#16205a" seed="n1" />
      {[160, 330, 1650, 1800].map((x, i) => (
        <Palm key={i} x={x} y={600} h={280 + random('np' + i) * 80} lean={(random('nl' + i) - 0.5) * 100} fill="#0f1745" seed={'np' + i} sway={0.2} />
      ))}
      {/* pandal frame, empty */}
      <rect x={260} y={300} width={1400} height={30} fill="#0a0f30" />
      <rect x={300} y={330} width={16} height={560} fill="#0a0f30" />
      <rect x={1600} y={330} width={16} height={560} fill="#0a0f30" />
      {/* empty chairs */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${360 + i * 70},${880})`} fill="#0e1438">
          <rect x={0} y={-90} width={8} height={90} />
          <rect x={0} y={-48} width={60} height={8} />
          <rect x={52} y={-48} width={8} height={48} />
        </g>
      ))}
    </Svg>
    <Glow x={1170} y={620} r={560} color="#ff9d3c" opacity={0.62} />
    <Svg>
      {/* table */}
      <rect x={760} y={760} width={900} height={22} fill="#070a22" />
      <rect x={800} y={782} width={18} height={280} fill="#070a22" />
      <rect x={1600} y={782} width={18} height={280} fill="#070a22" />
      {/* stack of photocopies */}
      {Array.from({length: 14}, (_, i) => (
        <rect key={i} x={1340 + (random('st' + i) - 0.5) * 12} y={752 - i * 5} width={190} height={6} fill={i % 2 ? '#d9d3c7' : '#cfc8bb'} />
      ))}
      <rect x={1168} y={330} width={3} height={250} fill="#070a22" />
      <path d="M1150,580 L1190,580 L1182,596 L1158,596 Z" fill="#070a22" />
      <circle cx={1170} cy={606} r={13} fill="#fff1c0" />
      {/* the blank form, closest to camera */}
      <Form x={960} y={598} w={230} rot={3} filled={0} />
    </Svg>
    {!bare && <Loc text="അന്ന് രാത്രി" />}
    {!bare && <Finish label="Takeaway · night" />}
  </AbsoluteFill>
);

// ---------- Frame 1b: lit version (gradient light, rim light, rays, depth of field) ----------
const LitHills: React.FC<{id: string; y: number; amp: number; top: string; bottom: string; seed: string; freq?: number}> = ({id, y, amp, top, bottom, seed, freq}) => (
  <>
    <defs>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={y - amp} x2="0" y2={y + 260}>
        <stop offset="0" stopColor={top} />
        <stop offset="1" stopColor={bottom} />
      </linearGradient>
    </defs>
    <Hills y={y} amp={amp} fill={`url(#${id})`} seed={seed} freq={freq} />
  </>
);
const Rim: React.FC<{children: (fill: string) => React.ReactNode; rim: string; dx: number}> = ({children, rim, dx}) => (
  <>
    <g transform={`translate(${dx},-1.5)`} opacity={0.9} style={{filter: 'blur(0.6px)'}}>
      {children(rim)}
    </g>
    {children('')}
  </>
);

export const Frame1b: React.FC<{bare?: boolean}> = ({bare}) => {
  const sunX = 980;
  const sunY = 640;
  const kinds: PersonKind[] = ['manPants', 'manMundu', 'manPants', 'manMundu', 'womanChuridar', 'manPants', 'manMundu', 'womanSaree', 'manPants', 'manMundu'];
  const people = Array.from({length: 70}, (_, i) => {
    const p = i / 69;
    return {
      k: kinds[i % kinds.length],
      x: 1900 - p * 1500 + Math.sin(i * 1.7) * 6,
      y: 1040 - p * 290,
      h: 250 - p * 190,
      fill: p < 0.3 ? '#14061c' : p < 0.65 ? '#2a0e38' : '#5a2160',
      p,
    };
  });
  const rays = Array.from({length: 16}, (_, i) => {
    const a0 = (i / 16) * Math.PI * 2 + 0.1;
    const a1 = a0 + 0.07 + random('ray' + i) * 0.08;
    const R = 2200;
    return (
      <path
        key={i}
        d={`M${sunX},${sunY} L${sunX + Math.cos(a0) * R},${sunY + Math.sin(a0) * R} L${sunX + Math.cos(a1) * R},${sunY + Math.sin(a1) * R} Z`}
        fill="#ffd9a0"
        opacity={0.05 + random('ro' + i) * 0.07}
      />
    );
  });
  const cloud = (cx: number, cy: number, w: number, s: string) => (
    <g key={s} style={{filter: 'blur(1.5px)'}}>
      {Array.from({length: 6}, (_, j) => (
        <ellipse key={j} cx={cx + (j - 2.5) * w * 0.16 + (random(s + j) - 0.5) * 30} cy={cy - random(s + 'y' + j) * 30} rx={w * (0.14 + random(s + 'r' + j) * 0.1)} ry={w * 0.07 + random(s + 'q' + j) * 20} fill="url(#cloudLit)" />
      ))}
    </g>
  );
  return (
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, #150c3d 0%, #3d1d6e 22%, #8e2f7c 42%, #e4506a 58%, #ff8a45 68%, #ffc65a 76%)', overflow: 'hidden'}}>
      <Svg>
        <defs>
          <linearGradient id="cloudLit" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7a3a8e" />
            <stop offset="0.65" stopColor="#ff8f86" />
            <stop offset="1" stopColor="#ffd29a" />
          </linearGradient>
          <radialGradient id="road" cx={sunX} cy={830} r={600} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ff9a5a" stopOpacity="0.85" />
            <stop offset="1" stopColor="#ff9a5a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g style={{filter: 'blur(6px)'}}>{rays}</g>
        {cloud(400, 250, 900, 'ca')}
        {cloud(1500, 190, 1000, 'cb')}
        {cloud(1150, 420, 600, 'cc')}
        {cloud(250, 470, 500, 'cd')}
      </Svg>
      <Glow x={sunX} y={sunY} r={700} color="#ffcf7a" opacity={0.85} />
      <Glow x={sunX} y={sunY} r={220} color="#fff3c4" opacity={1} />
      <div style={{position: 'absolute', left: sunX - 85, top: sunY - 85, width: 170, height: 170, borderRadius: '50%', background: '#fffbe8', boxShadow: '0 0 80px 30px #fff1c0'}} />
      <Svg>
        <LitHills id="h1" y={650} amp={45} top="#e9708a" bottom="#ff9d7a" seed="fh1" />
      </Svg>
      <Haze color="#ffae80" top={590} height={150} opacity={0.7} />
      <Svg>
        <LitHills id="h2" y={700} amp={35} top="#b9457c" bottom="#e0707a" seed="fh2" freq={1.3} />
        {[40, 200, 1500, 1640, 1820].map((x, i) => (
          <Palm key={i} x={x} y={735} h={300 + random('fp' + i) * 140} lean={(random('fl' + i) - 0.5) * 120} fill="#8a3474" seed={'fp' + i} sway={0.3} />
        ))}
      </Svg>
      <Haze color="#ff9a78" top={660} height={140} opacity={0.55} />
      <Svg>
        <LitHills id="h3" y={770} amp={18} top="#6a2266" bottom="#3a1046" seed="fh3" freq={2} />
        {/* National Highway with sun reflection */}
        <path d="M0,830 L1920,790 L1920,870 L0,925 Z" fill="#2a0c36" />
        <path d="M0,830 L1920,790 L1920,870 L0,925 Z" fill="url(#road)" />
        <path d="M0,878 L1920,830" stroke="#ffd08a" strokeWidth={3} strokeDasharray="44 38" opacity={0.7} />
        <Pandal x={190} y={770} w={330} h={200} fill="#4e1b5a" canopy="#6b2a6c" banner="വിവാഹ രജിസ്ട്രേഷൻ ക്യാമ്പ്" bannerColor="#ffd36b" textColor="#3a1446" />
        <BusStop x={640} y={805} s={0.7} fill="#4a1956" />
        <BusStop x={1260} y={880} s={1.05} fill="#1e0828" />
        <Bus x={1420} y={846} w={340} fill="#d2303b" window="#ffd36b" />
        <rect x={1420} y={846 - 340 * 0.34} width={340} height={6} fill="#ffb48a" opacity={0.8} />
        {people.map((q, i) => (
          <g key={i}>
            <Person kind={q.k} x={q.x - 2.2} y={q.y - 1} h={q.h} fill={q.x > sunX ? '#ff9e62' : '#ffb070'} dir={-1} phase={i} walk={0.08} opacity={q.p > 0.65 ? 0.5 : 0.85} />
            <Person kind={q.k} x={q.x} y={q.y} h={q.h} fill={q.fill} dir={-1} phase={i} walk={0.08} />
          </g>
        ))}
        <Person kind="manPants" x={1080} y={884} h={165} fill="#ff9e62" dir={1} phase={0} walk={0} />
        <Person kind="manPants" x={1082} y={885} h={165} fill="#14061c" dir={1} phase={0} walk={0} />
        <rect x={1071} y={885 - 165 * 1.02} width={24} height={9} fill="#14061c" />
        {/* dust motes in the light */}
        {Array.from({length: 40}, (_, i) => (
          <circle key={i} cx={sunX + (random('dm' + i) - 0.5) * 900} cy={sunY + (random('dn' + i) - 0.6) * 400} r={1 + random('dr' + i) * 2.5} fill="#fff0c8" opacity={0.25 + random('do' + i) * 0.5} />
        ))}
      </Svg>
      {/* foreground, out of focus */}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, filter: 'blur(5px)'}}>
        <Grass y={1110} x0={-200} x1={W + 200} hMin={90} hMax={260} density={0.4} fill="#0b0310" seed="fg" t={t} heads />
      </svg>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${sunX}px ${sunY}px, rgba(255,190,110,0.28), rgba(255,120,80,0) 55%)`, mixBlendMode: 'screen'}} />
      {!bare && (
        <>
          <Loc text="കാരന്തൂർ, കോഴിക്കോട് · ഞായർ, 7:00 am" />
          <Source text="Source: Deccan Chronicle, 2 Nov 2026; NewsX, 4 Nov 2026" />
          <Finish label="Cold open · dawn (lit)" />
        </>
      )}
    </AbsoluteFill>
  );
};


// ---------- Teal & orange grade (Anees, 30 Nov 2026) as an SVG gradient map ----------
const TO = ['#06161f', '#0f4c5c', '#2a9d8f', '#f4a261', '#ffe8c2'];
const ch = (k: number) => TO.map((c) => (parseInt(c.slice(1 + k * 2, 3 + k * 2), 16) / 255).toFixed(3)).join(' ');
export const GradeDefs: React.FC = () => (
  <svg width={0} height={0} style={{position: 'absolute'}}>
    <filter id="tealOrange" colorInterpolationFilters="sRGB">
      <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" result="l" />
      <feComponentTransfer in="l" result="m">
        <feFuncR type="table" tableValues={ch(0)} />
        <feFuncG type="table" tableValues={ch(1)} />
        <feFuncB type="table" tableValues={ch(2)} />
      </feComponentTransfer>
      <feComposite in="m" in2="SourceGraphic" operator="arithmetic" k1={0} k2={0.82} k3={0.18} k4={0} />
    </filter>
  </svg>
);
const Graded: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{filter: 'url(#tealOrange)'}}>{children}</AbsoluteFill>
);

export const Frame1c: React.FC = () => (
  <AbsoluteFill style={{background: '#06161f', overflow: 'hidden'}}>
    <GradeDefs />
    <Graded>
      <Frame1b bare />
    </Graded>
    <Loc text="കാരന്തൂർ, കോഴിക്കോട് · ഞായർ, 7:00 am" />
    <Source text="Source: Deccan Chronicle, 2 Nov 2026; NewsX, 4 Nov 2026" />
    <Finish label="Cold open · dawn" />
  </AbsoluteFill>
);

// ---------- Frame 2c: mid-morning, lit + graded; data colours stay true ----------
export const Frame2c: React.FC = () => {
  const teal = '#00a7b8';
  const amber = '#ff8c00';
  const sunX = 1650;
  const sunY = 120;
  const row = (n: number, y: number, color: string, kind: PersonKind) =>
    Array.from({length: Math.ceil(n)}, (_, i) => {
      const part = Math.min(1, n - i);
      const x = 860 + i * 50;
      return (
        <g key={kind + i} opacity={part < 1 ? 0.3 : 1}>
          <ellipse cx={x - 14} cy={y + 2} rx={22} ry={5} fill="#000" opacity={0.25} />
          <Person kind={kind} x={x} y={y} h={92} fill={color} dir={-1} phase={i} walk={0.05} />
        </g>
      );
    });
  const rays = Array.from({length: 12}, (_, i) => {
    const a0 = Math.PI * 0.55 + (i / 12) * Math.PI * 0.5;
    const a1 = a0 + 0.05 + random('r2' + i) * 0.06;
    const R = 2200;
    return <path key={i} d={`M${sunX},${sunY} L${sunX + Math.cos(a0) * R},${sunY + Math.sin(a0) * R} L${sunX + Math.cos(a1) * R},${sunY + Math.sin(a1) * R} Z`} fill="#fff" opacity={0.05 + random('q2' + i) * 0.06} />;
  });
  return (
    <AbsoluteFill style={{background: '#06161f', overflow: 'hidden'}}>
      <GradeDefs />
      <Graded>
        <AbsoluteFill style={{background: 'linear-gradient(to bottom, #2a4a6a 0%, #6b8faa 45%, #e8d6b0 72%)'}} />
        <Glow x={sunX} y={sunY} r={800} color="#fff6dc" opacity={0.9} />
        <Svg>
          <g style={{filter: 'blur(6px)'}}>{rays}</g>
          <LitHills id="m1" y={600} amp={45} top="#9ab0b8" bottom="#d8d0b8" seed="m1" />
        </Svg>
        <Haze color="#efe2c4" top={540} height={160} opacity={0.7} />
        <Svg>
          <LitHills id="m2" y={660} amp={25} top="#5a7a80" bottom="#8a9a90" seed="m2" freq={1.6} />
          {[580, 720, 1780].map((x, i) => (
            <Palm key={i} x={x} y={690} h={260 + random('mp' + i) * 80} lean={(random('ml' + i) - 0.5) * 100} fill="#3e5a5e" seed={'mp' + i} sway={0.2} />
          ))}
          <defs>
            <linearGradient id="ground2" gradientUnits="userSpaceOnUse" x1="0" y1="700" x2="0" y2="1080">
              <stop offset="0" stopColor="#efdcb4" />
              <stop offset="1" stopColor="#b99a74" />
            </linearGradient>
          </defs>
          <rect x={0} y={700} width={W} height={400} fill="url(#ground2)" />
        </Svg>
      </Graded>
      <Svg>
        {row(20, 760, teal, 'manPants')}
        {row(17.4, 900, amber, 'womanChuridar')}
      </Svg>
      <Graded>
        <Svg>
          <Person kind="womanSaree" x={433} y={1119} h={640} fill="#ffe2b0" dir={1} phase={0} walk={0} opacity={0.8} />
          <Person kind="womanSaree" x={430} y={1120} h={640} fill="#120c0a" dir={1} phase={0} walk={0} />
        </Svg>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, filter: 'blur(4px)'}}>
          <Grass y={1110} x0={-200} x1={W + 200} hMin={70} hMax={180} density={0.35} fill="#141008" seed="mg" t={t} heads />
        </svg>
      </Graded>
      <Svg>
        <Form x={500} y={800} w={120} rot={-6} filled={3} title={false} />
      </Svg>
      <Tag x={340} y={420} text="ഒരു ഉദാഹരണം" dark />
      <div style={{position: 'absolute', left: 860, top: 220, whiteSpace: 'nowrap', fontFamily: font, color: '#13252b', background: '#fbf3e0', padding: '28px 40px 18px', transform: 'rotate(-1.5deg)', boxShadow: '8px 12px 30px rgba(0,20,30,0.45)'}}>
        <div style={{fontSize: 120, fontWeight: 700, lineHeight: 1}}>
          <span style={{color: amber}}>870</span>
          <span style={{fontSize: 70, color: '#5a463e'}}> / </span>
          <span style={{color: '#0a8a99'}}>1000</span>
        </div>
        <div style={{fontSize: 38, fontWeight: 700, marginTop: 10}}>വധുക്കൾ / വരന്മാർ</div>
      </div>
      <div style={{position: 'absolute', left: 860, top: 640, fontFamily: font, fontWeight: 700, fontSize: 30, color: '#e6fbff', textShadow: '0 2px 10px rgba(0,0,0,0.5)'}}>25–30 വയസ്സ് · ആൺ</div>
      <div style={{position: 'absolute', left: 860, top: 925, fontFamily: font, fontWeight: 700, fontSize: 30, color: '#fff1dc', textShadow: '0 2px 10px rgba(0,0,0,0.5)'}}>5 വയസ്സ് ഇളയവർ · പെൺ</div>
      <Source text="Source: Census 2011, Table C-14 (Kerala), cohorts aged forward to 2026" />
      <Finish label="Section 2 · mid-morning" />
    </AbsoluteFill>
  );
};

export const Frame3c: React.FC = () => (
  <AbsoluteFill style={{background: '#06161f', overflow: 'hidden'}}>
    <GradeDefs />
    <Graded>
      <Frame3 bare />
    </Graded>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 1170px 620px, rgba(255,150,60,0.6), rgba(255,110,30,0.3) 22%, rgba(255,110,30,0) 48%)', mixBlendMode: 'normal'}} />
    <div style={{position: 'absolute', left: 1170 - 16, top: 606 - 16, width: 32, height: 32, borderRadius: '50%', background: '#fff3cf', boxShadow: '0 0 40px 18px rgba(255,190,100,0.8)'}} />
    <Loc text="അന്ന് രാത്രി" />
    <Finish label="Takeaway · night" />
  </AbsoluteFill>
);
