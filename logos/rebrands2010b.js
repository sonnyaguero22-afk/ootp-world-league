// 2010: new marks for Yokohama, Taipei, Perth, Addis Ababa and Dhaka, and the first one for the Baghdad Scribes.
// `data-edge` marks what the renderer trims to.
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
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const rad = a => a * Math.PI / 180;
  const P = q => q.map(n1).join(',');
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  // points along a smooth curve through the given ones
  const curve = (pts, k = 14) => { const o = [], q = i => pts[Math.max(0, Math.min(pts.length - 1, i))]; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; for (let j = 0; j < k; j++) { const t = j / k; o.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } } return o.concat([pts[pts.length - 1]]); };
  // a trunk, arm, branch or horn: a tube of changing width along a curve; at(t, off) is a point on or beside its middle
  const tube = (pts, w) => { const c = curve(pts), N = c.length - 1, W = t => { const x = t * (w.length - 1), i = Math.min(w.length - 2, Math.floor(x)); return w[i] + (w[i + 1] - w[i]) * (x - i); };
    const nor = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const at = (t, off = 0) => { const i = Math.round(t * N), n = nor(i), r = W(i / N) / 2; return [c[i][0] + n[0] * off * r, c[i][1] + n[1] * off * r]; };
    const T = c.map((_, i) => i / N), r = w[w.length - 1] / 2;
    const d = 'M' + T.map(t => P(at(t, 1))).join(' L') + ` A${n1(r)},${n1(r)} 0 0 0 ${P(at(1, -1))} L` + T.slice().reverse().map(t => P(at(t, -1))).join(' L') + ' Z';
    const side = (off, a = 0, b = 1) => 'M' + T.filter(t => t >= a && t <= b).map(t => P(at(t, off))).join(' L');
    const rib = (t, a, b, bow = .02) => `M${P(at(t, a))} Q${P(at(Math.min(1, t + bow), (a + b) / 2))} ${P(at(t, b))}`;
    return { d, at, side, rib }; };
  const mirror = s => `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const ring = (n, f) => range(n, i => f(i, i * 360 / n));
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const star5 = (x, y, q, k = .45, tilt = 0) => 'M' + range(10, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? q * k : q, -90 + tilt + i * 36))) + ' Z';

  // ---------- Yokohama: the wave off Kanagawa, with a star in its claws ----------
  out['yokohama_baystars_2010.png'] = { colors: ['#560F73', '#FFC001', '#FFFFFF'],
    about: "The most famous wave in the world breaks here. Hokusai called his print of about 1831 Under the Wave off Kanagawa, and Kanagawa was a post town on the Tokaido road that is now part of Yokohama, so the water in it is the club's own bay. The 2010 mark is drawn after that wave, claws of foam and all, and it has caught the BayStars' star. The name of the city, 横浜, runs down the back of the wave. Yokohama had just had a birthday: in 2009 it held months of events for the 150 years since its port opened in 1859.",
    svg: () => { const V = '#560F73', VL = '#7E35A1', VH = '#B277D1', VD = '#38084D', K = '#1B0428', Y = '#FFC001', YL = '#FFE27A', YH = '#FFF6D0', YD = '#D98E00', W = '#FFFFFF', WS = '#E4D3EE', JP = 'Yu Gothic, Meiryo, sans-serif', FN = 'Magneto, Brush Script MT, cursive';
      const T = tube([[128, 446], [62, 372], [44, 262], [92, 138], [206, 62], [330, 58], [424, 112], [462, 190]], [196, 190, 176, 160, 138, 112, 78, 20]);
      const BASE = 'M-60,440 C20,392 90,420 160,400 C240,376 300,408 380,396 C440,386 472,344 500,296 C516,272 548,262 580,276 C562,288 560,304 574,322 C590,346 588,400 562,440 L540,500 C400,540 100,540 -34,500 Z';
      // a finger of foam, hooked
      const CLAW = 'M-20,-16 C-20,20 -14,52 12,72 C32,86 52,80 56,66 C36,66 24,52 26,34 C36,44 48,44 54,34 C38,28 26,8 22,-16 Z';
      const C = [[.5, 24, .85], [.6, 16, 1.05], [.7, 8, 1.2], [.8, -2, 1.25], [.9, -20, 1.12], [.98, -56, .9]].map(([t, a, s]) => { const [x, y] = T.at(t, .82), [u, v] = T.at(Math.min(1, t + .02), .82), [q, z] = T.at(t - .02, .82); return `translate(${n1(x)} ${n1(y)}) rotate(${n1(Math.atan2(v - z, u - q) * 180 / Math.PI + a)}) scale(${s})`; });
      const FO = Array.from({ length: 13 }, (_, i) => [...T.at(.4 + i * .05, -.8 + (i % 2) * .1), (i % 2 ? 19 : 27) - Math.abs(i - 6) * 1.1]);
      const FB = T.side(-.94, .36, 1), FI = T.side(.86, .46, 1);
      const CR = (c, w) => C.map(t => g(t, p(CLAW, c, w, c))).join('') + FO.map(([x, y, q]) => dot(x, y, q, c, w, c)).join('') + ln(FB, c, 20 + w) + ln(FI, c, 16 + w);
      const SX = 318, SY = 262;
      const ST = star5(SX, SY, 124, .5, -8);
      const sil = (c, w) => [T.d, BASE, ST].map(d => p(d, c, w, c)).join('') + CR(c, w);
      const nm = (f, e = '', dy = 0) => `<text transform="translate(258 ${476 + dy}) rotate(-3)" font-family="${FN}" font-weight="700" font-size="92" fill="${f}" text-anchor="middle"${fit(486)}${e}>BayStars</text>`;
      const kj = (f, e = '', dy = 0) => text(74, 262 + dy, 98, f, JP, '横', ' font-weight="700"' + e) + text(86, 364 + dy, 98, f, JP, '浜', ' font-weight="700"' + e);
      return `<defs>${lin('ybw', [[0, VL], [.45, V], [1, VD]])}${lin('ybs', [[0, YL], [.5, Y], [1, YD]])}${lin('ybt', [[0, W], [.52, W], [.54, YL], [1, Y]])}</defs>` + box(-92, -56, 700, 612) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(T.d, 'url(#ybw)', 9, K) + clip('ybc', T.d, ln(T.side(.62, .1, .97), VD, 22) + ln(T.side(.42, .34, .97), W, 5) + ln(T.side(-.52, .3, .97), VL, 15) + ln(T.side(-.3, .34, .97), VH, 6) + ln(T.side(.12, .45, .97), VL, 9) + ln(T.side(-.08, .42, .97), VD, 8))
        + p(ST, 'url(#ybs)', 11, K) + clip('ybk', ST, range(5, i => p(`M${SX},${SY} L${P(at(SX, SY, 140, -98 + i * 72))} L${P(at(SX, SY, 62, -62 + i * 72))} Z`, YD, 0, 'none', ' opacity=".75"')) + range(5, i => ln(`M${P(at(SX, SY, 30, -98 + i * 72))} L${P(at(SX, SY, 92, -98 + i * 72))}`, YH, 6)))
        + ln(FI, K, 28) + C.map(t => g(t, p(CLAW, W, 9, K), ln('M-6,4 C-6,28 4,50 20,62', WS, 7))).join('') + FO.map(([x, y, q]) => dot(x, y, q, K, 12, K)).join('') + FO.map(([x, y, q]) => dot(x, y, q, W)).join('') + ln(FB, W, 20) + ln(FI, W, 17)
        + kj(K, halo(K, 18), 4) + kj(K, halo(K, 16)) + kj(W)
        + p(BASE, V, 10, K) + clip('ybb', BASE, p('M-80,470 C40,426 110,452 190,428 C280,404 330,434 400,418 C480,404 530,370 548,320 L640,560 H-80 Z', VD) + ln('M-60,456 C30,408 96,436 170,416 C250,394 300,424 384,412 C450,400 486,354 514,308 C524,292 538,284 552,284', W, 7) + ln('M-60,520 C100,486 380,560 580,470', VL, 8))
        + nm(K, halo(K, 24), 5) + nm(K, halo(K, 20)) + nm('url(#ybt)'); } };

  // ---------- Taipei: two dragons on a temple roof ----------
  out['taipei_brothers_2010.png'] = { colors: ['#1A347E', '#32939C', '#FFFFFF'],
    about: "Look up at a Taipei temple and there is usually a pair of dragons on the ridge, facing each other over a pearl. Longshan Temple in Wanhua, founded by settlers from Fujian in 1738, has them. The craft is called jiannian, cut and paste: a wire frame filled out with mortar, then covered in cut pieces of colored bowl and glass, scale by scale. The 2010 mark makes the two dragons the brothers, one in each of the club's colors, and the pearl they are both after is a baseball. The name runs along the ridge between the roof's turned-up ends, with 台北, Taipei, below.",
    svg: () => { const B = '#1A347E', BL = '#3F63C6', BH = '#9DB5F2', BD = '#0F1F52', T = '#32939C', TL = '#5FC4C6', TH = '#BDEDE8', TD = '#1B5F69', K = '#081230', W = '#FFFFFF', C = '#EAF3F2', R = '#D8402F', RD = '#9E2219', Y = '#F2B23A', YL = '#FFE08F', JP = 'Microsoft JhengHei, sans-serif', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const BODY = tube([[-92, 122], [-90, 180], [-56, 224], [-10, 252], [56, 262], [104, 236], [94, 180], [52, 142], [38, 96], [70, 44]], [8, 28, 44, 56, 66, 72, 74, 74, 72, 66]);
      const fin = Array.from({ length: 17 }, (_, i) => { const t = .1 + i * .049, a = BODY.at(t, 1), b = BODY.at(Math.min(1, t + .045), 1), m = BODY.at(t - .012, 1.95 - Math.abs(i - 9) * .03); return `M${P(a)} L${P(m)} L${P(b)} Z`; }).join(' ');
      const TG = 'translate(-49 96) scale(.8)', HG = 'matrix(1.3 0 0 1.3 -84 -14)', TAIL = 'M-54,40 C-86,28 -104,2 -100,-30 C-84,-14 -76,-12 -70,-16 C-74,-40 -62,-62 -40,-72 C-42,-50 -34,-42 -26,-42 C-18,-54 -6,-60 8,-58 C-6,-40 -12,0 -46,44 Z';
      // the head in profile
      const HEAD = 'M86,58 C74,24 92,-14 130,-22 C150,-26 164,-18 172,-8 C186,-16 206,-14 214,0 C220,12 214,24 202,28 L160,34 C168,42 184,46 198,42 C198,58 180,72 156,70 C130,86 100,84 86,58 Z';
      const MANE = 'M112,-14 C92,-34 62,-36 40,-22 C54,-16 60,-10 62,-2 C46,-4 30,4 22,20 C38,18 48,22 54,30 C42,36 34,50 36,68 C48,58 60,56 70,60 C66,74 70,88 82,98 C84,82 94,74 108,74 Z';
      const HORN = 'M124,-14 C112,-42 88,-58 56,-58 C64,-66 74,-70 84,-70 C80,-80 82,-90 88,-98 C94,-80 122,-64 142,-20 Z';
      const LEG = 'M96,226 C124,214 146,186 164,158 L190,172 C176,206 150,244 118,262 Z';
      const PAW = 'M158,164 C150,146 160,128 176,124 C172,112 178,100 190,96 C190,108 194,114 200,118 C204,106 214,100 226,102 C218,110 216,118 218,126 C230,122 240,126 246,136 C234,136 226,142 222,152 C214,172 182,186 158,164 Z';
      const LG = 'translate(-16 6)', CLW = 'M182,106 L194,76 L202,110 Z M212,108 L240,86 L226,120 Z M226,124 L260,134 L232,146 Z';
      const part = (c, w) => p(BODY.d, c, w, c) + p(fin, c, w, c) + g(TG, p(TAIL, c, w, c)) + g(HG, [HEAD, MANE, HORN].map(d => p(d, c, w / 1.3, c)).join('')) + g(LG, p(LEG, c, w, c), p(PAW, c, w, c), p(CLW, c, w, c));
      const RIDGE = 'M-122,206 C-116,262 -78,300 -14,310 Q250,338 514,310 C578,300 616,262 622,206 C632,300 604,372 540,408 Q250,446 -40,408 C-104,372 -132,300 -122,206 Z';
      const PQ = 'M160,404 H340 L326,526 Q250,548 174,526 Z';
      const FLM = 'M250,-104 C262,-82 282,-76 286,-50 C296,-58 300,-68 298,-82 C324,-58 330,-20 312,10 H188 C170,-20 176,-58 202,-82 C200,-68 204,-58 214,-50 C218,-76 238,-82 250,-104 Z';
      const sil = (c, w) => mir(part(c, w)) + [RIDGE, PQ, FLM].map(d => p(d, c, w, c)).join('') + dot(250, 28, 62, c, w, c);
      const dragon = (id, m, l, h, d) => p(fin, Y, 7, K) + g(TG, p(TAIL, Y, 8, K), ln('M-52,30 C-74,16 -84,0 -88,-10 M-46,24 C-54,-4 -52,-28 -48,-48', YL, 5))
        + p(BODY.d, m, 9, K) + clip(id, BODY.d, range(33, i => { const t = .07 + i * .028; return range(3, j => { const [x, y] = BODY.at(t + (j % 2) * .014, .66 - j * .42); return `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="13" ry="12" fill="${(i + j) % 3 ? m : l}" stroke="${d}" stroke-width="3.5"/>`; }); }) + ln(BODY.side(.8, .08, 1), h, 4) + ln(BODY.side(-.72, .05, 1), C, 21) + ln(BODY.side(-.42, .05, 1), K, 4) + ln(range(30, i => BODY.rib(.08 + i * .03, -1, -.44, .01)), T, 3.5)) + p(BODY.d, 'none', 6, K)
        + g(LG, p(CLW, W, 7, K), p(LEG, m, 9, K), ln('M114,226 C138,212 156,188 170,168', l, 8), p(PAW, m, 8, K), ln('M170,152 C176,138 190,132 204,138', h, 6))
        + `<g transform="${HG}">` + p(MANE, Y, 8, K) + ln('M100,0 C82,-14 68,-18 56,-20 M92,24 C72,12 54,10 40,14 M92,50 C74,42 60,42 50,50 M98,66 C86,70 80,78 80,86', YL, 6)
        + p(HORN, C, 8, K) + ln('M80,-62 C102,-56 122,-40 132,-20', T, 5)
        + p('M150,30 L204,20 L198,46 C184,50 164,46 150,30 Z', R, 5, K) + p(HEAD, m, 9, K)
        + p('M158,33 L204,27 C200,34 196,40 196,42 C182,46 168,42 158,33 Z', RD) + p('M170,32 l5,12 l7,-13 Z M188,30 l4,12 l7,-14 Z', W)
        + ln('M172,-6 C184,-10 198,-8 206,2 M96,40 C96,60 116,72 140,66', l, 7) + ln('M100,14 C100,-2 114,-14 130,-14', h, 6) + dot(204, 8, 4.5, K)
        + p('M118,2 C134,-4 152,0 164,12 C152,24 128,22 118,2 Z', W, 6, K) + dot(148, 10, 6.5, K) + ln('M106,-10 C124,-20 150,-14 170,8', Y, 9) + ln('M106,-10 C124,-20 150,-14 170,8', YL, 3)
        + ln('M198,22 C216,42 212,70 190,86 C176,96 160,92 158,80', K, 11) + ln('M198,22 C216,42 212,70 190,86 C176,96 160,92 158,80', Y, 5) + '</g>';
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('tbr', 90, f, FN, 'BROTHERS', 590, ' font-weight="800"' + e));
      const zh = f => text(250, 507, 74, f, JP, '台北', ` font-weight="700" stroke="${f}" stroke-width="2.5"`);
      return `<defs><path id="tbr" d="M-66,386 Q250,420 566,386"/>${lin('tbn', [[0, W], [.55, W], [.57, '#D3E9EA'], [1, TH]])}${lin('tbg', [[0, B], [1, BD]])}</defs>` + box(-160, -146, 820, 710) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(FLM, R, 9, K) + p('M250,-70 C258,-54 270,-46 270,-22 C282,-28 290,-34 294,-48 C308,-26 306,-4 296,10 H204 C194,-4 192,-26 206,-48 C210,-34 218,-28 230,-22 C230,-46 242,-54 250,-70 Z', Y)
        + dot(250, 28, 58, W, 9, K) + ln('M214,-10 Q242,28 214,66 M286,-10 Q258,28 286,66', R, 5) + ln('M221,4 l12,-5 M227,20 l13,-2 M227,37 l13,3 M221,52 l12,6 M279,4 l-12,-5 M273,20 l-13,-2 M273,37 l-13,3 M279,52 l-12,6', R, 4)
        + p(PQ, T, 9, K) + p('M172,416 H328 L315,516 Q250,533 185,516 Z', C, 4, K) + zh(B)
        + p(RIDGE, 'url(#tbg)', 9, K) + clip('tbc', RIDGE, ln('M-114,220 C-106,272 -70,306 -10,316 Q250,344 510,316 C570,306 606,272 614,220', K, 34) + ln('M-114,220 C-106,272 -70,306 -10,316 Q250,344 510,316 C570,306 606,272 614,220', Y, 24) + ln('M-114,218 C-106,268 -70,301 -10,311 Q250,339 510,311 C570,301 606,268 614,218', YL, 6)) + p(RIDGE, 'none', 7, K)
        + dragon('tb1', B, BL, BH, BD) + mirror(dragon('tb2', T, TL, TH, TD))
        + nm(K, halo(K, 22), 5) + nm(K, halo(K, 18)) + nm('url(#tbn)'); } };

  // ---------- Perth: the numbat ----------
  out['perth_heat_2010.png'] = { colors: ['#E41E2D', '#E6E6E6', '#141416', '#F7941D'],
    about: "After two black birds, a new animal in the same red, black and white. The numbat is the animal emblem of Western Australia, and the last places where it never died out are two patches of woodland in the state's southwest. Most small marsupials come out at night. The numbat is up by day, and keeps the hours of the termites it lives on, as many as 20,000 of them a day, which go by the temperature. It had the stripes and the brick-red back already. The flame in the tail is the club's.",
    svg: () => { const R = '#E41E2D', RL = '#FF6A55', RD = '#A50F20', RX = '#6B0716', K = '#141416', W = '#FFFFFF', S = '#E6E6E6', SD = '#A9ABB3', O = '#F7941D', OL = '#FFC35A', OH = '#FFF0C0', FN = 'Impact, Haettenschweiler, sans-serif';
      const BODY = 'M560,118 C566,126 562,136 552,138 C522,148 496,166 474,186 C462,206 446,220 428,230 L424,300 H352 C350,276 340,262 322,254 C288,262 250,264 216,258 L206,300 H92 C64,280 54,236 74,196 C100,146 168,112 236,108 C300,104 344,96 384,76 C392,52 402,32 420,20 C434,30 440,46 440,64 C452,56 464,52 478,54 C480,70 474,82 464,90 C494,98 530,108 560,118 Z';
      const TAIL = 'M108,206 C40,212 -20,176 -44,118 C-66,62 -52,4 -8,-36 C-10,-14 -4,0 8,8 C10,-28 32,-62 70,-84 C62,-58 66,-40 78,-28 C92,-46 112,-56 136,-56 C116,-34 112,-10 116,14 C124,44 116,68 98,88 C118,82 130,72 140,60 C150,108 140,170 108,206 Z';
      const T2 = 'M96,184 C46,184 4,158 -16,112 C-30,74 -26,36 -8,8 C2,32 14,42 28,44 C24,8 34,-24 52,-44 C56,-16 68,2 84,6 C96,50 84,86 56,112 C86,112 106,104 120,92 C124,130 116,164 96,184 Z';
      const T3 = 'M88,170 C52,164 24,140 14,108 C8,86 8,72 12,62 C28,82 40,86 50,84 C46,60 50,40 58,30 C76,56 66,96 36,124 C64,136 88,134 104,124 C104,146 98,160 88,170 Z';
      const NM = 'M-34,300 H534 L520,484 Q250,510 -20,484 Z', PT = 'M160,478 Q250,492 340,478 V544 Q250,560 160,544 Z';
      const sil = (c, w) => [TAIL, BODY, NM, PT].map(d => p(d, c, w, c)).join('');
      const nm = (f, e = '', dy = 0) => text(250, 474 + dy, 196, f, FN, 'HEAT', fit(500) + e);
      const paw = x => g(`translate(${x} 0)`, p('M0,268 C-6,300 -4,326 6,332 C14,336 20,330 22,322 C26,338 40,338 44,322 C48,334 64,332 66,318 C70,300 66,284 62,266 Z', R, 9, K) + ln('M22,322 V304 M44,320 V302', K, 5) + ln('M8,330 l-3,14 M32,334 l-1,14 M56,328 l3,14', K, 10) + ln('M8,330 l-3,12 M32,334 l-1,12 M56,328 l3,12', S, 4) + ln('M12,282 C10,296 10,306 12,316', RL, 6));
      return `<defs>${lin('phb', [[0, RL], [.35, R], [1, RD]])}${lin('phn', [[0, W], [.5, W], [.52, S], [1, '#C6C8D0']])}${lin('phk', [[0, O], [.5, R], [1, RD]])}<clipPath id="phr"><path d="M-100,-100 H262 C240,140 250,220 268,330 H-100 Z"/></clipPath></defs>` + box(-88, -116, 690, 696) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(TAIL, R, 9, K) + p(T2, O) + p(T3, OL) + ln('M66,150 C46,142 34,128 30,112', OH, 10) + ln('M-32,120 C-44,82 -38,46 -20,14 M22,-6 C28,-30 38,-46 50,-58', RL, 6)
        + p(NM, K, 9, K) + p('M-24,312 H524 L512,474 Q250,498 -12,474 Z', 'url(#phk)')
        + p(BODY, 'url(#phb)', 10, K) + clip('phc', BODY, `<g clip-path="url(#phr)">` + p('M-100,-100 H270 C242,150 250,240 276,330 H-100 Z', K, 0, 'none', ' opacity=".94"')
            + ln('M240,90 C226,150 228,210 244,290 M198,94 C178,150 178,216 196,290 M156,106 C130,158 128,220 148,296 M116,126 C88,172 84,232 102,300', W, 15) + ln('M247,90 C233,150 235,210 251,290 M205,94 C185,150 185,216 203,290 M163,106 C137,158 135,220 155,296 M123,126 C95,172 91,232 109,300', SD, 4) + '</g>'
            + p('M268,96 C254,150 258,210 276,262 C300,240 296,120 300,96 Z', RX, 0, 'none', ' opacity=".5"') + ln('M300,150 C300,180 302,206 308,230', W, 9, ' opacity=".9"')
            // throat and belly
            + p('M560,136 C520,144 482,160 456,180 C430,206 392,222 350,232 L322,262 L440,262 L500,190 Z', S) + ln('M548,140 C514,150 486,166 462,186 C446,206 424,220 398,228', W, 8)
            + ln('M330,112 C360,106 388,96 404,82', RL, 9) + ln('M330,150 l14,6 M352,140 l14,6 M346,172 l14,6 M372,158 l14,5 M372,188 l14,5 M324,196 l14,6', RD, 7))
        // the stripe through the eye
        + clip('phd', BODY, ln('M366,132 C410,102 470,106 556,126', W, 34) + ln('M360,136 C410,104 470,107 560,127', K, 17))
        + p(BODY, 'none', 6, K) + dot(462, 108, 12, OL, 5, K) + dot(464, 108, 5.5, K) + dot(460, 105, 2.6, W) + ln('M446,96 L480,102', K, 7)
        + p('M546,110 C562,110 570,120 566,130 C560,138 548,136 544,128 Z', K) + ln('M552,115 l7,3', SD, 4) + ln('M548,138 C526,142 510,146 498,150', K, 5)
        + p('M404,72 C406,54 412,42 420,36 C426,46 428,58 426,72 Z', '#F2A49A', 5, K) + ln('M448,72 C454,66 462,64 468,64', RD, 5)
        + nm(K, halo(K, 26), 6) + nm(K, halo(K, 20)) + nm('url(#phn)')
        + paw(118) + paw(356)
        + p(PT, K, 9, K) + text(250, 540, 52, W, FN, 'PERTH', fit(142)); } };

  // ---------- Addis Ababa: the new flower ----------
  out['addis_ababa_walias_2010.png'] = { colors: ['#078930', '#FCDD09', '#DA121A'],
    about: "Addis Ababa means new flower, and the badge now has the shape of one. It is the adey abeba, the yellow daisy with eight petals that comes out in Ethiopia as the rains end, in time for the new year in September, when girls give it to family and friends for luck. The city's name has six letters in Amharic, አዲስ አበባ, so each of the upper petals has one, and WALIAS covers the other two. The walia ibex looks out of the middle, face on this time. It lives in the Simien Mountains and nowhere else. There were only two hundred or so in the mid-1990s, and about five hundred ten years later.",
    svg: () => { const G = '#078930', GL = '#35B45C', GD = '#04561D', GX = '#033512', Y = '#FCDD09', YL = '#FFF08A', YD = '#E3A800', YX = '#B97C00', R = '#DA121A', RL = '#F4574F', RD = '#930A12', K = '#14100A', B = '#7A4526', BL = '#A8683C', BH = '#D79E6C', BD = '#4C2814', H = '#5A4A3C', HL = '#93806B', HH = '#CDBBA0', W = '#FFFFFF', C = '#F3E6D2', ET = 'Ebrima, sans-serif', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const PET = 'M-44,-120 C-88,-176 -88,-252 -50,-294 L-28,-284 L-12,-302 L0,-290 L12,-302 L28,-284 L50,-294 C88,-252 88,-176 44,-120 Z';
      const ang = [-157.5, 157.5, -112.5, 112.5, -67.5, 67.5, -22.5, 22.5], O = 'translate(250 250) ', PO = a => O + `rotate(${a})` + (Math.abs(a) > 150 ? ' scale(1 .8)' : '');
      const LET = [['አ', -112.5], ['ዲ', -67.5], ['ስ', -22.5], ['አ', 22.5], ['በ', 67.5], ['ባ', 112.5]];
      const PL = 'M46,420 Q250,464 454,420 L466,506 Q250,556 34,506 Z';
      const HORN = tube([[224, 200], [208, 144], [170, 112], [128, 114], [98, 148], [98, 202]], [52, 48, 42, 35, 24, 7]);
      const FACE = 'M250,172 C282,172 304,186 312,212 C318,236 308,262 300,290 C296,318 300,340 290,360 C280,378 266,384 250,384 C234,384 220,378 210,360 C200,340 204,318 200,290 C192,262 182,236 188,212 C196,186 218,172 250,172 Z';
      const EAR = 'M194,214 C170,200 140,204 118,222 C136,240 170,246 194,238 Z';
      const BEARD = 'M218,364 C222,398 234,424 250,446 C266,424 278,398 282,364 Z';
      const sil = (c, w) => ang.map(a => g(PO(a), p(PET, c, w, c))).join('') + p(PL, c, w, c);
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('aan', 74, f, FN, 'WALIAS', 352, ' font-weight="800"' + e));
      const letter = (f, e = '') => LET.map(([t, a]) => { const [x, y] = at(250, 250, Math.abs(a) < 30 ? 246 : 228, a - 90); return text(x, y + 28, 84, f, ET, t, ' font-weight="700"' + e); }).join('');
      return `<defs><path id="aan" d="M60,494 Q250,540 440,494"/>${lin('aap', [[0, YL], [.35, Y], [1, YD]])}${lin('aaf', [[0, BL], [.5, B], [1, BD]])}<radialGradient id="aad"><stop offset="0" stop-color="${GL}"/><stop offset=".7" stop-color="${G}"/><stop offset="1" stop-color="${GD}"/></radialGradient></defs>` + box(-66, -66, 632, 644) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + ang.map((a, i) => g(PO(a), p(PET, 'url(#aap)', 9, K), clip('aac' + i, PET, ln('M-22,-130 C-46,-190 -44,-240 -32,-278 M22,-130 C46,-190 44,-240 32,-278 M0,-130 V-286', YX, 5, ' opacity=".55"') + ln('M-60,-180 C-68,-220 -60,-260 -44,-282', W, 8, ' opacity=".7"')))).join('')
        + letter(GX, halo(YL, 15)) + letter(GX)
        // the disc, with a woven border
        + dot(250, 250, 158, R, 10, K) + ring(32, (i, a) => g(O + `rotate(${n1(a)})`, p('M0,-155 L13,-141 L0,-127 L-13,-141 Z', i % 2 ? Y : W, 3, K))) + dot(250, 250, 122, 'url(#aad)', 8, K) + ring(16, (i, a) => p(`M250,250 L${P(at(250, 250, 118, a))} L${P(at(250, 250, 118, a + 11))} Z`, GL, 0, 'none', ' opacity=".35"'))
        + p(PL, R, 9, K) + ln('M54,432 Q250,474 446,432', RL, 6) + ln('M46,496 Q250,544 454,496', RD, 8)
        + p(BEARD, BD, 14, K) + mir(p(HORN.d, H, 14, K) + p(EAR, B, 14, K)) + p(FACE, B, 14, K)
        + mir(p(HORN.d, H, 0, K) + clip('aah', HORN.d, ln(HORN.side(.4, 0, .95), HL, 10) + ln(HORN.side(.62, 0, .9), HH, 5) + ln(range(12, i => HORN.rib(.1 + i * .068, -1, 1, .03)), K, 5)) + p(EAR, B, 5, K) + p('M186,222 C168,212 148,214 134,222 C150,232 170,234 186,230 Z', '#E8B79A'))
        + p(BEARD, BD, 5, K) + ln('M234,380 C238,400 244,414 250,426 M266,380 C262,400 256,414 250,426', B, 6)
        + p(FACE, 'url(#aaf)', 6, K) + clip('aag', FACE, p('M250,170 C268,190 274,220 270,262 C266,290 262,306 250,316 C238,306 234,290 230,262 C226,220 232,190 250,170 Z', BL) + ln('M250,186 V286', BH, 9) + mir(ln('M190,250 C202,276 206,306 206,340', BD, 14)) + p('M250,322 C278,322 296,338 296,360 C290,384 272,392 250,392 C228,392 210,384 204,360 C204,338 222,322 250,322 Z', C))
        + mir(p('M200,240 C210,228 230,232 238,248 C226,258 208,256 200,240 Z', Y, 6, K) + dot(221, 245, 6.5, K) + ln('M194,230 C208,214 232,220 242,238', K, 7) + p('M228,336 C236,332 244,336 246,344 C240,350 230,346 228,336 Z', K)) + ln('M250,346 V360 M250,360 C242,370 230,370 222,364 M250,360 C258,370 270,370 278,364', K, 5)
        + nm(K, halo(K, 20), 4) + nm(K, halo(K, 16)) + nm(YL); } };

  // ---------- Dhaka: the magpie-robin on the wheel ----------
  out['dhaka_rickshaws_2010.png'] = { colors: ['#D81B60', '#FFC72C', '#141012', '#FFFFFF'],
    about: "The earlier badges showed the rickshaw's painted back, then its side, then its bell. This one takes a wheel, and gives it to a bird. The bird is the doel, the oriental magpie-robin, black and white with its tail cocked up, a loud singer and the national bird of Bangladesh. It has been through a rickshaw painter's workshop: the flowers on its wing are the kind that cover the panels and hoods of the city's rickshaws, all petals and loud color. ঢাকা is Dhaka in Bengali.",
    svg: () => { const M = '#D81B60', ML = '#F25C93', MD = '#960D42', Y = '#FFC72C', YL = '#FFE793', YD = '#D98C00', K = '#141012', KL = '#3B3440', KH = '#6F6780', W = '#FFFFFF', S = '#E3DCE6', T = '#1FA6A0', TL = '#7ADAD0', G = '#2E9B4F', BN = 'Nirmala UI, sans-serif';
      const CX = 250, CY = 270, Rr = 236;
      const BODY = 'M452,34 C446,46 430,54 412,58 C420,80 416,100 404,118 C408,176 384,250 330,296 C290,330 232,336 190,310 C150,286 124,240 104,196 C86,158 62,104 38,44 L80,34 L104,12 C124,68 150,116 184,140 C214,130 246,116 272,92 C286,46 322,14 366,14 C384,14 400,20 410,30 Z';
      const JAW = 'M402,54 C418,60 436,72 446,88 C426,92 408,86 394,76 Z';
      const WING = 'M296,150 C262,132 214,140 182,172 C156,200 130,214 84,218 C98,240 116,250 134,252 C126,262 122,268 114,274 C140,288 166,286 186,278 C184,288 182,294 178,302 C224,308 282,280 304,232 C318,200 316,166 296,150 Z';
      const flower = (x, y, q, a, b, c, n = 8) => range(n, i => g(`translate(${x} ${y}) rotate(${n1(i * 360 / n)})`, p(`M0,0 C${-q * .5},${-q * .45} ${-q * .4},${-q} 0,${-q} C${q * .4},${-q} ${q * .5},${-q * .45} 0,0 Z`, a, 3.5, K) + ln(`M0,${-q * .4} V${-q * .78}`, b, 4))) + dot(x, y, q * .3, c, 3.5, K);
      const RB = 'M20,404 Q250,520 480,404 L500,494 Q250,614 0,494 Z';
      const sil = (c, w) => dot(CX, CY, Rr, c, w, c) + [BODY, JAW, RB].map(d => p(d, c, w, c)).join('');
      const bn = (f, e = '', dy = 0) => text(250, 534 + dy, 126, f, BN, 'ঢাকা', ' font-weight="700"' + e);
      return `<defs>${lin('dhm', [[0, ML], [.5, M], [1, MD]])}${lin('dhy', [[0, W], [.45, YL], [1, Y]])}</defs>` + box(-28, -10, 556, 600) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        // tyre, painted rim, spokes
        + dot(CX, CY, Rr, K, 8, K) + `<circle cx="${CX}" cy="${CY}" r="226" fill="none" stroke="${KH}" stroke-width="5" stroke-dasharray="14 12"/>` + dot(CX, CY, 210, M, 5, K) + ring(28, (i, a) => g(`translate(${CX} ${CY}) rotate(${n1(a)})`, p('M-20,-206 C-18,-182 18,-182 20,-206 Z', i % 2 ? Y : W, 3, K) + dot(0, -181, 4.5, i % 2 ? TL : YL)))
        + dot(CX, CY, 170, T, 7, K) + ring(12, (i, a) => p(`M${CX},${CY} L${P(at(CX, CY, 167, a))} A167,167 0 0 1 ${P(at(CX, CY, 167, a + 15))} Z`, TL, 0, 'none', ' opacity=".55"'))
        + ring(24, (i, a) => { const d = `M${P(at(CX, CY, 40, a + (i % 2 ? 40 : -40)))} L${P(at(CX, CY, 166, a))}`; return ln(d, K, 7) + ln(d, W, 3); })
        // the bird
        + p(BODY, K, 26, W) + p(JAW, K, 26, W) + p(JAW, K, 6, K) + p('M396,58 L436,76 L404,74 Z', M) + p(BODY, K, 6, K)
        + clip('dhb', BODY, p('M404,118 C396,150 366,176 326,190 C300,250 250,280 190,290 L150,340 H420 V120 Z', W) + p('M330,300 C290,334 232,340 176,300 C240,310 300,280 336,232 C360,200 384,170 400,150 L420,240 Z', S) + ln('M56,40 C78,96 104,160 140,212', W, 13) + ln('M94,30 C112,76 134,116 164,144', KL, 8) + ln('M290,84 C302,52 330,32 362,30', KH, 9) + ln('M296,112 C316,120 340,122 360,116', KL, 7))
        + dot(366, 54, 14, Y, 5, K) + dot(368, 54, 7.5, K) + dot(365, 51, 3.2, W) + ln('M350,38 C360,32 374,34 382,40', KH, 5) + ln('M418,36 L436,38', KH, 5)
        + p(WING, K, 10, W) + p(WING, M, 7, K) + clip('dhw', WING, p('M84,218 C150,230 220,250 300,240 L250,330 H80 Z', MD) + p('M182,172 C214,140 262,132 296,150 C300,154 304,160 306,166 C262,152 222,160 190,190 C168,212 140,222 104,232 L84,218 C130,214 156,200 182,172 Z', W, 5, K) + ln('M134,252 C166,254 190,248 208,238 M186,278 C208,274 226,266 240,254', K, 6) + ln('M130,240 C150,240 166,236 180,228 M190,264 C202,262 210,258 218,252', Y, 6)
          + flower(256, 208, 42, Y, YD, M) + g('translate(196 232)', p('M0,0 C-10,-18 -32,-20 -46,-6 C-34,8 -14,12 0,0 Z', G, 4, K)) + flower(202, 220, 21, W, ML, Y, 6) + flower(292, 254, 20, TL, W, Y, 6)) + p(WING, 'none', 5, K)
        // the plate along the bottom
        + p(RB, 'url(#dhm)', 9, K) + ln('M34,424 Q250,532 466,424', Y, 6) + ln('M22,484 Q250,592 478,484', Y, 6)
        + mir(flower(62, 472, 27, Y, YD, W) + g('translate(112 494) rotate(20)', p('M-14,0 C-4,-16 20,-18 36,-4 C22,12 0,14 -14,0 Z', G, 4, K)))
        + bn(K, halo(K, 20), 5) + bn(K, halo(K, 16)) + bn('url(#dhy)'); } };

  // ---------- Baghdad: the first mark, a clay tablet ----------
  out['baghdad_scribes.png'] = { colors: ['#1F4E9E', '#C98B4B', '#FFFFFF'],
    about: "The Scribes joined the league in 2010 with a clay tablet for a badge, because some of the oldest writing known comes from this country: more than five thousand years ago, at Uruk in the south, people were marking damp clay with a reed. The two signs at the top are real cuneiform, 𒁾𒊬, dub-sar, the Sumerian for scribe: tablet, and write. The small wedges around them are only a pattern. Across the middle is Baghdad in Arabic, بغداد. The years before the club had been hard ones. Baghdad fell to an American-led invasion in April 2003, the national library was looted and burned that month, and the war that followed killed great numbers of the city's people. In March 2007 a car bomb hit the booksellers on Mutanabbi Street and killed at least 26. The street opened again in December 2008.",
    svg: () => { const B = '#1F4E9E', BL = '#4C82D9', BH = '#A9C8F7', BD = '#12316A', A = '#C98B4B', AL = '#E3B077', AH = '#F8DDB4', AD = '#94602C', AX = '#5B3614', K = '#1C1008', N = '#0B1B3C', W = '#FFFFFF', RE = '#E8C868', RL = '#FFF0B0', RD = '#A97B22', CU = 'Segoe UI Historic', AR = 'Dubai, Arial, sans-serif', FN = 'Rockwell Extra Bold, Rockwell, serif';
      const TAB = 'M64,18 C130,-2 330,-6 416,12 C442,18 452,34 455,60 C466,190 466,350 450,478 C446,506 432,520 408,524 C310,540 170,540 82,526 C56,522 44,508 40,480 C26,350 26,180 38,54 C40,34 48,22 64,18 Z';
      const SIDE = 'M416,12 C452,16 480,32 484,66 C498,200 496,370 478,510 C474,542 456,558 428,562 C320,580 180,580 92,566 C66,562 52,548 44,500 L82,526 C170,540 310,540 408,524 C432,520 446,506 450,478 C466,350 466,190 455,60 C452,34 442,18 416,12 Z';
      const BAND = 'M4,234 Q250,260 502,226 L508,392 Q250,424 -2,396 Z';
      const TL = 'rotate(-5 250 280)', RT = 'translate(438 176) rotate(33)';
      const REED = 'M-17,-262 L17,-262 L19,34 L0,66 L-15,40 Z';
      const sil = (c, w) => g(TL, [TAB, SIDE, BAND].map(d => p(d, c, w, c)).join('')) + g(RT, p(REED, c, w, c));
      // one press of the reed: a triangle with a tail
      const wedge = (x, y, a, s) => g(`translate(${n1(x)} ${n1(y)}) rotate(${a}) scale(${s})`, p('M-11,-9 L11,-9 L3,8 L0,34 L-3,8 Z', AX, 2, AX) + ln('M12,-8 L4,9 L1,34', AH, 3));
      let q = 2010; const r = () => (q = (q * 48271) % 2147483647) / 2147483647;
      const row = (y, x0, x1) => { let o = ''; for (let x = x0; x < x1; x += 21 + r() * 9) o += r() < .3 ? wedge(x - 6, y + 10, -90, .75) : r() < .25 ? wedge(x, y + 8, -45, .75) : wedge(x, y, 0, .78); return o; };
      const cu = (f, dx = 0, dy = 0) => `<text x="${238 + dx}" y="${180 + dy}" font-family="${CU}" font-size="112" fill="${f}" text-anchor="middle" stroke="${f}" stroke-width="3">𒁾𒊬</text>`;
      const ar = (f, e = '', dy = 0) => text(250, 350 + dy, 168, f, AR, 'بغداد', ' font-weight="700"' + e);
      const nm = (f, dx = 0, dy = 0, e = '') => text(248 + dx, 496 + dy, 66, f, FN, 'SCRIBES', fit(352) + ' font-weight="800"' + e);
      return `<defs>${lin('bgt', [[0, AL], [.5, A], [1, '#B4763A']])}${lin('bgb', [[0, BL], [.4, B], [1, BD]])}${lin('bgw', [[0, W], [.55, W], [.57, '#E3ECFB'], [1, BH]])}${lin('bgr', [[0, RD], [.3, RE], [.55, RL], [1, RD]], 'x1="0" y1="0" x2="1" y2="0"')}</defs>` + box(-54, -92, 690, 706) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + g(TL, p(SIDE, AD, 9, K) + clip('bgs', SIDE, range(16, i => wedge(470, 40 + i * 32, 90, .7)) + range(15, i => wedge(74 + i * 27, 543, 0, .6))) + p(TAB, 'url(#bgt)', 9, K)
          + clip('bgc', TAB, ln('M56,30 C130,10 330,8 416,24', AH, 9) + ln('M52,60 C42,180 42,350 54,480', AH, 7, ' opacity=".8"') + ln('M440,60 C450,190 450,350 436,480', AD, 14, ' opacity=".6"')
            + ln('M44,62 Q250,54 452,60 M34,218 Q250,240 466,212 M34,424 Q250,446 460,418', AX, 4) + ln('M44,66 Q250,58 452,64 M34,222 Q250,244 466,216 M34,428 Q250,450 460,422', AH, 3)
            + row(38, 74, 420) + cu(AH, 4, 5) + cu(AX) + nm(AH, 3, 4) + nm(AX)) + p(TAB, 'none', 6, K)
          + p(BAND, 'url(#bgb)', 9, K) + ln('M10,250 Q250,276 498,242 M6,380 Q250,408 502,376', W, 6)
          + ar(N, halo(N, 22), 5) + ar(N, halo(N, 18)) + ar('url(#bgw)'))
        // the reed
        + g(RT, p(REED, 'url(#bgr)', 9, K) + ln('M-17,-170 Q0,-162 17,-170 M-17,-66 Q0,-58 18,-66', K, 9) + ln('M-14,-170 Q0,-163 14,-170 M-14,-66 Q0,-59 15,-66', RE, 3.5) + p('M-15,40 L0,66 L19,34 L4,28 Z', RD, 5, K) + ln('M-4,-250 V-184 M-4,-150 V-82 M-4,-46 V12', W, 5, ' opacity=".8"') + ln('M-12,-256 C-8,-262 8,-262 12,-256', AX, 5)); } };

  return out;
};
