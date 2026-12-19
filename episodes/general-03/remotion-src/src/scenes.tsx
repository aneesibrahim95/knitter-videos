// Reusable sets for General 03 (ink-wash backwater).
import React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {INK, W, H, PaperTexture, WashBand, SkyWash, WashClouds, InkPalm, InkHouse, InkWater, InkRain, Lamp} from './ink';
import {Cam, Layer, clamp} from './kit';

export type Tod = 'night' | 'dawn' | 'day' | 'dusk' | 'storm' | 'evening';
const PAL: Record<Tod, {top: string; mid: string; bot: string; cloud: string; far: string; palm: string; water: string; deep: string; ripple: string; glint?: string}> = {
  night: {top: INK.indigoDeep, mid: INK.indigo, bot: INK.slate, cloud: INK.indigoDeep, far: INK.green, palm: INK.indigoDeep, water: INK.slate, deep: INK.indigoDeep, ripple: INK.mist},
  dawn: {top: INK.blue, mid: '#e9b98a', bot: '#f6dcb8', cloud: INK.slate, far: INK.greenLight, palm: INK.green, water: '#7fa3c4', deep: INK.slate, ripple: INK.indigo, glint: INK.amberHot},
  day: {top: '#7ea6cf', mid: '#bcd3e6', bot: '#e8eef0', cloud: '#ffffff', far: INK.greenLight, palm: INK.green, water: '#86a9c6', deep: INK.blue, ripple: INK.slate, glint: '#ffffff'},
  dusk: {top: '#2b3766', mid: '#c0657a', bot: '#f2a65e', cloud: '#5a3d62', far: '#2f4d4a', palm: '#1d2233', water: '#6b5a7a', deep: '#2b3766', ripple: '#f2c08a', glint: INK.amberHot},
  storm: {top: '#1a2236', mid: '#3a4a63', bot: '#6d7f96', cloud: '#141b2c', far: '#243b3c', palm: '#111827', water: '#3d5068', deep: '#1a2236', ripple: '#a9bdd4'},
  evening: {top: '#26355f', mid: '#6d6a9a', bot: '#f0b37a', cloud: '#3c3f6b', far: '#2f4d4a', palm: '#18203a', water: '#4d5f86', deep: '#26355f', ripple: '#f4c890', glint: INK.amberHot},
};
export const pal = (tod: Tod) => PAL[tod];

export const Backwater: React.FC<{
  cam: Cam; t: number; tod: Tod; horizon?: number; rain?: number; palms?: boolean; house?: boolean; houseLit?: number;
  mid?: React.ReactNode; fore?: React.ReactNode; far?: React.ReactNode; seed?: string; flash?: number;
}> = ({cam, t, tod, horizon = 560, rain = 0, palms = true, house = false, houseLit = 1, mid, fore, far, seed = 'bw', flash = 0}) => {
  const p = PAL[tod];
  return (
    <AbsoluteFill style={{background: p.top, overflow: 'hidden'}}>
      <Layer cam={cam} depth={0.08}>
        <SkyWash top={p.top} mid={p.mid} bottom={p.bot} horizon={horizon} />
        <WashClouds t={t} fill={p.cloud} seed={seed + 'c'} n={8} y0={50} y1={horizon - 220} size={300} opacity={tod === 'day' ? 0.5 : 0.65} />
      </Layer>
      <Layer cam={cam} depth={0.25}>
        <WashBand y0={horizon - 34} y1={horizon + 30} fill={p.far} seed={seed + 'f'} amp={20} opacity={0.8} />
        {palms &&
          [80, 210, 330, 1530, 1660, 1800].map((x, i) => (
            <InkPalm key={i} x={x} y={horizon + 8} h={150 + ((i * 37) % 70)} lean={i % 2 ? -0.12 : 0.1} color={p.palm} seed={seed + 'p' + i} t={t} />
          ))}
        {house && <InkHouse x={660} y={horizon + 14} w={420} wall={tod === 'night' || tod === 'storm' ? INK.slate : '#d9c7a3'} roof={INK.rust} line={INK.ink} lit={houseLit} />}
        {far}
      </Layer>
      <Layer cam={cam} depth={0.45}>
        <InkWater y={horizon + 12} top={p.water} deep={p.deep} line={p.ripple} t={t} seed={seed + 'w'} glints={p.glint} />
      </Layer>
      <Layer cam={cam} depth={0.7}>{mid}</Layer>
      {rain > 0 && (
        <Layer cam={cam} depth={0.9}>
          <InkRain t={t} color={INK.mistLight} seed={seed + 'r'} n={Math.round(260 * rain)} opacity={0.3 + 0.15 * rain} />
        </Layer>
      )}
      <Layer cam={cam} depth={1}>{fore}</Layer>
      {flash > 0 && <AbsoluteFill style={{background: '#e8eeff', opacity: flash * 0.55, mixBlendMode: 'screen'}} />}
      <PaperTexture strength={0.8} />
    </AbsoluteFill>
  );
};

