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

  out['classic_1908.png'] = { colors: ['#B5532F', '#1F4E5F'],
    about: 'Rome, the host of 1908, gave the second Classic a triumphal arch, the kind the city raised for its returning victors. The tournament\'s name is cut into the attic like an old inscription, a baseball rises in the great arch, umbrella pines stand in the side ones, and the year is in Roman numerals at the foot.',
    svg: () => { const T = '#EBDCBD', TD = '#C9B187', D = '#4A2A18', R = '#B5532F', B = '#1F4E5F', G = '#E0A83A', P = '#3F6B3A';
      const r = (x, y, w, h, c, sw = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${D}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      const t = (x, y, txt, size, c, sp, len) => `<text x="${x + sp / 2}" y="${y}" ${SERIF} font-size="${size}" fill="${c}" text-anchor="middle" letter-spacing="${sp}"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}>${txt}</text>`;
      const col = x => r(x - 6, 412, 40, 16, T) + r(x, 206, 28, 206, T) + `<path d="M${x + 9},212 V406 M${x + 19},212 V406" stroke="${TD}" stroke-width="3"/>` + r(x - 6, 190, 40, 17, G);
      const side = x => `<path d="M${x - 25},428 V330 A25,25 0 0 1 ${x + 25},330 V428 Z" fill="${B}" stroke="${D}" stroke-width="5"/><path d="M${x - 3},428 L${x - 2},352 H${x + 2} L${x + 3},428 Z" fill="${R}"/><path d="M${x - 21},352 Q${x - 18},326 ${x},324 Q${x + 18},326 ${x + 21},352 Q${x},360 ${x - 21},352 Z" fill="${P}" stroke="${D}" stroke-width="3"/>`;
      const disc = (x, n) => `<circle cx="${x}" cy="256" r="27" fill="${R}" stroke="${D}" stroke-width="5"/><circle cx="${x}" cy="256" r="20" fill="none" stroke="${G}" stroke-width="2.5"/>` + t(x, 265, n, 25, T, 0);
      const rays = Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (1 + i / 12), q = (b, d) => `${(250 + d * Math.cos(b)).toFixed(1)},${(330 + d * Math.sin(b)).toFixed(1)}`; return `<path d="M${q(a - 0.06, 40)} L${q(a - 0.1, 200)} L${q(a + 0.1, 200)} L${q(a + 0.06, 40)} Z" fill="${G}"/>`; }).join('');
      return `${r(58, 40, 384, 116, T, 7)}${r(70, 52, 360, 92, R, 3)}${t(250, 91, 'WORLD BASEBALL', 33, T, 2, 330)}${t(250, 133, 'CLASSIC', 37, G, 10, 250)}
      ${r(38, 22, 424, 20, G, 7)}${r(62, 190, 376, 238, TD, 7)}${r(38, 154, 424, 26, T, 7)}${r(50, 178, 400, 14, G, 5)}
      ${disc(120, '19')}${disc(380, '08')}${side(120)}${side(380)}
      <clipPath id="ra"><path d="M184,428 V270 A66,66 0 0 1 316,270 V428 Z"/></clipPath><g clip-path="url(#ra)"><rect x="180" y="196" width="140" height="236" fill="${B}"/>${rays}</g>
      <path d="M184,428 V270 A66,66 0 0 1 316,270 V428" fill="none" stroke="${D}" stroke-width="18"/><path d="M184,428 V270 A66,66 0 0 1 316,270 V428" fill="none" stroke="${T}" stroke-width="9"/><path d="M236,194 H264 L258,216 H242 Z" fill="${G}" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>
      ${baseball(250, 322, 57, D)}${col(64)}${col(149)}${col(323)}${col(408)}
      ${r(40, 426, 420, 52, B, 7)}${t(250, 463, 'ROMA · MCMVIII', 31, T, 3, 350)}`; } };

  out['classic_1912.png'] = { colors: ['#B7282E', '#21406B'],
    about: 'Tokyo, the host of 1912, gave the third Classic a folding fan, opened over the stone arches of Nihonbashi, the bridge from which every road in Japan was measured, rebuilt in granite in 1911. A baseball rises behind Mount Fuji among cherry blossoms, and the city\'s name is in kanji, 東京, beside the year.',
    svg: () => { const N = '#21406B', R = '#B7282E', C = '#FBF1DC', G = '#D9A441', D = '#15243D', PK = '#F2B6C4', px = 250, py = 356, A = 76;
      const q = (r, deg) => [px + r * Math.sin(deg * Math.PI / 180), py - r * Math.cos(deg * Math.PI / 180)].map(v => +v.toFixed(1));
      const sec = (r1, r2, a, b) => `M${q(r1, a)} L${q(r2, a)} A${r2},${r2} 0 0 1 ${q(r2, b)} L${q(r1, b)} A${r1},${r1} 0 0 0 ${q(r1, a)} Z`;
      const txt = (id, r, s, size, c, len) => `<defs><path id="${id}" d="M${q(r, -A)} A${r},${r} 0 0 1 ${q(r, A)}"/></defs><text ${SERIF} font-size="${size}" fill="${c}" text-anchor="middle"><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacingAndGlyphs">${s}</textPath></text>`;
      const bl = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<path d="M0,0 C-13,-9 -12,-27 -4,-29 L0,-24 L4,-29 C12,-27 13,-9 0,0 Z" transform="rotate(${a})" fill="${PK}" stroke="${D}" stroke-width="2.5"/>`).join('')}<circle r="5" fill="${R}"/></g>`;
      return `${Array.from({ length: 11 }, (_, i) => { const a = -A + 4 + i * (2 * A - 8) / 10; return `<path data-edge="" d="M${px},${py + 6} L${q(130, a)}" stroke="${D}" stroke-width="18" stroke-linecap="round"/><path d="M${px},${py + 6} L${q(130, a)}" stroke="${G}" stroke-width="9" stroke-linecap="round"/>`; }).join('')}
      <path data-edge="" d="${sec(104, 324, -A, A)}" fill="${C}" stroke="${D}" stroke-width="16" stroke-linejoin="round"/><path d="${sec(266, 316, -A + 1.5, A - 1.5)}" fill="${N}"/><path d="M${q(262, -A + 1)} A262,262 0 0 1 ${q(262, A - 1)}" fill="none" stroke="${G}" stroke-width="6"/>
      <clipPath id="tf12"><path d="${sec(108, 256, -A + 1.5, A - 1.5)}"/></clipPath><g clip-path="url(#tf12)"><rect width="500" height="500" fill="#F3D9A4"/>${Array.from({ length: 14 }, (_, i) => `<path d="${sec(60, 262, -A + i * 11, -A + i * 11 + 5.5)}" fill="#F8E6BF"/>`).join('')}<circle cx="250" cy="176" r="66" fill="${R}"/>${baseball(250, 176, 52, D)}
      <path d="M92,300 L204,206 Q226,196 250,202 Q276,196 296,206 L408,300 Z" fill="${N}" stroke="${D}" stroke-width="5" stroke-linejoin="round"/><path d="M204,206 Q226,196 250,202 Q276,196 296,206 L324,229 L304,226 L288,242 L268,224 L250,246 L232,224 L212,242 L196,226 L176,229 Z" fill="#fff"/></g>
      ${Array.from({ length: 13 }, (_, i) => { const a = -A + (i + 1) * 2 * A / 14; return `<path d="M${q(106, a)} L${q(256, a)}" stroke="${D}" stroke-width="2" opacity="0.28"/>`; }).join('')}${bl(62, 216, 0.95)}${bl(110, 166, 0.75)}${bl(438, 216, 0.95)}${bl(390, 166, 0.75)}${bl(100, 258, 0.6)}${bl(400, 258, 0.6)}
      ${txt('tt12', 279, 'WORLD BASEBALL CLASSIC', 35, C, 590)}
      <path data-edge="" d="M34,318 Q250,262 466,318 V398 H34 Z" fill="#CFC6B4" stroke="${D}" stroke-width="10" stroke-linejoin="round"/><path d="M34,338 Q250,282 466,338" fill="none" stroke="${D}" stroke-width="5"/><path d="M66,398 A82,66 0 0 1 230,398 Z M270,398 A82,66 0 0 1 434,398 Z" fill="${N}" stroke="${D}" stroke-width="6"/>${[0, 1].map(k => [20, 45, 70, 110, 135, 160].map(a => { const x = k ? 352 : 148, u = a * Math.PI / 180; return `<path d="M${(x + 82 * Math.cos(u)).toFixed(1)},${(398 - 66 * Math.sin(u)).toFixed(1)} L${(x + 96 * Math.cos(u)).toFixed(1)},${(398 - 80 * Math.sin(u)).toFixed(1)}" stroke="${D}" stroke-width="3.5"/>`; }).join('')).join('')}
      <path d="M242,296 V262 H258 V296 Z" fill="${D}"/><circle cx="250" cy="252" r="13" fill="${G}" stroke="${D}" stroke-width="5"/><circle cx="228" cy="268" r="9" fill="${G}" stroke="${D}" stroke-width="4"/><circle cx="272" cy="268" r="9" fill="${G}" stroke="${D}" stroke-width="4"/>
      <rect data-edge="" x="22" y="392" width="456" height="78" rx="8" fill="${R}" stroke="${D}" stroke-width="9"/><rect x="34" y="404" width="432" height="54" rx="3" fill="none" stroke="${G}" stroke-width="3.5"/><text x="152" y="447" ${SERIF} font-size="43" fill="${C}" text-anchor="middle" textLength="186" lengthAdjust="spacingAndGlyphs">TOKYO</text><text x="304" y="446" font-family="WenQuanYi Zen Hei, Malgun Gothic, Microsoft YaHei, Yu Gothic, sans-serif" font-weight="bold" font-size="40" fill="${G}" text-anchor="middle">東京</text><text x="406" y="446" ${SERIF} font-size="38" fill="${C}" text-anchor="middle" textLength="90" lengthAdjust="spacingAndGlyphs">1912</text>`; } };
  return out;
};
