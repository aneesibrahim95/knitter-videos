// General 04 kit: "the cutaway house". A Kerala home cut open like a doll's house,
// three rooms side by side, each with its own lamp. Teal-orange colours are drawn
// directly (no grade filter) so the render stays fast.
import React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {Person, PersonKind, Palm, Stars, Nilavilakku} from './art';
import {Cam, Layer, clamp, ease, font, heavy, W, H} from './kit';

export const C = {
  night0: '#04111a',
  night1: '#0b3442',
  night2: '#0f4c5c',
  teal: '#2a9d8f',
  tealLight: '#8fe0d4',
  orange: '#f4a261',
  orangeHot: '#ffcf8a',
  cream: '#ffe8c2',
  ink: '#061019',
  wallDark: '#13222b',
  wood: '#3a2418',
  roof: '#2a1510',
  dusk0: '#1b2a4a',
  dusk1: '#c8664a',
  dusk2: '#f4a261',
  red: '#e0603f',
};
// story colours: Amma = orange lamp, Meera = teal-mint lamp, Arun = cream
export const AMMA = C.orange;
export const MEERA = C.tealLight;
export const ARUN = C.cream;

export const RIGHT_W = 1920;

export const p01 = (t: number, a: number, d = 0.6) => interpolate(t, [a, a + d], [0, 1], {...clamp, easing: ease});
export const out01 = (t: number, a: number, d = 0.6) => 1 - p01(t, a, d);

/** silhouette with a thin rim of coloured light on one side */
export const Fig: React.FC<{kind: PersonKind; x: number; y: number; h: number; dir?: 1 | -1; rim?: string; rimSide?: 1 | -1; walk?: number; phase?: number; opacity?: number; fill?: string}> = ({
  kind, x, y, h, dir = 1, rim, rimSide = 1, walk = 0, phase = 0, opacity = 1, fill = C.ink,
}) => (
  <g opacity={opacity}>
    {rim && <Person kind={kind} x={x + rimSide * h * 0.022} y={y - h * 0.008} h={h} fill={rim} dir={dir} walk={walk} phase={phase} />}
    <Person kind={kind} x={x} y={y} h={h} fill={fill} dir={dir} walk={walk} phase={phase} />
  </g>
);

