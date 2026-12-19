// General 04 shots, part 2: history + research, two wrong ways, what works, return, close
import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {camAt, ease, useShot, W, H} from './kit';
import {KeralaHouse} from './art';
import {C, AMMA, MEERA, ARUN, Fig, Glow, Cutaway, ROOM_X, FLOOR, Note, Bed, Table, Chair, Seated, Pot, Caption, Stage, p01, out01, Palm, Nilavilakku} from './home';
import {kf, Triangle} from './shots1';

// 16. r_01..r_03: old tharavad at dusk; woman stays home; puthiyappla walks in
const Tharavad: React.FC<{x: number; y: number; w: number; lit: number}> = ({x, y, w, lit}) => (
  <g>
    {/* nalukettu-style long house with two roof tiers */}
    <rect x={x} y={y - w * 0.22} width={w} height={w * 0.22} fill={C.ink} />
    <path d={`M${x - 60},${y - w * 0.2} L${x + w * 0.2},${y - w * 0.42} L${x + w * 0.8},${y - w * 0.42} L${x + w + 60},${y - w * 0.2} Z`} fill={C.ink} />
    <path d={`M${x + w * 0.25},${y - w * 0.42} L${x + w * 0.38},${y - w * 0.54} L${x + w * 0.62},${y - w * 0.54} L${x + w * 0.75},${y - w * 0.42} Z`} fill={C.ink} />
    {[0.1, 0.3, 0.5, 0.7, 0.9].map((p, i) => <rect key={i} x={x + w * p - 22} y={y - w * 0.16} width={44} height={w * 0.1} fill={C.orangeHot} opacity={0.75 * lit} />)}
  </g>
);
export const S16: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, -80, 0, 1.0], [at('r_03', 1) + 1, 80, 0, 1.08]]);
  const walkIn = p01(t, at('r_03', 0.1), Math.max(1, at('r_03', 1) - at('r_03', 0.1)));
  const gx = 1900 - 620 * walkIn;
  return (
    <AbsoluteFill style={{background: C.dusk0}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="dsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.dusk0} /><stop offset="70%" stopColor={C.dusk1} /><stop offset="100%" stopColor={C.dusk2} /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#dsk)" />
        <circle cx={1500 - cam.x * 0.1} cy={600} r={110} fill={C.orangeHot} opacity={0.8} />
      </svg>
      <AbsoluteFill style={{transform: `translate(${-cam.x * 0.6}px,0) scale(${cam.z})`}}>
        <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}}>
          <rect x={-300} y={860} width={W + 600} height={300} fill="#03090c" />
          <Tharavad x={360} y={870} w={900} lit={1} />
          {[150, 1500, 1750].map((x, i) => <Palm key={i} x={x} y={900} h={560 - i * 40} lean={0.08 - i * 0.06} fill="#03090c" seed={'thp' + i} sway={Math.sin(t + i) * 0.4} />)}
          <Fig kind="womanSaree" x={820} y={872} h={190} rim={C.orangeHot} dir={1} />
          <Fig kind="manMundu" x={gx} y={872} h={200} rim={C.orangeHot} dir={-1} walk={walkIn > 0.01 && walkIn < 0.99 ? 1 : 0} phase={t * 7} opacity={p01(t, at('r_03'), 0.4)} />
        </svg>
      </AbsoluteFill>
      <Caption text="മരുമക്കത്തായം" sub="പഴയ കേരളം" p={p01(t, at('r_02', 0.2)) * out01(t, at('r_03') - 0.1)} y={80} size={72} subColor={C.cream} />
      <Caption text="പുതിയാപ്ല ഭാര്യവീട്ടിലേക്ക്" sub="മലബാർ" p={p01(t, at('r_03', 0.25))} y={80} size={64} subColor={C.cream} />
    </AbsoluteFill>
  );
};

// 17. r_04..r_05: the bride walks into someone else's world
export const S17: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('r_05', 1) + 1, 0, 0, 1.12]]);
  const w = p01(t, 0.3, Math.max(1.5, at('r_04', 1) - 0.3));
  const items = ['മറ്റൊരാളുടെ അടുക്കള', 'മറ്റൊരാളുടെ ശീലങ്ങൾ', 'മറ്റൊരാളുടെ ലോകം'];
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} tod="day" rooms={[{light: AMMA, on: 0.9}, {light: AMMA, on: 0.9}, {light: AMMA, on: 0.9}]}>
        <Table x={ROOM_X[1]} y={FLOOR - 10} />
        <Bed x={ROOM_X[0]} y={FLOOR - 10} />
        <Fig kind="womanSaree" x={ROOM_X[0] + 120} y={FLOOR - 8} h={280} rim={AMMA} dir={1} />
        <Fig kind="womanChuridar" x={1900 - 540 * w} y={FLOOR - 8} h={290} rim={MEERA} dir={-1} walk={w > 0.01 && w < 0.99 ? 1 : 0} phase={t * 7} />
        <rect x={1900 - 540 * w + 30} y={FLOOR - 80} width={50} height={70} rx={6} fill={C.ink} />
      </Cutaway>
      {items.map((s, i) => (
        <Caption key={i} text={s} p={p01(t, at('r_05', 0.05 + i * 0.3))} y={60 + i * 82} size={52} color={i === 2 ? C.orangeHot : C.cream} />
      ))}
    </AbsoluteFill>
  );
};

