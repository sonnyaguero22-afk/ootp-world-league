// The 1976 World Baseball Classic, held in Lisbon, and four of the national crests due before it (CLASSIC.md,
// data/classic-crests.json), by the rule set with logos/classics1964.js: the crest of a baseball team, built on the country's
// own emblem in a shape of its own. make.js passes in its drawing helpers; `data-edge` marks the outline the renderer trims to.
module.exports = ({ SERIF, SANS }) => {
  const K = '#111', W = '#fff', out = {};
  const word = (s, x, y, size, len, fill, lines, f = SANS) => lines.concat([[fill, 0]]).map(([c, w]) => `<text x="${x}" y="${y}" ${f} font-size="${size}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" text-anchor="middle"${len ? ` textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''}>${s}</text>`).join('');
  const on = (s, d, id, size, fill, len, f = SANS) => `<defs><path id="${id}" d="${d}"/></defs><text ${f} font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
  // One animal from many parts: limbs [d, width] are strokes, shapes [d] are filled; the black goes under all of them, so they join up.
  const body = (parts, fill, e = 13) => parts.map(([d, w]) => w ? `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + e}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${d}" fill="${K}" stroke="${K}" stroke-width="${e}" stroke-linejoin="round"/>`).join('')
    + parts.map(([d, w]) => w ? `<path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${d}" fill="${fill}"/>`).join('');
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const shape = (d, f, w = 7, edge = false) => `<path${edge ? ' data-edge=""' : ''} d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const bat = (x, y, a, L, edge = true, c = '#D29A5B') => `<g transform="translate(${x} ${y}) rotate(${a})"><path ${edge ? 'data-edge=""' : ''} d="M-7,0 V${-L * 0.35} C-8,${-L * 0.55} -19,${-L * 0.62} -19,${-L * 0.8} V${-L + 14} Q0,${-L - 10} 19,${-L + 14} V${-L * 0.8} C19,${-L * 0.62} 8,${-L * 0.55} 7,${-L * 0.35} V0 Z" fill="${c}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="0" cy="2" rx="14" ry="8" fill="${c}" stroke="${K}" stroke-width="8"/></g>`;
  // The two seams of a ball of radius r at the origin, each with its stitches.
  const seams = (r, c, w = 4) => [-1, 1].map(m => { const R = r * 0.9, X = m * r * 1.2, n = 5; let s = ''; for (let i = -n; i <= n; i++) { const a = i * 0.155, ca = Math.cos(a), sa = Math.sin(a); s += `M${(X - m * (R - r * 0.1) * ca).toFixed(1)},${((R - r * 0.1) * sa).toFixed(1)} L${(X - m * (R + r * 0.1) * ca).toFixed(1)},${((R + r * 0.1) * sa).toFixed(1)} `; }
    const e = 0.93, ce = Math.cos(e), se = Math.sin(e); return line(`M${(X - m * R * ce).toFixed(1)},${(-R * se).toFixed(1)} A${R},${R} 0 0 ${m > 0 ? 0 : 1} ${(X - m * R * ce).toFixed(1)},${(R * se).toFixed(1)}`, c, w) + line(s, c, w * 0.8); }).join('');

  out['classic_1976.png'] = { colors: ['#17305E', '#D8232A'],
    about: 'Lisbon held the Classic in March 1976, in the spring between the Carnation Revolution and the constitution that the elected assembly approved on April 2. March is also when the swallows come back. The potter Rafael Bordalo Pinheiro made them in clay from 1891, and clay swallows hang on the walls of houses all over Portugal, a sign of home and of those who return to it. This one has a baseball for a breast. It flies over the city\'s own paving, black and white stone set by hand, in the waves called Mar Largo, the wide sea, first laid in Rossio square in 1848 and 1849.',
    svg: () => { const N = '#17305E', Rd = '#D8232A', S = '#F6F1E4', B2 = '#3F6DB0';
      const T = 115, wave = (y, A, ph, back) => { const xs = []; for (let i = 0; i <= 92; i++) xs.push(20 + i * 5); if (back) xs.reverse(); return xs.map(x => `${x},${(y + A * Math.sin(2 * Math.PI * (x - 20) / T + ph)).toFixed(1)}`).join(' L'); };
      const band = (y1, y2, A, c, p1 = 0, p2 = 0) => `<path d="M${wave(y1, A, p1)} L${wave(y2, A, p2, true)} Z" fill="${c}"/>`;
      const P = `M${wave(262, 13, 0)} L${wave(470, 13, 0, true)} Z`;
      let grid = ''; for (let i = 0; i < 24; i++) grid += `M${wave(250 + i * 11, 13, 0)} `; for (let x = 31; x < 480; x += 11) grid += `M${x},240 V490 `;
      const wing = m => `M0,-62 C${m * 34},-92 ${m * 92},-100 ${m * 138},-70 C${m * 186},-38 ${m * 214},14 ${m * 232},84 C${m * 196},44 ${m * 160},32 ${m * 122},34 C${m * 84},34 ${m * 56},36 ${m * 26},62 Z`;
      const tail = m => `M0,52 L${m * 30},56 C${m * 38},92 ${m * 48},114 ${m * 72},152 C${m * 44},134 ${m * 20},114 0,90 Z`;
      const bd = 'M0,-138 L11,-112 C34,-104 38,-82 40,-60 C58,-30 54,34 24,76 H-24 C-54,34 -58,-30 -40,-60 C-38,-82 -34,-104 -11,-112 Z';
      const sw = [wing(-1), wing(1), tail(-1), tail(1), bd];
      const fe = [-1, 1].map(m => line(`M${m * 70},-54 C${m * 120},-50 ${m * 160},-20 ${m * 196},34 M${m * 66},-30 C${m * 104},-26 ${m * 134},-10 ${m * 160},16 M${m * 66},-6 C${m * 90},-4 ${m * 108},4 ${m * 124},14`, B2, 7) + line(`M${m * 24},86 C${m * 31},102 ${m * 38},114 ${m * 48},128`, W, 6)).join('');
      return `<rect data-edge="" x="2" y="4" width="500" height="486" fill="none"/><clipPath id="lx76"><path d="${P}"/></clipPath><g clip-path="url(#lx76)"><rect width="500" height="500" fill="${S}"/>${band(262, 282, 13, K, 0, .9)}${band(297, 313, 13, K, .9, 0)}${band(426, 442, 13, K, 0, .9)}${band(456, 474, 13, K, .9, 0)}<path d="${grid}" fill="none" stroke="#8d8a80" stroke-width="1.6" opacity=".55"/><path d="M${wave(322, 13, 0)} L${wave(417, 13, 0, true)} Z" fill="${S}"/></g><path data-edge="" d="${P}" fill="none" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>`
        + word('LISBOA', 176, 386, 62, 262, Rd, []) + word('1976', 398, 386, 62, 130, N, []) + word('CLÁSSICO MUNDIAL DE BASEBOL', 250, 411, 21, 416, N, [])
        + `<g transform="translate(250 156) rotate(-9)">${sw.map(d => `<path data-edge="" d="${d}" fill="${W}" stroke="${K}" stroke-width="22" stroke-linejoin="round"/>`).join('')}${sw.map(d => `<path d="${d}" fill="${N}" stroke="${N}" stroke-width="2" stroke-linejoin="round"/>`).join('')}${fe}`
        + `<path d="M0,-112 C28,-104 32,-84 34,-62 C20,-50 -20,-50 -34,-62 C-32,-84 -28,-104 0,-112 Z" fill="${Rd}"/><path d="M0,-140 L9,-114 H-9 Z" fill="${K}"/><circle cx="-22" cy="-94" r="5" fill="${W}"/><circle cx="22" cy="-94" r="5" fill="${W}"/>`
        + `<circle cx="0" cy="4" r="50" fill="${W}" stroke="${K}" stroke-width="7"/>${seams(50, Rd, 4.5)}</g>`; } };

  out['wbc_por_1976.png'] = { colors: ['#046A38', '#DA291C'],
    about: 'On April 25, 1974 young officers ended the Estado Novo, the dictatorship that had ruled Portugal since 1933, with hardly a shot fired by the soldiers. People in the streets of Lisbon handed the soldiers red carnations, and they put them in the barrels of their rifles. The new crest is that flower, red over green like the flag, and its cup is a shield with the round foot of Portuguese heraldry. The five blue shields of the old arms, the quinas, each with its five white dots, take the bases and the mound.',
    svg: () => { const G = '#046A38', Rd = '#DA291C', D = '#A81A14', L = '#F0544A', B = '#1D3F94', Y = '#F4C430';
      // A petal from the origin: narrow at the foot, pinked along the top like a carnation's.
      const petal = (a, l, w, c) => { const n = 7, pts = []; for (let i = 0; i <= n * 2; i++) { const t = i / (n * 2) * 2 - 1, r = l - t * t * l * 0.16 - (i % 2 ? 0 : 17); pts.push(`${(t * w).toFixed(1)},${(-r).toFixed(1)}`); }
        return `<g transform="translate(250 262) rotate(${a})"><path data-edge="" d="M0,0 C${-w * 0.5},${-l * 0.3} ${-w * 1.02},${-l * 0.5} ${pts.join(' L')} C${w * 1.02},${-l * 0.5} ${w * 0.5},${-l * 0.3} 0,0 Z" fill="${c}" stroke="${K}" stroke-width="9" stroke-linejoin="round"/>${line(`M0,${-l * 0.5} V${-l * 0.76} M${-w * 0.34},${-l * 0.54} L${-w * 0.42},${-l * 0.74} M${w * 0.34},${-l * 0.54} L${w * 0.42},${-l * 0.74}`, D, 5)}</g>`; };
      const P = 'M92,218 H408 V326 A158,158 0 0 1 92,326 Z', I = 'M108,234 H392 V326 A142,142 0 0 1 108,326 Z';
      const quina = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20,-23 H20 V4 A20,20 0 0 1 -20,4 Z" fill="${B}" stroke="${W}" stroke-width="13" stroke-linejoin="round"/><path d="M-20,-23 H20 V4 A20,20 0 0 1 -20,4 Z" fill="${B}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${[[-10, -13], [10, -13], [0, -2], [-10, 9], [10, 9]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4.6" fill="${W}"/>`).join('')}</g>`;
      const c = 381, h = 64;
      return [[-72, 216, 62], [72, 216, 62], [-46, 236, 66], [46, 236, 66], [-16, 246, 66], [16, 246, 66]].map(([a, l, w]) => petal(a, l, w, Rd)).join('') + [[-60, 168, 52], [60, 168, 52], [-30, 184, 54], [30, 184, 54], [0, 192, 56]].map(([a, l, w]) => petal(a, l, w, L)).join('') + [[-44, 122, 40], [44, 122, 40], [-15, 134, 42], [15, 134, 42]].map(([a, l, w]) => petal(a, l, w, Rd)).join('')
        + shape(P, Y, 13, true) + `<path d="${I}" fill="${G}" stroke="${K}" stroke-width="4"/>`
        + word('PORTUGAL', 250, 287, 48, 254, W, [])
        + `<path d="M250,${c - h} L${250 + h + 22},${c} L250,${c + h} L${250 - h - 22},${c} Z" fill="${Rd}" stroke="${W}" stroke-width="9" stroke-linejoin="round"/>`
        + quina(250, c - h + 3, .82) + quina(250 + h + 24, c, .82) + quina(250, c + h, .82) + quina(250 - h - 24, c, .82) + quina(250, c, .82); } };

  out['wbc_ita_1976.png'] = { colors: ['#1B5FB4', '#009246'],
    about: 'The emblem of the Republic, signed into use in May 1948, is a white star edged in red on a cogwheel, the sign of work, between a branch of olive and one of oak. The crest builds a team out of it: the cogwheel is a baseball, and the oak has been turned into a bat. The shield is the horse-head, testa di cavallo, a shape of the Italian Renaissance, piped in the green, white and red of the flag. The blue came to Italy\'s teams from the House of Savoy, and they kept it when the kings were gone.',
    svg: () => { const A = '#1B5FB4', G = '#009246', Rd = '#CE2B37', Ol = '#7FA64A';
      const P = 'M250,16 C222,42 184,50 150,44 C120,38 92,28 66,18 C44,52 36,92 52,124 C62,144 80,150 82,172 C84,196 58,214 58,262 C58,356 150,436 250,488 C350,436 442,356 442,262 C442,214 416,196 418,172 C420,150 438,144 448,124 C464,92 456,52 434,18 C408,28 380,38 350,44 C316,50 278,42 250,16 Z';
      const cx = 250, cy = 276, teeth = Array.from({ length: 12 }, (_, i) => `<rect x="${cx - 14}" y="${cy - 112}" width="28" height="40" rx="4" transform="rotate(${i * 30 + 15} ${cx} ${cy})" `);
      const st = (r, q) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? r * q : r; return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + 4 + R * Math.sin(a)).toFixed(1)}`; }).join(' L') + ' Z';
      const leaf = (x, y, a) => `<path d="M0,0 C10,-18 34,-20 52,0 C34,16 10,14 0,0 Z" transform="translate(${x} ${y}) rotate(${a})" fill="${Ol}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
      const stem = 'M262,438 C186,420 118,360 102,226';
      return `<clipPath id="it76"><path d="${P}"/></clipPath><g clip-path="url(#it76)"><rect width="500" height="500" fill="${A}"/>` + [[66, Rd], [50, W], [34, G]].map(([w, c]) => `<path d="${P}" fill="none" stroke="${c}" stroke-width="${w}"/>`).join('') + '</g>' + `<path data-edge="" d="${P}" fill="none" stroke="${K}" stroke-width="13" stroke-linejoin="round"/>`
        + word('ITALIA', 250, 142, 78, 292, W, [[K, 14]], 'font-family="DejaVu Sans, sans-serif" font-style="italic" font-weight="bold"')
        + line(stem, K, 13) + line(stem, '#5B7A32', 5) + leaf(104, 238, -78) + leaf(106, 264, -132) + leaf(110, 280, -34) + leaf(116, 306, -148) + leaf(128, 326, -20) + leaf(140, 350, -170) + leaf(166, 384, 168)
        + bat(240, 436, 41, 252, false)
        + teeth.map(t => t + `fill="${K}" stroke="${K}" stroke-width="15" stroke-linejoin="round"/>`).join('') + `<circle cx="${cx}" cy="${cy}" r="95" fill="${K}"/>` + teeth.map(t => t + `fill="${W}"/>`).join('') + `<circle cx="${cx}" cy="${cy}" r="89" fill="${W}"/><g transform="translate(${cx} ${cy})">${seams(92, Rd, 5)}</g>`
        + `<path d="${st(57, .42)}" fill="${Rd}" stroke="${K}" stroke-width="24" stroke-linejoin="round"/><path d="${st(57, .42)}" fill="${W}" stroke="${Rd}" stroke-width="13" stroke-linejoin="round"/><path d="${st(57, .42)}" fill="${W}"/>`; } };

  out['wbc_eng_1976.png'] = { colors: ['#CE1124', '#1B2A5C'],
    about: 'Two old badges of England in one. The lion looks straight out of the shield, as lions have on the royal arms since Richard I put three on his great seal in the 1190s; one is enough for a ballclub. Its mane spreads into the Tudor rose, which Henry VII made from the red rose of Lancaster and the white rose of York. Between its teeth is a bat.',
    svg: () => { const Rd = '#CE1124', D = '#970C1A', N = '#1B2A5C', G = '#2E7D46', Y = '#F5B921', O = '#C9781B', cx = 250, cy = 214;
      const at = (r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1));
      const five = [-90, -18, 54, 126, 198];
      const pet = (a, r1, w, c) => { const p = (r, b) => at(r, a + b).join(','); return `<path data-edge="" d="M${cx},${cy} L${p(r1 * .62, -34)} C${p(r1 * .98, -w)} ${p(r1 * 1.1, -14)} ${p(r1 * .97, 0)} C${p(r1 * 1.1, 14)} ${p(r1 * .98, w)} ${p(r1 * .62, 34)} Z" fill="${c}" stroke="${K}" stroke-width="11" stroke-linejoin="round"/>`; };
      const barb = a => { const [x, y] = at(200, a), p = at(120, a - 13), q = at(120, a + 13); return `<path data-edge="" d="M${p} Q${at(168, a - 12)} ${x},${y} Q${at(168, a + 12)} ${q} Z" fill="${G}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>`; };
      const locks = (n, r1, r2, tw) => { let d = ''; for (let i = 0; i < n; i++) { const a = i * 360 / n - 90, s = 360 / n; if (!i) d = `M${at(r2, a - s / 2)}`; d += ` Q${at(r1 * .92, a - s * .45)} ${at(r1, a + tw)} Q${at(r1 * .84, a + s * .35)} ${at(r2, a + s / 2)}`; } return d + ' Z'; };
      const face = 'M250,122 C284,120 312,136 316,170 C320,196 312,214 308,232 C304,262 286,280 250,282 C214,280 196,262 192,232 C188,214 180,196 184,170 C188,136 216,120 250,122 Z';
      const eye = m => `<g transform="translate(${cx} 0) scale(${m} 1)"><path d="M18,194 C28,178 46,176 58,184 C52,200 32,206 18,194 Z" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="37" cy="190" r="7.5" fill="${K}"/><path d="M12,180 C26,162 46,160 64,170" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/></g>`;
      const ear = m => `<g transform="translate(${cx} 0) scale(${m} 1)">${shape('M44,146 C44,112 76,98 92,118 C102,140 84,164 62,166 Z', Y, 8)}<path d="M60,142 C62,126 76,120 82,130 C84,142 76,150 66,152 Z" fill="${O}"/></g>`;
      return five.map(a => barb(a + 36)).join('') + five.map(a => pet(a, 208, 38, Rd)).join('') + five.map(a => { const p = at(150, a), q = at(182, a); return line(`M${p} L${q}`, D, 7); }).join('') + five.map(a => pet(a, 158, 37, W)).join('')
        + `<path d="${locks(16, 136, 98, 9)}" fill="${O}" stroke="${K}" stroke-width="10" stroke-linejoin="round"/>` + ear(1) + ear(-1) + shape(face, Y, 9)
        + line('M250,132 V150 M232,136 L236,152 M268,136 L264,152', O, 7) + eye(1) + eye(-1)
        + shape('M200,246 C202,300 224,322 250,322 C276,322 298,300 300,246 Z', Y, 9) + shape('M214,244 C214,290 232,302 250,302 C268,302 286,290 286,244 Z', '#5B1018', 5)
        + bat(24, 268, 86, 452)
        + shape('M218,240 L226,272 L236,244 Z M282,240 L274,272 L264,244 Z', W, 5)
        + shape('M250,214 C276,208 300,222 298,240 C294,254 266,254 250,242 C234,254 206,254 202,240 C200,222 224,208 250,214 Z', '#FFF3D0', 7) + shape('M228,200 H272 C274,214 260,224 250,228 C240,224 226,214 228,200 Z', K, 3)
        + [[222, 234], [232, 242], [214, 242], [278, 234], [268, 242], [286, 242]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.8" fill="${K}"/>`).join('')
        + word('ENGLAND', 250, 446, 82, 424, W, [[K, 42], [N, 30]]).replace('<text', '<text data-edge=""').replace(/(<text[^>]*stroke="#111".*?<\/text>)/, `$1<rect x="70" y="380" width="360" height="66" fill="${N}"/>`); } };

  out['wbc_ned_1974.png'] = { colors: ['#F36C21', '#21468B'],
    about: 'Orange, for the royal House of Orange-Nassau, filled the whole crest for the first time in 1974. The lion is the one from the national arms, which holds a sword in one paw and seven arrows in the other, for the seven provinces that broke away from Spain; the sword has become a bat. It stands at home plate, with the base lines in red, white and blue. The plain geometry and the lower-case name are in the manner of the Dutch designers of the day, Wim Crouwel above all.',
    svg: () => { const O = '#F36C21', B = '#21468B', Rd = '#AE1C28';
      const h = 166, q = (s, x) => `<rect x="${-s}" y="${-s}" width="${2 * s}" height="${2 * s}" transform="translate(250 250) rotate(45)" ${x}/>`;
      const F = `<g transform="translate(250 250) rotate(45)">`;
      const strip = (o, w, c) => `<path d="M${-h},${h - o} H${h - o} V${-h}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="miter"/>`;
      const lion = [
        ['M232,150 H306 C318,190 312,222 318,240 L282,262 C266,240 262,226 240,206 Z'],   // chest, waist and haunch
        ['M286,238 L256,266 V304 H232', 26],                                               // near hind leg
        ['M306,238 L330,264 V292 H308', 24],                                               // far hind leg
        ['M254,196 H196 V176', 24],                                                        // fore paw with the bat
        ['M262,224 H232 L212,244', 24],                                                    // fore paw with the arrows
        ['M314,232 H354 A21,21 0 0 0 354,190 A17,17 0 0 1 368,158', 13],                   // tail
        ['M358,172 V152 A28,28 0 0 1 386,124 V144 A28,28 0 0 1 358,172 Z']];
      // Mane and head, cut from circles and squares: the mane is a disc of rings, the face a profile laid over it.
      const saw = Array.from({ length: 28 }, (_, i) => { const t = i * Math.PI / 14, R = i % 2 ? 60 : 78; return `${(270 + R * Math.cos(t)).toFixed(1)},${(138 + R * Math.sin(t)).toFixed(1)}`; }).join(' L');
      const mane = shape('M' + saw + ' Z', B, 8) + `<circle cx="270" cy="138" r="50" fill="none" stroke="${W}" stroke-width="5"/>`;
      const face = shape('M262,104 V92 A14,14 0 0 1 290,92 V120 Z', W, 7) + shape('M194,122 H222 A26,26 0 0 1 248,96 H258 A34,34 0 0 1 292,130 V146 A34,34 0 0 1 258,180 H214 V164 H232 V154 H194 Z', W, 8) + shape('M200,156 H232 V164 H214 V172 H200 Z', Rd, 0) + shape('M194,122 H212 V136 H194 Z', K, 1) + `<circle cx="240" cy="124" r="7" fill="${K}"/>` + line('M228,110 H250', K, 6)
        + shape('M226,94 L218,56 L236,72 L246,46 L256,72 L274,56 L268,94 Z', '#F4C430', 7);
      return '<rect data-edge="" x="-8" y="-8" width="516" height="516" fill="none"/>' + q(h, `fill="none" stroke="${K}" stroke-width="42" stroke-linejoin="round"`) + q(h, `fill="${O}" stroke="${W}" stroke-width="18" stroke-linejoin="round"`)
        + `<clipPath id="nl74"><rect x="${-h}" y="${-h}" width="${2 * h}" height="${2 * h}"/></clipPath>${F}<g clip-path="url(#nl74)">${strip(24, 56, K)}${strip(57, 10, B)}${strip(67, 10, W)}${strip(77, 10, Rd)}</g></g>`
        + `<g transform="translate(250 250) rotate(45)">${word('neder', -46, h - 11, 52, 0, W, [])}</g><g transform="translate(250 250) rotate(-45)">${word('land', 50, h - 11, 52, 0, W, [])}</g>`
        + '<g transform="translate(4 12)">' + bat(196, 190, -20, 128, false, B) + `<g transform="translate(208 244) rotate(-60)">${[-3, -2, -1, 0, 1, 2, 3].map(i => `<g transform="rotate(${i * 13})"><path d="M0,0 V-62" stroke="${K}" stroke-width="5"/><path d="M0,-74 L7,-58 H-7 Z" fill="${K}"/></g>`).join('')}</g>`
        + body(lion, W, 13) + mane + face
        + line('M240,296 V310 M250,296 V310 M314,285 V298 M323,285 V298', K, 4) + '</g>'; } };
  return out;
};
