// General 04 shots, part 1: hook, story, chapter 1 (triangle)
import React from 'react';
import {AbsoluteFill, interpolate, random} from 'remotion';
import {camAt, clamp, ease, useShot, W, H} from './kit';
import {KeralaHouse} from './art';
import {
  C, AMMA, MEERA, ARUN, Fig, Glow, Cutaway, ROOM_X, FLOOR, Note, Bed, Table, Chair, Seated, Pot, Caption, ExampleTag, ChapterCard, Stage, p01, out01, Nilavilakku, Palm,
} from './home';

export const kf = (t: number, keys: [number, number][]) => {
  if (keys.length === 1) return keys[0][1];
  return interpolate(t, keys.map((k) => k[0]), keys.map((k) => k[1]), {...clamp, easing: ease});
};
const walkPhase = (t: number, moving: number) => t * 7 * moving;

/** A figure that walks between x positions; walking animation while x changes */
const Walker: React.FC<{t: number; keys: [number, number][]; kind?: 'manPants' | 'manMundu'; h?: number; rim?: string; y?: number}> = ({t, keys, kind = 'manPants', h = 300, rim = ARUN, y = FLOOR - 8}) => {
  const x = kf(t, keys);
  const x2 = kf(t + 0.05, keys);
  const v = Math.abs(x2 - x) / 0.05;
  const moving = Math.min(1, v / 120);
  const dir: 1 | -1 = x2 < x - 0.01 ? -1 : 1;
  return <Fig kind={kind} x={x} y={y} h={h} rim={rim} dir={dir} walk={moving} phase={walkPhase(t, 1)} />;
};

const Names: React.FC<{p: number}> = ({p}) => (
  <>
    <Caption text="അമ്മ" p={p} x={ROOM_X[0]} y={900} size={44} color={AMMA} />
    <Caption text="അരുൺ" p={p} x={ROOM_X[1]} y={900} size={44} color={ARUN} />
    <Caption text="മീര" p={p} x={ROOM_X[2]} y={900} size={44} color={MEERA} />
  </>
);

// 1. h_01..h_04: the question, then Arun pulled each way
export const S01: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 20, 1.04], [at('h_04', 1) + 0.5, 0, 0, 1.12]]);
  const ax = kf(t, [[0, 960], [at('h_02'), 960], [at('h_02') + 1.4, 700], [at('h_03'), 700], [at('h_03') + 1.8, 1220], [at('h_04'), 1220], [at('h_04') + 1.2, 960]]);
  const keys: [number, number][] = [[0, 960], [at('h_02'), 960], [at('h_02') + 1.4, 760], [at('h_03'), 760], [at('h_03') + 1.8, 1160], [at('h_04'), 1160], [at('h_04') + 1.2, 960]];
  const mOn = 1 - 0.75 * p01(t, at('h_02') + 0.4) * out01(t, at('h_03'));
  const aOn = 1 - 0.75 * p01(t, at('h_03') + 0.6) * out01(t, at('h_04'));
  const angry = p01(t, at('h_04') + 0.3);
  void ax;
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: angry > 0 ? interp(AMMA, angry) : AMMA, on: aOn}, {light: ARUN, on: 0.55}, {light: MEERA, on: mOn}]} doorL={angry} doorR={angry}>
        <Bed x={ROOM_X[0] - 60} y={FLOOR - 10} w={260} />
        <Fig kind="womanSaree" x={ROOM_X[0] + 40} y={FLOOR - 8} h={280} rim={AMMA} dir={1} />
        <Fig kind="womanChuridar" x={ROOM_X[2] - 40} y={FLOOR - 8} h={290} rim={MEERA} dir={-1} />
        <Walker t={t} keys={keys} />
      </Cutaway>
      <Caption text="അമ്മയോ? ഭാര്യയോ?" p={p01(t, 0.4) * out01(t, at('h_02') - 0.2)} y={70} size={84} />
      <Caption text="ദേഷ്യം" p={angry * out01(t, at('h_04', 1) + 0.6)} y={70} size={70} color={C.orange} />
    </AbsoluteFill>
  );
};
const interp = (c: string, p: number) => (p > 0.5 ? C.red : c);