// 18. r_06..r_08: a study in Britain: rows of wives vs husbands
export const S18: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.02], [at('r_08', 1) + 1, 0, 0, 1.0]]);
  const wl = p01(t, at('r_07', 0.6), 1.0);
  const hl = p01(t, at('r_08', 0.3), 0.8);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.night2}>
        {Array.from({length: 10}).map((_, i) => {
          const on = i < 6 ? wl : 0;
          return (
            <g key={'w' + i}>
              {on > 0 && <Glow x={330 + i * 140} y={380} r={80} color={C.red} o={on} id={'wg' + i} />}
              <Fig kind="womanChuridar" x={330 + i * 140} y={470} h={190} rim={on > 0.5 ? C.red : MEERA} dir={1} />
            </g>
          );
        })}
        {Array.from({length: 10}).map((_, i) => {
          const on = i < 1 ? hl : 0;
          return (
            <g key={'h' + i}>
              {on > 0 && <Glow x={330 + i * 140} y={790} r={80} color={C.red} o={on} id={'hg' + i} />}
              <Fig kind="manPants" x={330 + i * 140} y={890} h={200} rim={on > 0.5 ? C.red : ARUN} dir={1} opacity={p01(t, at('r_08'), 0.5)} />
            </g>
          );
        })}
      </Stage>
      <Caption text="ഭാര്യമാർ: പകുതിയിലേറെ" p={p01(t, at('r_07', 0.6))} x={120} y={150} center={false} size={46} color={C.cream} />
      <Caption text="ഭർത്താക്കന്മാർ: വളരെ കുറവ്" p={p01(t, at('r_08', 0.3))} x={120} y={560} center={false} size={46} color={C.cream} />
      <Caption text="ബ്രിട്ടനിലെ ഒരു പഠനം" p={p01(t, at('r_06', 0.4)) * out01(t, at('r_07', 0.55))} y={60} size={48} color={C.orangeHot} />
    </AbsoluteFill>
  );
};

// 19. r_09..r_12: 26 years, closeness works differently
export const S19: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('r_12', 1) + 1, 0, 0, 1.06]]);
  const yr = Math.round(p01(t, at('r_09', 0.2), 2.2) * 26);
  const a = p01(t, at('r_10') - 0.3);
  const b = p01(t, at('r_11', 0.2));
  const showYears = out01(t, at('r_10') - 0.5);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.teal}>
        <g opacity={showYears}>
          <line x1={260} y1={700} x2={260 + 1400 * (yr / 26)} y2={700} stroke={C.cream} strokeWidth={6} />
          <Fig kind="manPants" x={260 + 1400 * (yr / 26) - 30} y={690} h={180} rim={ARUN} walk={yr < 26 ? 1 : 0} phase={t * 7} />
          <Fig kind="womanChuridar" x={260 + 1400 * (yr / 26) + 10} y={690} h={170} rim={MEERA} walk={yr < 26 ? 1 : 0} phase={t * 7 + 1} />
        </g>
        {/* panel A: husband with wife's parents */}
        <g opacity={a}>
          <rect x={160} y={300} width={760} height={560} rx={24} fill={C.night1} opacity={0.6} />
          <Fig kind="manPants" x={330} y={800} h={260} rim={ARUN} dir={1} />
          <Fig kind="manMundu" x={560} y={800} h={240} rim={MEERA} dir={-1} />
          <Fig kind="womanSaree" x={680} y={800} h={230} rim={MEERA} dir={-1} />
          <path d="M800,420 L800,560 M770,530 L800,560 L830,530" stroke={C.tealLight} strokeWidth={10} fill="none" />
        </g>
        <g opacity={b}>
          <rect x={1000} y={300} width={760} height={560} rx={24} fill={C.night1} opacity={0.6} />
          <Fig kind="womanChuridar" x={1170} y={800} h={250} rim={MEERA} dir={1} />
          <Fig kind="womanSaree" x={1420} y={800} h={240} rim={AMMA} dir={-1} />
          <Fig kind="manMundu" x={1560} y={800} h={250} rim={AMMA} dir={-1} />
          <path d="M1680,560 L1680,420 M1650,450 L1680,420 L1710,450" stroke={C.red} strokeWidth={10} fill="none" />
        </g>
      </Stage>
      <Caption text={`${yr} വർഷം`} sub="അമേരിക്കയിലെ ഒരു പഠനം" p={p01(t, at('r_09', 0.15)) * showYears} y={180} size={90} color={C.orangeHot} subColor={C.cream} />
      <Caption text="ഭർത്താവ് + ഭാര്യവീട്ടുകാർ" p={a} x={540} y={320} size={40} />
      <Caption text="ഭാര്യ + ഭർത്താവിന്റെ വീട്ടുകാർ" p={b} x={1380} y={320} size={40} />
      <Caption text="പിരിയാൻ സാധ്യത" p={a} x={540} y={880} size={36} color={C.tealLight} />
      <Caption text="പിരിയാൻ സാധ്യത" p={b} x={1380} y={880} size={36} color={C.red} />
      <Caption text="അടുപ്പം കൂടുമ്പോൾ ഇടപെടലും കൂടും" p={p01(t, at('r_12', 0.1))} y={150} size={52} color={C.orangeHot} />
    </AbsoluteFill>
  );
};

