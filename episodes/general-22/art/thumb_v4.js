// A5 with the same words in one balloon. Keep the topic outside the dialogue.
stationCopy22.A5bubble = stationCopy22.A5;
function speech22(copy, ctx, line) {
  function label(text, y, size, ink) {
    ctx.font = '900 '+size+'px K';
    size = Math.floor(size * Math.min(1, 1000 / ctx.measureText(text).width));
    return `<text x="640" y="${y}" font-family="K" font-size="${size}" font-weight="900" text-anchor="middle" fill="${ink}">${text}</text>`;
  }
  const shape = 'M195 410 H514 Q487 393 467 351 Q517 393 608 410 H1085 Q1202 410 1202 516 Q1202 624 1085 624 H195 Q78 624 78 516 Q78 410 195 410Z';
  return `<path d="${shape}" transform="translate(0 7)" fill="#090e26" opacity=".55"/>
    <path d="${shape}" fill="#fff9e9" stroke="#13152e" stroke-width="7" stroke-linejoin="round"/>`
    +label(copy[0],489,80,'#29233f')
    +label(copy[1],583,96,'#a52d45')
    +line(topic22,690,54,795,'#ffcf60',640);
}
