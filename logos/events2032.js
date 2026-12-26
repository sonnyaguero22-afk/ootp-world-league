// All-Star Game logos drawn ahead for 2032 to 2034: La Paz, Dar es Salaam and Houston (the World Series of those
// years are in series.js). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);
  // ---------- La Paz: the chola paceña, from behind ----------
  out['allstar_2032.png'] = { colors: ['#6B3A22', '#12958F', '#E5377F', '#F5BE3C'],
    about: "La Paz hosts the 2032 All-Star Game for the first time, and everyone else is standing behind her. The bowler hat, the two long braids and the fringed shawl belong to the chola paceña, whom the city declared part of its intangible cultural heritage in October 2013. How the hat got to Bolivia is a story with several versions. The favorite has a shipment of bowlers meant for British railway workers, which turned out too small and was sold to the women as the latest thing from Europe. None of the versions comes with an invoice. People also say that a hat worn straight means its owner is married and a hat worn to the side means she is not. This one is straight.",
    svg: () => { const K = '#1B0F18', H = '#6B3A22', HL = '#A9653C', HH = '#E0A070', HD = '#3A1B10', T = '#12958F', TL = '#4CCDBF', TD = '#075450', P = '#E5377F', PL = '#FF8DB8', PD = '#96124C', Y = '#F5BE3C', YH = '#FFF0B0', YD = '#B9730F', C = '#FFF8E6', W = '#FFFFFF', B = '#2B1B2C', BL = '#75587C', GR = '#7FD46A', FN = 'Broadway';
      const CROWN = 'M72,136 C66,20 92,-104 250,-104 C408,-104 434,20 428,136 Z';
      const BRIM = 'M-14,112 C-28,86 4,72 22,92 C50,124 146,142 250,142 C354,142 450,124 478,92 C496,72 528,86 514,112 C492,164 376,196 250,196 C124,196 8,164 -14,112 Z';
      const SHAWL = 'M172,232 C120,250 40,268 4,318 C-26,362 -40,440 -52,500 Q250,612 552,500 C540,440 526,362 496,318 C460,268 380,250 328,232 Z';
      const hem = t => { const u = 1 - t; return [u * u * -52 + 2 * u * t * 250 + t * t * 552, u * u * 500 + 2 * u * t * 612 + t * t * 500, (2 * u * 112 - 2 * t * 112) / (2 * u * 302 + 2 * t * 302)]; };
      const FR = Array.from({ length: 27 }, (_, i) => { const [x, y, s] = hem((i + .5) / 27); return [x, y - 4, Math.atan(s) * 180 / Math.PI * -.45]; });
      const TAS = 'M-10,0 H10 L14,50 Q0,60 -14,50 Z';
      const HEAD = 'M160,150 H340 C346,210 318,262 250,264 C182,262 154,210 160,150 Z';
      const fringe = (c, w) => FR.map(([x, y, a]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, p(TAS, c, w, c))).join('');
      const all = (c, w) => p(CROWN, c, w, c) + p(BRIM, c, w, c) + p(SHAWL, c, w, c) + p(HEAD, c, w, c) + fringe(c, w);
      // a braid: plaits left and right down a line from (x0,y0) to (x1,y1)
      const braid = (x0, y0, x1, y1, w, k) => { const a = Math.atan2(x0 - x1, y1 - y0) * 180 / Math.PI, L = Math.hypot(x1 - x0, y1 - y0), h = L / k;
        const PL1 = `M${-w * .1},${h * 1.25} C${-w},${h * .95} ${-w * 1.12},${h * .1} ${-w * .72},${-h * .25} C${-w * .3},${-h * .1} ${w * .3},${h * .4} ${w * .3},${h * .85} C${w * .22},${h * 1.15} ${w * .06},${h * 1.25} ${-w * .1},${h * 1.25} Z`;
        return g(`translate(${x0} ${y0}) rotate(${n1(a)})`, range(k * 2, i => g(`translate(0 ${n1(i * h / 2)}) scale(${i % 2 ? -1 : 1} 1)`, p(PL1, 'url(#as32b)', 6, K), ln(`M${-w * .72},${h * .12} Q${-w * .74},${h * .55} ${-w * .4},${h * .88}`, BL, 5)))); };
      const rose = (x, y, s, a) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M-46,30 C-84,24 -96,52 -104,74 C-70,82 -44,66 -38,40 Z M44,34 C80,34 88,64 90,88 C58,88 38,68 34,44 Z', GR, 7, K), range(5, i => g(`rotate(${i * 72})`, p('M0,-6 C-34,-14 -38,-56 0,-62 C38,-56 34,-14 0,-6 Z', 'url(#as32p)', 7, K), ln('M-14,-46 Q0,-54 14,-46', PL, 5))), dot(0, 0, 17, 'url(#as32y)', 6, K));
      const jd = (f, e = '', dy = 0) => text(250, -20 + dy, 62, f, FN, 'JUEGO DE', fit(236) + e), es = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('as32e', 100, f, FN, 'ESTRELLAS', 306, e));
      const lp = (f, e = '') => onPath('as32l', 60, f, FN, 'LA PAZ 2032', 398, e);
      return `<defs>${lin('as32h', [[0, HH], [.18, HL], [.6, H], [1, HD]])}${lin('as32r', [[0, HL], [.5, H], [1, HD]])}${lin('as32t', [[0, TL], [.4, T], [1, TD]])}${lin('as32y', [[0, YH], [.45, Y], [1, YD]])}${lin('as32p', [[0, PL], [.5, P], [1, PD]])}${lin('as32b', [[0, '#4C364F'], [.6, B], [1, '#130A14']])}<path id="as32e" d="M60,76 Q250,88 440,76"/><path id="as32l" d="M-60,484 Q250,592 560,484"/></defs>` + sil(all, K)
        + fringe(K, 8) + FR.map(([x, y, a]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, p(TAS, 'url(#as32y)', 0), ln('M-5,14 L-7,48 M5,14 L7,48', YD, 3))).join('')
        + p(SHAWL, 'url(#as32t)', 10, K) + clip('as32s', SHAWL, ln('M172,244 C110,262 46,284 20,326 C-4,364 -16,430 -26,484', TL, 8) + ln('M250,240 V600', TD, 60, ' opacity=".4"') + ln('M120,262 C90,330 78,400 74,470 M380,262 C410,330 422,400 426,470', TD, 7, ' opacity=".5"') + rose(88, 352, .92, -14) + rose(412, 352, .92, 14)
          + ln('M-60,470 Q250,584 560,470', K, 88) + ln('M-60,470 Q250,584 560,470', PD, 74) + ln('M-60,467 Q250,581 560,467', P, 62) + ln('M-60,434 Q250,548 560,434 M-60,506 Q250,620 560,506', Y, 6)) + p(SHAWL, 'none', 10, K)
        + p(HEAD, 'url(#as32b)', 9, K) + ln('M250,176 V262', '#C98A5E', 7) + ln('M182,180 Q186,226 226,250 M208,180 Q212,220 238,244 M318,180 Q314,226 274,250 M292,180 Q288,220 262,244', BL, 4.5)
        + [-1, 1].map(s => ln(`M${250 + s * 98},196 V212`, K, 9) + p(`M${250 + s * 98},206 l13,18 l-13,30 l-13,-30 Z`, 'url(#as32y)', 6, K)).join('')
        + braid(212, 238, 222, 420, 36, 6) + braid(288, 238, 278, 420, 36, 6)
        + p(BRIM, 'url(#as32r)', 10, K) + ln('M8,102 C60,150 160,164 250,164 C340,164 440,150 492,102', HD, 9, ' opacity=".7"') + ln('M-2,120 C40,164 150,182 250,182 C350,182 460,164 502,120', HL, 6)
        + p(CROWN, 'url(#as32h)', 10, K) + clip('as32c', CROWN, ln('M100,20 C104,-46 150,-84 214,-90', HH, 12, ' opacity=".9"') + ln('M60,122 Q250,158 440,122', K, 52) + ln('M60,122 Q250,158 440,122', TD, 38) + ln('M60,115 Q250,151 440,115', T, 20)) + p(CROWN, 'none', 10, K) + ln('M66,140 C120,160 190,166 250,166 C310,166 380,160 434,140', K, 8)
        + jd(K, halo(K, 16), 4) + jd(YH, halo(YH, 3)) + es(K, halo(K, 22), 4) + es(C, halo(C, 4.5)) + lp(K, halo(K, 16)) + lp(C, halo(C, 2.5))
        + box(-84, -130, 668, 768); } };

  // ---------- Dar es Salaam: the guineafowl, painted ----------
  out['allstar_2033.png'] = { colors: ['#1F2A5A', '#F6A21C', '#D93A24', '#35B5D6'],
    about: "Dar es Salaam hosts the 2033 All-Star Game for the first time, on a painted board. Edward Tingatinga began to paint there in 1968, wild animals mostly, with the cheapest things to hand, which were squares of ceiling board and bicycle paint. He died in 1972. By then he had followers, and the cooperative they founded still sells the work in the Oyster Bay part of the city, under the one name of Tingatinga. The bird is a guineafowl, whose Swahili name is kanga. So is the name of the printed cotton cloth of the coast, and the usual explanation is that the first ones had spots like the bird's. Mchezo wa Nyota means the game of the stars.",
    svg: () => { const K = '#160F22', N = '#1F2A5A', NL = '#4759A8', ND = '#10163A', Y = '#F6A21C', YL = '#FFD95A', YH = '#FFF3B8', R = '#D93A24', RL = '#FF7A4A', RD = '#8E1712', S = '#35B5D6', SL = '#A5ECFA', SD = '#14708E', G = '#3E9B45', GD = '#1C5A2A', C = '#FFFBEC', W = '#FFFFFF', FN = 'Snap ITC';
      const BOARD = 'M20,-20 L486,-34 L501,428 L2,436 Z';
      const BODY = 'M56,96 C52,150 22,176 18,240 C12,330 104,392 222,392 C340,392 420,352 470,330 C520,312 560,322 584,300 C560,206 470,68 330,48 C240,36 178,84 150,104 C132,116 128,84 124,52 L56,52 Z';
      const HEAD = 'M-46,58 L-12,40 C-14,2 14,-26 50,-26 C54,-54 74,-82 104,-90 C104,-62 104,-44 112,-26 C136,-8 140,34 128,64 C116,92 70,96 40,84 C22,78 6,76 -8,70 Z';
      const WAT = 'M20,78 C2,92 0,124 22,132 C42,128 46,100 42,82 Z';
      const PLATE = 'M10,448 L490,440 C504,440 508,448 508,458 L512,530 C512,542 506,548 494,548 L8,556 C-4,556 -10,550 -10,538 L-6,464 C-6,454 0,448 10,448 Z';
      const LEG = 'M-10,0 H10 L8,44 L40,56 L36,66 L8,60 L-28,68 L-32,58 L-8,44 Z', LG = [[210, 376], [300, 372]];
      const all = (c, w) => [BOARD, BODY, HEAD, WAT, PLATE].map(d => p(d, c, w, c)).join('');
      // the spots: rows that follow the curve of the back, each one a dab with a smaller dab inside it
      const spots = Array.from({ length: 11 }, (_, r) => Array.from({ length: 34 }, (_, i) => { const u = (i + (r % 2) / 2) / 33, x = 14 + u * 580, y = 62 + r * 32 + Math.pow((x - 320) / 250, 2) * 56; const z = 8.2 - Math.abs(u - .5) * 3; return dot(x, y, z, C) + dot(x - 1, y - 1, z * .42, S); }).join('')).join('');
      const wing = 'M196,296 C176,352 262,380 352,364 C430,350 500,318 566,300 C500,296 470,300 430,300 C340,300 270,300 196,296 Z';
      const word = (y, w, z, t) => { const q = (f, e = '', dy = 0) => text(272, y + dy, z, f, FN, t, fit(w) + e); return q(K, halo(K, 26), 5) + q(K, halo(K, 20)) + q('url(#as33y)'); };
      return `<defs>${lin('as33b', [[0, YL], [.45, Y], [.8, RL], [1, R]])}${rg('as33n', [[0, NL], [.5, N], [1, ND]], 'cx=".45" cy=".2" r=".8"')}${lin('as33y', [[0, W], [.35, YH], [1, YL]])}${lin('as33s', [[0, SL], [.5, S], [1, SD]])}${lin('as33r', [[0, RL], [.5, R], [1, RD]])}${lin('as33c', [[0, YL], [1, '#C46A12']])}</defs>` + sil(all, K)
        + p(BOARD, 'url(#as33b)', 10, K) + clip('as33o', BOARD, dot(396, 60, 62, YH, 0, 'none', ' opacity=".85"') + range(26, i => { const x = 22 + i * 18.4; return dot(x, -10 - i * .55, 6, i % 2 ? R : C, 0); }) + range(22, i => dot(478 + i * .5, 12 + i * 18, 6, i % 2 ? R : C) + dot(26 - i * .6, 12 + i * 18, 6, i % 2 ? G : C)) + p('M0,404 Q120,384 250,398 T510,390 V450 H0 Z', G, 7, K))
        + LG.map(([x, y]) => g(`translate(${x} ${y - 4}) scale(1.05)`, p(LEG, 'url(#as33c)', 7, K))).join('')
        + p(BODY, 'url(#as33n)', 10, K) + clip('as33d', BODY, spots + p('M40,40 H140 V110 Q90,140 40,120 Z', 'url(#as33s)') + ln('M44,122 Q92,146 146,108', K, 7) + p(wing, 'url(#as33n)', 7, K) + range(7, i => ln(`M${250 + i * 40},${304} q26,${26} ${64},${24 - i * 2}`, i % 2 ? SL : C, 7)) + ln('M170,108 C230,62 300,52 356,66', NL, 9)) + p(BODY, 'none', 10, K)
        + p(WAT, 'url(#as33r)', 7, K) + p(HEAD, 'url(#as33s)', 9, K) + clip('as33h', HEAD, p('M-60,30 L4,34 Q8,60 -4,84 L-60,80 Z', 'url(#as33r)', 6, K) + p('M50,-22 C52,-54 74,-84 106,-94 L118,-20 Q84,-34 50,-22 Z', 'url(#as33c)', 7, K) + ln('M72,-34 Q74,-60 92,-74', YH, 6) + ln('M22,2 Q34,-12 50,-14', W, 7)) + p(HEAD, 'none', 9, K) + ln('M-40,59 L-2,57', K, 5)
        + dot(58, 24, 18, YH, 7, K) + dot(55, 25, 8, K) + dot(52, 22, 2.6, W) + ln('M84,50 q14,2 24,-6 M80,66 q16,2 28,-6', SD, 5)
        + word(178, 330, 60, 'MCHEZO WA') + word(276, 356, 100, 'NYOTA')
        + p(PLATE, 'url(#as33r)', 10, K) + ln('M12,462 L488,454 M10,542 L492,534', YL, 5)
        + g('rotate(-1 250 498)', text(251, 517, 48, K, FN, 'DAR ES SALAAM 2033', fit(462) + halo(K, 12)) + text(251, 517, 48, C, FN, 'DAR ES SALAAM 2033', fit(462)))
        + box(-68, -112, 678, 690); } };

  // ---------- Houston: the slab, trunk up ----------
  out['allstar_2034.png'] = { colors: ['#6A1FB0', '#FF3FA4', '#2FE3E6', '#C9D2E3'],
    about: "Houston hosts the 2034 All-Star Game for the first time, and this is the view from the next car back. A slab is a big American sedan in candy paint, driven slowly, and the city has been building them since the early 1980s, first in the Black neighborhoods of the southeast side. The wire wheels that stick out past the fenders are called swangas, or elbows, and the spare rides on the back whether or not anybody needs it. The trunk is worn open, because it has something to say, usually in neon and with very large speakers. Some explain the name as slow, loud and banging, and others say that slab is only the concrete of the freeway. In 2013 they got a parade of their own. The star on the spare is the lone one of Texas.",
    svg: () => { const K = '#120A24', V = '#6A1FB0', VL = '#A95BF0', VH = '#E7C4FF', VD = '#32095E', P = '#FF3FA4', PL = '#FFC0E2', S = '#2FE3E6', SL = '#D2FFFF', M = '#C9D2E3', ML = '#FFFFFF', MD = '#5E6A86', R = '#E8232E', RL = '#FF8A80', RD = '#860A18', Y = '#FFCB45', W = '#FFFFFF', FN = 'Magneto', F2 = 'Franklin Gothic Heavy';
      const LID = 'M22,-170 C22,-188 34,-198 50,-198 H450 C466,-198 478,-188 478,-170 L494,96 C494,108 488,112 478,112 H22 C12,112 6,108 6,96 Z';
      const CAR = 'M-40,214 C-40,196 -30,186 -12,184 L22,180 V146 H478 V180 L512,184 C530,186 540,196 540,214 C548,270 548,320 540,372 H-40 C-48,320 -48,270 -40,214 Z';
      const BUMP = 'M-64,362 C-64,352 -58,346 -48,346 H548 C558,346 564,352 564,362 V424 C564,440 556,448 540,448 H-40 C-56,448 -64,440 -64,424 Z';
      const TIRE = 'M-52,330 H26 V506 C26,518 18,526 6,526 H-32 C-44,526 -52,518 -52,506 Z';
      const CONE = 'M-50,322 L-104,396 H-138 C-152,396 -152,450 -138,450 H-104 L-50,520 Z';
      const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
      const SX = 250, SY = 278, SR = 104;
      const all = (c, w) => [LID, CAR, BUMP].map(d => p(d, c, w, c)).join('') + both(p(TIRE, c, w, c) + p(CONE, c, w, c)) + p('M56,90 H444 V170 H56 Z', c, w, c);
      const star = (x, y, r, k = .42) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * k : r; return `${n1(x + q * Math.cos(a))},${n1(y + q * Math.sin(a))}`; }).join(' L') + ' Z';
      const facets = (x, y, r, k = .42) => range(5, i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, b = a + Math.PI / 5; return p(`M${x},${y} L${n1(x + r * Math.cos(a))},${n1(y + r * Math.sin(a))} L${n1(x + r * k * Math.cos(b))},${n1(y + r * k * Math.sin(b))} Z`, MD, 0, 'none', ' opacity=".55"'); });
      const neon = (y, z, t, w, c, l) => { const q = (f, e) => text(250, y, z, f, FN, t, fit(w) + e); return q(c, halo(c, 30) + ' opacity=".22"') + q(c, halo(c, 18) + ' opacity=".4"') + q(K, halo(K, 13)) + q(c, halo(c, 7)) + q(l, ''); };
      const spokes = range(7, i => { const y = 332 + i * 30, z = 401 + i * 7.4; return ln(`M-50,${y} L-106,${n1(z)}`, i % 2 ? MD : ML, 6); });
      const wheel = p(TIRE, '#2A2438', 10, K) + ln('M-38,340 V512', W, 9) + ln('M-18,440 V516 M-2,440 V516 M12,440 V514', '#5C5278', 5) + p(CONE, 'url(#as34m)', 9, K) + clip('as34w', CONE, spokes) + p(CONE, 'none', 9, K) + ln('M-106,396 V450', K, 7) + ln('M-137,408 H-118', W, 6);
      const fin = p('M-46,196 C-54,240 -54,300 -48,338 H8 L16,196 C12,168 -38,168 -46,196 Z', 'url(#as34r)', 9, K) + ln('M-32,206 C-38,250 -38,290 -34,324', RL, 8) + ln('M-50,246 H12 M-50,292 H10', K, 5);
      const woof = dot(110, 196, 50, '#3A3350', 6, MD) + dot(110, 196, 26, 'url(#as34m)', 5, K);
      return `<defs>${lin('as34v', [[0, VH], [.14, VL], [.5, V], [1, VD]])}${lin('as34m', [[0, ML], [.35, M], [.55, MD], [.62, ML], [1, M]])}${lin('as34r', [[0, RL], [.4, R], [1, RD]])}${rg('as34k', [[0, '#3A1B66'], [1, '#150A2C']], 'cx=".5" cy=".5" r=".7"')}${rg('as34s', [[0, VH], [.4, VL], [.8, V], [1, VD]])}</defs>` + sil(all, K)
        + both(wheel)
        + both(p('M60,96 H78 V170 H60 Z', 'url(#as34m)', 7, K)) + p(LID, 'url(#as34v)', 10, K) + p('M44,-162 C44,-172 48,-177 58,-177 H442 C452,-177 456,-172 456,-162 L470,92 H30 Z', 'url(#as34k)', 7, K)
        + neon(-66, 108, 'All-Star', 370, P, PL) + neon(50, 122, 'Game', 310, S, SL)
        + p(CAR, 'url(#as34v)', 10, K) + clip('as34c', CAR, p('M22,140 H478 V206 H22 Z', '#150A2C', 7, K) + clip('as34t', 'M26,144 H474 V204 H26 Z', both(woof)) + p('M-60,200 H560 V214 H-60 Z', 'url(#as34m)', 6, K) + ln('M44,234 H140 M360,234 H456', VH, 8, ' opacity=".85"') + ln('M-30,190 H14 M486,190 H530', VH, 6)) + p(CAR, 'none', 10, K) + both(fin)
        + p(BUMP, 'url(#as34m)', 10, K)
        + dot(SX, SY, SR, '#2A2438', 10, K) + dot(SX, SY, 86, 'none', 11, W) + dot(SX, SY, 72, 'url(#as34s)', 7, K) + p(star(SX, SY + 3, 62), 'url(#as34m)', 7, K) + facets(SX, SY + 3, 58)
        + p('M36,376 H464 C472,376 476,380 476,388 V430 C476,438 472,442 464,442 H36 C28,442 24,438 24,430 V388 C24,380 28,376 36,376 Z', K) + text(250, 429, 56, Y, F2, 'HOUSTON 2034', fit(416))
        + box(-172, -224, 844, 776); } };

  return out;
};