// 20. r_13: boundaries drawn as a soft line in the house
export const S20: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.08], [at('r_13', 1) + 1, 0, 0, 1.0]]);
  const d = p01(t, at('r_13', 0.45), 1.0);
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.85}, {light: ARUN, on: 0.6}, {light: MEERA, on: 0.85}]}>
        <Fig kind="womanSaree" x={ROOM_X[0]} y={FLOOR - 8} h={280} rim={AMMA} />
        <Fig kind="manPants" x={ROOM_X[1]} y={FLOOR - 8} h={300} rim={ARUN} />
        <Fig kind="womanChuridar" x={ROOM_X[2]} y={FLOOR - 8} h={290} rim={MEERA} dir={-1} />
        {[710, 1210].map((x, i) => (
          <line key={i} x1={x} y1={FLOOR} x2={x} y2={FLOOR - 560 * d} stroke={C.orangeHot} strokeWidth={6} strokeDasharray="18 14" opacity={0.9} />
        ))}
      </Cutaway>
      <Caption text="അതിരുകൾ" sub="ബൗണ്ടറികൾ" p={p01(t, at('r_13', 0.5))} y={70} size={84} />
    </AbsoluteFill>
  );
};

// 21. w_02..w_05: wrong way 1, pleasing everyone (enmeshment)
export const S21: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.05], [at('w_05', 1) + 1, 0, 0, 1.12]]);
  const speed = 1 + 1.5 * p01(t, at('w_03'), 2);
  const ph = (t * 0.45 * speed) % 1;
  const toR = ph < 0.5;
  const q = toR ? ph * 2 : (ph - 0.5) * 2;
  const x = toR ? 620 + 680 * ease(q) : 1300 - 680 * ease(q);
  const turn = p01(t, at('w_05', 0.6));
  const rim = toR ? AMMA : MEERA;
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.9 - 0.4 * turn}, {light: ARUN, on: 0.5}, {light: MEERA, on: 0.9 - 0.4 * turn}]}>
        <Fig kind="womanSaree" x={ROOM_X[0] - 60} y={FLOOR - 8} h={280} rim={AMMA} dir={turn > 0.5 ? -1 : 1} />
        <Fig kind="womanChuridar" x={ROOM_X[2] + 60} y={FLOOR - 8} h={290} rim={MEERA} dir={turn > 0.5 ? 1 : -1} />
        <Fig kind="manPants" x={x} y={FLOOR - 8} h={300} rim={rim} dir={toR ? 1 : -1} walk={1} phase={t * 8 * speed} />
      </Cutaway>
      <Caption text="എല്ലാവരെയും സന്തോഷിപ്പിക്കുക" sub="തെറ്റായ വഴി 1" p={p01(t, at('w_02', 0.2)) * out01(t, at('w_04') - 0.2)} y={70} size={62} subColor={C.red} />
      <Caption text="എൻമെഷ്മെന്റ്" sub="വികാരങ്ങൾ കൂടിക്കുഴയുന്നു" p={p01(t, at('w_04', 0.15)) * out01(t, at('w_05') - 0.1)} y={70} size={80} subColor={C.cream} />
      <Caption text="ആർക്കും വിശ്വാസമില്ലാതാകും" p={p01(t, at('w_05', 0.6))} y={70} size={60} color={C.orange} />
    </AbsoluteFill>
  );
};