// 2. h_05: a street of houses, every window lit
export const S02: React.FC = () => {
  const {t} = useShot();
  const cam = camAt(t, [[0, -60, 0, 1.0], [6, 60, 0, 1.06]]);
  return (
    <AbsoluteFill style={{background: C.night0}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <linearGradient id="s2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.night0} /><stop offset="100%" stopColor={C.night2} /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#s2sky)" />
      </svg>
      <AbsoluteFill style={{transform: `translate(${-cam.x * 0.3}px,0)`}}>
        <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}}>
          {Array.from({length: 7}).map((_, i) => (
            <KeralaHouse key={i} x={-120 + i * 330} y={700 + (i % 2) * 20} w={260} fill="#071a22" light={random('w' + i) > 0.5 ? AMMA : MEERA} lit={0.55 + 0.45 * Math.sin(t * 0.8 + i) ** 2} />
          ))}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${-cam.x}px,0) scale(${cam.z})`}}>
        <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}}>
          <rect x={-300} y={860} width={W + 600} height={300} fill={C.ink} />
          {Array.from({length: 6}).map((_, i) => (
            <KeralaHouse key={i} x={-200 + i * 420} y={900} w={360} fill={C.ink} light={i % 2 ? AMMA : MEERA} lit={1} />
          ))}
          {[100, 900, 1700].map((x, i) => <Palm key={i} x={x} y={960} h={520} lean={0.1 - i * 0.08} fill="#020a10" seed={'s2p' + i} sway={Math.sin(t + i) * 0.4} />)}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** three nodes triangle diagram, reused */
export const Triangle: React.FC<{t: number; womenLine: number; armLines: number; direct?: number; pulse?: number; spark?: number; labels?: number; cx?: number; cy?: number; s?: number}> = ({
  t, womenLine, armLines, direct = 0, pulse = 0, spark = 0, labels = 1, cx = 960, cy = 560, s = 1,
}) => {
  const A = {x: cx - 420 * s, y: cy + 200 * s};
  const M = {x: cx + 420 * s, y: cy + 200 * s};
  const R = {x: cx, y: cy - 260 * s};
  const pls = 0.6 + 0.4 * Math.sin(t * 6);
  const node = (p: {x: number; y: number}, col: string, kind: 'womanSaree' | 'womanChuridar' | 'manPants', label: string, dir: 1 | -1) => (
    <g>
      <Glow x={p.x} y={p.y - 90 * s} r={180 * s} color={col} o={0.55} id={'tg' + label} />
      <Fig kind={kind} x={p.x} y={p.y + 30 * s} h={230 * s} rim={col} dir={dir} />
    </g>
  );
  return (
    <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}}>
      {/* women's direct line */}
      <line x1={A.x + 60} y1={A.y - 80 * s} x2={M.x - 60} y2={M.y - 80 * s} stroke={C.red} strokeWidth={6} strokeDasharray={spark ? '14 12' : undefined} opacity={womenLine} />
      {direct > 0 && <line x1={A.x + 60} y1={A.y - 80 * s} x2={M.x - 60} y2={M.y - 80 * s} stroke={C.cream} strokeWidth={6} opacity={direct} />}
      {/* lines to Arun */}
      <line x1={A.x + 40} y1={A.y - 150 * s} x2={R.x - 30} y2={R.y + 40 * s} stroke={AMMA} strokeWidth={8 + pulse * 6 * pls} opacity={armLines} />
      <line x1={M.x - 40} y1={M.y - 150 * s} x2={R.x + 30} y2={R.y + 40 * s} stroke={MEERA} strokeWidth={8 + pulse * 6 * pls} opacity={armLines} />
      {node(A, AMMA, 'womanSaree', 'a', 1)}
      {node(M, MEERA, 'womanChuridar', 'm', -1)}
      {node(R, ARUN, 'manPants', 'r', 1)}
      <g opacity={labels}>
        <text x={A.x} y={A.y + 90 * s} textAnchor="middle" fontFamily="Manjari" fontWeight={700} fontSize={40} fill={AMMA}>അമ്മ</text>
        <text x={M.x} y={M.y + 90 * s} textAnchor="middle" fontFamily="Manjari" fontWeight={700} fontSize={40} fill={MEERA}>ഭാര്യ</text>
        <text x={R.x + 120 * s} y={R.y - 20 * s} textAnchor="start" fontFamily="Manjari" fontWeight={700} fontSize={40} fill={ARUN}>മകൻ</text>
      </g>
    </svg>
  );
};

// 3. h_06..h_07: the fight looks like two women, but it isn't
export const S03: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [12, 0, -20, 1.06]]);
  const wl = 1 - p01(t, at('h_07', 0.5), 0.8);
  const arms = p01(t, at('h_07', 0.6), 0.8);
  return (
    <Stage cam={cam} t={t} tint={C.night2}>
      <Triangle t={t} womenLine={wl} armLines={arms} spark={1} labels={p01(t, 0.3)} />
      <></>
    </Stage>
  );
};
export const S03b: React.FC = () => {
  const {t, at} = useShot();
  return (
    <AbsoluteFill>
      <S03 />
      <Caption text="രണ്ട് സ്ത്രീകൾ തമ്മിലല്ല" p={p01(t, at('h_07', 0.4))} y={64} size={70} />
    </AbsoluteFill>
  );
};

// 4. h_08: zoom to Arun in the middle
export const S04: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.05], [at('h_08', 1), 0, 40, 1.55]]);
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.5}, {light: ARUN, on: 1}, {light: MEERA, on: 0.5}]}>
        <Fig kind="womanSaree" x={ROOM_X[0]} y={FLOOR - 8} h={280} rim={AMMA} dir={1} />
        <Fig kind="womanChuridar" x={ROOM_X[2]} y={FLOOR - 8} h={290} rim={MEERA} dir={-1} />
        <Fig kind="manPants" x={960} y={FLOOR - 8} h={300} rim={ARUN} dir={Math.sin(t * 0.9) > 0 ? 1 : -1} />
      </Cutaway>
      <Caption text="നടുക്ക് പെട്ടുപോയ ആൾ എന്ത് ചെയ്യണം?" p={p01(t, at('h_08', 0.35))} y={80} size={64} />
    </AbsoluteFill>
  );
};

// 5. s_01..s_02: meet the family (day)
export const S05: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, -30, 1.0], [10, 0, 0, 1.04]]);
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} tod="day" rooms={[{light: AMMA, on: 0.7}, {light: ARUN, on: 0.6}, {light: MEERA, on: 0.7}]}>
        <Bed x={ROOM_X[0] - 70} y={FLOOR - 10} w={240} />
        <Fig kind="womanSaree" x={ROOM_X[0] + 50} y={FLOOR - 8} h={280} rim={AMMA} dir={1} />
        <Table x={ROOM_X[1]} y={FLOOR - 10} w={260} />
        <Fig kind="manPants" x={ROOM_X[1] + 120} y={FLOOR - 8} h={300} rim={ARUN} dir={-1} />
        <Fig kind="womanChuridar" x={ROOM_X[2] - 40} y={FLOOR - 8} h={290} rim={MEERA} dir={-1} />
      </Cutaway>
      <ExampleTag p={p01(t, 0.2) * out01(t, at('s_02', 1) + 1)} />
      <Names p={p01(t, at('s_02', 0.15))} />
    </AbsoluteFill>
  );
};

// 6. s_03: twenty years, mother and son under one lamp (boy grows)
export const S06: React.FC = () => {
  const {t, at} = useShot();
  const d = Math.max(3, at('s_03', 1) + 0.3);
  const g = p01(t, 0.6, d - 0.6);
  const cam = camAt(t, [[0, 0, 0, 1.12], [d + 1, 0, 0, 1.0]]);
  const yrs = Math.round(g * 20);
  return (
    <Stage cam={cam} t={t} tint={C.orange}>
      <Glow x={960} y={360} r={520} color={AMMA} o={0.8} id="s6g" />
      <Nilavilakku x={960} y={840} h={160} fill="#2a160c" flame={C.orangeHot} t={t} />
      <Fig kind="womanSaree" x={720} y={860} h={300 + g * 6} rim={AMMA} dir={1} />
      {g < 0.5 ? (
        <Fig kind="child" x={1180} y={860} h={300 + g * 200} rim={ARUN} dir={-1} />
      ) : (
        <Fig kind="manPants" x={1180} y={860} h={200 + g * 120} rim={ARUN} dir={-1} />
      )}
      <></>
    </Stage>
  );
};
export const S06b: React.FC = () => {
  const {t, at} = useShot();
  const d = Math.max(3, at('s_03', 1) + 0.3);
  const yrs = Math.round(p01(t, 0.6, d - 0.6) * 20);
  return (
    <AbsoluteFill>
      <S06 />
      <Caption text={`${yrs} വർഷം`} p={p01(t, 0.4)} y={90} size={90} color={C.orangeHot} />
    </AbsoluteFill>
  );
};

// 7. s_04..s_05: kitchen morning, the salt and the look
export const S07: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, -40, 0, 1.06], [at('s_05'), 0, 0, 1.1], [at('s_05', 1) + 1, 80, 0, 1.22]]);
  const look = p01(t, at('s_05', 0.45), 0.4);
  return (
    <AbsoluteFill style={{background: '#1a2a2c'}}>
      <AbsoluteFill style={{transform: `translate(${-cam.x * 0.3}px,${-cam.y * 0.3}px) scale(${1 + (cam.z - 1) * 0.3})`}}>
        <svg width={W} height={H}>
          <defs>
            <linearGradient id="kw" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#2b5a5a" /><stop offset="100%" stopColor="#a86a3c" /></linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#kw)" />
          {/* window with morning light */}
          <rect x={1260} y={180} width={380} height={300} fill={C.orangeHot} opacity={0.85} />
          <line x1={1450} y1={180} x2={1450} y2={480} stroke={C.ink} strokeWidth={10} />
          <path d="M1260,480 L1640,480 L1900,1080 L1000,1080 Z" fill={C.orangeHot} opacity={0.12} />
          {/* shelves */}
          {[0, 1].map((r) => (
            <g key={r}>
              <rect x={160} y={260 + r * 140} width={600} height={10} fill={C.ink} />
              {Array.from({length: 7}).map((_, i) => <rect key={i} x={180 + i * 82} y={196 + r * 140} width={44} height={64} rx={8} fill={i % 2 ? '#c27c43' : '#2f6c66'} opacity={0.9} />)}
            </g>
          ))}
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${-cam.x * 0.7}px,${-cam.y * 0.7}px) scale(${1 + (cam.z - 1) * 0.7})`}}>
        <svg width={W} height={H}>
          {/* counter */}
          <rect x={0} y={760} width={W} height={330} fill="#0b1518" />
          <rect x={0} y={750} width={W} height={20} fill="#3b4b4f" />
          {/* stove */}
          <rect x={700} y={724} width={260} height={30} fill="#222" />
          <Glow x={830} y={724} r={90} color="#4fb4ff" o={0.5} id="flame" />
          <Pot x={830} y={724} w={150} steam={1} t={t} />
          <Fig kind="womanSaree" x={600} y={1000} h={420} rim={AMMA} rimSide={-1} dir={1} />
          <Fig kind="womanChuridar" x={1330} y={1000} h={430} rim={MEERA} dir={-1} />
          {/* the look */}
          <line x1={640} y1={600} x2={1270} y2={600} stroke={C.orange} strokeWidth={3} strokeDasharray="10 14" opacity={look * out01(t, at('s_05', 1) + 0.8)} />
        </svg>
      </AbsoluteFill>
      <Caption text="ഉപ്പ് കൂടിപ്പോയി" p={p01(t, at('s_04', 0.55)) * out01(t, at('s_05') - 0.1)} y={90} size={60} />
    </AbsoluteFill>
  );
};