/** Interior: wall wash, window onto the night backwater, hanging lamp, table. mood 0 warm, 1 cold */
export const Room: React.FC<{cam: Cam; t: number; mood?: number; rain?: number; children?: React.ReactNode; lamp?: number; front?: React.ReactNode; water?: number}> = ({
  cam, t, mood = 0, rain = 0.6, children, lamp = 1, front, water = 0,
}) => {
  const wall = mood < 0.5 ? '#d99a5a' : '#4b5f80';
  const wall2 = mood < 0.5 ? '#b8703e' : '#34465f';
  return (
    <AbsoluteFill style={{background: '#1a2238', overflow: 'hidden'}}>
      <Layer cam={cam} depth={0.2}>
        <rect x={-200} y={-200} width={W + 400} height={H + 400} fill={wall} filter="url(#washSoft)" />
        <WashBand y0={720} y1={H + 200} fill={wall2} seed="floor" amp={6} opacity={0.9} />
        {/* window */}
        <g>
          <rect x={1240} y={170} width={460} height={380} fill={INK.indigoDeep} />
          <rect x={1240} y={440} width={460} height={110} fill={INK.slate} opacity={0.8} />
          <circle cx={1600} cy={240} r={26} fill={INK.mistLight} opacity={0.85} />
          <circle cx={1600} cy={240} r={70} fill={INK.mistLight} opacity={0.18} filter="url(#glowF)" />
          <path d="M1300,440 Q1330,330 1350,300 M1350,300 q-40,-6 -70,16 M1350,300 q40,-8 66,12 M1350,300 q-20,-26 -54,-30 M1350,300 q24,-24 58,-22" stroke={INK.ink} strokeWidth={5} fill="none" filter="url(#inkline)" />
          <path d="M1240,440 Q1470,425 1700,440" stroke={INK.indigoDeep} strokeWidth={10} fill="none" />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={1270 + i * 110 + ((t * 12) % 60)} y1={470 + i * 18} x2={1330 + i * 110 + ((t * 12) % 60)} y2={470 + i * 18} stroke={INK.mist} strokeWidth={2} opacity={0.6} />)}
          <clipPath id="winclip"><rect x={1240} y={170} width={460} height={380} /></clipPath>
          <g clipPath="url(#winclip)"><InkRain t={t} color={INK.mist} seed="winr" n={Math.round(160 * rain)} opacity={0.5} /></g>
          <rect x={1240} y={170} width={460} height={380} fill="none" stroke={INK.ink} strokeWidth={10} filter="url(#inkline)" />
          <line x1={1470} y1={170} x2={1470} y2={550} stroke={INK.ink} strokeWidth={8} filter="url(#inkline)" />
        </g>
        {/* water reflection ripples on the wall when water > 0 */}
        {water > 0 && (
          <g opacity={water * 0.22} filter="url(#washSoft)">
            {Array.from({length: 12}).map((_, i) => (
              <ellipse key={i} cx={200 + i * 140 + Math.sin(t * 0.8 + i) * 30} cy={260 + (i % 3) * 120 + Math.cos(t * 0.6 + i) * 14} rx={90} ry={14} fill="#9fc3e8" />
            ))}
          </g>
        )}
      </Layer>
      <Layer cam={cam} depth={0.5}>
        {/* hanging lamp */}
        <line x1={960} y1={-20} x2={960} y2={250} stroke={INK.ink} strokeWidth={3} />
        <path d="M900,250 L1020,250 L990,210 L930,210 Z" fill={INK.ink} filter="url(#inkline)" />
        <Lamp x={960} y={262} r={260 * lamp} t={t} color={mood < 0.5 ? INK.amber : '#d9a35a'} />
        {children}
        {/* table */}
        <path d="M420,770 L1500,770 L1530,800 L390,800 Z" fill="#5b3a26" filter="url(#wash)" />
        <path d="M420,770 L1500,770 L1530,800 L390,800 Z" fill="none" stroke={INK.ink} strokeWidth={3} filter="url(#inkline)" />
        <rect x={470} y={800} width={18} height={220} fill="#4a2f1f" />
        <rect x={1430} y={800} width={18} height={220} fill="#4a2f1f" />
      </Layer>
      <Layer cam={cam} depth={0.8}>{front}</Layer>
      {/* cool/warm tint */}
      <AbsoluteFill style={{background: mood < 0.5 ? 'rgba(255,170,90,0.08)' : 'rgba(40,70,120,0.18)', mixBlendMode: 'multiply'}} />
      <PaperTexture strength={0.8} />
    </AbsoluteFill>
  );
};

