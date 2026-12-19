import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {Room, Figure, Word, Tag, Streaks, HC, W, H, heavy, font, rnd} from './words';

// F1: criticism hits (s_05 / k1)
const F1: React.FC = () => (
  <Room mood="night">
    <Figure x={360} rim={HC.crit} female armUp />
    <Figure x={1640} rim={HC.def} flip lean={-4} />
    <Streaks x1={560} y1={470} x2={1400} y2={430} col={HC.crit} seed={3} />
    <Word text="എപ്പോഴും" x={980} y={330} size={120} col={HC.crit} rot={-6} />
    <Word text="ഇങ്ങനെ തന്നെ!" x={1060} y={500} size={84} col={HC.crit} rot={3} crack />
    <Word text="ഒരു കാര്യത്തിലും ശ്രദ്ധയില്ല" x={980} y={650} size={54} col={HC.crit} rot={-2} op={0.85} />
    <Tag n="1" label="കുറ്റപ്പെടുത്തൽ" col={HC.crit} />
  </Room>
);

// F2: stonewalling, a wall of word-bricks (k4)
const bricks = ['ഓ', 'ശരി', '...', 'മിണ്ടില്ല', 'വേണ്ട', 'ഹും', 'പിന്നെ', '...', 'എനിക്കറിയാം', 'ശരി', 'ഓ', 'ഒന്നുമില്ല'];
const F2: React.FC = () => (
  <Room mood="cold" lamp={0.35}>
    <Figure x={420} rim={HC.stone} female flip turn />
    <Figure x={1560} rim={HC.def} flip />
    {/* wall */}
    <div style={{position: 'absolute', left: 770, top: 360, width: 400, height: 540, display: 'flex', flexWrap: 'wrap-reverse', alignContent: 'flex-start', gap: 8}}>
      {bricks.map((b, i) => (
        <div key={i} style={{flex: `1 0 ${110 + rnd(i) * 70}px`, height: 82, background: `hsl(210, 10%, ${34 + rnd(i * 5) * 16}%)`, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: heavy, fontWeight: 900, fontSize: 34, color: '#1a2028', boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.25), 0 8px 18px rgba(0,0,0,0.5)'}}>{b}</div>
      ))}
    </div>
    {/* heartbeat inside her */}
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <path d="M300 560 L360 560 L380 520 L402 610 L426 470 L450 590 L468 560 L540 560" stroke="#ff4d6d" strokeWidth={7} fill="none" strokeLinejoin="round" style={{filter: 'drop-shadow(0 0 12px #ff4d6d)'}} />
    </svg>
    <Tag n="4" label="മതിൽ കെട്ടി മിണ്ടാതിരിക്കൽ" col={HC.stone} />
  </Room>
);

// F3: replay, the same words become a bridge (a_03 to a_05)
const planks = ['എനിക്ക് ടെൻഷനുണ്ട്', 'ഒന്ന് പോയി വാങ്ങാമോ?', 'ശരിയാ, ഞാൻ മറന്നു', 'സോറി'];
const F3: React.FC = () => (
  <Room mood="warm">
    <Figure x={400} rim={HC.warm} female armUp />
    <Figure x={1520} rim={HC.warm} flip armUp />
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <path d="M520 620 Q960 420 1400 620" stroke={HC.warm} strokeOpacity={0.5} strokeWidth={6} fill="none" strokeDasharray="4 16" strokeLinecap="round" />
    </svg>
    <div style={{position: 'absolute', left: 560, width: 800, top: 470, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 10}}>
      {planks.map((p, i) => (
        <div key={i} style={{transform: `translateY(${[40, 0, 0, 40][i]}px) rotate(${[-9, -3, 3, 9][i]}deg)`, fontFamily: heavy, fontWeight: 900, fontSize: 30, whiteSpace: 'nowrap', padding: '8px 14px 2px', borderRadius: 5,
          background: i < 2 ? HC.warm : HC.cream, color: '#2a140a', boxShadow: '0 12px 26px rgba(0,0,0,0.45), 0 0 40px #ffb54755'}}>{p}</div>
      ))}
    </div>
    <div style={{position: 'absolute', left: 0, width: W, top: 150, textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 70, color: HC.cream, textShadow: '0 4px 24px rgba(0,0,0,0.6)'}}>അതേ രാത്രി, ഒരിക്കൽ കൂടി</div>
    <Tag n="✓" label="മറുമരുന്ന്" col={HC.warm} />
  </Room>
);

// F4: myth check
const F4: React.FC = () => (
  <Room mood="night" lamp={0.5}>
    <AbsoluteFill style={{background: 'rgba(5,7,15,0.55)'}} />
    <div style={{position: 'absolute', left: 0, width: W, top: 250, textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 300, color: HC.cream, opacity: 0.9}}>94%</div>
    <svg width={W} height={H} style={{position: 'absolute'}}><line x1={620} y1={560} x2={1300} y2={300} stroke={HC.crit} strokeWidth={26} strokeLinecap="round" /></svg>
    <div style={{position: 'absolute', left: 0, width: W, top: 690, display: 'flex', justifyContent: 'center', gap: 8}}>
      {Array.from({length: 52}).map((_, i) => <div key={i} style={{width: 14, height: 46, borderRadius: 7, background: i < 7 ? HC.crit : '#5b6780'}} />)}
    </div>
    <div style={{position: 'absolute', left: 0, width: W, top: 780, textAlign: 'center', fontFamily: heavy, fontWeight: 900, fontSize: 56, color: HC.cream}}>52 ദമ്പതികൾ · പിരിഞ്ഞത് 7</div>
  </Room>
);

export const FrameComps: React.FC = () => (
  <>
    {[F1, F2, F3, F4].map((C, i) => <Composition key={i} id={`F${i + 1}`} component={C} durationInFrames={1} fps={30} width={W} height={H} />)}
  </>
);