// 8. s_06..s_07: evening, Arun comes home, two calls
export const S08: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.02], [at('s_07', 1), 0, 10, 1.08]]);
  const keys: [number, number][] = [[0, 1800], [0.5, 1800], [at('s_06', 0.35), 1300], [at('s_06', 0.5), 700], [at('s_06', 0.8), 700], [at('s_06', 1) + 0.6, 1230]];
  const nA = p01(t, at('s_07', 0.1));
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} tod="dusk" rooms={[{light: AMMA, on: 0.9}, {light: ARUN, on: 0.5}, {light: MEERA, on: 0.9}]}>
        <Seated x={ROOM_X[0] - 80} y={FLOOR - 8} h={260} rim={AMMA} female dir={1} />
        <Bed x={ROOM_X[0] - 80} y={FLOOR - 10} w={240} />
        <Seated x={ROOM_X[2] + 90} y={FLOOR - 8} h={260} rim={MEERA} female dir={-1} />
        <Walker t={t} keys={keys} />
        <Note x={ROOM_X[0] - 40} y={560} s={1.6 * nA} color={AMMA} rot={-8} />
        <Note x={ROOM_X[2] + 40} y={560} s={1.6 * p01(t, at('s_07', 0.4))} color={MEERA} rot={8} />
      </Cutaway>
      <Caption text="ഒരേ സംഭവം. രണ്ട് കഥകൾ." p={p01(t, at('s_07', 0.2))} y={80} size={64} />
    </AbsoluteFill>
  );
};