/** soft round light pool */
export const Glow: React.FC<{x: number; y: number; r: number; color: string; o?: number; id: string}> = ({x, y, r, color, o = 1, id}) => (
  <g opacity={o}>
    <defs>
      <radialGradient id={id}>
        <stop offset="0%" stopColor={color} stopOpacity={0.85} />
        <stop offset="35%" stopColor={color} stopOpacity={0.35} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

export const Bulb: React.FC<{x: number; y: number; color: string; on?: number; t?: number}> = ({x, y, color, on = 1, t = 0}) => (
  <g>
    <line x1={x} y1={y - 60} x2={x} y2={y - 14} stroke={C.ink} strokeWidth={3} />
    <path d={`M${x - 26},${y - 10} L${x + 26},${y - 10} L${x + 14},${y - 26} L${x - 14},${y - 26} Z`} fill={C.ink} />
    <circle cx={x} cy={y - 4} r={8} fill={on > 0.05 ? C.cream : '#334'} opacity={0.4 + 0.6 * on * (0.94 + 0.06 * Math.sin(t * 7))} />
  </g>
);

export type RoomSpec = {light: string; on: number; label?: string};

/** The cutaway house. rooms[0]=Amma's room, rooms[1]=hall, rooms[2]=Arun & Meera's room.
 *  slot children are drawn in house coordinates (floor at y=860). */
export const Cutaway: React.FC<{
  cam: Cam; t: number; rooms: [RoomSpec, RoomSpec, RoomSpec]; tod?: 'night' | 'day' | 'dusk';
  children?: React.ReactNode; front?: React.ReactNode; doorL?: number; doorR?: number; dim?: number;
}> = ({cam, t, rooms, tod = 'night', children, front, doorL = 0, doorR = 0, dim = 0}) => {
  const sky = tod === 'night' ? [C.night0, C.night1] : tod === 'dusk' ? [C.dusk0, C.dusk1] : ['#2b7f8c', '#f2c99a'];
  const X0 = 210, X1 = 1710, Y0 = 330, FL = 860;
  const wx = [X0, 710, 1210, X1];
  return (
    <AbsoluteFill style={{background: sky[0], overflow: 'hidden'}}>
      <Layer cam={cam} depth={0.1}>
        <defs>
          <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={sky[0]} />
            <stop offset="100%" stopColor={sky[1]} />
          </linearGradient>
        </defs>
        <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="url(#skyG)" />
        {tod === 'night' && <Stars t={t} color={C.cream} seed="g4st" n={110} maxY={520} />}
        {tod === 'dusk' && <circle cx={1500} cy={520} r={90} fill={C.orangeHot} opacity={0.75} />}
      </Layer>
      <Layer cam={cam} depth={0.3}>
        {[60, 1830, 1700, 140].map((x, i) => (
          <Palm key={i} x={x} y={900} h={420 + i * 40} lean={i % 2 ? -0.1 : 0.12} fill={tod === 'day' ? '#0c3a40' : '#03121a'} seed={'hp' + i} sway={Math.sin(t * 0.7 + i) * 0.5} />
        ))}
      </Layer>
      <Layer cam={cam} depth={0.6}>
        {/* ground */}
        <rect x={-400} y={FL} width={W + 800} height={500} fill={tod === 'day' ? '#173c3a' : '#020a10'} />
        {/* roof */}
        <path d={`M${X0 - 90},${Y0 + 8} L${(X0 + X1) / 2},${Y0 - 220} L${X1 + 90},${Y0 + 8} Z`} fill={C.roof} />
        <path d={`M${X0 - 90},${Y0 + 8} L${(X0 + X1) / 2},${Y0 - 220} L${X1 + 90},${Y0 + 8}`} fill="none" stroke={C.orange} strokeOpacity={0.25} strokeWidth={4} />
        {Array.from({length: 9}).map((_, i) => (
          <line key={i} x1={X0 - 60 + i * 30} y1={Y0 - i * 0 + 2} x2={(X0 + X1) / 2 - 40 + i * 10} y2={Y0 - 200 + i * 0} stroke="#3d1f15" strokeWidth={2} opacity={0.0} />
        ))}
        {/* rooms */}
        {rooms.map((r, i) => {
          const x0 = wx[i] + 14, x1 = wx[i + 1] - 14;
          const cx = (x0 + x1) / 2;
          return (
            <g key={i}>
              <rect x={x0} y={Y0 + 14} width={x1 - x0} height={FL - Y0 - 14} fill={C.wallDark} />
              <defs>
                <radialGradient id={'rg' + i} cx="50%" cy="10%" r="95%">
                  <stop offset="0%" stopColor={r.light} stopOpacity={0.95 * r.on} />
                  <stop offset="45%" stopColor={r.light} stopOpacity={0.4 * r.on} />
                  <stop offset="100%" stopColor={r.light} stopOpacity={0.04 * r.on} />
                </radialGradient>
              </defs>
              <rect x={x0} y={Y0 + 14} width={x1 - x0} height={FL - Y0 - 14} fill={`url(#rg${i})`} />
              {/* floor strip */}
              <rect x={x0} y={FL - 40} width={x1 - x0} height={40} fill={C.ink} opacity={0.35} />
              <Bulb x={cx} y={Y0 + 96} color={r.light} on={r.on} t={t} />
            </g>
          );
        })}
        {/* walls + door openings (doors swing shut with doorL/doorR) */}
        {wx.map((x, i) => (
          <g key={i}>
            {i === 0 || i === 3 ? (
              <rect x={x - 14} y={Y0} width={28} height={FL - Y0} fill={C.wood} />
            ) : (
              <>
                <rect x={x - 14} y={Y0} width={28} height={300} fill={C.wood} />
                <rect x={x - 6} y={Y0 + 300} width={12} height={FL - Y0 - 300} fill={C.ink} opacity={0.0} />
                {/* door leaf */}
                <rect x={x - 10} y={Y0 + 300} width={20} height={FL - Y0 - 300} fill="#4a2c1c" opacity={(i === 1 ? doorL : doorR)} />
              </>
            )}
          </g>
        ))}
        <rect x={X0 - 30} y={Y0} width={X1 - X0 + 60} height={16} fill={C.wood} />
        <rect x={X0 - 30} y={FL} width={X1 - X0 + 60} height={14} fill={C.wood} />
        {children}
      </Layer>
      <Layer cam={cam} depth={1}>{front}</Layer>
      {dim > 0 && <AbsoluteFill style={{background: C.night0, opacity: dim}} />}
    </AbsoluteFill>
  );
};
export const ROOM_X = [460, 960, 1460];
export const FLOOR = 860;

/** folded complaint note */
export const Note: React.FC<{x: number; y: number; s?: number; color?: string; rot?: number; o?: number}> = ({x, y, s = 1, color = C.cream, rot = 0, o = 1}) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <rect x={-22} y={-15} width={44} height={30} fill={color} stroke={C.ink} strokeWidth={2} />
    <path d="M-22,-15 L0,4 L22,-15" fill="none" stroke={C.ink} strokeWidth={2} />
  </g>
);