// 22. w_06..w_08: wrong way 2, stepping out (detachment)
export const S22: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('w_08', 1) + 1, 0, 10, 1.08]]);
  const leave = p01(t, at('w_06', 0.2), 1.6);
  const x = 960 + 600 * leave;
  const door = p01(t, at('w_06', 0.75), 0.4);
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.75 - 0.4 * p01(t, at('w_08'))}, {light: ARUN, on: 0.3}, {light: MEERA, on: 0.7 - 0.4 * p01(t, at('w_07', 0.5))}]} doorR={door}>
        <Fig kind="womanSaree" x={ROOM_X[0]} y={FLOOR - 8} h={280} rim={AMMA} />
        <Fig kind="womanChuridar" x={ROOM_X[1] + 60} y={FLOOR - 8} h={290} rim={MEERA} dir={1} />
        {leave < 0.98 ? (
          <Fig kind="manPants" x={x} y={FLOOR - 8} h={300} rim={ARUN} dir={1} walk={leave > 0.01 ? 1 : 0} phase={t * 7} />
        ) : (
          <>
            <Chair x={1560} y={FLOOR - 8} />
            <Seated x={1564} y={FLOOR - 8} h={270} rim={ARUN} head={1} hand={1} />
            <Glow x={1600} y={FLOOR - 160} r={70} color="#9fd8ff" o={0.9} id="ph22" />
          </>
        )}
      </Cutaway>
      <Caption text="മാറിനിൽക്കുക" sub="തെറ്റായ വഴി 2" p={p01(t, at('w_06', 0.1)) * out01(t, at('w_07') - 0.1)} y={70} size={70} subColor={C.red} />
      <Caption text="ഭാര്യയ്ക്ക്: ഉപേക്ഷിക്കൽ" p={p01(t, at('w_07', 0.5))} y={60} size={50} color={MEERA} />
      <Caption text="അമ്മയ്ക്ക്: മകൻ അകന്നു" p={p01(t, at('w_08', 0.2))} y={130} size={50} color={AMMA} />
    </AbsoluteFill>
  );
};

// 23. w_09: split verdict
export const S23: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [5, 0, 0, 1.04]]);
  const a = p01(t, at('w_09', 0.05)), b = p01(t, at('w_09', 0.5));
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.night2}>
        <line x1={960} y1={200} x2={960} y2={900} stroke={C.cream} strokeOpacity={0.3} strokeWidth={3} />
        <g opacity={a}>
          <Fig kind="manPants" x={520} y={860} h={320} rim={AMMA} walk={1} phase={t * 12} />
          <Fig kind="manPants" x={600} y={860} h={320} rim={MEERA} walk={1} phase={t * 12 + 2} opacity={0.5} />
        </g>
        <g opacity={b}>
          <Fig kind="manPants" x={1400} y={860} h={320} rim={ARUN} />
          <rect x={1280} y={480} width={14} height={400} fill="#4a2c1c" />
        </g>
      </Stage>
      <Caption text="അതിരില്ല" p={a} x={540} y={160} size={72} color={C.orange} />
      <Caption text="സ്നേഹം കാണുന്നില്ല" p={b} x={1400} y={160} size={64} color={MEERA} />
    </AbsoluteFill>
  );
};

// 24. f_02..f_03: love + boundary together
export const S24: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [8, 0, 0, 1.06]]);
  const m = p01(t, at('f_02', 0.55), 1.2);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.teal}>
        <circle cx={960 - 200 * (1 - m) - 80} cy={540} r={230} fill={C.orange} opacity={0.35} />
        <circle cx={960 + 200 * (1 - m) + 80} cy={540} r={230} fill={C.teal} opacity={0.35} />
        <circle cx={960 - 200 * (1 - m) - 80} cy={540} r={230} fill="none" stroke={C.orange} strokeWidth={6} />
        <circle cx={960 + 200 * (1 - m) + 80} cy={540} r={230} fill="none" stroke={C.tealLight} strokeWidth={6} />
        <text x={960 - 200 * (1 - m) - 160} y={555} textAnchor="middle" fontFamily="Noto Sans Malayalam" fontWeight={900} fontSize={60} fill={C.cream}>സ്നേഹം</text>
        <text x={960 + 200 * (1 - m) + 160} y={555} textAnchor="middle" fontFamily="Noto Sans Malayalam" fontWeight={900} fontSize={60} fill={C.cream}>അതിര്</text>
      </Stage>
      <Caption text="ഇന്റർഡിപെൻഡൻസ്" sub="ശരിയായ വഴി" p={p01(t, at('f_02', 0.1))} y={90} size={76} subColor={C.tealLight} />
      <Caption text="4 വഴികൾ" p={p01(t, at('f_03', 0.2))} y={860} size={70} color={C.orangeHot} />
    </AbsoluteFill>
  );
};