// 9. s_08..s_10: Arun soothes each, one by one
export const S09: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, -380, 0, 1.45], [at('s_09') - 0.4, -380, 0, 1.45], [at('s_09') + 0.6, 380, 0, 1.45], [at('s_10'), 380, 0, 1.45], [at('s_10') + 1.2, 0, 0, 1.05]]);
  const ax = kf(t, [[0, 640], [at('s_09') - 0.6, 640], [at('s_09') + 0.6, 1280]]);
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.85}, {light: ARUN, on: 0.4}, {light: MEERA, on: 0.85}]}>
        <Bed x={ROOM_X[0] - 80} y={FLOOR - 10} w={240} />
        <Seated x={ROOM_X[0] - 80} y={FLOOR - 8} h={260} rim={AMMA} female dir={1} />
        <Seated x={ROOM_X[2] + 90} y={FLOOR - 8} h={260} rim={MEERA} female dir={-1} />
        <Walker t={t} keys={[[0, 640], [at('s_09') - 0.6, 640], [at('s_09') + 0.6, 1280]]} />
      </Cutaway>
      <Caption text="അവൾ അങ്ങനെ ഉദ്ദേശിച്ചിട്ടുണ്ടാവില്ല" p={p01(t, at('s_08', 0.3)) * out01(t, at('s_09') - 0.3)} y={80} size={56} sub="അമ്മയോട്" subColor={AMMA} />
      <Caption text="അമ്മ പഴയ ആളല്ലേ, വിട്ടേക്ക്" p={p01(t, at('s_09', 0.3)) * out01(t, at('s_10') - 0.1)} y={80} size={56} sub="മീരയോട്" subColor={MEERA} />
      {void ax}
    </AbsoluteFill>
  );
};

