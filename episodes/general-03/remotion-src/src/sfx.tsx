// Sound design for General 03: ambience beds per shot + one-shots tied to sentence timings.
// Files in public/sfx/<name>.mp3 (ambience ~-32 LUFS, one-shots ~-24 LUFS).
// New for G03: amb_backwater, amb_storm, amb_lake_day, amb_office, sfx_oar, sfx_creak, sfx_plates, sfx_laugh, sfx_phone_tap, sfx_trickle, sfx_gust.
// Reused: amb_rain, amb_room, amb_dusk, amb_morning (G01); sfx_thunder, sfx_plane, sfx_stamp, sfx_paper_stack, sfx_whoosh, sfx_counter, sfx_reveal, sfx_pop, sfx_pencil, sfx_paper_in (G01); sfx_pageturn, sfx_rustle (G02); sfx_crack (S01).
import React from 'react';
import {Audio, interpolate, Sequence, staticFile} from 'remotion';
import {FPS, Timings, clamp} from './kit';

type Amb = [string, number];
// index matches SHOTS in shotlist.tsx (41 shots)
const AMB: Amb[][] = [
  [['amb_lake_day', 0.5]], // A4 two boats (hook, now first)
  [['amb_room', 0.7], ['amb_rain', 0.25]], // A1 warm dinner
  [['amb_room', 0.6], ['amb_rain', 0.45]], // A2 cold dinner
  [['amb_rain', 0.9], ['amb_backwater', 0.4]], // A3 outside
  [['amb_lake_day', 0.5]], // A5 question returns
  [['amb_lake_day', 0.8]], // B1 headline
  [], // B2 maths
  [['amb_morning', 0.4]], // B3 verandah
  [['amb_dusk', 0.7]], // B4 years
  [['amb_backwater', 0.8]], // B5 night houses
  [['amb_backwater', 0.7], ['amb_rain', 0.3]], // B6
  [], // C1 books
  [['amb_lake_day', 0.8]], // C2 dawn boat
  [['amb_lake_day', 0.7]], // C3
  [['amb_storm', 0.8]], // C4
  [['amb_lake_day', 0.7]], // C5
  [['amb_storm', 0.5], ['amb_lake_day', 0.4]], // C6 split
  [['amb_lake_day', 0.6]], // D1 168 boats
  [], // D2 timeline
  [['amb_dusk', 0.6]], // D3
  [['amb_backwater', 0.8]], // D4 seeping
  [['amb_room', 0.5], ['amb_rain', 0.4]], // D5 silent table
  [], // D6 curve
  [['amb_lake_day', 0.4]], // D7
  [], // D8 helpline: silence
  [['amb_storm', 0.9]], // E1
  [['amb_rain', 0.4]], // E2
  [['amb_office', 0.8]], // E3
  [['amb_room', 0.6], ['amb_rain', 0.3]], // E4
  [], // E5
  [['amb_dusk', 0.7]], // E6
  [], // F1 drawing
  [], // F2 grids
  [['amb_storm', 0.4], ['amb_lake_day', 0.4]], // F3
  [['amb_morning', 0.5]], // F4
  [['amb_dusk', 0.7]], // G1
  [['amb_dusk', 0.6]], // G2
  [['amb_storm', 0.7]], // G3
  [['amb_dusk', 0.6]], // G4
  [['amb_room', 0.6]], // G5
  [['amb_backwater', 0.9]], // O1 + end hold
];

