import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS, Finish, TimingCtx, Timings, clamp, InkDefs, EpisodeTag, SeriesBadge, C} from './kit';
import {SHOTS} from './shotlist';

export type Props = {tm: Timings; audio?: string; sfx?: boolean};
const XF = 12;
const Fade: React.FC<{children: React.ReactNode; inF: number}> = ({children, inF}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: inF ? interpolate(f, [0, inF], [0, 1], clamp) : 1}}>{children}</AbsoluteFill>;
};
export const shotStarts = (tm: Timings) => SHOTS.map(([id], i) => (i === 0 ? 0 : Math.max(0, tm[id].start - 0.35)));
// series sting: the badge pops in centre between the cold open and the bridge
const Sting: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame();
  const t = f / FPS - a;
  if (t < -0.1 || t > 1.9) return null;
  const pin = interpolate(t, [0, 0.25], [0, 1], clamp);
  const pop = interpolate(t, [0, 0.18, 0.3], [0.6, 1.08, 1], clamp);
  const out = interpolate(t, [1.45, 1.8], [1, 0], clamp);
  const lit = interpolate(t, [0.3, 1.0], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: `rgba(14,42,51,${0.55 * pin * out})`, justifyContent: 'center', alignItems: 'center'}}>
      <SeriesBadge scale={1.6 * pop} p={pin * out} lit={lit} />
    </AbsoluteFill>
  );
};
const Boil: React.FC = () => {
  const f = useCurrentFrame();
  return <InkDefs seed={3 + (Math.floor(f / 4) % 3)} />;
};
export const Video: React.FC<Props> = ({tm, audio, sfx}) => {
  const fr = useCurrentFrame();
  const starts = shotStarts(tm);
  const end = tm.end as unknown as number;
  return (
    <AbsoluteFill style={{background: '#f6f0e3'}}>
      <Boil />
      {SHOTS.map(([id, C], i) => {
        const s = starts[i];
        const e = i < SHOTS.length - 1 ? starts[i + 1] : end;
        const from = Math.round(s * FPS);
        const dur = Math.round(e * FPS) - from + (i < SHOTS.length - 1 ? XF : 0);
        return (
          <Sequence key={id} from={from} durationInFrames={dur}>
            <TimingCtx.Provider value={{tm, shotStart: from / FPS}}>
              <Fade inF={i === 0 ? 15 : XF}>
                <C />
              </Fade>
            </TimingCtx.Provider>
          </Sequence>
        );
      })}
      <Sting a={tm['s_01'].start - 2.0} />
      <EpisodeTag p={interpolate(fr / FPS, [tm['s_01'].start - 0.2, tm['s_01'].start + 0.3], [0, 1], clamp)} />
      <Finish />
      {audio ? <Audio src={staticFile(audio)} /> : null}
          </AbsoluteFill>
  );
};