/** Plain painted paper for diagram shots, with a soft colour wash */
export const PaperBg: React.FC<{cam: Cam; tint?: string; tint2?: string; children?: React.ReactNode; front?: React.ReactNode}> = ({cam, tint = INK.mistLight, tint2 = '#efd9b4', children, front}) => (
  <AbsoluteFill style={{background: INK.paper, overflow: 'hidden'}}>
    <Layer cam={cam} depth={0.15}>
      <ellipse cx={500} cy={380} rx={700} ry={420} fill={tint} opacity={0.55} filter="url(#washSoft)" />
      <ellipse cx={1500} cy={760} rx={650} ry={380} fill={tint2} opacity={0.6} filter="url(#washSoft)" />
    </Layer>
    <Layer cam={cam} depth={0.6}>{children}</Layer>
    <Layer cam={cam} depth={1}>{front}</Layer>
    <PaperTexture strength={1} />
  </AbsoluteFill>
);

/** City office at dusk: window grid, desk, a second figure looming */
export const Office: React.FC<{cam: Cam; t: number; children?: React.ReactNode}> = ({cam, t, children}) => (
  <AbsoluteFill style={{background: '#2b3352', overflow: 'hidden'}}>
    <Layer cam={cam} depth={0.15}>
      <rect x={-200} y={-200} width={W + 400} height={H + 400} fill="#8a93a8" filter="url(#washSoft)" />
      {Array.from({length: 5}).map((_, i) => (
        <g key={i}>
          <rect x={120 + i * 360} y={120} width={300} height={420} fill="#2c3a5e" filter="url(#wash)" />
          {Array.from({length: 9}).map((__, j) => (
            <rect key={j} x={150 + i * 360 + (j % 3) * 90} y={170 + Math.floor(j / 3) * 120} width={50} height={70} fill={random('ow' + i + j) > 0.4 ? '#f2d08a' : '#405074'} opacity={0.85} />
          ))}
          <rect x={120 + i * 360} y={120} width={300} height={420} fill="none" stroke={INK.ink} strokeWidth={6} filter="url(#inkline)" />
        </g>
      ))}
    </Layer>
    <Layer cam={cam} depth={0.5}>
      <WashBand y0={700} y1={H + 100} fill="#5c6478" seed="ofl" amp={4} opacity={0.95} />
      <path d="M300,690 L1620,690 L1660,730 L260,730 Z" fill="#3b3f4d" filter="url(#wash)" />
      {children}
    </Layer>
    <PaperTexture strength={0.8} />
  </AbsoluteFill>
);

export const fadeIn = (t: number, a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], clamp);