const StepTag: React.FC<{n: string; text: string; p: number}> = ({n, text, p}) => (
  <div style={{position: 'absolute', left: 80, top: 70, opacity: p, display: 'flex', alignItems: 'center', gap: 22, transform: `translateX(${(1 - p) * -30}px)`}}>
    <div style={{width: 92, height: 92, borderRadius: 46, background: C.orange, color: C.ink, fontFamily: '"Noto Sans Malayalam"', fontWeight: 900, fontSize: 58, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
    <div style={{fontFamily: '"Noto Sans Malayalam"', fontWeight: 900, fontSize: 60, color: C.cream, textShadow: '0 4px 16px rgba(0,0,0,0.7)'}}>{text}</div>
  </div>
);

// 25. f_04..f_06: step 1, the couple is a team first
export const S25: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('f_06', 1) + 1, 0, 0, 1.08]]);
  const base = p01(t, at('f_06', 0.4), 1.0);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.orange}>
        <Glow x={960} y={420} r={420} color={C.cream} o={0.6} id="s25" />
        <Table x={960} y={840} w={360} />
        <Chair x={760} y={840} dir={1} />
        <Chair x={1160} y={840} dir={-1} />
        <Seated x={770} y={840} h={280} rim={ARUN} hand={0.5 + 0.5 * Math.sin(t * 3)} />
        <Seated x={1150} y={840} h={270} rim={MEERA} female dir={-1} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={560 + i * 162} y={850 + 20 * (1 - base)} width={150} height={60} fill={C.wood} stroke={C.orange} strokeWidth={2} opacity={base} />
        ))}
        <Fig kind="womanSaree" x={1600} y={860} h={260} rim={AMMA} dir={-1} opacity={0.75} />
      </Stage>
      <StepTag n="1" text="ആദ്യം ഒരു ടീം" p={p01(t, at('f_04', 0.1))} />
      <Caption text="അടിത്തറ" p={base} y={950} size={48} color={C.orangeHot} />
    </AbsoluteFill>
  );
};

// 26. f_07..f_09: step 2, stop being the postman
export const S26: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 30, 1.2], [at('f_09', 1) + 1, 0, 30, 1.26]]);
  const drop = p01(t, at('f_07', 0.5), 0.7);
  const listen = p01(t, at('f_08', 0.2));
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.9}, {light: ARUN, on: 0.6}, {light: MEERA, on: 0.9}]}>
        <Bed x={ROOM_X[0] - 40} y={FLOOR - 10} w={240} />
        <Seated x={ROOM_X[0] - 60} y={FLOOR - 8} h={250} rim={AMMA} female hand={0.6 * Math.abs(Math.sin(t * 2.5))} />
        <Seated x={ROOM_X[2] + 90} y={FLOOR - 8} h={250} rim={MEERA} female dir={-1} />
        <Fig kind="manPants" x={kf(t, [[0, 960], [at('f_08'), 960], [at('f_08') + 1, 600]])} y={FLOOR - 8} h={300} rim={ARUN} dir={-1} walk={listen > 0.02 && listen < 0.98 ? 1 : 0} phase={t * 7} />
        <Note x={1000 + 30 * drop} y={FLOOR - 190 + 170 * drop} s={1.2} color={AMMA} rot={drop * 70} o={1 - 0.6 * drop} />
        <line x1={980} y1={FLOOR - 300} x2={1060} y2={FLOOR - 220} stroke={C.red} strokeWidth={8} opacity={drop * out01(t, at('f_08'))} />
      </Cutaway>
      <StepTag n="2" text="പോസ്റ്റ്മാൻ ജോലി നിർത്തുക" p={p01(t, at('f_07', 0.1))} />
      <Caption text="“അമ്മയ്ക്ക് വിഷമമുണ്ടെന്ന് എനിക്ക് മനസ്സിലായി”" p={p01(t, at('f_08', 0.6)) * out01(t, at('f_09') - 0.1)} y={190} size={46} color={AMMA} />
      <Caption text="കേൾക്കുക. ചുമക്കരുത്." p={p01(t, at('f_09', 0.5))} y={190} size={60} />
    </AbsoluteFill>
  );
};