// 10. s_11: night, lights go off one by one; three alone
export const S10: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('s_11', 1) + 1, 0, -10, 0.94]]);
  const a = out01(t, at('s_11', 0.3), 0.5), m = out01(t, at('s_11', 0.5), 0.5), r = out01(t, at('s_11', 0.7), 0.5);
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.15 + 0.6 * a}, {light: ARUN, on: 0.1 + 0.5 * r}, {light: MEERA, on: 0.15 + 0.6 * m}]}>
        <Bed x={ROOM_X[0]} y={FLOOR - 10} w={300} />
        <Seated x={ROOM_X[0] - 60} y={FLOOR - 8} h={250} rim={AMMA} female head={1} />
        <Bed x={ROOM_X[2]} y={FLOOR - 10} w={300} />
        <Seated x={ROOM_X[2] + 70} y={FLOOR - 8} h={250} rim={MEERA} female head={1} dir={-1} />
        <Chair x={ROOM_X[1]} y={FLOOR - 8} />
        <Seated x={ROOM_X[1] + 4} y={FLOOR - 8} h={270} rim={ARUN} head={1} />
      </Cutaway>
      <Caption text="മൂന്നുപേരും ഒറ്റയ്ക്ക്" p={p01(t, at('s_11', 0.75))} y={80} size={64} />
    </AbsoluteFill>
  );
};

