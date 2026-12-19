import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FPS, Finish, TimingCtx, Timings, clamp} from './kit';
import {InkDefs} from './ink';
import {SHOTS} from './shotlist';
import {SoundDesign} from './sfx';

export type Props = {tm: Timings; audio?: string; sfx?: boolean};
const XF = 12;
const Fade: React.FC<{children: React.ReactNode; inF: number}> = ({children, inF}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{opacity: inF ? interpolate(f, [0, inF], [0, 1], clamp) : 1}}>{children}</AbsoluteFill>;
};
export const shotStarts = (tm: Timings) => SHOTS.map(([id], i) => (i === 0 ? 0 : Math.max(0, tm[id].start - 0.35)));
export const Video: React.FC<Props> = ({tm, audio, sfx}) => {
  const starts = shotStarts(tm);
  const end = tm.end as unknown as number;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><InkDefs /></svg>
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
      <Finish />
      {audio ? <Audio src={staticFile(audio)} /> : null}
      {sfx ? <SoundDesign tm={tm} starts={starts} end={end} /> : null}
    </AbsoluteFill>
  );
};