// 27. f_10..f_12: step 3, each speaks to their own family
export const S27: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('f_12', 1) + 1, 0, 0, 1.05]]);
  const split = p01(t, at('f_12', 0.05));
  const sp = Math.sin(t * 20) > 0 ? 1 : 0.4;
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.orange}>
        <g opacity={1 - split}>
          <Glow x={760} y={520} r={360} color={AMMA} o={0.6} id="s27" />
          <Seated x={640} y={860} h={300} rim={AMMA} female />
          <Fig kind="manPants" x={940} y={860} h={340} rim={ARUN} dir={-1} />
          <g opacity={p01(t, at('f_11', 0.6))}>
            <KeralaHouse x={1420} y={640} w={240} fill="#0a2a2e" light={MEERA} lit={0.9} />
            <Fig kind="womanChuridar" x={1520} y={860} h={300} rim={MEERA} dir={1} />
          </g>
        </g>
        <g opacity={split}>
          <Fig kind="manPants" x={520} y={860} h={320} rim={ARUN} dir={1} />
          <Fig kind="womanSaree" x={760} y={860} h={300} rim={AMMA} dir={-1} />
          <Note x={640} y={560} s={1.5} color={C.cream} />
          <Fig kind="womanChuridar" x={1220} y={860} h={310} rim={MEERA} dir={1} />
          <Fig kind="womanSaree" x={1460} y={860} h={300} rim={AMMA} dir={-1} />
          {Array.from({length: 6}).map((_, i) => (
            <line key={i} x1={1340} y1={560} x2={1340 + Math.cos(i) * 80} y2={560 + Math.sin(i) * 80} stroke={C.red} strokeWidth={6} opacity={sp * p01(t, at('f_12', 0.6))} />
          ))}
          <line x1={960} y1={250} x2={960} y2={900} stroke={C.cream} strokeOpacity={0.3} strokeWidth={3} />
        </g>
      </Stage>
      <StepTag n="3" text="സ്വന്തം വീട്ടുകാരോട് സ്വയം" p={p01(t, at('f_10', 0.1)) * (1 - split)} />
      <Caption text="മകൻ: അഭിപ്രായം" p={split} x={640} y={160} size={56} color={C.cream} />
      <Caption text="മരുമകൾ: യുദ്ധം" p={p01(t, at('f_12', 0.55))} x={1340} y={160} size={56} color={C.red} />
    </AbsoluteFill>
  );
};

// 28. f_13..f_15: step 4, with love
export const S28: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('f_15', 1) + 1, 0, -20, 1.16]]);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.orange}>
        <Glow x={960} y={480} r={520} color={AMMA} o={0.75} id="s28" />
        <Nilavilakku x={960} y={880} h={150} fill="#2a160c" flame={C.orangeHot} t={t} />
        <Seated x={720} y={880} h={320} rim={AMMA} female />
        <Seated x={1200} y={880} h={330} rim={ARUN} dir={-1} hand={0.3} />
      </Stage>
      <StepTag n="4" text="ദേഷ്യത്തോടെയല്ല, സ്നേഹത്തോടെ" p={p01(t, at('f_13', 0.1)) * out01(t, at('f_14') + 0.2)} />
      <Caption text="“ഞാൻ അമ്മയെ എന്നും സ്നേഹിക്കും.”" p={p01(t, at('f_14', 0.05)) * out01(t, at('f_15') - 0.2)} y={110} size={52} color={C.orangeHot} />
      <Caption text="“ചില കാര്യങ്ങൾ ഞാനും മീരയും ചേർന്ന് തീരുമാനിക്കും.”" p={p01(t, at('f_14', 0.45)) * out01(t, at('f_15') - 0.2)} y={190} size={46} color={C.cream} />
      <Caption text="സ്നേഹം ആദ്യം. അതിര് പിന്നെ." p={p01(t, at('f_15', 0.15))} y={120} size={66} />
    </AbsoluteFill>
  );
};

// 29. e_01..e_03: back at Arun's house, he sits with Amma
export const S29: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [at('e_02', 0.5), 0, 0, 1.05], [at('e_03') + 0.5, -400, 20, 1.5]]);
  const kept = p01(t, at('e_02', 0.55));
  const sit = at('e_03') - 0.2;
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.95}, {light: ARUN, on: 0.5}, {light: MEERA, on: 0.8}]}>
        <Bed x={ROOM_X[0] - 60} y={FLOOR - 10} w={240} />
        <Seated x={ROOM_X[0] - 80} y={FLOOR - 8} h={250} rim={AMMA} female head={t > sit ? 0 : 1} />
        <Seated x={ROOM_X[2] + 90} y={FLOOR - 8} h={250} rim={MEERA} female dir={-1} />
        {t < sit ? (
          <Fig kind="manPants" x={kf(t, [[0, 960], [at('e_02', 0.3), 960], [at('e_02', 0.9), 640]])} y={FLOOR - 8} h={300} rim={ARUN} dir={-1} walk={t > at('e_02', 0.3) && t < at('e_02', 0.9) ? 1 : 0} phase={t * 7} />
        ) : (
          <Seated x={ROOM_X[0] + 80} y={FLOOR - 8} h={260} rim={ARUN} dir={-1} />
        )}
        <Note x={1000} y={FLOOR - 220} s={1.2} color={AMMA} o={(1 - kept) * p01(t, at('e_02', 0.1))} />
      </Cutaway>
      <Caption text="ഇത്തവണ, പരാതി കൊണ്ടുപോയില്ല" p={kept * out01(t, at('e_03') - 0.1)} y={80} size={58} />
      <Caption text="കേട്ടു" p={p01(t, at('e_03', 0.5))} y={80} size={72} color={C.orangeHot} />
    </AbsoluteFill>
  );
};