/** simple bed, chair, table, stove props in silhouette */
export const Bed: React.FC<{x: number; y: number; w?: number; fill?: string}> = ({x, y, w = 300, fill = C.ink}) => (
  <g fill={fill}>
    <rect x={x - w / 2} y={y - 70} width={w} height={34} rx={6} />
    <rect x={x - w / 2} y={y - 120} width={16} height={120} />
    <rect x={x + w / 2 - 16} y={y - 90} width={16} height={90} />
  </g>
);
export const Table: React.FC<{x: number; y: number; w?: number; fill?: string}> = ({x, y, w = 280, fill = C.ink}) => (
  <g fill={fill}>
    <rect x={x - w / 2} y={y - 92} width={w} height={14} />
    <rect x={x - w / 2 + 16} y={y - 80} width={12} height={80} />
    <rect x={x + w / 2 - 28} y={y - 80} width={12} height={80} />
  </g>
);
export const Chair: React.FC<{x: number; y: number; dir?: 1 | -1; fill?: string}> = ({x, y, dir = 1, fill = C.ink}) => (
  <g fill={fill} transform={`translate(${x},${y}) scale(${dir},1)`}>
    <rect x={-26} y={-58} width={52} height={10} />
    <rect x={-26} y={-58} width={8} height={58} />
    <rect x={18} y={-58} width={8} height={58} />
    <rect x={-26} y={-120} width={8} height={66} />
  </g>
);
/** seated figure: Person standing compressed is ugly, so draw a simple seated silhouette */
export const Seated: React.FC<{x: number; y: number; h: number; dir?: 1 | -1; female?: boolean; fill?: string; rim?: string; head?: number; hand?: number}> = ({
  x, y, h, dir = 1, female = false, fill = C.ink, rim, head = 0, hand = 0,
}) => {
  const s = h / 100;
  const body = (f: string, dx: number) => (
    <g transform={`translate(${x + dx},${y}) scale(${s * dir},${s})`} fill={f}>
      <path d="M-8,-48 Q-9,-74 -4,-80 Q4,-84 8,-78 Q11,-66 9,-48 Z" />
      {female && <path d="M-4,-80 Q-14,-64 -11,-48 L-7,-48 Q-9,-64 -1,-78 Z" />}
      <rect x={-8} y={-52} width={34} height={11} rx={4} />
      <rect x={20} y={-46} width={8} height={46} rx={3} />
      <rect x={-2.5} y={-88} width={5.6} height={9} />
      <ellipse cx={0.5 + head * 2} cy={-93 + head * 2} rx={7} ry={8.2} />
      {female && <circle cx={-7} cy={-91} r={4.6} />}
      <line x1={1} y1={-76} x2={16 + hand * 6} y2={-60 - hand * 14} stroke={f} strokeWidth={5.2} strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      {rim && body(rim, -dir * h * 0.02)}
      {body(fill, 0)}
    </g>
  );
};