// chapter card shot factory
export const chapter = (id: string, n: string, title: string, bg: 'stage' | 'house' = 'stage'): React.FC => () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [6, 0, 0, 1.05]]);
  const p = p01(t, 0.15, 0.6) * out01(t, Math.max(2.6, at(id, 1) + 0.4), 0.5);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={bg === 'stage' ? C.night2 : C.orange}>
        <Glow x={960} y={760} r={260} color={C.orange} o={0.6} id={'chg' + n} />
        <Nilavilakku x={960} y={900} h={140} fill="#2a160c" flame={C.orangeHot} t={t} />
      </Stage>
      <ChapterCard n={n} title={title} p={p} />
    </AbsoluteFill>
  );
};

// 11. k_02..k_04: the triangle
export const S11: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [14, 0, -20, 1.06]]);
  const draw = p01(t, at('k_02', 0.5));
  const wl = draw * (1 - p01(t, at('k_04', 0.1), 0.6));
  const arms = p01(t, at('k_03', 0.7)) || 0;
  const pulse = p01(t, at('k_04', 0.5));
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.night2}>
        <Triangle t={t} womenLine={wl} armLines={Math.max(arms, pulse)} pulse={pulse} />
      </Stage>
      <Caption text="ട്രയാംഗുലേഷൻ" sub="ത്രികോണം" p={p01(t, at('k_02', 0.3)) * out01(t, at('k_03') + 1.5)} y={70} size={70} />
    </AbsoluteFill>
  );
};

// 12. k_05..k_07: the postman in the hallway
export const S12: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 40, 1.25], [at('k_07', 1) + 1, 0, 30, 1.32]]);
  const period = 3.2;
  const ph = (t % period) / period; // 0..1
  const toRight = ph < 0.5;
  const q = toRight ? ph * 2 : (ph - 0.5) * 2;
  const x = toRight ? 560 + 800 * ease(q) : 1360 - 800 * ease(q);
  const fade = p01(t, at('k_06'), 0.6);
  const noteCol = toRight ? AMMA : MEERA;
  const noteS = 1 - 0.45 * fade * q;
  const loop = p01(t, at('k_07', 0.4));
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.8}, {light: ARUN, on: 0.7}, {light: MEERA, on: 0.8}]}>
        <Seated x={ROOM_X[0] - 100} y={FLOOR - 8} h={250} rim={AMMA} female />
        <Seated x={ROOM_X[2] + 100} y={FLOOR - 8} h={250} rim={MEERA} female dir={-1} />
        <Fig kind="manPants" x={x} y={FLOOR - 8} h={300} rim={ARUN} dir={toRight ? 1 : -1} walk={1} phase={t * 8} />
        <Note x={x + (toRight ? 30 : -30)} y={FLOOR - 190} s={noteS * 1.2} color={noteCol} rot={Math.sin(t * 8) * 6} />
        {loop > 0 && (
          <g opacity={loop}>
            <ellipse cx={960} cy={FLOOR - 160} rx={480} ry={70} fill="none" stroke={C.orangeHot} strokeWidth={5} strokeDasharray="22 18" strokeDashoffset={-t * 60} />
          </g>
        )}
      </Cutaway>
      <Caption text="പോസ്റ്റ്മാൻ" p={p01(t, at('k_05', 0.2)) * out01(t, at('k_06') - 0.2)} y={80} size={72} />
      <Caption text="പ്രശ്നം തീരുന്നില്ല, കറങ്ങുന്നു" p={loop} y={80} size={60} />
    </AbsoluteFill>
  );
};

