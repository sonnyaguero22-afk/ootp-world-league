// The 1987 primary marks of Amarillo, Surabaya and Porto Alegre, and the 1988 alternates of Guadalajara and London.
// One idea each that reads at 32px, drawn with two or three tones per color, light from the upper left, texture in the main shape.
// `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const f1 = v => (+v).toFixed(1);
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const at = (x, y, a, s, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${k})">${s}</g>`;
  const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  const pts = a => a.map(q => q.map(f1).join(',')).join(' L');
  const poly = a => 'M' + pts(a) + ' Z';
  const seq = (n, g) => Array.from({ length: n }, (_, i) => g(i));
  const bez = (a, t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[0][i] + 3 * u * u * t * a[1][i] + 3 * u * t * t * a[2][i] + t * t * t * a[3][i]); };
  const word = (x, y, size, fill, fam, t, w, sc = 'none', sw = 0) => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" stroke="${sc}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</text>`;
  const clipText = (id, t, s) => `<clipPath id="${id}">${t}</clipPath><g clip-path="url(#${id})">${s}</g>`;
  const rim = (sil, K, W, C = K) => sil(C, 50) + sil(W, 32) + sil(K, 14);

  // ---------- Amarillo: nine bands and a long tail ----------
  out['amarillo_armadillos_1987.png'] = { colors: ['#F2C230', '#6B3A1E'], about: 'The whole animal at last. A nine-banded armadillo cannot roll itself into a ball, as some of its South American cousins can; when something startles it, it jumps straight up in the air instead. The 1987 mark has it trotting along the top of its own name, a bony shield at each end and the nine bands between them in the club\'s yellow, and its ringed tail runs back underneath as the underline.',
    svg: () => { const Y = '#F2C230', YL = '#FFE07A', YLL = '#FFF3C4', YD = '#C98F1A', B = '#6B3A1E', BL = '#96592F', BLL = '#C08450', BD = '#46230F', K = '#241006', W = '#FFFFFF', P = '#E2A98A', PL = '#F5CDB4', PD = '#B87858';
      const SH = 'M56,268 C36,150 112,38 232,34 C330,32 398,104 402,210 C402,244 392,266 372,276 C280,300 150,300 56,268 Z';
      const HEAD = 'M346,170 C358,136 396,124 428,144 C462,166 496,214 520,246 C530,262 522,278 504,276 C466,276 424,282 396,276 C362,266 340,226 346,170 Z';
      const PLATE = 'M352,168 C364,140 398,130 424,146 C450,164 470,190 484,214 C456,206 440,200 424,214 C404,226 380,222 360,204 C350,194 348,182 352,168 Z';
      const EAR = 'M-24,20 C-38,-24 -30,-66 -4,-92 C24,-68 32,-22 20,22 Z', EARS = [[418, 146, 16, .86], [380, 150, -6, 1]];
      const LEG = 'M-34,-40 H34 C36,-10 32,16 36,34 L58,44 C66,52 62,60 52,60 H-26 C-34,40 -38,0 -34,-40 Z', LEGS = [[332, 288], [120, 288]];
      const ears = f => EARS.map((e, i) => at(e[0], e[1], e[2], f(i), e[3])).join('');
      const legs = f => LEGS.map((e, i) => at(e[0], e[1], 0, f(i))).join('');
      // the tail: out of the shell at the left, round and back under the name
      const T1 = [[70, 246], [-44, 262], [-84, 420], [10, 488]], T2 = [[10, 488], [104, 540], [340, 520], [520, 480]];
      const C = u => u < .4 ? bez(T1, u / .4) : bez(T2, (u - .4) / .6);
      const hw = u => 34 * (1 - u) ** .8 + 4;
      const side = (u, k) => { const a = C(Math.max(0, u - .003)), b = C(Math.min(1, u + .003)), l = Math.hypot(b[0] - a[0], b[1] - a[1]), c = C(u); return [c[0] - (b[1] - a[1]) / l * hw(u) * k, c[1] + (b[0] - a[0]) / l * hw(u) * k]; };
      const strip = (u0, u1, k0, k1, n = 10) => poly([...seq(n + 1, i => side(u0 + (u1 - u0) * i / n, k0)), ...seq(n + 1, i => side(u1 - (u1 - u0) * i / n, k1))]);
      const TAIL = strip(0, 1, -1, 1, 70), NR = 17, U = i => 1 - (1 - i / NR) ** 1.12;
      const rings = seq(NR, i => p(strip(U(i), U(i + 1), -1, 1, 6), i % 2 ? B : Y) + p(strip(U(i), U(i + 1), .2, .75, 6), i % 2 ? BL : YL) + p(strip(U(i), U(i + 1), -1, -.4, 6), i % 2 ? BD : YD)).join('') + seq(NR - 1, i => ln('M' + pts([side(U(i + 1), -1), side(U(i + 1), 1)]), K, 5)).join('');
      // the bands, fanned between the two shields
      const A = [[156, 20], [112, 110], [112, 220], [140, 310]], Z = [[304, 20], [336, 110], [336, 220], [312, 310]];
      const mid = (s, t) => { const a = bez(A, t), b = bez(Z, t); return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]; };
      const col = s => seq(25, i => mid(s, i / 24));
      const bands = seq(9, i => p(poly([...col(i / 9), ...col((i + 1) / 9).reverse()]), Y) + p(poly([...col(i / 9 + .012), ...col(i / 9 + .05).reverse()]), YL)
        + seq(16, j => p(poly([mid((i + 1) / 9, .05 + j * .058), mid((i + .42) / 9, .079 + j * .058), mid((i + 1) / 9, .108 + j * .058)]), YD)).join('')).join('')
        + seq(10, i => ln('M' + pts(col(i / 9)), K, i % 9 ? 6 : 9)).join('');
      const scale = (x, y, r, c, h) => p(poly(seq(6, i => [x + r * Math.cos(i * Math.PI / 3 + .52), y + r * Math.sin(i * Math.PI / 3 + .52)])), c) + p(poly([[x - r * .8, y - r * .1], [x - r * .5, y - r * .62], [x + r * .1, y - r * .8], [x - r * .1, y - r * .2]]), h);
      const scales = (x0, x1) => seq(17, j => seq(Math.ceil((x1 - x0) / 24), i => { const x = x0 + i * 24 + (j % 2) * 12, y = 30 + j * 17; return scale(x, y, 11, y > 215 ? B : BL, y > 215 ? BL : BLL); }).join('')).join('');
      const TX = 'ARMADILLOS', F = "Playbill,'Rockwell Extra Bold','DejaVu Serif',serif";
      const name = (c, sc, w, dy = 0) => word(256, 462 + dy, 126, c, F, TX, 432, sc, w);
      const sil = (c, w) => [SH, HEAD, TAIL].map(d => p(d, c, w, c)).join('') + ears(() => p(EAR, c, w, c)) + legs(() => p(LEG, c, w, c)) + name(c, c, w + 8) + (c === K && w < 20 ? '' : p('M10,290 H480 C452,316 452,340 476,366 V470 H10 Z', c, w, c));
      const leg = (l) => p(LEG, l ? P : PD, 8, K) + p('M-30,-36 H-6 C-8,0 -8,30 0,56 H-24 C-32,36 -34,0 -30,-36 Z', l ? PL : P) + ln('M-8,14 H14 M-6,30 H20', PD, 5) + [[22, 0], [40, 0], [56, 0]].map(([x]) => p(`M${x - 12},42 C${x},40 ${x + 10},48 ${x + 10},62 H${x - 8} Z`, YLL, 5, K)).join('');
      return box(-88, -16, 642, 566) + rim(sil, K, W, B)
        + at(268, 282, 0, p(LEG, PD, 8, K), .9) + at(190, 282, 0, p(LEG, PD, 8, K), .9)
        + p(TAIL, Y, 8, K) + clip('am87t', TAIL, rings) + ln(TAIL, K, 8)
        + legs(() => leg(true))
        + at(EARS[0][0], EARS[0][1], EARS[0][2], p(EAR, BL, 8, K) + p('M-12,10 C-20,-22 -14,-50 -2,-68 C12,-46 14,-16 8,12 Z', PD), EARS[0][3])
        + p(HEAD, P, 9, K) + clip('am87h', HEAD, p('M340,250 C400,262 470,250 530,262 V290 H340 Z', PD) + p('M440,190 C470,206 500,234 522,254 L500,250 C474,238 452,226 430,222 Z', PL))
        + p(PLATE, BL, 7, K) + clip('am87p', PLATE, seq(8, j => seq(8, i => scale(350 + i * 21 + (j % 2) * 10, 136 + j * 15, 9.5, j > 3 ? B : BL, BLL)).join('')).join('')) + ln(PLATE, K, 7) + ln(HEAD, K, 9)
        + at(EARS[1][0], EARS[1][1], EARS[1][2], p(EAR, BL, 8, K) + p('M-14,12 C-24,-22 -18,-50 -4,-72 C2,-46 2,-16 -4,14 Z', BLL) + p('M-6,10 C-12,-22 -8,-48 0,-66 C14,-44 16,-14 10,12 Z', P), EARS[1][3])
        + p('M508,240 C522,244 532,262 522,274 C512,278 502,268 502,256 Z', BD, 6, K) + ln('M430,248 C446,262 474,264 496,258', K, 6)
        + p('M414,214 C420,204 440,206 452,218 C444,234 422,234 414,214 Z', W, 7, K) + dot(434, 220, 7, K) + ln('M406,204 C424,198 444,204 460,216', K, 9)
        + p(SH, B, 10, K) + clip('am87s', SH, p('M30,30 H420 V200 H30 Z', B) + p('M30,200 H420 V310 H30 Z', BD) + scales(36, 170) + scales(300, 420) + bands
          + p('M30,300 V262 C150,292 290,292 412,262 V310 Z', K).replace('/>', ' opacity=".28"/>') + p('M84,150 C104,92 160,56 226,52 C300,50 340,76 364,112 C320,74 270,66 226,68 C170,72 116,104 84,150 Z', W).replace('/>', ' opacity=".38"/>')) + ln(SH, K, 10)
        + name(K, K, 26) + name(BD, 'none', 0, 5) + name(Y, 'none', 0) + clipText('am87n', name('#000', 'none', 0), p('M0,350 H500 V410 H0 Z', YLL) + p('M0,410 H500 V416 H0 Z', YL)); } };

  // ---------- Surabaya: the shark through the crocodile's hide ----------
  out['surabaya_sharks_1987.png'] = { colors: ['#0B6E6E', '#A7B1B7'], about: 'The shark (sura) and the crocodile (baya) of the city\'s legend, still at it. The 1987 badge is a five-sided shield, and its border is crocodile hide, ridge after ridge of it. The club\'s shark goes straight through it, jaws first, and out of the other side.',
    svg: () => { const T = '#0B6E6E', TL = '#1C9A97', TLL = '#6FCFC6', TD = '#07494C', G = '#A7B1B7', GL = '#CBD3D7', GLL = '#EEF2F3', GD = '#74828B', GDD = '#4E5C66', C = '#4F8A3A', CL = '#86BA58', CD = '#2C5A26', K = '#05191C', W = '#FFFFFF', S = '#D9E2E4', R = '#C8202E', RD = '#7E0F1C', O = '#F2B632';
      const V = [[34, 66], [466, 66], [466, 372], [250, 528], [34, 372]], inner = [[82, 114], [418, 114], [418, 346], [250, 468], [82, 346]];
      const P0 = poly(V), P1 = poly(inner);
      // hide: rows of ridged scutes all the way round
      let hide = ''; for (let e = 0; e < 5; e++) { const a = V[e], b = V[(e + 1) % 5], c = inner[e], d = inner[(e + 1) % 5], n = [11, 7, 7, 7, 7][e];
        const q = (s, k) => { const x = [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s], y = [c[0] + (d[0] - c[0]) * s, c[1] + (d[1] - c[1]) * s]; return [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k]; };
        for (let i = 0; i < n; i++) { const s0 = i / n, s1 = (i + 1) / n, m = (s0 + s1) / 2; hide += p(poly([q(s0, 0), q(s1, 0), q(s1, 1), q(s0, 1)]), C, 5, K) + p(poly([q(s0 + .012, .1), q(m, .5), q(s0 + .012, .92)]), CL) + p(poly([q(s1 - .012, .1), q(m, .5), q(s1 - .012, .92)]), CD) + p(poly([q(s0 + .01, .08), q(s1 - .01, .08), q(m, .5)]), e < 1 || e > 3 ? CL : C); } }
      const F = "'Franklin Gothic Heavy','Arial Black','DejaVu Sans',sans-serif";
      const BODY = 'M520,112 C486,62 410,40 326,66 C304,72 284,80 266,90 C190,112 116,166 52,232 C34,212 8,186 -28,176 C-24,214 -10,246 8,272 C-4,304 -8,340 2,380 C30,354 52,322 68,290 C130,300 196,306 262,298 C330,290 384,276 430,262 C448,256 466,250 478,240 C482,230 476,222 466,220 C440,214 410,204 384,186 C420,184 460,172 492,150 C508,140 520,126 520,112 Z';
      const DORS = 'M196,136 C188,84 164,34 118,-6 C196,-10 270,26 320,84 Z';
      const PEC = 'M250,236 C240,290 210,326 158,350 C230,362 306,336 344,272 Z';
      const MOUTH = 'M494,150 C462,172 420,186 380,186 C408,206 440,214 468,220 C486,206 496,180 494,150 Z';
      const PV = 'M130,284 L98,330 L168,300 Z', D2 = 'M96,190 L70,154 L128,166 Z';
      const parts = [DORS, BODY, PEC, PV, D2, MOUTH];
      const sil = (c, w) => p(P0, c, w, c) + parts.map(d => p(d, c, w, c)).join('');
      const tooth = (x, y, a, k = 1) => at(x, y, a, p('M-9,-3 H9 L1,22 Z', W, 4, K), k);
      const rays = seq(16, i => { const a = i * Math.PI / 8, b = a + Math.PI / 16; return p(poly([[250, 250], [250 + 330 * Math.cos(a), 250 + 330 * Math.sin(a)], [250 + 330 * Math.cos(b), 250 + 330 * Math.sin(b)]]), TL); }).join('');
      return box(-52, -30, 596, 584) + rim(sil, K, W, T)
        + p(P0, C, 10, K) + clip('su87b', P0, hide) + ln(P0, K, 10)
        + p(P1, T, 10, K) + clip('su87i', P1, p('M60,90 H440 V450 H60 Z', T) + rays + p('M60,300 C110,286 150,316 200,302 C250,288 290,316 340,302 C380,290 410,312 440,300 V450 H60 Z', TD) + ln('M60,302 C110,288 150,318 200,304 C250,290 290,318 340,304 C380,292 410,314 440,302', TLL, 5)) + ln(P1, K, 10)
        + p(DORS, G, 9, K) + clip('su87d', DORS, p('M118,-6 C170,6 220,50 236,110 L190,140 Z', GL) + p('M118,-6 C200,0 270,36 320,84 L280,100 C250,50 190,10 118,-6 Z', GD)) + ln(DORS, K, 9)
        + p(D2, GD, 7, K) + p(PV, G, 7, K)
        + p(MOUTH, RD, 8, K) + p('M400,190 C426,184 452,196 466,214 C440,212 418,204 400,190 Z', R)
        + p(BODY, G, 10, K) + clip('su87k', BODY, p('M530,60 V112 C500,96 440,100 400,112 C340,130 300,150 250,176 C180,206 110,236 40,262 L-30,180 L300,40 Z', GD) + p('M530,60 V96 C480,60 400,56 330,82 C230,116 130,176 60,240 L40,220 L280,50 Z', G)
          + p('M520,120 C480,140 440,152 380,166 C360,176 350,190 330,206 C250,242 140,262 60,268 L-20,400 L300,330 L500,260 Z', W) + p('M60,284 C160,290 270,276 350,254 C400,240 440,234 480,232 V280 L270,320 H60 Z', S)
          + p('M-30,170 L56,240 L4,280 Z', GD) + p('M4,276 L60,262 L0,390 Z', G) + ln('M-14,196 C6,214 26,230 44,248 M8,358 C22,330 36,304 50,284', GDD, 5)
          + p('M508,96 C470,64 402,58 340,80 C392,72 460,76 508,96 Z', GLL)
          + ln('M286,104 l-10,8 M250,124 l-10,7 M214,146 l-10,7 M178,172 l-9,8', GLL, 6)
          + ln('M352,122 C334,150 334,190 350,222 M328,130 C310,158 310,198 326,230 M304,140 C286,168 286,206 302,238', K, 7)) + ln(BODY, K, 10)
        // the jaws
        + [[400, 186, 6], [421, 183, 12], [441, 177, 17], [460, 169, 22], [478, 158, 28]].map(t => tooth(...t)).join('') + [[414, 200, 190, .8], [432, 208, 192, .85], [450, 214, 194, .85], [466, 219, 196, .8]].map(t => tooth(...t)).join('')
        + p('M396,108 C408,96 432,98 446,112 C434,124 408,124 396,108 Z', O, 7, K) + dot(424, 110, 6.5, K) + ln('M386,96 C410,84 438,90 458,108', K, 10) + ln('M494,112 L504,118', K, 7)
        + p(PEC, G, 9, K) + clip('su87p', PEC, p('M250,236 C240,290 210,326 158,350 L186,352 C240,326 276,290 286,240 Z', GL) + p('M158,354 C230,364 306,338 350,272 L322,266 C290,316 226,344 158,354 Z', GD)) + ln(PEC, K, 9)
        + word(250, 416, 63, K, F, 'SURABAYA', 310, K, 20) + word(250, 416, 63, W, F, 'SURABAYA', 310) + clipText('su87n', word(250, 416, 63, '#000', F, 'SURABAYA', 310), p('M0,394 H500 V430 H0 Z', GL)); } };

  // ---------- Porto Alegre: the sentinel of the pampas over the ragged flag ----------
  out['porto_alegre_farrapos_1987.png'] = { colors: ['#1D5C3A', '#C8102E'], about: 'The quero-quero, the southern lapwing, is the bird of Rio Grande do Sul, made so by a state law of 1980. Gaúchos call it the sentinel of the pampas: it shouts at whoever comes near its nest and then flies at them with the spurs on its wings. In the 1987 mark it stands guard over the green, red and yellow flag of the Farrapos, the rebels of 1835, whose name means rags, and the flag is in rags too.',
    svg: () => { const G = '#1D5C3A', GL = '#37905C', GLL = '#8CCBA0', GD = '#0F3A24', K = '#07150D', B = '#1B2620', BL = '#44564B', W = '#FFFFFF', S = '#D5DED6', SD = '#A3B2A8', R = '#C8102E', RL = '#EE4A5C', RD = '#84091D', Y = '#F2B827', YL = '#FFDC72', YD = '#C78A12', N = '#8D9A8C', NL = '#BAC5B6', ND = '#647265';
      const blade = (L, w) => `M0,${-w * .7} C${L * .3},${-w * 1.05} ${L * .7},${-w * 1.2} ${L * .9},${-w * .75} C${L * 1.03},${-w * .35} ${L * 1.03},${w * .3} ${L * .92},${w * .7} C${L * .75},${w * 1.1} ${L * .35},${w} 0,${w * .8} Z`;
      // the right wing: broad and round at the end, as a lapwing's is
      const PR = [[-51, 252, 25], [-41, 258, 26], [-31, 250, 26], [-21, 232, 26], [-10, 206, 26], [2, 176, 25], [15, 144, 23]];
      const X = 312, YY = 226;
      const COV = seq(6, i => [-52 + i * 14, 134 - i * 8, 23]);
      const f = (q, d) => at(X, YY, q[0], d);
      const ARM = 'M266,238 C262,190 280,150 312,118 C326,104 344,108 346,124 C348,142 340,156 344,172 C352,190 372,206 378,226 C372,262 320,286 270,274 Z';
      const SPUR = 'M306,126 C296,108 292,88 300,64 C316,78 330,96 332,116 Z';
      const wingSil = (c, w) => PR.map(q => f(q, p(blade(q[1], q[2]), c, w, c))).join('') + p(ARM, c, w, c) + p(SPUR, c, w, c);
      const wing = id => [...PR].reverse().map(q => f(q, p(blade(q[1], q[2]), B, 7, K) + clip('pa87w' + id + (q[0] + 90), blade(q[1], q[2]), p(`M0,-40 H${q[1] * .72} L${q[1] * .66},0 L${q[1] * .72},40 H0 Z`, W) + p(`M0,4 H${q[1] * .68} L${q[1] * .7},40 H0 Z`, S) + p(`M${q[1] * .74},-40 L${q[1] * .68},-2 H${q[1]} V-40 Z`, BL)) + ln(blade(q[1], q[2]), K, 7) + ln(`M${q[1] * .3},0 H${q[1] * .86}`, SD, 4))).join('')
        + [...COV].reverse().map(q => f(q, p(blade(q[1], q[2]), G, 7, K) + p(`M10,${-q[2] * .5} C${q[1] * .4},${-q[2] * .9} ${q[1] * .75},${-q[2] * .85} ${q[1] * .92},${-q[2] * .1} L10,0 Z`, GL))).join('')
        + p(SPUR, R, 7, K) + p('M302,78 C300,94 304,108 312,120 L320,116 C310,102 306,90 302,78 Z', RL)
        + p(ARM, N, 8, K) + p('M274,232 C272,192 288,156 318,126 C328,118 336,120 336,128 C310,152 296,190 300,234 Z', NL) + ln('M322,166 C318,186 322,204 332,220 M348,204 C346,220 350,232 356,242', ND, 6);
      const BODY = 'M200,130 C176,190 166,280 194,340 L212,392 H288 L306,340 C334,280 324,190 300,130 Z';
      const HEAD = 'M302,214 C324,176 330,120 306,86 C286,58 244,52 214,70 C196,82 186,98 184,116 C182,140 192,158 198,176 C200,194 196,206 190,220 L250,262 Z';
      const CREST = 'M262,64 C300,58 338,40 372,-6 C376,40 346,84 300,104 Z M288,82 C322,82 354,72 392,40 C384,78 350,106 306,116 Z';
      const BILL = 'M192,96 C170,96 134,104 104,128 C130,132 164,136 190,138 C200,126 200,110 192,96 Z';
      // the flag: torn along the bottom and at both ends
      const FL = 'M-8,352 C70,338 150,352 250,352 C350,352 430,338 508,352 L494,378 L514,398 L490,416 L506,446 L476,440 L470,474 L446,452 L424,484 L404,456 L378,474 L352,460 L330,494 L304,462 L276,478 L250,460 L228,492 L198,464 L172,476 L150,458 L122,490 L98,456 L74,472 L56,446 L26,470 L24,436 L-6,444 L10,414 L-14,396 L8,376 Z';
      const F = "'Franklin Gothic Heavy','Arial Black','DejaVu Sans',sans-serif";
      const UP = s => at(0, -66, 0, s);
      const sil = (c, w) => at(26, 14, 0, wingSil(c, w)) + mirror(at(26, 14, 0, wingSil(c, w))) + [BODY, FL].map(d => p(d, c, w, c)).join('') + UP([HEAD, CREST, BILL].map(d => p(d, c, w, c)).join(''));
      return box(-66, -98, 632, 622) + rim(sil, K, W, G)
        + at(26, 14, 0, wing('r')) + mirror(at(26, 14, 0, wing('l')))
                + p(BODY, W, 9, K) + clip('pa87b', BODY, p('M250,180 H340 V400 H268 C290,340 292,300 280,250 Z', S) + p('M160,100 H340 V262 C318,300 282,318 250,322 C218,318 182,300 160,262 Z', B) + p('M170,220 C180,262 206,290 236,302 C214,270 206,240 208,200 Z', BL)
          + ln('M236,336 l-6,18 M264,336 l6,18 M216,326 l-8,16 M284,326 l8,16', SD, 6)) + ln(BODY, K, 9)
        + UP(p(CREST, B, 8, K) + ln('M300,78 C326,68 348,48 362,24 M322,96 C346,90 364,78 378,62', BL, 6) + p(HEAD, N, 9, K) + clip('pa87h', HEAD, p('M210,50 C250,46 296,60 312,96 C290,82 250,76 206,96 L180,100 Z', NL) + p('M330,90 C330,170 310,220 250,262 L330,240 Z', ND)
          + p('M176,90 C200,92 214,96 220,112 C232,140 236,170 240,196 C244,220 250,240 262,262 H180 L190,220 L198,176 L180,140 Z', K) + ln('M220,100 C236,130 242,164 246,196 C250,214 256,230 266,246', W, 8)) + ln(HEAD, K, 9)
        + p(BILL, R, 8, K) + p('M190,102 C166,104 144,110 122,122 L150,122 C166,116 180,114 194,116 Z', RL) + p('M104,128 C118,116 130,110 142,107 L150,133 Z', K) + ln('M192,122 C174,122 158,124 146,126', K, 5)
        + p('M222,100 C234,86 258,88 266,102 C258,116 236,118 222,100 Z', '#FF5A3C', 7, K) + dot(244, 101, 7, K) + dot(241, 98, 2.4, W) + ln('M210,84 C230,74 256,78 274,96', K, 9))
        // the flag
        + p(FL, G, 9, K) + clip('pa87f', FL, p('M-40,330 H540 V510 H-40 Z', G) + p('M156,330 H420 L344,510 H80 Z', R) + p('M420,330 H540 V510 H344 Z', Y)
          + p('M-20,340 C70,326 150,344 250,344 C350,344 430,326 520,340 V362 C430,350 350,366 250,366 C150,366 70,350 -20,362 Z', W).replace('/>', ' opacity=".25"/>') + p('M-20,448 H520 V510 H-20 Z', K).replace('/>', ' opacity=".22"/>')
          + ln('M50,476 L58,440 M122,490 L118,452 M228,492 L224,456 M330,494 L326,456 M424,484 L426,450', K, 5)) + ln(FL, K, 9)
        + word(250, 440, 84, K, F, 'FARRAPOS', 424, K, 20) + word(250, 440, 84, W, F, 'FARRAPOS', 424) + clipText('pa87n', word(250, 440, 84, '#000', F, 'FARRAPOS', 424), p('M0,412 H500 V450 H0 Z', S)); } };

  // ---------- Guadalajara: llevar gallo ----------
  out['guadalajara_mariachis_alt_1988.png'] = { colors: ['#1E1E9E', '#FFC001'], about: 'In Mexico a serenade under somebody\'s window is a gallo, a rooster, and to bring one is llevar gallo. The word is said to have nothing to do with the bird, but the cap insignia takes it at its word: a rooster with his head back in full voice, in the wide embroidered sombrero of the mariachis of Jalisco and the bow tie the club wore on its caps in 1951.',
    svg: () => { const B = '#1E1E9E', BL = '#4646DA', BLL = '#9A9CFA', BD = '#10105E', Y = '#FFC001', YL = '#FFE07C', YLL = '#FFF4CC', YD = '#D88A00', YDD = '#8E5200', K = '#08082E', W = '#FFFFFF', R = '#D3202F', RL = '#F46A66', RD = '#8C0F20';
      const HEAD = 'M176,168 C170,220 160,268 132,322 L162,316 L176,352 L200,322 L222,362 L242,328 L270,364 L300,346 C296,310 304,282 318,262 C332,242 338,214 334,186 C326,146 196,120 176,168 Z';
      const UP = 'M318,150 C360,142 410,132 462,140 C446,166 410,190 368,204 L326,212 C312,196 310,168 318,150 Z';
      const LOW = 'M322,220 C356,228 392,250 412,284 C376,292 336,280 312,256 Z';
      const MOUTH = 'M320,190 L390,196 L400,276 L316,250 Z';
      const WAT = 'M312,250 C342,256 362,288 354,324 C346,350 316,352 304,328 C294,306 294,272 312,250 Z';
      const leafF = (L, w) => `M0,${-w} C${L * .4},${-w * 1.25} ${L * .8},${-w * .7} ${L},0 C${L * .8},${w * .7} ${L * .4},${w * 1.25} 0,${w} Z`;
      const rows = [[[112, 440, 118], [146, 462, 106], [186, 474, 96], [226, 478, 90], [266, 474, 82], [304, 462, 72], [336, 442, 60]], [[110, 372, 122], [146, 392, 108], [186, 404, 96], [228, 406, 88], [268, 398, 78], [304, 382, 66]], [[124, 306, 118], [156, 326, 106], [194, 336, 96], [232, 336, 86], [268, 326, 76]], [[140, 246, 114], [168, 262, 104], [202, 270, 96], [238, 266, 86]]];
      const cols = [[B, BL], [Y, YL], [B, BL], [Y, YL]];
      const feathers = g => rows.map((r, j) => r.map(q => at(q[0], q[1] - 40, q[2], g(j))).join('')).join('');
      const FE = leafF(92, 26);
      const BIB = 'M150,240 L112,330 L104,420 L200,450 L320,430 L350,380 L310,270 Z';
      const HATB = 'M22,150 C30,84 84,96 130,108 C220,130 320,110 404,56 C440,34 478,18 488,52 C496,96 436,156 344,184 C240,214 116,214 58,190 C32,178 20,166 22,150 Z';
      const CROWN = 'M132,124 C130,72 150,8 178,-26 C190,-40 206,-34 212,-20 C222,-30 244,-38 258,-28 C290,0 318,50 326,92 C280,130 190,146 132,124 Z';
      const TIEL = 'M246,388 C216,358 176,344 146,348 C138,376 138,420 146,450 C178,454 218,438 246,410 Z', TIER = 'M254,388 C284,358 324,344 354,348 C362,376 362,420 354,450 C322,454 282,438 254,410 Z', KNOT = 'M228,378 C240,372 260,372 272,378 C278,390 278,408 272,420 C260,426 240,426 228,420 C222,408 222,390 228,378 Z';
      const tie = s => at(262, 400, -6, `<g transform="translate(-250 -399)">${s}</g>`, .92);
      const HU = s => at(-14, -52, -4, s), COMB = 'M272,146 C268,116 290,100 304,116 C306,94 334,92 336,114 C350,104 364,120 352,140 L330,160 Z';
      const sil = (c, w) => [HEAD, UP, LOW, MOUTH, WAT, COMB, BIB].map(d => p(d, c, w, c)).join('') + HU([HATB, CROWN].map(d => p(d, c, w, c)).join('')) + feathers(() => p(FE, c, w, c)) + tie([TIEL, TIER, KNOT].map(d => p(d, c, w, c)).join(''));
      const curl = (x, y, a, k = 1) => at(x, y, a, ln('M-16,6 C-16,-12 8,-14 10,0 C10,8 0,10 -2,3', Y, 6), k);
      return box(-14, -112, 540, 676) + rim(sil, K, W, B)
        + p(BIB, BD) + feathers(j => p(FE, cols[j][0], 7, K) + p('M8,-18 C36,-26 66,-16 84,-1 L10,-2 Z', cols[j][1]) + ln('M12,0 H66', j % 2 ? YD : BD, 5))
        + p(MOUTH, RD, 7, K) + p('M330,236 C350,216 376,212 396,222 C392,238 374,250 352,254 Z', R, 5, K)
        + p(WAT, R, 8, K) + p('M314,260 C302,280 302,306 310,324 C318,312 318,284 326,266 Z', RL)
        + p(HEAD, Y, 8, K) + clip('gu88h', HEAD, p('M160,150 H226 C212,220 200,270 190,340 H130 Z', YL) + p('M300,262 C286,290 280,320 282,350 L330,350 V240 Z', YD) + ln('M196,262 l-6,26 M222,268 l-5,26 M248,272 l-4,24 M184,302 l-6,20 M210,310 l-5,20 M236,312 l-3,20', YD, 6)) + ln('M176,168 C170,220 160,268 132,322 L162,316 L176,352 L200,322 L222,362 L242,328 L270,364 L300,346 C296,310 304,282 318,262 C332,242 338,214 334,186', K, 8)
        + p('M244,196 C280,186 316,198 326,222 C326,248 304,262 280,258 C254,252 238,224 244,196 Z', R, 7, K) + p('M252,200 C272,194 292,196 306,204 C284,204 266,212 258,230 C250,220 248,210 252,200 Z', RL)
        + p('M262,216 C276,204 300,206 310,220 C300,236 274,236 262,216 Z', W, 7, K) + dot(290, 219, 7, K) + ln('M250,206 C270,192 298,194 316,212', K, 9)
        + p(UP, Y, 8, K) + p('M326,156 C364,148 408,142 444,146 C420,154 374,162 324,176 Z', YLL) + p('M326,204 C370,196 420,172 446,150 C440,172 404,194 366,202 Z', YD) + ln(UP, K, 8) + ln('M338,172 L352,168', K, 6)
        + p(LOW, YD, 8, K) + p('M330,228 C356,234 380,250 398,274 C370,268 344,254 330,228 Z', Y)
        + p(COMB, R, 8, K) + ln('M290,132 C290,122 294,118 300,120 M316,126 C316,114 322,110 328,114', RL, 6)
        // the sombrero
        + HU(p(HATB, B, 10, K) + clip('gu88b', HATB, p('M10,140 C30,80 90,100 130,112 C220,134 320,114 404,60 L500,10 V60 C420,130 320,160 220,164 C140,166 60,160 20,130 Z', BL) + p('M20,176 C130,216 300,206 420,140 C460,116 480,90 492,60 V220 H20 Z', BD)
          + ln('M34,150 C40,112 84,118 130,130 C220,152 330,132 412,76 C440,58 468,44 474,60 C478,90 424,140 340,166 C240,194 120,196 64,174 C44,166 32,160 34,150 Z', Y, 7) + curl(80, 146, 10) + curl(126, 162, 6) + curl(176, 170, 2) + curl(228, 170, -4) + curl(280, 162, -12) + curl(330, 144, -22) + curl(376, 120, -32) + curl(418, 92, -38)) + ln(HATB, K, 10)
        + p(CROWN, B, 9, K) + clip('gu88c', CROWN, p('M120,130 C124,70 150,0 190,-40 L206,-20 C180,20 166,70 168,140 Z', BL) + p('M212,-20 C226,-34 250,-40 262,-26 C296,6 322,60 330,100 L280,124 C284,70 262,10 236,-22 Z', BD) + p('M120,96 C190,122 270,108 332,64 V130 H120 Z', Y) + p('M120,96 C190,122 270,108 332,64 V76 C270,120 190,134 120,108 Z', YL) + ln('M120,94 C190,120 270,106 332,62', K, 7) + ln('M212,-18 C206,6 210,30 214,46', K, 7) + curl(176, 62, -70, 1.1) + curl(222, 74, -90, 1.1) + curl(266, 52, -100, 1.1)) + ln(CROWN, K, 9))
        // the bow tie
        + tie([[TIEL, 1], [TIER, 0]].map(([d, l]) => p(d, l ? Y : YD, 9, K) + clip('gu88t' + l, d, l ? p('M130,340 H250 V384 C210,366 170,366 130,376 Z', YLL) + ln('M236,398 L186,388 M236,406 L190,414', YDD, 6) : p('M250,340 H370 V372 C330,362 290,366 250,384 Z', YL) + ln('M264,398 L314,388 M264,406 L310,414', YDD, 6)) + ln(d, K, 9)).join('') + p(KNOT, Y, 9, K) + p('M234,384 C244,378 254,378 262,382 C250,390 244,404 244,418 C234,414 230,398 234,384 Z', YLL)); } };

  // ---------- London: the king, both ways up ----------
  out['london_monarchs_alt_1988.png'] = { colors: ['#E41E2D', '#203468'], about: 'A second badge for the club, with a monarch who is never upside down: the king from a pack of cards. London\'s card makers have had their own livery company since Charles I gave it a charter in 1628. For most of the time since then the kings had only one head, and it took until the 1850s and after for the makers to cut them in two at the waist and print the top half twice.',
    svg: () => { const R = '#E41E2D', RL = '#FF6A6A', RD = '#A50F1E', N = '#203468', NL = '#4668B4', NLL = '#A9BEEA', ND = '#111E42', K = '#080F24', W = '#FFFFFF', S = '#D9DEEA', G = '#E2B13C', GL = '#FBDD86', GD = '#A8781A', F = '#FBE3CC', FD = '#E3B895', H = '#F4EBD6', HD = '#C9B893';
      // everything is drawn for the top half and turned round the center (250, 250)
      const CARD = 'M88,30 H412 C432,30 442,40 442,60 V440 C442,460 432,470 412,470 H88 C68,470 58,460 58,440 V60 C58,40 68,30 88,30 Z';
      const HALF = 'M58,-60 H442 V196 L58,304 Z';
      const CR = 'M158,74 L138,-22 L188,18 L250,-52 L312,18 L362,-22 L342,74 C312,86 188,86 158,74 Z';
      const HAIR = 'M176,72 C150,90 142,120 146,146 C124,150 112,172 122,192 C132,210 158,210 170,196 L330,196 C342,210 368,210 378,192 C388,172 376,150 354,146 C358,120 350,90 324,72 Z';
      const FACE = 'M184,74 H316 C322,112 318,148 304,176 L250,206 L196,176 C182,148 178,112 184,74 Z';
      const BEARD = 'M186,140 C196,150 212,152 226,146 C240,140 260,140 274,146 C288,152 304,150 314,140 C318,176 304,204 286,222 C276,234 262,226 250,214 C238,226 224,234 214,222 C196,204 182,176 186,140 Z';
      const half = id => `<g>` + clip('lo88' + id, HALF,
        // the robe
        p('M58,310 V214 C90,196 130,186 170,184 H330 C370,186 410,196 442,214 V310 Z', R, 9, K)
        + p('M58,310 V214 C82,200 110,192 136,188 L118,310 Z', RL) + p('M442,214 C418,200 390,192 364,188 L392,310 H442 Z', RD)
        + p('M176,184 L150,310 H350 L324,184 Z', N, 8, K) + seq(4, j => seq(5, i => at(170 + i * 40 + (j % 2) * 20, 214 + j * 21, 0, p('M0,-11 L9,0 L0,11 L-9,0 Z', G))).join('')).join('')
        + p('M170,182 C156,220 140,262 122,312 L152,304 C168,262 180,222 192,190 Z M330,182 C344,220 354,250 362,280 L338,280 C330,250 318,220 308,190 Z', H, 7, K) + ln('M164,214 l8,4 M152,244 l8,4 M142,272 l8,4 M336,214 l-6,4 M344,240 l-6,4', K, 6)
        + [[84, 238], [96, 274], [410, 226]].map(([x, y]) => dot(x, y, 9, G, 5, K)).join(''))
        // the head
        + p(HAIR, H, 9, K) + ln('M164,96 C156,118 158,136 164,152 C146,158 132,170 138,184 C144,196 158,192 160,182 M336,96 C344,118 342,136 336,152 C354,158 368,170 362,184 C356,196 342,192 340,182', HD, 7) + ln('M176,98 C170,120 172,140 178,160 M324,98 C330,120 328,140 322,160', K, 5)
        + p(FACE, F, 8, K) + clip('lo88f' + id, FACE, p('M282,70 H330 V200 H270 C290,160 292,110 282,70 Z', FD))
        + p(BEARD, H, 8, K) + p('M314,140 C318,176 304,204 286,222 C276,234 262,226 250,214 C280,204 300,180 304,146 Z', HD) + ln('M212,168 C212,186 218,200 226,210 M288,168 C288,186 282,200 274,210 M250,176 V204', K, 5) + ln('M206,172 C200,158 224,144 250,152 C276,144 300,158 294,172', K, 7) + p('M234,162 C244,158 256,158 266,162 C260,170 240,170 234,162 Z', R, 4, K)
        + ln('M250,106 L242,134 C246,139 254,139 258,136', K, 6)
        + [[214, 1], [286, -1]].map(([x, d]) => p(`M${x - 18},112 C${x - 8},100 ${x + 8},100 ${x + 18},112 C${x + 8},122 ${x - 8},122 ${x - 18},112 Z`, W, 6, K) + dot(x + 2, 111, 6, K) + ln(`M${x - 20 * d},${94} C${x - 6 * d},86 ${x + 10 * d},88 ${x + 20 * d},98`, K, 7)).join('')
        // the crown
        + p(CR, G, 9, K) + clip('lo88c' + id, CR, p('M130,-60 H214 L196,90 H130 Z', GL) + p('M300,-60 H380 V90 H290 Z', GD) + p('M130,44 H370 V90 H130 Z', R) + p('M130,44 H230 V90 H130 Z', RL) + ln('M130,44 C190,54 310,54 370,44', K, 7)) + ln(CR, K, 9)
        + [[186, 64, N], [250, 68, W], [314, 64, N]].map(([x, y, c]) => p(`M${x},${y - 13} L${x + 14},${y} L${x},${y + 13} L${x - 14},${y} Z`, c, 5, K)).join('')
        + [[138, -24], [250, -54], [362, -24]].map(([x, y]) => dot(x, y, 13, W, 8, K) + dot(x + 3, y + 3, 5, S)).join('') + p('M250,-26 L262,4 L250,30 L238,4 Z', R, 5, K) + '</g>';
      const turn = s => `<g transform="rotate(180 250 250)">${s}</g>`;
      const top = (c, w) => p(CR, c, w, c) + [[138, -24], [250, -54], [362, -24]].map(([x, y]) => dot(x, y, 13, c, w, c)).join('');
      const sil = (c, w) => p(CARD, c, w, c) + top(c, w) + turn(top(c, w));
      return box(26, -100, 448, 700) + rim(sil, K, W, N)
        + p(CARD, N, 10, K) + clip('lo88k', CARD, p('M58,20 H250 V480 H58 Z', N) + seq(9, i => ln(`M${84 + i * 42},20 V480`, ND, 14)).join('')) + p('M88,30 H412 C432,30 442,40 442,60 V440 C442,460 432,470 412,470 H88 C68,470 58,460 58,440 V60 C58,40 68,30 88,30 Z', 'none', 10, K)
        + clip('lo88h', CARD.replace('M88,30', 'M88,-100 V30'), '')
        + half('a') + turn(half('b'))
        + p('M58,286 L442,178 V214 L58,322 Z', G, 8, K) + p('M60,292 L440,185 V192 L60,299 Z', GL) + seq(7, i => { const x = 90 + i * 53.3, y = 304 - (x - 58) * .28125; return p(`M${x},${y - 11} L${x + 11},${y} L${x},${y + 11} L${x - 11},${y} Z`, i % 2 ? N : R, 4, K); }).join('')
        + ln(CARD, K, 10); } };

  return out;
};