// 30. e_04..e_05: Sunday lunch, three in the kitchen
export const S30: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 60, 0, 1.08], [at('e_05', 1) + 1, -60, 0, 1.0]]);
  return (
    <AbsoluteFill style={{background: '#a86a3c'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="k30" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#2b6a66" /><stop offset="100%" stopColor="#c98950" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#k30)" />
        <rect x={1300 - cam.x * 0.3} y={160} width={420} height={330} fill={C.orangeHot} opacity={0.9} />
        <path d={`M${1300 - cam.x * 0.3},490 L${1720 - cam.x * 0.3},490 L1920,1080 L900,1080 Z`} fill={C.orangeHot} opacity={0.14} />
      </svg>
      <AbsoluteFill style={{transform: `translate(${-cam.x}px,0) scale(${cam.z})`}}>
        <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}}>
          <rect x={-200} y={770} width={W + 400} height={330} fill="#0b1518" />
          <rect x={-200} y={760} width={W + 400} height={20} fill="#3b4b4f" />
          <Pot x={760} y={734} w={130} steam={1} t={t} />
          <Pot x={1000} y={734} w={110} steam={0.7} t={t + 1} />
          <Fig kind="womanSaree" x={560} y={1010} h={400} rim={AMMA} rimSide={-1} dir={1} />
          <Fig kind="manPants" x={900} y={1010} h={430} rim={ARUN} dir={1} />
          <Fig kind="womanChuridar" x={1260} y={1010} h={410} rim={MEERA} dir={-1} />
        </svg>
      </AbsoluteFill>
      <Caption text="ഞായറാഴ്ച ഊണ്, മൂന്നുപേരും ചേർന്ന്" p={p01(t, at('e_04', 0.5)) * out01(t, at('e_05') - 0.1)} y={70} size={58} />
      <Caption text="പതുക്കെ, പരാതികൾ കുറഞ്ഞു" p={p01(t, at('e_05', 0.5))} y={70} size={58} />
    </AbsoluteFill>
  );
};

// 31. e_06: the triangle again, now three direct lines
export const S31: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [8, 0, 0, 1.05]]);
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint={C.teal}>
        <Triangle t={t} womenLine={0} armLines={1} direct={p01(t, at('e_06', 0.55), 1)} />
      </Stage>
      <Caption text="നേരിട്ടുള്ള ബന്ധങ്ങൾ" p={p01(t, at('e_06', 0.6))} y={70} size={66} color={C.cream} />
    </AbsoluteFill>
  );
};

// 32. t_01..t_03: safety note + helpline
export const S32: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [12, 0, 0, 1.04]]);
  const words = ['അപമാനിക്കൽ', 'ഭീഷണി', 'സ്ത്രീധന പീഡനം'];
  const card = p01(t, at('t_03', 0.1));
  return (
    <AbsoluteFill>
      <Stage cam={cam} t={t} tint="#3a1a1a">
        <g opacity={1 - card}>
          <Fig kind="womanChuridar" x={960} y={880} h={330} rim={C.red} />
        </g>
      </Stage>
      {words.map((w, i) => (
        <Caption key={i} text={w} p={p01(t, at('t_02', i * 0.12)) * (1 - card)} x={480 + i * 480} y={200} size={52} color={i === 2 ? C.red : C.cream} />
      ))}
      <Caption text="സുരക്ഷയുടെ പ്രശ്നം" p={p01(t, at('t_02', 0.7)) * (1 - card)} y={330} size={64} color={C.orangeHot} />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: card}}>
        <div style={{fontFamily: 'Manjari', fontWeight: 700, fontSize: 40, color: C.cream}}>വനിതാ ഹെൽപ്‌ലൈൻ</div>
        <div style={{fontFamily: '"Noto Sans Malayalam"', fontWeight: 900, fontSize: 220, color: C.orangeHot, lineHeight: 1.1}}>181</div>
        <div style={{fontFamily: 'Manjari', fontWeight: 700, fontSize: 34, color: C.cream, opacity: 0.85}}>അടിയന്തരമെങ്കിൽ 112</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// 33. t_04..t_06: no villains; the man in the middle talks to both directly
