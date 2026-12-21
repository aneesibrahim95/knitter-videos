import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Still, registerRoot, staticFile, useDelayRender} from 'remotion';

// The review page is the single drawing source. Import only its SVG, never page controls.
function Junction({look, palette}) {
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  const [handle] = useState(() => delayRender('Load junction art'));
  const [markup, setMarkup] = useState('');
  useEffect(() => {
    let active = true;
    async function load() {
      const response = await fetch(staticFile('CoastalMorning.html'));
      if (!response.ok) throw new Error('Missing CoastalMorning.html');
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const svg = doc.querySelector('template#source')?.content.querySelector('svg[data-look]');
      if (!svg) throw new Error('Missing junction drawing');
      svg.setAttribute('data-look', look);
      svg.setAttribute('data-palette', String(palette));
      svg.setAttribute('width', '100%');
      svg.setAttribute('height', '100%');
      if (active) {
        setMarkup(svg.outerHTML);
        continueRender(handle);
      }
    }
    load().catch(error => {if (active) cancelRender(error);});
    return () => {active = false;};
  }, [look, palette, handle, continueRender, cancelRender]);
  return <AbsoluteFill dangerouslySetInnerHTML={{__html: markup}} />;
}

const Root = () => <>
  {['A','B','C'].flatMap(look => [15].map(palette =>
    <Still key={look + palette} id={'Varkala-' + look + '-' + palette}
      width={1920} height={1080} component={Junction} defaultProps={{look, palette}} />
  ))}
</>;
registerRoot(Root);
