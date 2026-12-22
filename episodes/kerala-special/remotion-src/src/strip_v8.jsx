import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill, Composition, Html5Audio, Sequence, Still, registerRoot,
  staticFile, useCurrentFrame, useDelayRender,
} from 'remotion';
import '@fontsource/noto-sans-malayalam/malayalam-900.css';

const fps = 30;
const masterFrames = Math.ceil(439.386 * fps);
const durationInFrames = masterFrames + 13 * fps;
const size = {width: 1920, height: 1080};
const cues = [...'hsmdwe'].flatMap((chapter, i) =>
  Array.from({length: [5, 10, 7, 14, 14, 4][i]}, (_, n) =>
    chapter + '_' + String(n + 1).padStart(2, '0'))
).filter(id => !['d_05', 'w_09'].includes(id));

async function readStrip() {
  const response = await fetch(staticFile('StoryStrip_v8.html'));
  if (!response.ok) throw Error('Missing StoryStrip_v8.html');
  const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
  const {dict, shots} = JSON.parse(doc.querySelector('#boards').textContent);
  if (shots.length !== cues.length || shots[0].startFrame !== 0 ||
      shots.some((s, i) => s.id !== cues[i] ||
        s.startFrame !== Math.round(s.start_s * fps) ||
        (i > 0 && s.startFrame <= shots[i-1].startFrame))) {
    throw Error('Unexpected v8 strip order or timing');
  }
  const fonts = await document.fonts.load('900 35px "Noto Sans Malayalam"', 'രവി');
  if (!fonts.length) throw Error('Missing Malayalam 900 font');
  return shots.map(({id, body, startFrame}) => ({
    id, startFrame,
    html: {__html: body.map(i => dict[i]).join('\n')
      .replace('<svg ', '<svg width="100%" height="100%" ')},
  }));
}

let stripPromise;
function Picture({cue}) {
  const frame = useCurrentFrame();
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender('Load v8 artwork and Malayalam font'));
  const [boards, setBoards] = useState(null);
  useEffect(() => {
    let active = true;
    stripPromise ??= readStrip();
    stripPromise.then(data => {
      if (active) setBoards(data);
    }).catch(error => { if (active) cancelRender(error); });
    return () => { active = false; };
  }, [cancelRender]);
  useEffect(() => {
    if (boards) continueRender(handle);
  }, [boards, handle, continueRender]);
  if (!boards) return null;
  // Absolute cuts include the breath before the next line. Keep e_04 through the tail.
  const shot = cue ? boards.find(s => s.id === cue)
    : boards.reduce((last, s) => s.startFrame <= frame ? s : last);
  return <AbsoluteFill dangerouslySetInnerHTML={shot.html} />;
}

const Film = () => <>
  <Picture />
  <Sequence durationInFrames={masterFrames} layout="none">
    <Html5Audio src={staticFile('kerala-special_voice_master.flac')} />
  </Sequence>
</>;

const Root = () => <>
  <Composition id="KeralaSpecialV8" component={Film} {...size}
    fps={fps} durationInFrames={durationInFrames} />
  {cues.map(cue => <Still key={cue} id={'Strip8-' + cue.replace('_', '-')}
    component={Picture} {...size} defaultProps={{cue}} />)}
</>;
registerRoot(Root);