// 13. k_08..k_09: why so anxious? Amma's world shrinking
export const S13: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [10, 0, 0, 1.08]]);
  const shrink = p01(t, at('k_09', 0.5), 1.6);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.orange}>
        <Glow x={820} y={560} r={560 - 300 * shrink} color={AMMA} o={0.85} id="s13" />
        <Fig kind="womanSaree" x={700} y={880} h={340} rim={AMMA} dir={1} />
        <Fig kind="manPants" x={980 + 360 * shrink} y={880} h={360} rim={ARUN} dir={1} walk={shrink > 0.02 && shrink < 0.98 ? 1 : 0} phase={t * 7} />
      </Stage>
      <Caption text="എന്തുകൊണ്ട്?" p={p01(t, at('k_08', 0.3)) * out01(t, at('k_09') - 0.1)} y={90} size={90} />
      <Caption text="20 വർഷം, ജീവിതത്തിന്റെ നടുവിൽ" p={p01(t, at('k_09', 0.1))} y={90} size={56} color={C.orangeHot} />
    </AbsoluteFill>
  );
};

// 14. k_10: Meera, far from home, one lifeline
export const S14: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 40, 0, 1.0], [8, -40, 0, 1.06]]);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.teal}>
        <KeralaHouse x={1480} y={520} w={200} fill="#0a2a2e" light={MEERA} lit={0.8} />
        <path d="M1500,540 Q1200,700 760,860" stroke={MEERA} strokeOpacity={0.25} strokeWidth={3} fill="none" strokeDasharray="6 10" />
        <Fig kind="womanChuridar" x={780} y={880} h={340} rim={MEERA} dir={1} />
        <rect x={830} y={800} width={60} height={80} rx={6} fill={C.ink} />
        <Fig kind="manPants" x={480} y={880} h={360} rim={ARUN} dir={1} opacity={p01(t, at('k_10', 0.6))} />
        <line x1={540} y1={760} x2={760} y2={760} stroke={MEERA} strokeWidth={4} opacity={p01(t, at('k_10', 0.7))} />
      </Stage>
      <Caption text="ആകെയുള്ള ആശ്രയം" p={p01(t, at('k_10', 0.6))} y={90} size={64} color={MEERA} />
    </AbsoluteFill>
  );
};

// 15. k_11..k_12: two threads, same fear
export const S15: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('k_12', 1) + 1, 0, -10, 1.1]]);
  const pull = 0.5 + 0.5 * Math.sin(t * 2.2);
  const relax = p01(t, at('k_12', 0.5));
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.night2}>
        <Glow x={960} y={500} r={300} color={ARUN} o={0.4 + 0.4 * relax} id="s15" />
        <Fig kind="womanSaree" x={420} y={880} h={340} rim={AMMA} dir={1} />
        <Fig kind="womanChuridar" x={1500} y={880} h={340} rim={MEERA} dir={-1} />
        <Fig kind="manPants" x={960 + (pull - 0.5) * 30 * (1 - relax)} y={880} h={360} rim={ARUN} dir={1} />
        <path d={`M455,${640} Q700,${700 + pull * 30} 945,640`} stroke={AMMA} strokeWidth={5} fill="none" />
        <path d={`M1465,${640} Q1220,${700 + (1 - pull) * 30} 975,640`} stroke={MEERA} strokeWidth={5} fill="none" />
      </Stage>
      <Caption text="എനിക്ക് ഇവനെ നഷ്ടപ്പെടുമോ?" p={p01(t, at('k_11', 0.45)) * out01(t, at('k_12') - 0.1)} y={90} size={70} />
      <Caption text="വഴക്ക് സ്ഥാനത്തെക്കുറിച്ചാണ്" p={p01(t, at('k_12', 0.55))} y={90} size={64} color={C.orangeHot} />
    </AbsoluteFill>
  );
};
