// Native 1080x1920 animated Short #1: g06_pravasi_loneliness (34.55s)
// World: Full-height Kerala monsoon verandah (top) <-> Dubai 6-man bunk room (bottom).
// ZERO dead space, ZERO landscape box, ZERO platform chrome. Works on BOTH YouTube Shorts & Instagram Reels.
(function () {
  const { clamp, lerp, easeOut, easeInOut, seg, win, rnd, captionSvg, rainLayer, steamLayer } = window.KN;

  function personSitting(x, y, s, rim, opts = {}) {
    const breath = Math.sin((opts.t || 0) * 1.9 + (opts.phase || 0)) * 3.5;
    const headTilt = opts.tilt || 0;
    const flip = opts.flip ? 'scale(-1,1)' : '';
    const phoneGlow = opts.phone !== false;
    const k = '#070b14';
    const skin = '#0d1322';
    const faceR = opts.female ? 48 : 50;
    const hair = opts.female
      ? `<path d="M-54 -18 C-60 -66 -22 -92 14 -88 C52 -84 62 -52 52 -16 C40 -36 16 -46 -8 -44 C-26 -42 -42 -28 -44 6 C-46 42 -58 68 -74 88 C-66 44 -58 14 -54 -18 Z" fill="${k}"/>
         <circle cx="-48" cy="18" r="22" fill="${k}"/>`
      : `<path d="M-52 -12 C-56 -64 -20 -90 14 -88 C46 -86 58 -60 52 -32 C34 -50 6 -56 -16 -48 C-34 -40 -46 -26 -52 -12 Z" fill="${k}"/>`;
    const body = opts.female
      ? `<path d="M-64 80 C-42 54 42 54 66 80 C84 148 92 222 104 290 L-96 290 C-88 220 -82 150 -64 80 Z" fill="${k}"/>`
      : `<path d="M-74 82 C-48 52 46 52 72 82 C88 146 84 218 76 286 L-76 286 C-86 218 -90 146 -74 82 Z" fill="${k}"/>`;
    // Hand holding glowing phone in front of face
    const phoneEl = phoneGlow
      ? `<g transform="translate(88, 128) rotate(-14)">
           <ellipse cx="-16" cy="-22" rx="135" ry="125" fill="${opts.phoneCol || '#7fe3ff'}" opacity="${(0.16 + 0.05 * Math.sin((opts.t || 0) * 3.1)).toFixed(3)}"/>
           <rect x="-12" y="-28" width="24" height="46" rx="5" fill="#132238" stroke="${opts.phoneCol || '#9cebff'}" stroke-width="3"/>
           <rect x="-9" y="-23" width="18" height="36" rx="3" fill="${opts.phoneCol || '#b8f3ff'}" opacity="0.92"/>
         </g>`
      : '';
    const arm = phoneGlow
      ? `<path d="M44 96 C66 130 78 150 96 146 L94 172 C62 180 34 162 20 120 Z" fill="${k}"/>`
      : `<path d="M44 96 C58 148 56 206 42 254 L18 248 C28 198 28 148 16 108 Z" fill="${k}"/>`;
    const legs = opts.female
      ? `<path d="M-84 282 L88 282 L94 340 L-88 340 Z" fill="${k}"/>`
      : `<path d="M-72 280 L64 280 L118 398 L72 410 L20 318 L-24 318 L-34 404 L-76 400 Z" fill="${k}"/>`;

    return `<g transform="translate(${x} ${(y + breath).toFixed(1)}) scale(${s}) ${flip}">
      <g filter="url(#rim_${opts.rimId || 'a'})">
        <g transform="translate(0,0) rotate(${headTilt})">
          <ellipse cx="0" cy="-24" rx="${faceR}" ry="${faceR + 6}" fill="${skin}"/>
          ${hair}
          <path d="M${faceR - 14} -32 Q${faceR + 8} -18 ${faceR - 4} -2" fill="${skin}"/>
          <ellipse cx="${faceR - 20}" cy="-28" rx="4.5" ry="3.2" fill="${rim}" opacity="0.72"/>
        </g>
        <rect x="-24" y="24" width="48" height="44" rx="14" fill="${k}"/>
        ${body}
        ${legs}
        ${arm}
      </g>
      ${phoneEl}
    </g>`;
  }

  function keralaVerandahBg(t, yOffset, h) {
    const flick = 0.88 + 0.08 * Math.sin(t * 7.3) + 0.04 * Math.sin(t * 17.1);
    const sway = Math.sin(t * 0.9) * 14;
    return `<g transform="translate(0, ${yOffset})">
      <rect x="0" y="0" width="1080" height="${h}" fill="url(#kSky)"/>
      <!-- Moon & distant Kerala monsoon clouds -->
      <circle cx="810" cy="${Math.min(200, h * 0.23)}" r="46" fill="#fff2d2" opacity="0.88"/>
      <circle cx="810" cy="${Math.min(200, h * 0.23)}" r="130" fill="url(#moonGlow)" opacity="0.45"/>
      <ellipse cx="260" cy="${h * 0.20}" rx="340" ry="68" fill="#182342" opacity="0.65"/>
      <ellipse cx="760" cy="${h * 0.30}" rx="380" ry="74" fill="#141e38" opacity="0.55"/>
      <!-- Swaying coconut palms silhouetted against night sky -->
      <g fill="#080d1b">
        <path d="M88 ${h} C96 ${h - 240} 118 ${h - 460} ${(156 + sway * 0.4).toFixed(1)} ${h * 0.26} L${(174 + sway * 0.4).toFixed(1)} ${h * 0.26} C144 ${h - 460} 122 ${h - 240} 118 ${h} Z"/>
        <path d="M${(165 + sway * 0.4).toFixed(1)} ${h * 0.26} Q${(30 + sway).toFixed(1)} ${h * 0.14} ${(-60 + sway).toFixed(1)} ${h * 0.29}" stroke="#080d1b" stroke-width="18" fill="none" stroke-linecap="round"/>
        <path d="M${(165 + sway * 0.4).toFixed(1)} ${h * 0.26} Q${(280 + sway).toFixed(1)} ${h * 0.10} ${(400 + sway).toFixed(1)} ${h * 0.22}" stroke="#080d1b" stroke-width="16" fill="none" stroke-linecap="round"/>
        <path d="M${(165 + sway * 0.4).toFixed(1)} ${h * 0.26} Q${(260 + sway).toFixed(1)} ${h * 0.25} ${(355 + sway).toFixed(1)} ${h * 0.38}" stroke="#080d1b" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M${(165 + sway * 0.4).toFixed(1)} ${h * 0.26} Q${(100 + sway).toFixed(1)} ${h * 0.08} ${(20 + sway).toFixed(1)} ${h * 0.12}" stroke="#080d1b" stroke-width="15" fill="none" stroke-linecap="round"/>
      </g>
      <!-- Rain in Kerala night -->
      ${rainLayer(t, 36, 0, 1080, 0, h, '#9ec5ff', 0.22)}
      <!-- Tiled Kerala roof overhang -->
      <path d="M-20 ${h * 0.46} L240 ${h * 0.30} L1100 ${h * 0.30} L1100 ${h * 0.47} Z" fill="#1b0e0a"/>
      <path d="M-20 ${h * 0.46} L240 ${h * 0.30} L1100 ${h * 0.30}" stroke="#3b1f14" stroke-width="8" fill="none"/>
      <!-- Warm interior wall -->
      <rect x="0" y="${h * 0.45}" width="1080" height="${h * 0.55}" fill="#281611"/>
      <rect x="0" y="${h * 0.45}" width="1080" height="14" fill="#150a08"/>
      <!-- Warm glowing doorway + window -->
      <rect x="190" y="${h * 0.53}" width="190" height="${h * 0.36}" fill="#4a2816" stroke="#140906" stroke-width="12"/>
      <rect x="650" y="${h * 0.56}" width="180" height="${h * 0.20}" fill="#5e3418" stroke="#140906" stroke-width="10"/>
      <line x1="740" y1="${h * 0.56}" x2="740" y2="${h * 0.76}" stroke="#140906" stroke-width="8"/>
      <!-- Wooden pillar -->
      <rect x="88" y="${h * 0.44}" width="38" height="${h * 0.56}" fill="#170c08"/>
      <!-- Hanging warm tungsten bulb -->
      <line x1="510" y1="${h * 0.45}" x2="510" y2="${h * 0.51}" stroke="#0a0605" stroke-width="5"/>
      <circle cx="510" cy="${h * 0.52}" r="18" fill="#ffe1a1" opacity="${flick.toFixed(3)}"/>
      <circle cx="510" cy="${h * 0.52}" r="${Math.min(480, h * 0.62)}" fill="url(#warmBulb)" opacity="${(0.82 * flick).toFixed(3)}"/>
      <!-- Verandah step & tiled floor -->
      <rect x="0" y="${h * 0.87}" width="1080" height="${h * 0.13}" fill="#140b09"/>
      <rect x="0" y="${h * 0.865}" width="1080" height="10" fill="#5e3622" opacity="0.55"/>
    </g>`;
  }

  function dubaiRoomBg(t, yOffset, h) {
    const acMist = Math.sin(t * 1.4) * 18;
    const fanRot = (t * 210) % 360;
    return `<g transform="translate(0, ${yOffset})">
      <rect x="0" y="0" width="1080" height="${h}" fill="url(#dWall)"/>
      <!-- Cool ceiling tube light -->
      <rect x="260" y="28" width="560" height="16" rx="8" fill="#c7f2ff" opacity="0.88"/>
      <ellipse cx="540" cy="140" rx="580" ry="340" fill="url(#coolTube)" opacity="0.65"/>
      <!-- Distant Dubai night window + skyline bokeh -->
      <rect x="680" y="${h * 0.14}" width="290" height="${h * 0.34}" rx="8" fill="#071226" stroke="#182a4a" stroke-width="14"/>
      <g opacity="0.68">
        <rect x="710" y="${h * 0.28}" width="32" height="${h * 0.20}" fill="#10254a"/>
        <rect x="760" y="${h * 0.20}" width="22" height="${h * 0.28}" fill="#16305e"/>
        <polygon points="818,${h * 0.16} 832,${h * 0.48} 804,${h * 0.48}" fill="#1d3f75"/>
        <rect x="860" y="${h * 0.26}" width="44" height="${h * 0.22}" fill="#10254a"/>
        <rect x="920" y="${h * 0.32}" width="34" height="${h * 0.16}" fill="#132c54"/>
        <circle cx="725" cy="${h * 0.32}" r="4" fill="#63d8ff"/>
        <circle cx="771" cy="${h * 0.26}" r="3.5" fill="#ffd98a"/>
        <circle cx="818" cy="${h * 0.22}" r="4" fill="#a8e8ff"/>
        <circle cx="882" cy="${h * 0.31}" r="4" fill="#ffd98a"/>
      </g>
      <!-- AC unit + gentle cold drift -->
      <rect x="90" y="${h * 0.14}" width="260" height="62" rx="10" fill="#1d304d" stroke="#2c4870" stroke-width="3"/>
      <line x1="115" y1="${h * 0.14 + 48}" x2="325" y2="${h * 0.14 + 48}" stroke="#5cd6ff" stroke-width="4" opacity="0.7"/>
      <path d="M140 ${h * 0.14 + 78} Q${160 + acMist} ${h * 0.28} ${110 - acMist} ${h * 0.38}" stroke="#7de2ff" stroke-width="5" fill="none" opacity="0.14" stroke-linecap="round"/>
      <path d="M240 ${h * 0.14 + 78} Q${260 - acMist} ${h * 0.30} ${220 + acMist} ${h * 0.42}" stroke="#7de2ff" stroke-width="4" fill="none" opacity="0.12" stroke-linecap="round"/>
      <!-- Wall fan (subtle spin) -->
      <g transform="translate(460, ${h * 0.22})">
        <circle cx="0" cy="0" r="48" fill="none" stroke="#182b47" stroke-width="5"/>
        <g transform="rotate(${fanRot.toFixed(1)})">
          <ellipse cx="0" cy="-22" rx="8" ry="20" fill="#21385a"/>
          <ellipse cx="19" cy="11" rx="8" ry="20" fill="#21385a" transform="rotate(120 19 11)"/>
          <ellipse cx="-19" cy="11" rx="8" ry="20" fill="#21385a" transform="rotate(240 -19 11)"/>
        </g>
        <circle cx="0" cy="0" r="8" fill="#5cd6ff" opacity="0.7"/>
      </g>
      <!-- Bunk beds silhouette left & right -->
      <g fill="#0c1528" stroke="#1a2c4b" stroke-width="4">
        <rect x="30" y="${h * 0.44}" width="28" height="${h * 0.56}"/>
        <rect x="350" y="${h * 0.44}" width="28" height="${h * 0.56}"/>
        <rect x="30" y="${h * 0.54}" width="348" height="26" rx="4" fill="#132240"/>
        <rect x="30" y="${h * 0.80}" width="348" height="28" rx="4" fill="#132240"/>
        <!-- Hanging towel -->
        <rect x="86" y="${h * 0.56}" width="54" height="92" rx="6" fill="#234168" stroke="none"/>
        <!-- Sleeping figure silhouette on upper bunk -->
        <ellipse cx="265" cy="${h * 0.51}" rx="34" ry="24" fill="#081020" stroke="none"/>
        <path d="M135 ${h * 0.54} Q200 ${h * 0.49} 260 ${h * 0.54} Z" fill="#081020" stroke="none"/>
      </g>
      <!-- Lower foreground floor -->
      <rect x="0" y="${h * 0.90}" width="1080" height="${h * 0.10}" fill="#070e1c"/>
      <line x1="0" y1="${h * 0.90}" x2="1080" y2="${h * 0.90}" stroke="#38bdf8" stroke-width="2" opacity="0.22"/>
    </g>`;
  }

  function clockChip(x, y, label, sub, col) {
    return `<g transform="translate(${x}, ${y})">
      <rect x="0" y="0" width="236" height="64" rx="32" fill="#060b16" fill-opacity="0.72" stroke="${col}" stroke-width="2.5" stroke-opacity="0.75"/>
      <circle cx="30" cy="32" r="8" fill="${col}"/>
      <text x="52" y="29" font-family="KnitterML, sans-serif" font-size="22" font-weight="900" fill="${col}">${label}</text>
      <text x="52" y="51" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="#e2e8f0">${sub}</text>
    </g>`;
  }

  function render(t, cap) {
    const d = window.G06_DATA;
    const dur = d.duration;

    // 5 purposeful native-vertical shots timed strictly to Amal's voice!
    // Shot 1 (0.0 -> 6.8): Two-time-zone split world — Kerala (top) & Dubai (bottom)
    // Shot 2 (6.8 -> 12.6): Full-height Kerala verandah close-up (tension, in-laws shadows, cracked signal)
    // Shot 3 (12.6 -> 19.8): Full-height Dubai bunk room close-up (loneliness behind quiet room)
    // Shot 4 (19.8 -> 25.6): Vertical contrast — "പണം അയക്കുന്ന ആൾ" vs "വിഷമം പറയുന്ന ആൾ"
    // Shot 5 (25.6 -> 34.55): Two glowing phones drift together into warm shared lantern + closing line

    let scene = '';
    const defs = `<defs>
      <linearGradient id="kSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b1530"/><stop offset="60%" stop-color="#1e2240"/><stop offset="100%" stop-color="#3a1f16"/></linearGradient>
      <linearGradient id="dWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#081326"/><stop offset="60%" stop-color="#0d1e3b"/><stop offset="100%" stop-color="#0a162b"/></linearGradient>
      <radialGradient id="warmBulb" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffcf78" stop-opacity="0.58"/><stop offset="45%" stop-color="#ff993b" stop-opacity="0.22"/><stop offset="100%" stop-color="#ff993b" stop-opacity="0"/></radialGradient>
      <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#dbeafe" stop-opacity="0.7"/><stop offset="100%" stop-color="#dbeafe" stop-opacity="0"/></radialGradient>
      <radialGradient id="coolTube" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#7ce2ff" stop-opacity="0.45"/><stop offset="100%" stop-color="#7ce2ff" stop-opacity="0"/></radialGradient>
      <radialGradient id="reunionGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#ffe19a" stop-opacity="0.78"/><stop offset="40%" stop-color="#ff9b42" stop-opacity="0.32"/><stop offset="100%" stop-color="#0a1222" stop-opacity="0"/></radialGradient>
      <filter id="rim_a" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="5" dy="-2" stdDeviation="3" flood-color="#ffbe5c" flood-opacity="0.88"/><feDropShadow dx="0" dy="0" stdDeviation="16" flood-color="#ff9b42" flood-opacity="0.30"/></filter>
      <filter id="rim_b" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="5" dy="-2" stdDeviation="3" flood-color="#60dcff" flood-opacity="0.88"/><feDropShadow dx="0" dy="0" stdDeviation="16" flood-color="#38bdf8" flood-opacity="0.30"/></filter>
    </defs>`;

    if (t < 6.8) {
      const p = easeInOut(seg(t, 0, 6.8));
      const z = lerp(1.0, 1.045, p);
      const pulse = 0.55 + 0.45 * Math.sin(t * 4.2);
      const openWord = win(t, 4.5, 6.7, 0.25, 0.25);
      scene = `<g transform="translate(540,960) scale(${z.toFixed(4)}) translate(-540,-960)">
        ${keralaVerandahBg(t, 0, 960)}
        ${personSitting(520, 588, 0.96, '#ffbe5c', { t, female: true, rimId: 'a', phoneCol: '#ffe2a8', tilt: 6 })}
        ${clockChip(86, 240, 'നാട്ടിൽ', '11:30 PM', '#ffbe5c')}
        ${dubaiRoomBg(t, 960, 960)}
        ${personSitting(620, 1330, 0.96, '#60dcff', { t, female: false, rimId: 'b', phoneCol: '#8ee8ff', tilt: 8, flip: true, phase: 1.5 })}
        ${clockChip(86, 1005, 'ദുബായ്', '10:00 PM', '#60dcff')}
        <!-- Glowing split seam + signal waves between both worlds -->
        <line x1="0" y1="960" x2="1080" y2="960" stroke="#ffd166" stroke-width="5" opacity="0.72"/>
        <circle cx="540" cy="960" r="${(14 + pulse * 14).toFixed(1)}" fill="none" stroke="#fff3c4" stroke-width="3" opacity="${(0.8 - pulse * 0.4).toFixed(2)}"/>
        <circle cx="540" cy="960" r="8" fill="#ffe19a"/>
        ${openWord > 0 ? `<g opacity="${openWord.toFixed(3)}">
          <rect x="255" y="896" width="570" height="128" rx="64" fill="#070b14" fill-opacity="0.88" stroke="#ffbe5c" stroke-width="3.5"/>
          <text x="540" y="979" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="68" font-weight="900" fill="#ffcf70">ഒറ്റപ്പെടൽ.</text>
        </g>` : ''}
      </g>`;
    } else if (t < 12.6) {
      const p = easeInOut(seg(t, 6.8, 12.6));
      const z = lerp(1.02, 1.10, p);
      const waveA = win(t, 7.2, 12.3, 0.35, 0.35);
      scene = `<g transform="translate(500,980) scale(${z.toFixed(4)}) translate(-500,-980)">
        ${keralaVerandahBg(t, 0, 1920)}
        <!-- Shadowed doorway hinting at in-laws tension -->
        <g opacity="${(0.4 + 0.25 * p).toFixed(2)}">
          <rect x="196" y="1025" width="178" height="655" fill="#1e0d08"/>
          <ellipse cx="282" cy="1210" rx="42" ry="48" fill="#0b0504"/>
          <path d="M220 1270 C248 1246 318 1246 348 1270 L368 1640 L204 1640 Z" fill="#0b0504"/>
        </g>
        ${personSitting(590, 1015, 1.48, '#ffbe5c', { t, female: true, rimId: 'a', phoneCol: '#ffe2a8', tilt: 10 })}
        <!-- Cracked call bubble floating up -->
        <g opacity="${waveA.toFixed(3)}" transform="translate(360, ${(520 - p * 36).toFixed(1)})">
          <rect x="0" y="0" width="380" height="92" rx="46" fill="#0b101d" fill-opacity="0.80" stroke="#ffbe5c" stroke-width="3"/>
          <text x="190" y="58" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="34" font-weight="900" fill="#ffe9bd">"എല്ലാം ഓക്കെ അല്ലേ?"</text>
          <path d="M180 0 L198 30 L176 58 L194 92" stroke="#ff6b6b" stroke-width="4" fill="none" opacity="${(seg(t, 10.0, 11.4)).toFixed(2)}"/>
        </g>
        ${clockChip(86, 240, 'നാട്ടിൽ', '11:30 PM', '#ffbe5c')}
      </g>`;
    } else if (t < 19.8) {
      const p = easeInOut(seg(t, 12.6, 19.8));
      const z = lerp(1.02, 1.11, p);
      const silence = win(t, 15.8, 19.5, 0.35, 0.35);
      scene = `<g transform="translate(560,1040) scale(${z.toFixed(4)}) translate(-560,-1040)">
        ${dubaiRoomBg(t, 0, 1920)}
        ${personSitting(625, 1000, 1.48, '#60dcff', { t, female: false, rimId: 'b', phoneCol: '#8ee8ff', tilt: 13, flip: true, phase: 2.0 })}
        <!-- Quiet muted bubble -->
        <g opacity="${silence.toFixed(3)}" transform="translate(150, ${(640 - p * 30).toFixed(1)})">
          <rect x="0" y="0" width="370" height="94" rx="47" fill="#081224" fill-opacity="0.82" stroke="#60dcff" stroke-width="3" stroke-dasharray="10 8"/>
          <text x="185" y="59" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="34" font-weight="900" fill="#c7f2ff">"പറയേണ്ട… വിഷമിക്കേണ്ട"</text>
        </g>
        ${clockChip(86, 240, 'ദുബായ്', '10:00 PM', '#60dcff')}
      </g>`;
    } else if (t < 25.6) {
      const p1 = easeOut(seg(t, 20.0, 21.4));
      const p2 = easeOut(seg(t, 23.0, 24.4));
      scene = `<g>
        <rect x="0" y="0" width="1080" height="1920" fill="url(#dWall)"/>
        <!-- Subtle vertical glowing horizon -->
        <line x1="0" y1="920" x2="1080" y2="920" stroke="#475569" stroke-width="2" opacity="0.45"/>
        <!-- TOP CARD integrated full-width: Money Sender -->
        <g opacity="${p1.toFixed(3)}" transform="translate(0, ${(lerp(40, 0, p1)).toFixed(1)})">
          <rect x="86" y="340" width="810" height="440" rx="40" fill="#0e223d" stroke="#ffbe5c" stroke-width="4"/>
          <circle cx="240" cy="560" r="96" fill="#ffbe5c" fill-opacity="0.16" stroke="#ffbe5c" stroke-width="4"/>
          <text x="240" y="594" text-anchor="middle" font-family="system-ui, sans-serif" font-size="96" font-weight="900" fill="#ffcf70">₹</text>
          <text x="580" y="520" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="54" font-weight="900" fill="#ffffff">പണം അയക്കുന്ന</text>
          <text x="580" y="598" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="60" font-weight="900" fill="#ffcf70">ഒരാളാണ്</text>
          <text x="580" y="665" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="30" font-weight="700" fill="#cbd5e1">നാട് കാണുന്ന പ്രവാസി</text>
        </g>
        <!-- BOTTOM CARD: Not allowed to share pain -->
        <g opacity="${p2.toFixed(3)}" transform="translate(0, ${(lerp(40, 0, p2)).toFixed(1)})">
          <rect x="86" y="880" width="810" height="400" rx="40" fill="#091529" stroke="#60dcff" stroke-width="3" stroke-dasharray="12 10" stroke-opacity="0.7"/>
          <circle cx="240" cy="1080" r="88" fill="#60dcff" fill-opacity="0.09" stroke="#60dcff" stroke-width="3" stroke-dasharray="10 8"/>
          <path d="M210 1052 C210 1030 270 1030 270 1052 L270 1094 C270 1110 256 1116 240 1116 L220 1116 L198 1134 L204 1110 C196 1104 196 1096 210 1092 Z" fill="none" stroke="#60dcff" stroke-width="6" opacity="0.55"/>
          <line x1="186" y1="1024" x2="294" y2="1136" stroke="#ff6b6b" stroke-width="9" stroke-linecap="round"/>
          <text x="580" y="1050" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="52" font-weight="900" fill="#94a3b8">വിഷമം പറയുന്ന</text>
          <text x="580" y="1126" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="58" font-weight="900" fill="#60dcff">ഒരാളല്ല.</text>
        </g>
        ${rainLayer(t, 20, 0, 1080, 0, 1920, '#60dcff', 0.08)}
      </g>`;
    } else {
      // Shot 5: Reunion across the night sea — two phone lights drift close into warm shared lantern glow
      const p = easeInOut(seg(t, 25.6, 32.0));
      const yTop = lerp(470, 745, p);
      const yBot = lerp(1280, 1015, p);
      const glowA = lerp(0.18, 0.85, p);
      const endLine = win(t, 29.8, dur, 0.55, 0.0);
      scene = `<g>
        <rect x="0" y="0" width="1080" height="1920" fill="url(#kSky)"/>
        <!-- Twinkling stars -->
        ${Array.from({ length: 38 }).map((_, i) => `<circle cx="${(rnd(i * 3.1) * 1080).toFixed(0)}" cy="${(rnd(i * 7.3) * 1500).toFixed(0)}" r="${(1.5 + rnd(i) * 2.5).toFixed(1)}" fill="#fff8e1" opacity="${(0.25 + 0.5 * Math.abs(Math.sin(t * 1.4 + i))).toFixed(2)}"/>`).join('')}
        <!-- Central warm lantern glow growing as they meet -->
        <circle cx="495" cy="880" r="${(lerp(180, 560, p)).toFixed(0)}" fill="url(#reunionGlow)" opacity="${glowA.toFixed(3)}"/>
        <!-- Subtle dotted sea distance shrinking -->
        <line x1="495" y1="${yTop.toFixed(1)}" x2="495" y2="${yBot.toFixed(1)}" stroke="#ffe19a" stroke-width="4" stroke-dasharray="10 12" opacity="${(0.75 * (1 - p * 0.5)).toFixed(2)}"/>
        <!-- Top light (Kerala) -->
        <g transform="translate(495, ${yTop.toFixed(1)})">
          <circle r="74" fill="#ffbe5c" opacity="0.22"/>
          <circle r="42" fill="#ffcf78"/>
          <text x="0" y="-66" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="30" font-weight="900" fill="#ffe4b5" opacity="${(1 - p * 0.3).toFixed(2)}">നാട്</text>
        </g>
        <!-- Bottom light (Dubai) -->
        <g transform="translate(495, ${yBot.toFixed(1)})">
          <circle r="74" fill="#60dcff" opacity="0.22"/>
          <circle r="42" fill="#8ee8ff"/>
          <text x="0" y="88" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="30" font-weight="900" fill="#bae6fd" opacity="${(1 - p * 0.3).toFixed(2)}">ഗൾഫ്</text>
        </g>
        <!-- Quiet platform-agnostic closing thought (NO #shorts, NO Subscribe, NO @handle) -->
        ${endLine > 0 ? `<g opacity="${endLine.toFixed(3)}">
          <text x="495" y="1210" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="48" font-weight="900" fill="#fff3d6">പരസ്പരം ശരിക്കും കേൾക്കാൻ</text>
          <text x="495" y="1282" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="54" font-weight="900" fill="#ffcf70">ഒരു നിമിഷം.</text>
          <text x="495" y="1430" text-anchor="middle" font-family="KnitterML, sans-serif" font-size="28" font-weight="700" fill="#cbd5e1" opacity="0.88">ഇത് മനസ്സിലാക്കേണ്ട ഒരാളുമായി പങ്കുവെക്കാം</text>
        </g>` : ''}
      </g>`;
    }

    // Subtle film vignette (zero dead bars!)
    const vig = `<rect x="0" y="0" width="1080" height="1920" fill="url(#vigGrad)" pointer-events="none"/>`;
    const vigDef = `<radialGradient id="vigGrad" cx="50%" cy="46%" r="65%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#03060f" stop-opacity="0.50"/></radialGradient>`;

    const hideCap = t >= 29.8;
    const capEl = hideCap ? '' : captionSvg(cap, t, { y: 1380, x: 495, accent: '#ffcf70', accentLast: false, fontSize: 45 });

    return `<defs>${vigDef}</defs>${defs}${scene}${vig}${capEl}`;
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.KN.mountPlayer({
      data: window.G06_DATA,
      previewTime: 2.0,
      beats: [
        { label: '1 · Split', t: 1.5 },
        { label: '2 · Kerala', t: 8.5 },
        { label: '3 · Dubai', t: 14.5 },
        { label: '4 · Role', t: 21.5 },
        { label: '5 · Reunion', t: 30.8 },
      ],
      render,
    });
  });
})();
