// General 03 kit: timing context, camera, ink-style overlays, finish.
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/manjari/400.css';
import '@fontsource/manjari/700.css';
import '@fontsource/noto-sans-malayalam/700.css';
import '@fontsource/noto-sans-malayalam/900.css';
import {W, H, INK} from './ink';

export {W, H};
export const FPS = 30;
export const font = 'Manjari, sans-serif';
export const heavy = '"Noto Sans Malayalam", sans-serif';
export const ease = Easing.bezier(0.45, 0, 0.25, 1);
export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export type Timings = Record<string, {start: number; dur: number}> & {end?: any};
export const TimingCtx = createContext<{tm: Timings; shotStart: number}>({tm: {} as Timings, shotStart: 0});
export const useShot = () => {
  const f = useCurrentFrame();
  const {tm, shotStart} = useContext(TimingCtx);
  const t = f / FPS;
  const at = (id: string, frac = 0) => (tm[id] ? tm[id].start + tm[id].dur * frac - shotStart : 9999);
  const end = (id: string) => (tm[id] ? tm[id].start + tm[id].dur - shotStart : 9999);
  const ramp = (a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], {...clamp, easing: ease});
  return {f, t, at, end, ramp};
};

export type Cam = {x: number; y: number; z: number};
export const camAt = (t: number, keys: [number, number, number, number][]): Cam => {
  if (t <= keys[0][0]) return {x: keys[0][1], y: keys[0][2], z: keys[0][3]};
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t <= b[0]) {
      const p = ease((t - a[0]) / Math.max(0.001, b[0] - a[0]));
      return {x: a[1] + (b[1] - a[1]) * p, y: a[2] + (b[2] - a[2]) * p, z: a[3] + (b[3] - a[3]) * p};
    }
  }
  const l = keys[keys.length - 1];
  return {x: l[1], y: l[2], z: l[3]};
};
export const Layer: React.FC<{cam: Cam; depth: number; children: React.ReactNode}> = ({cam, depth, children}) => (
  <svg
    width={W}
    height={H}
    viewBox={`0 0 ${W} ${H}`}
    style={{position: 'absolute', inset: 0, overflow: 'visible', transformOrigin: `${W / 2}px ${H / 2}px`, transform: `translate(${-cam.x * depth}px, ${-cam.y * depth}px) scale(${1 + (cam.z - 1) * depth})`}}
  >
    {children}
  </svg>
);
export const HLayer: React.FC<{cam: Cam; depth: number; children: React.ReactNode}> = ({cam, depth, children}) => (
  <AbsoluteFill style={{transformOrigin: `${W / 2}px ${H / 2}px`, transform: `translate(${-cam.x * depth}px, ${-cam.y * depth}px) scale(${1 + (cam.z - 1) * depth})`}}>{children}</AbsoluteFill>
);

// ---------- overlays (screen space, ink on paper look) ----------
export const Example: React.FC<{p?: number; text?: string; dark?: boolean}> = ({p = 1, text = 'ഒരു ഉദാഹരണം', dark = true}) => (
  <div style={{position: 'absolute', left: 72, top: 60, opacity: p, padding: '8px 20px 4px', border: `2px solid ${dark ? INK.paper : INK.ink}`, color: dark ? INK.paper : INK.ink, fontFamily: font, fontWeight: 700, fontSize: 30, background: dark ? 'rgba(13,21,48,0.35)' : 'rgba(239,230,210,0.6)'}}>{text}</div>
);
/** handwritten-ish label on a torn paper slip */
export const Slip: React.FC<{x: number; y: number; text: string; p?: number; size?: number; center?: boolean; color?: string; rot?: number; bg?: string}> = ({
  x, y, text, p = 1, size = 42, center, color = INK.ink, rot = -1.2, bg = INK.paper,
}) => (
  <div style={{position: 'absolute', left: center ? x - 900 : x, width: center ? 1800 : undefined, top: y, textAlign: center ? 'center' : 'left', opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
    <span style={{display: 'inline-block', background: bg, color, padding: '10px 24px 4px', fontFamily: font, fontWeight: 700, fontSize: size, transform: `rotate(${rot}deg)`, boxShadow: '3px 6px 16px rgba(0,0,0,0.3)', clipPath: 'polygon(0 4%, 3% 0, 50% 3%, 97% 0, 100% 6%, 99% 95%, 96% 100%, 50% 97%, 4% 100%, 0 94%)'}}>{text}</span>
  </div>
);
/** big painted word, no box */
export const Word: React.FC<{x: number; y: number; text: string; p?: number; size?: number; color?: string; center?: boolean; shadow?: boolean}> = ({
  x, y, text, p = 1, size = 64, color = INK.paper, center, shadow = true,
}) => (
  <div style={{position: 'absolute', left: center ? x - 900 : x, width: center ? 1800 : undefined, textAlign: center ? 'center' : 'left', top: y, opacity: p, fontFamily: heavy, fontWeight: 900, fontSize: size, color, textShadow: shadow ? '0 3px 14px rgba(0,0,0,0.45)' : undefined, transform: `scale(${0.92 + 0.08 * p})`, transformOrigin: center ? 'center' : 'left center'}}>
    {text}
  </div>
);
export const BigNum: React.FC<{x: number; y: number; text: string; color?: string; p?: number; size?: number; label?: string; labelColor?: string; center?: boolean}> = ({
  x, y, text, color = INK.amberHot, p = 1, size = 140, label, labelColor = INK.paper, center,
}) => (
  <div style={{position: 'absolute', left: center ? x - 900 : x, width: center ? 1800 : undefined, top: y, opacity: p, display: 'flex', justifyContent: center ? 'center' : 'flex-start', alignItems: 'baseline', gap: 18, transform: `scale(${0.88 + 0.12 * p})`, transformOrigin: center ? 'center' : 'left center'}}>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: size, color, lineHeight: 1, textShadow: '0 4px 18px rgba(0,0,0,0.4)'}}>{text}</div>
    {label && <div style={{fontFamily: font, fontWeight: 700, fontSize: size * 0.3, color: labelColor, textShadow: '0 2px 8px rgba(0,0,0,0.5)'}}>{label}</div>}
  </div>
);
export const count = (t: number, a: number, target: number, d = 0.9) => Math.round(interpolate(t, [a, a + d], [0, target], {...clamp, easing: ease}));
export const fmtIN = (n: number) => {
  const s = String(n);
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return rest + ',' + last3;
};

export const Finish: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 58%, rgba(10,14,30,0.36) 100%)', pointerEvents: 'none'}} />
      <Img src={staticFile('grain.png')} style={{position: 'absolute', inset: 0, width: W, height: H, opacity: 0.06, mixBlendMode: 'overlay', transform: `translate(${(Math.floor(f / 2) * 37) % 13}px, ${(Math.floor(f / 2) * 53) % 11}px) scale(1.02)`}} />
    </>
  );
};
