import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig} from 'remotion';
import '@fontsource/noto-sans-malayalam/700.css';
import '@fontsource/noto-sans-malayalam/900.css';
const F = '"Noto Sans Malayalam", sans-serif';
type Cue = {id: string; text: string; start: number; end: number};
const chunks = (c: Cue, max = 28) => {
  const words = c.text.split(/\s+/); const out: string[] = []; let cur = '';
  for (const w of words) { if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
  if (cur) out.push(cur);
  const total = out.reduce((a, s) => a + s.length, 0); let t = c.start; const span = c.end - c.start;
  return out.map((s) => { const d = span * s.length / total; const r = {text: s, start: t, end: t + d}; t += d; return r; });
};
export const Short: React.FC<{id: string; title: string; dur: number; cta: number | null; cues: Cue[]}> = ({id, title, cta, cues}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const t = f / fps;
  const src = staticFile(`${id}/center.mp4`);
  const all = cues.flatMap((c) => chunks(c));
  let cur = all.find((c) => t >= c.start - 0.05 && t < c.end + 0.25);
  const inCta = cta !== null && t >= cta;
  const ctaP = inCta ? spring({frame: f - Math.round((cta as number) * fps), fps, config: {damping: 12}}) : 0;
  const pulse = 1 + 0.04 * Math.sin(t * 6);
  const titleS = interpolate(f, [0, 8], [1.06, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#0d0f14'}}>
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <OffthreadVideo src={src} muted style={{position: 'absolute', height: 1920, width: 3413, left: -1166, top: 0, filter: 'blur(38px) brightness(0.42) saturate(1.2)'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', top: 210, left: 60, width: 960, textAlign: 'center', fontFamily: F, fontWeight: 900, fontSize: 86, lineHeight: 1.28, color: '#fff',
        WebkitTextStroke: '14px #0a0a0a', paintOrder: 'stroke fill', textShadow: '0 8px 28px rgba(0,0,0,0.7)', transform: `scale(${titleS})`}}>
        {title.split(' ').map((w, i) => <span key={i} style={{color: i === title.split(' ').length - 1 || /\?/.test(w) ? '#ffd23f' : '#fff'}}>{w} </span>)}
      </div>
      <div style={{position: 'absolute', top: 590, left: 0, width: 1080, height: 700, boxShadow: '0 20px 60px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
        <OffthreadVideo src={src} style={{position: 'absolute', left: -82, width: 1244, height: 700, filter: inCta ? `brightness(${1 - 0.35 * ctaP})` : undefined}} />
      </div>
      {cur && !inCta ? (
        <div style={{position: 'absolute', top: 1345, left: 90, width: 900, textAlign: 'center'}}>
          <span style={{fontFamily: F, fontWeight: 900, fontSize: 66, lineHeight: 1.35, color: '#fff', WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textShadow: '0 4px 16px rgba(0,0,0,0.8)'}}>{cur.text}</span>
        </div>) : null}
      {inCta ? (
        <div style={{position: 'absolute', top: 1330, left: 90, width: 900, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: ctaP, transform: `translateY(${(1 - ctaP) * 40}px)`}}>
          {cur ? <div style={{fontFamily: F, fontWeight: 900, fontSize: 58, lineHeight: 1.3, color: '#fff', textAlign: 'center', WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', marginBottom: 34}}>{cur.text}</div> : null}
          <div style={{transform: `scale(${pulse})`, background: '#ffd23f', color: '#111', fontFamily: F, fontWeight: 900, fontSize: 62, padding: '22px 46px 10px', borderRadius: 60, boxShadow: '0 12px 36px rgba(0,0,0,0.6)'}}>മുഴുവൻ വീഡിയോ ⬇</div>
        </div>) : null}
    </AbsoluteFill>
  );
};