type Hit = [number, string, number];
const hits = (tm: Timings): Hit[] => {
  const T = (id: string, frac = 0) => (tm[id] ? tm[id].start + frac * tm[id].dur : -1);
  const h: Hit[] = [];
  const add = (t: number, f: string, v = 1) => h.push([t, f, v]);
  for (const id of ['k_01', 'v_01', 'h_01', 's_01', 'd_01', 't_01']) add(T(id) - 0.5, 'sfx_whoosh', 0.45);
  // cold open
  add(T('c_02', 0.3), 'sfx_laugh', 0.6);
  add(T('c_04'), 'sfx_plates', 0.7);
  add(T('c_06', 0.2), 'sfx_phone_tap', 0.7);
  add(T('c_09', 0.1), 'sfx_thunder', 0.35);
  add(T('c_11', 0.55), 'sfx_reveal', 0.5);
  add(T('c_12', 0.3), 'sfx_oar', 0.4);
  // chapter 1
  add(T('k_02'), 'sfx_rustle', 0.6);
  add(T('k_03', 0.05), 'sfx_counter', 0.5);
  add(T('k_03', 0.35), 'sfx_counter', 0.5);
  add(T('k_04', 0.2), 'sfx_paper_stack', 0.6);
  add(T('k_05'), 'sfx_stamp', 0.8);
  add(T('k_06'), 'sfx_paper_in', 0.5);
  add(T('k_07', 0.2), 'sfx_oar', 0.5);
  add(T('k_08', 0.5), 'sfx_pencil', 0.5);
  // chapter 2
  add(T('v_01', 0.1), 'sfx_pageturn', 0.5);
  add(T('v_03'), 'sfx_oar', 0.6);
  for (const id of ['v_08', 'v_09', 'v_10']) add(T(id), 'sfx_crack', 0.45);
  add(T('v_13', 0.3), 'sfx_thunder', 0.5);
  add(T('v_14'), 'sfx_gust', 0.4);
  add(T('v_17'), 'sfx_oar', 0.6);
  add(T('v_20'), 'sfx_creak', 0.6);
  // chapter 3
  add(T('h_02', 0.3), 'sfx_oar', 0.5);
  add(T('h_04', 0.2), 'sfx_counter', 0.5);
  add(T('h_05', 0.2), 'sfx_pencil', 0.5);
  add(T('h_08', 0.1), 'sfx_phone_tap', 0.6);
  add(T('h_11'), 'sfx_reveal', 0.45);
  add(T('h_14', 0.1), 'sfx_trickle', 0.8);
  add(T('h_15'), 'sfx_plates', 0.4);
  add(T('h_19'), 'sfx_whoosh', 0.4);
  add(T('h_22', 0.4), 'sfx_pop', 0.4);
  // chapter 4
  add(T('s_01', 0.1), 'sfx_thunder', 0.6);
  add(T('s_06', 0.3), 'sfx_pop', 0.4);
  add(T('s_10'), 'sfx_plates', 0.6);
  add(T('s_16', 0.2), 'sfx_crack', 0.4);
  add(T('s_18'), 'sfx_plane', 0.5);
  add(T('s_21'), 'sfx_gust', 0.6);
  // chapter 5
  add(T('d_01'), 'sfx_pencil', 0.6);
  add(T('d_04', 0.3), 'sfx_counter', 0.5);
  add(T('d_05', 0.2), 'sfx_counter', 0.5);
  add(T('d_10'), 'sfx_thunder', 0.45);
  add(T('d_11', 0.5), 'sfx_crack', 0.6);
  add(T('d_15', 0.6), 'sfx_pencil', 0.5);
  add(T('d_16', 0.6), 'sfx_pencil', 0.5);
  // takeaway
  add(T('t_06'), 'sfx_gust', 0.5);
  add(T('t_07'), 'sfx_oar', 0.6);
  add(T('t_10'), 'sfx_trickle', 0.6);
  add(T('t_14', 0.2), 'sfx_laugh', 0.35);
  add(T('o_01'), 'sfx_oar', 0.4);
  return h;
};

export const SoundDesign: React.FC<{tm: Timings; starts: number[]; end: number}> = ({tm, starts, end}) => {
  const beds: React.ReactNode[] = [];
  AMB.forEach((list, i) => {
    if (i >= starts.length) return;
    const s = starts[i];
    const e = i < starts.length - 1 ? starts[i + 1] + 0.4 : end;
    const from = Math.round(s * FPS);
    const dur = Math.max(1, Math.round(e * FPS) - from);
    const fade = Math.min(Math.round(0.8 * FPS), Math.floor(dur / 2));
    list.forEach(([f, v], k) =>
      beds.push(
        <Sequence key={`a${i}-${k}`} from={from} durationInFrames={dur}>
          <Audio src={staticFile(`sfx/${f}.mp3`)} loop volume={(fr) => v * interpolate(fr, [0, fade, dur - fade, dur], [0, 1, 1, 0], clamp)} />
        </Sequence>,
      ),
    );
  });
  const shots = hits(tm)
    .filter(([t]) => t >= 0 && t < end)
    .map(([t, f, v], i) => (
      <Sequence key={`h${i}`} from={Math.round(t * FPS)} durationInFrames={Math.round(6 * FPS)}>
        <Audio src={staticFile(`sfx/${f}.mp3`)} volume={v} />
      </Sequence>
    ));
  return (
    <>
      {beds}
      {shots}
    </>
  );
};
