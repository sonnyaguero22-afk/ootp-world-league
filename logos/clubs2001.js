// 2001: the first logos of the two clubs that join, San Pedro de Macorís and Brussels, and that year's All-Star Game in Dubai.
// `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const g = (t, inner) => `<g transform="${t}">${inner}</g>`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const at = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  const P = q => q.map(n1).join(',');
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  const grad = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;

  // ---------- San Pedro de Macorís: a star of sugar cane ----------
  out['san_pedro_de_macoris_estrellas.png'] = { colors: ['#0F6B3F', '#F6C445', '#FFF6E0'],
    about: 'Estrellas means stars, and this one is cut from the cane field: five stalks of ripe sugar cane, woven over and under each other and tied at the points, with the leaves still on. The town was built on sugar. The first mill at San Pedro de Macorís began to grind in January 1879, others followed, and Cubans who had left their island during its wars with Spain brought the business and, with it, baseball. The town came to be called the cradle of shortstops. The Estrellas joined in 2001 and share the Caribbean division with Santo Domingo and Santiago.',
    svg: () => { const G = '#0F6B3F', GL = '#2E9A5B', GH = '#8FD08A', GD = '#08482A', K = '#04261A', Y = '#F6C445', YL = '#FFE08A', YH = '#FFF6CF', YD = '#C98A17', YX = '#7F5208', C = '#FFF6E0', R = '#D8B98A', RD = '#7A5A30', FN = 'Forte, Brush Script MT, cursive';
      const c = [250, 236], RR = 250, V = [0, 1, 2, 3, 4].map(i => at(c[0], c[1], RR, -90 + i * 72)), W = 50;
      const E = [0, 1, 2, 3, 4].map(i => [V[i], V[(i + 2) % 5]]), len = Math.hypot(E[0][0][0] - E[0][1][0], E[0][0][1] - E[0][1][1]);
      // one stalk, drawn along x
      const nodes = [.09, .2, .315, .43, .545, .66, .775, .89];
      const body = L => { const a = -16, b = L + 16, h = W / 2 - 3, side = s => nodes.map(t => { const x = t * L; return `L${n1(s * (x - s * 11))},${0}`; }), up = nodes.map(t => `${n1(t * L - 14)},${-h} Q${n1(t * L)},${-h - 7} ${n1(t * L + 14)},${-h}`), dn = nodes.map(t => `${n1(t * L + 14)},${h} Q${n1(t * L)},${h + 7} ${n1(t * L - 14)},${h}`).reverse(); return `M${a},${-h} L${up.join(' L')} L${b},${-h} L${b},${h} L${dn.join(' L')} L${a},${h} Z`; };
      const stalk = (i, id = 'spc') => { const [a, b] = E[i], ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, up = Math.abs(ang) > 90, d = body(len);
        return `<g transform="translate(${P(a)}) rotate(${n1(ang)})${up ? ` translate(${n1(len)} 0) rotate(180)` : ''}">` + p(d, Y, 10, K) + clip(id + i, d, `<rect x="-20" y="${-W / 2}" width="${len + 40}" height="${W}" fill="url(#spg)"/>` + range(7, k => { const x = nodes[k] * len; return p(`M${n1(x + 6)},-30 H${n1(x + 19)} Q${n1(x + 12)},0 ${n1(x + 19)},30 H${n1(x + 6)} Z`, GL, 0, 'none', ' opacity=".55"') + ln(`M${n1(x + 25)},-10 H${n1(x + 36)}`, YH, 5); })
          + nodes.map(t => { const x = n1(t * len); return ln(`M${x},-34 V34`, YX, 15) + ln(`M${x},-34 V34`, YL, 9) + [-18, -6, 6, 18].map(y => dot(x, y, 2.3, YX)).join('') + ln(`M${n1(+x + 7)},-34 V34`, K, 3.5); }).join('')) + '</g>'; };
      // where stalk i passes over another: a window on the crossing
      const X = (p1, p2, p3, p4) => { const d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]), m = p1[0] * p2[1] - p1[1] * p2[0], n = p3[0] * p4[1] - p3[1] * p4[0]; return [(m * (p3[0] - p4[0]) - (p1[0] - p2[0]) * n) / d, (m * (p3[1] - p4[1]) - (p1[1] - p2[1]) * n) / d]; };
      const over = i => { const q = X(...E[i], ...E[(i + 1) % 5]); return `<clipPath id="spo${i}"><circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="37"/></clipPath><g clip-path="url(#spo${i})">${stalk(i, 'spd')}</g>`; };
      // leaves at each point
      const leaf = (l, w, b, f, f2) => { const d = `M0,14 C${-w},${-l * .3} ${-w * .7 + b * .4},${-l * .7} ${b},${-l} C${w * .5 + b * .5},${-l * .66} ${w},${-l * .3} 0,14 Z`; return [d, p(d, f, 8, K) + p(`M0,10 C${w},${-l * .3} ${w * .5 + b * .5},${-l * .66} ${b},${-l} C${b * .55},${-l * .6} ${w * .1},${-l * .3} 0,10 Z`, f2) + ln(`M0,0 C${w * .1},${-l * .3} ${b * .55},${-l * .6} ${b * .9},${-l * .9}`, GH, 3)]; };
      const LV = [[128, 13, -62, -12], [128, 13, 62, 12], [150, 14, -26, -3], [136, 14, 30, 5]].map(([l, w, b, r], i) => [leaf(l, w, b, i % 2 ? GL : G, i % 2 ? G : GD), r]);
      const tuft = i => `translate(${P(at(c[0], c[1], RR - 6, -90 + i * 72))}) rotate(${i * 72})`;
      const leaves = i => g(tuft(i), LV.map(([l, r]) => g(`rotate(${r})`, l[1])).join(''));
      const tie = i => g(tuft(i), p('M-31,-15 Q0,-24 31,-15 L31,14 Q0,5 -31,14 Z', R, 8, K) + [-7, 2].map(y => ln(`M-30,${y} Q0,${y - 9} 30,${y}`, RD, 4)).join('') + ln('M-26,-13 Q0,-20 26,-13', YH, 3));
      // the cut ends at the bottom: wet white pith
      const butt = i => g(tuft(i), [-17, 17].map(x => p(`M${x - 21},0 V-32 H${x + 21} V0 Z`, 'url(#spb)', 7, K)).join('') + [-17, 17].map((x, j) => `<ellipse cx="${x}" cy="${-34 + j * 3}" rx="22" ry="16" fill="${YD}" stroke="${K}" stroke-width="7"/><ellipse cx="${x}" cy="${-35 + j * 3}" rx="15" ry="9.5" fill="${YH}"/>` + [-7, 0, 7].map(u => dot(x + u, -35 + j * 3 + (u ? 1 : -3), 1.8, YD)).join('')).join('')), TOPS = [0, 1, 4];
      const STAR = poly(V.flatMap((v, i) => [v, at(c[0], c[1], RR * .382, -54 + i * 72)]));
      const word = (dx, dy, f, e = '') => g(`translate(${250 + dx} ${302 + dy}) rotate(-5) scale(1 .98)`, text(0, 0, 142, f, FN, 'Estrellas', fit(500) + e));
      const TAIL = 'M62,336 C180,350 330,338 474,302 C466,322 456,334 444,342 C320,372 170,382 74,374 C80,362 76,348 62,336 Z';
      const sil = (col, w) => E.map(([a, b]) => ln(`M${P(a)} L${P(b)}`, col, W + w)).join('') + p(STAR, col, w, col) + TOPS.map(i => g(tuft(i), LV.map(([l, r]) => g(`rotate(${r})`, p(l[0], col, w, col))).join(''))).join('') + [2, 3].map(i => g(tuft(i), p('M-34,-44 H34 V14 H-34 Z', col, w + 10, col))).join('') + word(0, 0, col, halo(col, w + 12)) + p(TAIL, col, w, col);
      return `<defs>${grad('spg', [[0, YL], [.22, YH], [.36, YL], [.6, Y], [.85, YD], [1, YX]])}${grad('spw', [[0, '#FFFFFF'], [.5, C], [.52, YL], [1, Y]])}${grad('spb', [[0, YL], [.3, YH], [.6, Y], [1, YD]], 1, 0)}<path id="spt" d="M78,369 C180,378 320,367 446,333"/></defs>` + box(-140, -174, 780, 684)
        + sil(K, 46) + sil(C, 31) + sil(K, 13)
        + p(STAR, G) + clip('sps', STAR, range(10, i => p(poly([c, at(c[0], c[1], 260, i * 36 - 6), at(c[0], c[1], 260, i * 36 + 6)]), GD)))
        + TOPS.map(leaves).join('') + [0, 1, 2, 3, 4].map(i => stalk(i)).join('') + [0, 1, 2, 3, 4].map(over).join('') + [2, 3].map(butt).join('') + [0, 1, 2, 3, 4].map(tie).join('')
        + word(5, 9, K, halo(K, 26)) + p(TAIL, K, 18, K) + word(0, 0, K, halo(K, 26)) + p(TAIL, G, 0) + ln('M80,343 C190,354 330,344 458,313', GL, 4) + word(3, 5, GD, halo(GD, 8)) + word(0, 0, 'url(#spw)', halo(C, 3))
        + onPath('spt', 23, C, 'Rockwell, DejaVu Serif, serif', 'SAN PEDRO DE MACORÍS', 340, ' font-weight="800"'); } };

  // ---------- Brussels: an atom that is an iris ----------
  out['brussels_atoms.png'] = { colors: ['#5F7F93', '#E2472F', '#FFFFFF'],
    about: 'The orbits of an atom and the petals of an iris, which come to the same number of loops. The marsh iris stood for Brussels, a city founded on marshy ground, long before there was a Brussels region to fly it: the region was set up in 1989 and took the flower for its flag in 1991. Here three rings of wrought iron cross to make its six petals, with red glass for the electrons. The curls of the iron follow the whiplash line of Art Nouveau, which Victor Horta brought into the city\'s houses with the Hôtel Tassel, finished in 1893. The name of the city is given twice, in French and in Dutch. The Atoms joined in 2001.',
    svg: () => { const S = '#5F7F93', SL = '#8FAEC0', SH = '#CFDFE8', SD = '#3B5566', SX = '#22343F', K = '#101B22', R = '#E2472F', RL = '#FF8A6B', RH = '#FFD2C2', RD = '#9C2413', W = '#FFFFFF', WS = '#E3ECF1', FN = 'Harrington, DejaVu Serif, serif';
      const cx = 250, cy = 214, half = 'C392,-22 482,70 482,200 C482,262 452,296 446,330 C442,356 464,374 500,368 C492,458 366,500 250,582', mir = 'C134,500 8,458 0,368 C36,374 58,356 54,330 C48,296 18,262 18,200 C18,70 108,-22 250,-22 Z';
      const CR = `M250,-22 ${half} ${mir}`;
      const rx = 176, ry = 66, orb = a => `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" transform="rotate(${a})" `, A3 = [90, 30, 150];
      const pt = (a, t) => { const x = rx * Math.cos(t * Math.PI / 180), y = ry * Math.sin(t * Math.PI / 180), r = a * Math.PI / 180; return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)]; };
      // a petal, pointing up, inside one end of an orbit
      const PET = 'M0,0 C-22,-30 -80,-74 -80,-120 C-80,-146 -58,-150 -44,-158 C-28,-170 -14,-164 0,-178 C14,-164 28,-170 44,-158 C58,-150 80,-146 80,-120 C80,-74 22,-30 0,0 Z';
      const petal = (a, fall, i) => g(`rotate(${a})${fall ? '' : ' scale(.94)'}`, p(PET, fall ? W : SL, 7, K) + clip('bxp' + i, PET, (fall ? p('M0,0 C20,-60 66,-90 40,-180 H90 V0 Z', WS) + p('M0,0 C-20,-60 -66,-90 -52,-180 H-90 V0 Z', WS, 0, 'none', ' opacity=".6"') : p('M0,0 C26,-50 50,-90 26,-180 H90 V0 Z', S) + p('M-8,-20 C-40,-70 -66,-100 -44,-158 C-24,-110 -14,-70 -8,-20 Z', SH))
        + [-34, -18, 18, 34].map(x => ln(`M${x * .2},-30 C${x * .5},-70 ${x * 1.05},-100 ${x},-150`, fall ? SL : SD, 3.4)).join('')) + (fall ? p('M0,-30 C-28,-70 -24,-108 0,-146 C24,-108 28,-70 0,-30 Z', R, 4, RD) + ln('M-3,-66 C-7,-84 -5,-100 -1,-118', RL, 4) : ln('M0,-40 V-138', SD, 4)) + p(PET, 'none', 7, K));
      const iron = a => orb(a) + `fill="none" stroke="${K}" stroke-width="17"/>` + orb(a) + `fill="none" stroke="${SD}" stroke-width="9"/>` + orb(a) + `fill="none" stroke="${SH}" stroke-width="3"/>`;
      const ball = (x, y, r, f = [R, RL, RH, RD]) => dot(x, y, r, f[3], 7, K) + dot(x - r * .1, y - r * .12, r * .84, f[0]) + dot(x - r * .22, y - r * .26, r * .5, f[1]) + `<ellipse cx="${n1(x - r * .32)}" cy="${n1(y - r * .4)}" rx="${n1(r * .26)}" ry="${n1(r * .18)}" fill="${W}"/>`;
      const WB = [WS, W, W, SL];
      const nuc = [[-15, -10, WB], [15, -11, 0], [0, 17, WB], [-19, 12, 0], [19, 12, WB], [0, -22, 0], [0, 0, 0]].map(([x, y, f]) => ball(x * 1.2, y * 1.2, 17, f || undefined)).join('');
      const EL = [pt(90, 180), pt(30, 0), pt(150, 0)];
      const word = (dy, f, e = '') => g(`translate(0 ${dy})`, onPath('bxw', 116, f, FN, 'ATOMS', 362, e));
      const CURL = 'M196,330 C190,364 214,392 246,378 C264,368 258,344 242,348 C232,352 236,364 244,362';
      const scroll = s => g(`translate(250 0) scale(${s} 1)`, ln(CURL, K, 22) + ln(CURL, S, 12) + ln('M194,334 C190,364 214,388 244,374', SH, 4));
      return `<defs>${grad('bxr', [[0, W], [.5, W], [.52, WS], [1, SH]])}<path id="bxw" d="M40,462 Q250,484 460,462"/><path id="bxf" d="M${P(at(cx, cy, 196, 176))} A196,196 0 0 1 ${P(at(cx, cy, 196, 268))}"/><path id="bxn" d="M${P(at(cx, cy, 196, -86))} A196,196 0 0 1 ${P(at(cx, cy, 196, 2))}"/></defs>` + box(-30, -46, 560, 654)
        + p(CR, K, 46, K) + p(CR, W, 31, W) + p(CR, K, 15, K) + p(CR, SX)
        + clip('bxc', CR, p('M-10,336 Q250,400 510,336 V600 H-10 Z', K) + p('M-10,344 Q250,408 510,344 V600 H-10 Z', R) + p('M250,470 L-10,600 H510 Z', RD, 0, 'none', ' opacity=".45"') + dot(cx, cy, 183, SX, 7, K)
          + range(12, i => p(poly([[cx, cy], at(cx, cy, 180, i * 30 + 7.5), at(cx, cy, 180, i * 30 + 22.5)]), SD, 0, 'none', ' opacity=".6"')))
        + p(CR, 'none', 9, K)
        + onPath('bxf', 33, W, FN, 'BRUXELLES', 262, ' font-weight="700"' + halo(W, 1.2)) + onPath('bxn', 33, W, FN, 'BRUSSEL', 222, ' font-weight="700"' + halo(W, 1.2))
        + g(`translate(${cx} ${cy})`, [60, 180, 300].map((a, i) => petal(a, 0, i)).join('') + [0, 120, 240].map((a, i) => petal(a, 1, i + 3)).join('') + A3.map(iron).join('') + nuc + EL.map(q => ball(q[0], q[1], 22)).join(''))
        + scroll(1) + scroll(-1)
        + word(7, K, halo(K, 20)) + word(0, K, halo(K, 20)) + word(0, W, halo(W, 6)) + word(0, 'url(#bxr)') + text(250, 532, 38, W, FN, '2001', fit(84) + ' font-weight="700"' + halo(W, 1)); } };

  // ---------- The 2001 All-Star Game, Dubai: a hand painted with henna ----------
  out['allstar_2001.png'] = { colors: ['#0C7C86', '#8A2A1C', '#EDB07A', '#E9B93C'],
    about: 'Dubai hosts the 2001 All-Star Game and puts up a hand for it, painted with henna for the occasion. The leaves are dried, ground and mixed to a paste, and what the paste leaves behind when it is brushed off is a red-brown stain. In the Emirates it belongs to weddings and feast days. The star in the palm holds مباراة النجوم, the match of the stars. The gold bangles are for the city of the gold souk, and the silver braid on the sleeve is talli, which Emirati women weave by hand to trim the collars and cuffs of their dresses.',
    svg: () => { const K = '#1A0F14', H = '#8A2A1C', HD = '#5E160E', S = '#EDB07A', SL = '#FBD0A0', SD = '#C9824E', SX = '#9C5A30', T = '#0C7C86', TL = '#2BB0B4', TD = '#07545E', TX = '#043840', Y = '#E9B93C', YL = '#FFE08A', YH = '#FFF8DA', YD = '#9A6A10', W = '#FFFFFF', V = '#DDE6EA', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif', AR = 'Dubai, Tahoma, sans-serif';
      // fingers: base, tip, width
      const F = [[[172, 236], [104, 112], 56], [[208, 210], [180, 54], 61], [[256, 204], [258, 22], 63], [[306, 212], [338, 58], 61], [[322, 336], [428, 196], 64]];
      const PALM = 'M146,214 C150,186 340,176 346,214 C350,246 352,262 372,262 L352,344 C340,380 322,392 320,472 H180 C180,396 152,356 148,310 Z';
      const hand = (col, w) => F.map(([a, b, r]) => ln(`M${P(a)} L${P(b)}`, col, r + w)).join('') + p(PALM, col, w, col);
      const SL1 = 'M158,462 H342 C356,496 400,516 470,530 L450,642 Q250,684 50,642 L30,530 C100,516 144,496 158,462 Z';
      const sil = (col, w) => hand(col, w) + p(SL1, col, w, col) + p('M176,410 H324 L342,470 H158 Z', col, w, col);
      const fing = ([a, b, r], i) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 90, h = r / 2, th = i === 4;
        const d = `M${-h},0 V${-L} A${h},${h} 0 0 1 ${h},${-L} V0 Z`, y0 = -L + 14, lf = (y, s) => p(`M0,${y} C${-s},${y - 10} ${-s},${y - 26} 0,${y - 36} C${s},${y - 26} ${s},${y - 10} 0,${y} Z`, H) + ln(`M0,${y - 6} V${y - 27}`, S, 2.6);
        return `<g transform="translate(${P(a)}) rotate(${n1(an)})">` + clip('dbf' + i, d, ln(`M${-h},-34 V${-L} A${h},${h} 0 0 1 ${h},${-L} V-34`, SX, 7) + p(`M${h - 13},30 V${-L - 40} H50 V30 Z`, SD, 0, 'none', ' opacity=".75"') + p(`M${-h},30 V${-L - 40} H${-h + 9} V30 Z`, SL)
          // the dipped fingertip, then bands and leaves down the finger
          + p(`M-40,${y0} Q0,${y0 + 16} 40,${y0} V${-L - 50} H-40 Z`, H) + p(`M8,${y0 + 8} Q30,${y0 + 6} 40,${y0} V${-L - 50} H22 Q18,${y0 - 30} 8,${y0 + 8} Z`, HD) + ln(`M${-h + 12},${-L + 2} Q${-h + 13},${-L - 13} -4,${-L - 20}`, '#C9604A', 5)
          + ln(`M-40,${y0 + 11} Q0,${y0 + 27} 40,${y0 + 11}`, H, 4) + range(5, k => dot(-24 + k * 12, y0 + 27 + (4 - (k - 2) ** 2) * 1.6, 3.4, H))
          + (th ? lf(y0 + 82, 13) : lf(y0 + 82, 12) + ln(`M-40,${y0 + 92} Q0,${y0 + 104} 40,${y0 + 92} M-40,${y0 + 101} Q0,${y0 + 113} 40,${y0 + 101}`, H, 3.6) + (L > 170 ? lf(y0 + 143, 11) : ''))) + '</g>'; };
      const M = [246, 306], oct = r => [0, 45].map(a => `<rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" transform="rotate(${a})" `);
      const star8 = (r, f, w, s) => `<g>${oct(r).map(q => q + `fill="${s}" stroke="${s}" stroke-width="${2 * w}" stroke-linejoin="miter"/>`).join('')}${oct(r).map(q => q + `fill="${f}"/>`).join('')}</g>`;
      const bangle = (y, h, w) => p(`M${250 - w},${y} Q250,${y + 16} ${250 + w},${y} V${y + h} Q250,${y + h + 16} ${250 - w},${y + h} Z`, 'url(#dbg)', 5, K) + range(13, i => { const t = -1 + i / 6, x = 250 + t * (w - 9); return dot(x, y + h / 2 + 8 * (1 - t * t), h * .22, YH, 2, YD); });
      const talli = (y0, b, w0, k) => ln(`M${250 - w0},${y0} Q250,${y0 + b} ${250 + w0},${y0}`, K, k + 7) + ln(`M${250 - w0},${y0} Q250,${y0 + b} ${250 + w0},${y0}`, V, k) + range(27, i => { const t = -1 + i / 13, x = 250 + t * (w0 - 4), y = y0 + b / 2 * (1 - t * t); return ln(`M${n1(x - 5)},${n1(y - k / 2 + 2)} L${n1(x)},${n1(y + k / 2 - 2)} L${n1(x + 5)},${n1(y - k / 2 + 2)}`, i % 2 ? T : YD, 2.6); });
      const tx = (id, s, t, w) => (dy, f, e = '') => g(`translate(0 ${dy})`, onPath(id, s, f, FN, t, w, e)), A = tx('dba', 56, 'ALL-STAR GAME', 372), B = tx('dbb', 34, 'DUBAI 2001', 268);
      return `<defs>${grad('dbg', [[0, YL], [.3, YH], [.55, Y], [1, YD]])}${grad('dbs', [[0, TL], [.3, T], [1, TD]])}<path id="dba" d="M50,596 Q250,634 450,596"/><path id="dbb" d="M60,634 Q250,672 440,634"/></defs>` + box(8, -33, 484, 720)
        + sil(K, 46) + sil(W, 32) + sil(K, 15)
        + hand(S, 0) + clip('dbp', PALM, p('M330,190 C352,280 330,350 316,440 H380 V190 Z', SD, 0, 'none', ' opacity=".75"') + p('M140,200 H154 C156,300 176,380 194,440 H140 Z', SL))
        + F.map(fing).join('')
        + ln('M178,222 L170,204 M233,206 V188 M281,206 L283,188', SX, 5)
        + g(`translate(${M})`, range(16, i => { const [x, y] = at(0, 0, 96, i * 22.5); return dot(x, y, i % 2 ? 3.6 : 5.4, H); }) + star8(62, S, 5, H) + star8(54, H, 0, H))
        + g(`translate(${M})`, text(0, -3, 45, YH, AR, 'مباراة', ' font-weight="700" direction="rtl"') + text(0, 36, 45, YH, AR, 'النجوم', ' font-weight="700" direction="rtl"'))
        + p(SL1, 'url(#dbs)', 0) + clip('dbq', SL1, p('M200,440 C190,480 130,500 90,540 H140 C180,510 214,490 222,440 Z M300,440 C312,480 370,500 410,540 H360 C320,510 288,490 280,440 Z', TD, 0, 'none', ' opacity=".7"') + p('M20,536 Q250,572 480,536 V700 H20 Z', TX) + talli(488, 34, 150, 15) + talli(533, 44, 236, 17) + talli(645, 46, 236, 13)) + p(SL1, 'none', 8, K)
        + bangle(412, 20, 78) + bangle(436, 22, 86)
        + A(3, K, halo(K, 8)) + A(0, YH) + B(0, YL); } };

  return out;
};
