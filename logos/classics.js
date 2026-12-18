// World Baseball Classic tournament logos (CLASSIC.md): logos/png/classic_<year>.png, site only, one for each Classic.
// Each is new, never a shared template: draw it for its host city and its time once the host is known, like the All-Star
// logos. make.js passes in its drawing helpers. Mark clipped art's outline data-edge so the renderer trims to it.
module.exports = ({ baseball, SERIF, SANS }) => {
  const K = '#111', out = {};
  const on = (s, d, id, size, fill, sp, f = SERIF) => `<defs><path id="${id}" d="${d}"/></defs><text ${f} font-size="${size}" fill="${fill}" text-anchor="middle" letter-spacing="${sp}"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;

  out['classic_1904.png'] = { colors: ['#123A5E', '#D9A441'],
    about: 'The first Classic\'s emblem is in the poster style of 1904: a baseball as the globe, circled by the lines of a map, held between two laurel branches under a rising sun of thirty-two rays, one for each country.',
    svg: () => { const N = '#123A5E', G = '#D9A441', C = '#F7EBD0', R = '#B5402A', L = '#4F7A4A';
      const rays = Array.from({ length: 32 }, (_, i) => { const a = (i * 11.25 - 90) * Math.PI / 180, b = a + 0.1, p = (t, r) => `${(250 + r * Math.cos(t)).toFixed(1)},${(226 + r * Math.sin(t)).toFixed(1)}`; return `<path d="M${p(a - 0.055, 122)} L${p(a, 194)} L${p(a + 0.055, 122)} Z" fill="${i % 2 ? G : R}"/>`; }).join('');
      const leaf = (x, y, r) => `<path d="M0,0 C10,-14 10,-34 0,-50 C-10,-34 -10,-14 0,0 Z" transform="translate(${x} ${y}) rotate(${r})" fill="${L}" stroke="${K}" stroke-width="3"/>`;
      const branch = [0, 1, 2, 3, 4, 5, 6].map(i => { const a = (112 + i * 18) * Math.PI / 180, x = 250 + 158 * Math.cos(a), y = 226 + 158 * Math.sin(a), d = 112 + i * 18; return leaf(x.toFixed(1), y.toFixed(1), d - 28 + 180) + leaf(x.toFixed(1), y.toFixed(1), d + 28 + 180); }).join('');
      const stem = `<path d="M${(250 + 158 * Math.cos(1.85)).toFixed(1)},${(226 + 158 * Math.sin(1.85)).toFixed(1)} A158,158 0 0 1 ${(250 + 158 * Math.cos(3.9)).toFixed(1)},${(226 + 158 * Math.sin(3.9)).toFixed(1)}" fill="none" stroke="#2F4F2E" stroke-width="7" stroke-linecap="round"/>`;
      return `<circle cx="250" cy="226" r="214" fill="${N}" stroke="${K}" stroke-width="6"/><circle cx="250" cy="226" r="203" fill="${C}" stroke="${G}" stroke-width="8"/>${rays}
      ${stem}${branch}<g transform="translate(500 0) scale(-1 1)">${stem}${branch}</g>
      ${baseball(250, 226, 106, N)}<g fill="none" stroke="${N}" stroke-width="3.5" opacity="0.5"><path d="M144,226 H356 M158,172 Q250,194 342,172 M158,280 Q250,258 342,280 M250,120 V332"/></g><circle cx="250" cy="226" r="106" fill="none" stroke="${N}" stroke-width="10"/>
      <path d="M26,338 Q250,400 474,338 L456,374 L474,424 Q250,486 26,424 L44,374 Z" fill="${N}" stroke="${G}" stroke-width="8" stroke-linejoin="round"/>
      ${on('WORLD BASEBALL', 'M50,376 Q250,430 450,376', 'c1', 30, C, 4)}${on('CLASSIC', 'M50,412 Q250,466 450,412', 'c2', 31, G, 12)}
      <path d="M190,24 H310 L298,50 L310,76 H190 L202,50 Z" fill="${R}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><text x="250" y="60" ${SERIF} font-size="29" fill="${C}" text-anchor="middle" letter-spacing="2">1904</text>`; } };
  return out;
};