export const S33: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.12], [at('t_06', 1) + 1, 0, -20, 1.0]]);
  const lines = p01(t, at('t_06', 0.3), 1.0);
  return (
    <AbsoluteFill>
      <Cutaway cam={cam} t={t} rooms={[{light: AMMA, on: 0.95}, {light: ARUN, on: 0.9}, {light: MEERA, on: 0.95}]}>
        <Fig kind="womanSaree" x={ROOM_X[0] + 60} y={FLOOR - 8} h={280} rim={AMMA} />
        <Fig kind="manPants" x={960} y={FLOOR - 8} h={300} rim={ARUN} dir={Math.sin(t * 0.8) > 0 ? 1 : -1} />
        <Fig kind="womanChuridar" x={ROOM_X[2] - 60} y={FLOOR - 8} h={290} rim={MEERA} dir={-1} />
        <path d={`M920,${FLOOR - 220} Q720,${FLOOR - 330} ${ROOM_X[0] + 90},${FLOOR - 230}`} stroke={AMMA} strokeWidth={6} fill="none" strokeDasharray="1200" strokeDashoffset={1200 * (1 - lines)} />
        <path d={`M1000,${FLOOR - 220} Q1200,${FLOOR - 330} ${ROOM_X[2] - 90},${FLOOR - 230}`} stroke={MEERA} strokeWidth={6} fill="none" strokeDasharray="1200" strokeDashoffset={1200 * (1 - lines)} />
      </Cutaway>
      <Caption text="വില്ലന്മാരല്ല" p={p01(t, at('t_04', 0.2)) * out01(t, at('t_05') - 0.1)} y={80} size={76} />
      <Caption text="ഒരേ ആളെ സ്നേഹിക്കുന്ന രണ്ടുപേർ" p={p01(t, at('t_04', 0.55)) * out01(t, at('t_05') - 0.1)} y={180} size={50} color={C.orangeHot} />
      <Caption text="ആരുടെയും ഭാഗം പിടിക്കേണ്ട" p={p01(t, at('t_05', 0.2)) * out01(t, at('t_06') - 0.1)} y={80} size={66} />
      <Caption text="നേരിട്ട്. സ്നേഹത്തോടെ. വ്യക്തമായി." p={p01(t, at('t_06', 0.45))} y={80} size={64} />
    </AbsoluteFill>
  );
};

// 34. o_01 + end hold: exterior at dusk, text in the left third; right two-thirds left clear for end screen
export const S34: React.FC = () => {
  const {t, at} = useShot();
  const cam = camAt(t, [[0, 0, 0, 1.0], [20, 40, 0, 1.04]]);
  const fadeQ = out01(t, at('o_01', 1) + 2.5, 1);
  return (
    <AbsoluteFill style={{background: C.dusk0}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="o1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.night0} /><stop offset="70%" stopColor={C.dusk0} /><stop offset="100%" stopColor={C.dusk1} /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#o1)" />
        {Array.from({length: 60}).map((_, i) => (
          <circle key={i} cx={random('os' + i) * W} cy={random('ot' + i) * 500} r={1 + random('or' + i) * 1.6} fill={C.cream} opacity={0.3 + 0.4 * Math.abs(Math.sin(t + i))} />
        ))}
      </svg>
      <AbsoluteFill style={{transform: `translate(${-cam.x}px,0) scale(${cam.z})`}}>
        <svg width={W} height={H} style={{position: 'absolute', overflow: 'visible'}}>
          <rect x={-300} y={880} width={W + 600} height={300} fill="#020a10" />
          <KeralaHouse x={140} y={900} w={520} fill={C.ink} light={C.orangeHot} lit={1} />
          {[60, 760].map((x, i) => <Palm key={i} x={x} y={930} h={560 - i * 60} lean={0.1 - i * 0.15} fill="#020a10" seed={'op' + i} sway={Math.sin(t + i) * 0.4} />)}
        </svg>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 90, top: 160, width: 560, opacity: p01(t, at('o_01', 0.05)) * fadeQ}}>
        <div style={{fontFamily: '"Noto Sans Malayalam"', fontWeight: 900, fontSize: 64, color: C.cream, lineHeight: 1.2, textShadow: '0 4px 16px rgba(0,0,0,0.7)'}}>നിങ്ങളുടെ വീട്ടിൽ ഇത് എങ്ങനെയാണ്?</div>
        <div style={{fontFamily: 'Manjari', fontWeight: 700, fontSize: 36, color: C.orangeHot, marginTop: 18}}>കമന്റിൽ പറയൂ</div>
      </div>
    </AbsoluteFill>
  );
};
