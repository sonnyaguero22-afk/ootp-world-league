// All-Star Game logos from 1969 on, one per game, drawn for the host city (the rules are in CLAUDE.md). Each frame is new
// to the All-Star series, and each symbol differs from the host club's own logo. make.js passes in its drawing helpers.
module.exports = ({ SERIF, SANS }) => {
  const K = '#111', W = '#fff';
  const t = (s, x, y, size, fill, len, o = {}) => `<text x="${x}" y="${y}" ${o.sans ? SANS : SERIF} font-size="${size}" fill="${fill}" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}${o.line ? ` stroke="${o.line}" stroke-width="${o.w || 8}" paint-order="stroke" stroke-linejoin="round"` : ''}>${s}</text>`;
  const solid = (d, fill, w = 12) => `<path data-edge="" d="${d}" fill="${fill}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const arcText = (id, s, d, size, fill, len) => `<defs><path id="${id}" d="${d}"/></defs><text ${SERIF} font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  const out = {};

  out['allstar_1969.png'] = { colors: ['#5B1A3A', '#3F7A3A'], about: 'Edinburgh hosts the 1969 All-Star Game. The crest is the Floral Clock in West Princes Street Gardens, planted in 1903 and the oldest of its kind: thousands of small bedding plants set by hand into a sloping bank, with hands that are planted too and a cuckoo that calls the quarters. Since 1946 the gardeners have given it a new design each year for an occasion, and here the occasion is the game. Thistles, Scotland\'s flower, mark the quarter hours, and the hands stand at one o\'clock, when the gun is fired from the Castle above.',
    svg: () => { const G = '#3F7A3A', D = '#27532A', P = '#5B1A3A', Pk = '#D8648C', Y = '#F2C14E', L = '#A9C77A', V = '#8A5BB0', C = 250, Q = 222;
      const at = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [C + r * Math.cos(a), Q + r * Math.sin(a)]; };
      const ring = (r, n, s, cs) => Array.from({ length: n }, (_, i) => { const [x, y] = at(i * 360 / n, r); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s}" fill="${cs[i % cs.length]}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(s * 0.35).toFixed(1)}" fill="${Y}"/>`; }).join('');
      const thistle = deg => { const [x, y] = at(deg, 139); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M-17,-2 L-20,-25 L-10,-14 L-6,-29 L0,-15 L6,-29 L10,-14 L20,-25 L17,-2 Z" fill="${V}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M0,16 V27 M0,24 L-15,17 M0,24 L15,17" stroke="${D}" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="17" ry="14" fill="${L}" stroke="${K}" stroke-width="3"/><path d="M-11,-4 L11,12 M11,-4 L-11,12" stroke="${D}" stroke-width="2.5"/></g>`; };
      const num = ['', 'I', 'II', '', 'IV', 'V', '', 'VII', 'VIII', '', 'X', 'XI'].map((s, i) => { if (!s) return ''; const [x, y] = at(i * 30, 139); return t(s, x.toFixed(1), (y + 11).toFixed(1), 31, W, 0, { line: P, w: 7 }); }).join('');
      const hand = (deg, len, w, c) => `<g transform="rotate(${deg} ${C} ${Q})"><path d="M${C - w},${Q + 14} L${C - w * 0.8},${Q - len + 22} L${C - w * 2},${Q - len + 22} L${C},${Q - len} L${C + w * 2},${Q - len + 22} L${C + w * 0.8},${Q - len + 22} L${C + w},${Q + 14} Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${Array.from({ length: Math.floor((len - 34) / 13) }, (_, i) => `<circle cx="${C}" cy="${Q - 18 - i * 13}" r="3.4" fill="${W}"/>`).join('')}</g>`;
      const bank = 'M22,338 C90,316 410,316 478,338 L490,470 C400,492 100,492 10,470 Z';
      return `<circle data-edge="" cx="${C}" cy="${Q}" r="208" fill="${D}" stroke="${K}" stroke-width="13"/>` + ring(189, 44, 11, [Pk, W, P])
        + `<circle cx="${C}" cy="${Q}" r="172" fill="${G}" stroke="${K}" stroke-width="5"/>` + ring(105, 34, 6.5, [Y, W]) + `<circle cx="${C}" cy="${Q}" r="95" fill="${L}" stroke="${D}" stroke-width="4"/>`
        + num + [0, 90, 270].map(thistle).join('')
        + hand(0, 96, 8, P) + hand(30, 74, 9, P) + `<circle cx="${C}" cy="${Q}" r="15" fill="${Y}" stroke="${K}" stroke-width="5"/>`
        + solid(bank, P, 12) + `<path d="M36,352 C100,332 400,332 464,352 L474,458 C390,477 110,477 26,458 Z" fill="none" stroke="${Y}" stroke-width="7" stroke-dasharray="0.1 13" stroke-linecap="round"/>`
        + arcText('ed69a', 'EDINBURGH', 'M50,408 C130,390 370,390 450,408', 54, W, 352) + arcText('ed69b', 'ALL-STAR GAME · 1969', 'M50,446 C130,459 370,459 450,446', 29, Y, 370); } };

  out['allstar_1970.png'] = { colors: ['#B87333', '#0E6E8C'], about: 'Tampa Bay hosts the 1970 All-Star Game. At Tarpon Springs, on the north side of the bay, Greek divers from the Dodecanese islands came in 1905 to work the sponge beds of the Gulf, and made the town the sponge capital of the world; their families still run the boats and the docks. The crest is a sponge diver\'s copper and brass helmet, bolted to its breastplate, with the Gulf, its sponges and a rising sun in the front window.',
    svg: () => { const Cu = '#C27B3E', Cd = '#8A4F22', Cl = '#E5AC72', B = '#E3B94A', T = '#0E6E8C', Tl = '#46B3C4', S = '#E8C870', O = '#F26B3A', N = '#0B2F45';
      const bolt = (x, y, r = 9) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${B}" stroke="${K}" stroke-width="4"/><path d="M${(x - r * 0.5).toFixed(1)},${y.toFixed(1)} h${r}" stroke="${Cd}" stroke-width="2.5"/>`;
      const sponge = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30,18 C-42,0 -30,-20 -12,-18 C-6,-32 18,-30 20,-16 C38,-14 40,8 30,18 Z" fill="${S}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${[[-18, 0], [-4, -10], [8, 3], [20, -2], [-6, 9], [10, -16]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="4" ry="3" fill="#9A6B25"/>`).join('')}</g>`;
      const rays = Array.from({ length: 9 }, (_, i) => { const a = Math.PI + (i + 0.5) * Math.PI / 9; return `M${(250 + 48 * Math.cos(a)).toFixed(1)},${(202 + 48 * Math.sin(a)).toFixed(1)} L${(250 + 88 * Math.cos(a)).toFixed(1)},${(202 + 88 * Math.sin(a)).toFixed(1)}`; }).join(' ');
      const plate = 'M112,322 H388 C440,332 474,372 486,470 C400,492 100,492 14,470 C26,372 60,332 112,322 Z';
      return solid('M58,166 h40 v88 h-40 Z M402,166 h40 v88 h-40 Z', B, 11)
        + solid('M218,12 H282 V46 H218 Z', B, 11)
        + solid('M250,34 C362,34 420,112 420,204 C420,262 402,300 380,330 H120 C98,300 80,262 80,204 C80,112 138,34 250,34 Z', Cu, 13)
        + `<path d="M112,196 C112,126 154,74 214,62" fill="none" stroke="${Cl}" stroke-width="13" stroke-linecap="round"/><path d="M392,226 C390,264 380,288 366,310" fill="none" stroke="${Cd}" stroke-width="13" stroke-linecap="round"/>`
        + `<circle cx="250" cy="196" r="116" fill="${B}" stroke="${K}" stroke-width="8"/>` + Array.from({ length: 12 }, (_, i) => { const a = (i + 0.5) * Math.PI / 6; return bolt(250 + 103 * Math.cos(a), 196 + 103 * Math.sin(a), 8); }).join('')
        + `<defs><clipPath id="tb70"><circle cx="250" cy="196" r="87"/></clipPath></defs><g clip-path="url(#tb70)"><rect x="160" y="100" width="180" height="104" fill="#FBD9A0"/><path d="${rays}" stroke="${O}" stroke-width="9"/><circle cx="250" cy="202" r="38" fill="${O}"/><rect x="160" y="202" width="180" height="90" fill="${T}"/><path d="M160,214 q15,-9 30,0 t30,0 t30,0 t30,0 t30,0 t30,0 M150,232 q15,-9 30,0 t30,0 t30,0 t30,0 t30,0 t30,0" fill="none" stroke="${Tl}" stroke-width="5"/>${sponge(214, 262, 0.8)}${sponge(274, 258, 0.95)}</g><circle cx="250" cy="196" r="87" fill="none" stroke="${K}" stroke-width="8"/>`
        + `<path d="M190,150 C200,132 214,122 230,117" fill="none" stroke="${W}" stroke-width="8" stroke-linecap="round" opacity=".85"/>`
        + solid(plate, Cu, 13) + `<path d="M118,342 H382 C424,350 450,384 462,454 C380,470 120,470 38,454 C50,384 76,350 118,342 Z" fill="${N}" stroke="${B}" stroke-width="6"/>`
        + [[92, 337], [408, 337], [34, 416], [466, 416]].map(([x, y]) => bolt(x, y, 10)).join('')
        + t('TAMPA BAY', 250, 406, 56, W, 330) + t('ALL-STAR GAME 1970', 250, 444, 30, B, 366, { sans: true }); } };

  return out;
};