export const Pot: React.FC<{x: number; y: number; w?: number; steam?: number; t?: number}> = ({x, y, w = 90, steam = 0, t = 0}) => (
  <g>
    <path d={`M${x - w / 2},${y - w * 0.55} L${x + w / 2},${y - w * 0.55} L${x + w * 0.42},${y} L${x - w * 0.42},${y} Z`} fill="#8e9aa3" />
    <rect x={x - w * 0.56} y={y - w * 0.6} width={w * 1.12} height={8} fill="#b9c3c9" />
    {steam > 0 &&
      [0, 1, 2].map((i) => (
        <path key={i} d={`M${x - 20 + i * 20},${y - w * 0.65} q${10 * Math.sin(t * 2 + i)},-24 0,-48 q${-10 * Math.sin(t * 2 + i)},-24 0,-48`} stroke={C.cream} strokeWidth={4} fill="none" opacity={0.35 * steam} />
      ))}
  </g>
);

// ---------- screen-space text ----------
export const Caption: React.FC<{text: string; p: number; x?: number; y?: number; size?: number; color?: string; center?: boolean; sub?: string; subColor?: string}> = ({
  text, p, x = 960, y = 120, size = 72, color = C.cream, center = true, sub, subColor = C.orange,
}) => (
  <div style={{position: 'absolute', left: center ? x - 900 : x, width: center ? 1800 : 1200, top: y, textAlign: center ? 'center' : 'left', opacity: p, transform: `translateY(${(1 - p) * 14}px)`}}>
    {sub && <div style={{fontFamily: font, fontWeight: 700, fontSize: size * 0.42, color: subColor, marginBottom: 6, textShadow: '0 2px 10px rgba(0,0,0,0.6)'}}>{sub}</div>}
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: size, color, lineHeight: 1.15, textShadow: '0 4px 18px rgba(0,0,0,0.65)'}}>{text}</div>
  </div>
);
export const ExampleTag: React.FC<{p: number}> = ({p}) => (
  <div style={{position: 'absolute', left: 72, top: 60, opacity: p, padding: '8px 20px 4px', border: `2px solid ${C.cream}`, color: C.cream, fontFamily: font, fontWeight: 700, fontSize: 30, background: 'rgba(4,17,26,0.45)'}}>ഒരു ഉദാഹരണം</div>
);
export const ChapterCard: React.FC<{n: string; title: string; p: number}> = ({n, title, p}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: p}}>
    <div style={{fontFamily: font, fontWeight: 700, fontSize: 64, color: C.orange, letterSpacing: 6}}>{n}</div>
    <div style={{fontFamily: heavy, fontWeight: 900, fontSize: 96, color: C.cream, textShadow: '0 6px 24px rgba(0,0,0,0.6)', marginTop: 8}}>{title}</div>
  </AbsoluteFill>
);

/** plain dark stage with a soft teal floor glow (diagram shots) */
export const Stage: React.FC<{cam: Cam; t: number; tint?: string; children?: React.ReactNode; front?: React.ReactNode}> = ({cam, t, tint = C.teal, children, front}) => (
  <AbsoluteFill style={{background: C.night0, overflow: 'hidden'}}>
    <Layer cam={cam} depth={0.15}>
      <defs>
        <radialGradient id="stG" cx="50%" cy="70%" r="70%">
          <stop offset="0%" stopColor={tint} stopOpacity={0.45} />
          <stop offset="100%" stopColor={C.night0} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={W + 600} height={H + 600} fill="url(#stG)" />
      {Array.from({length: 40}).map((_, i) => (
        <circle key={i} cx={random('d' + i) * W} cy={((random('e' + i) * H - t * 8 * (0.5 + random('f' + i))) % H + H) % H} r={1 + random('g' + i) * 2.5} fill={C.cream} opacity={0.12 + 0.15 * random('h' + i)} />
      ))}
    </Layer>
    <Layer cam={cam} depth={0.6}>{children}</Layer>
    <Layer cam={cam} depth={1}>{front}</Layer>
  </AbsoluteFill>
);

export {Nilavilakku, Palm, Person};
