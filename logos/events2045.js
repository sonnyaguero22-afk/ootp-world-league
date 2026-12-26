// Senegal's first World Baseball Classic crest (first worn in 2036) and the 2045 All-Star Game in Praia. The World
// Series of 2045 is in series.js. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const ell = (x, y, rx, ry, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);
  const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);
  const curve = (id, z, w, t, fam) => (c, k = '', dy = 0) => g(`translate(0 ${dy})`, `<text font-family="${fam}" font-size="${z}" fill="${c}" text-anchor="middle"${k}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`);

  // ---------- Senegal: the lion with the flag for a mane ----------
  out['wbc_sen_2036.png'] = { colors: ['#00853F', '#FDD116', '#E31B23', '#FFF9EA'],
    about: "Senegal plays in the Classic for the first time in 2036, and this is its first crest. The lion is on the country's arms, which were adopted in 1965 and drawn by Suzanne Gauthier, a heraldist from Paris. There he stands on his hind legs across from a baobab. The state keeps two seals. The one with the baobab is for ordinary paperwork, and the one with the lion is for the president. His mane is the flag of 1960, combed back from the brow and down over the chest, with the green on the outside, then the yellow with the green star on it, then the red. Senegal and Mali had shared those stripes for a little over a year as one federation, and the star took the place of a human figure when they parted. The seam of a baseball runs down behind his ear. The name stands on the wavy green band from the foot of the arms, which is the Senegal River.",
    svg: () => { const K = '#10160F', G = '#00853F', GL = '#35B56B', GD = '#00502A', Y = '#FDD116', YL = '#FFF08A', YD = '#E39A00', R = '#E31B23', RL = '#FF6A50', RD = '#96091A', F = '#F2A928', FL = '#FFD978', FD = '#B9650E', C = '#FFF9EA', FN = 'Showcard Gothic';
      const s = q => n1(q[0]) + ',' + n1(q[1]);
      // the mane is three coats of hair, green under yellow under red: each hangs from a line that runs from the brow over
      // the head and down the back, with its locks combed along it. A lock: [where on the line it ends, length, lift].
      const bez = m => t => [0, 1].map(k => (1 - t) ** 3 * m[k] + 3 * (1 - t) ** 2 * t * m[k + 2] + 3 * (1 - t) * t * t * m[k + 4] + t ** 3 * m[k + 6]);
      const coat = (m, L) => { const P = bez(m), at = (t, a, o) => { const q = P(t), z = P(t + .01), d = Math.hypot(z[0] - q[0], z[1] - q[1]), T = [(z[0] - q[0]) / d, (z[1] - q[1]) / d]; return s([q[0] + T[0] * a - T[1] * o, q[1] + T[1] * a + T[0] * o]); };
        return L.map(([b, l, o], i) => { const a = i ? L[i - 1][0] : 0, m2 = (a + b) / 2;
          const edge = 'M' + at(a, -14, -26) + ' C' + at(a, 6, o * .9) + ' ' + at(m2, 10, o * 1.25) + ' ' + at(b, -4, o * .9) + ' Q' + at(b, l * .5, o * .75) + ' ' + at(b, l * 1.12, o * 1.75) + ' C' + at(b, l * .62, o * .5) + ' ' + at(b, l * .2, -o * .05) + ' ' + at(b, -10, -22);
          const hair = (x, y) => 'M' + at(a, 0, y - 34) + ' C' + at(m2, -6, o * .75 + y) + ' ' + at(b, -6, o * .6 + y) + ' ' + at(b, l * x, o * .7 + y * .4);
          return { d: edge + ' L' + at(b, -10, -110) + ' L' + at(a, -30, -110) + ' Z', edge, dark: hair(.5, -16), light: hair(.62, 2) }; }).reverse(); };
      const GREEN = coat([392, 40, 300, -128, -14, -128, 6, 500], [[.2, 50, 22], [.33, 72, 34], [.43, 46, 22], [.55, 82, 38], [.64, 50, 24], [.75, 84, 38], [.84, 54, 24], [.94, 70, 32], [1.06, 60, 24]]);
      const GOLD = coat([416, 64, 350, -84, 72, -84, 100, 500], [[.22, 44, 18], [.38, 66, 28], [.51, 42, 18], [.65, 72, 30], [.77, 46, 20], [.9, 68, 28], [1.05, 60, 22]]);
      const RED = coat([440, 92, 400, -40, 168, -46, 196, 500], [[.2, 40, 16], [.36, 60, 24], [.49, 38, 16], [.63, 66, 26], [.75, 42, 18], [.89, 62, 26], [1.05, 60, 22]]);
      const comb = (H, f, hi) => H.map(h => p(h.d, f) + ln(h.dark, K, 5, ' opacity=".42"') + ln(h.light, hi, 6, ' opacity=".6"') + ln(h.edge, K, 9)).join('');
      const HT = 'translate(62 4) scale(.94)', SEAM = [330, 8, 236, 24, 236, 214, 300, 440];
      const FORE = 'M296,84 C300,14 350,-22 404,2 C442,18 462,54 466,104 C452,82 440,74 428,72 C434,82 436,92 436,104 C420,82 400,74 384,76 C390,84 392,90 392,98 C366,80 330,76 296,84 Z';
      const FRINGE = 'M330,40 C300,60 282,92 286,120 L304,112 C288,146 286,170 296,196 L312,182 C300,214 304,240 318,262 L330,246 C324,280 334,304 354,322 L360,304 C366,336 384,356 410,368 L408,350 C424,376 446,390 474,392 L440,470 L330,470 L270,330 L262,200 L288,80 Z';
      const FACE = 'M262,62 C300,38 350,52 380,88 C408,106 446,124 478,144 C500,158 508,176 500,196 C495,208 486,212 485,222 C488,246 478,264 456,268 C428,268 400,258 374,268 C354,278 350,298 360,314 C374,334 404,332 426,322 C446,316 460,330 456,352 C450,380 420,398 386,398 C336,400 286,376 258,332 C228,280 222,124 262,62 Z';
      const EAR = 'M252,104 C232,72 238,34 268,24 C300,18 326,44 328,80 C312,104 280,114 252,104 Z';
      const BEARD = 'M330,330 L472,332 C512,344 540,384 536,444 C524,420 514,410 502,406 C510,424 512,440 508,462 L330,470 Z';
      const MOUTH = 'M466,250 L360,250 L340,290 L360,336 L438,334 C426,310 430,282 450,262 Z';
      const w = (y, x) => y + 13 * Math.sin((x + 60) / 640 * Math.PI * 3), WX = Array.from({ length: 33 }, (_, i) => -60 + i * 20);
      const wave = (y, rev) => (rev ? [...WX].reverse() : WX).map(x => n1(x) + ',' + n1(w(y, x))).join(' L');
      const BAND = 'M' + wave(424) + ' L' + wave(546, 1) + ' Z';
      const all = (c, q) => clip('sn36m' + q, 'M-300,-400 H900 V484 H-300 Z', [...GREEN, ...GOLD, ...RED].map(h => p(h.d, c, q, c)).join('')) + p(BEARD, c, q, c) + p(FORE, c, q, c) + g(HT, p(FACE, c, q / .94, c), p(EAR, c, q / .94, c)) + p(BAND, c, q, c);
      const seam = range(17, i => { const f = bez(SEAM), t = .05 + i * .058, a = f(t), b = f(t + .01), r = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return g('translate(' + s(a) + ') rotate(' + n1(r - 90) + ')', ln('M-14,-8 L0,3 L14,-8', K, 12) + ln('M-14,-8 L0,3 L14,-8', C, 5.5)); });
      const star = (x, y, r, f) => { const q = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, z = i % 2 ? r * .42 : r; return [x + z * Math.cos(a), y + z * Math.sin(a)]; }), d = 'M' + q.map(s).join(' L') + ' Z'; return p(d, C, 15, C) + p(d, f, 8, K) + range(5, i => p('M' + s([x, y]) + ' L' + s(q[i * 2]) + ' L' + s(q[(i * 2 + 1) % 10]) + ' Z', GD, 0, 'none', ' opacity=".55"')); };
      const wd = (c, k = '', dy = 0) => g('translate(0 ' + dy + ')', '<text font-family="' + FN + '" font-size="92" fill="' + c + '" text-anchor="middle"' + k + '><textPath href="#sn36t" startOffset="50%"' + fit(540) + '>SÉNÉGAL</textPath></text>');
      return '<defs>' + lin('sn36g', [[0, GL], [.45, G], [1, GD]], 'gradientUnits="userSpaceOnUse" x1="0" y1="-130" x2="0" y2="460"') + lin('sn36y', [[0, YL], [.45, Y], [1, YD]], 'gradientUnits="userSpaceOnUse" x1="0" y1="-130" x2="0" y2="460"') + lin('sn36r', [[0, RL], [.45, R], [1, RD]], 'gradientUnits="userSpaceOnUse" x1="0" y1="-60" x2="0" y2="430"') + rg('sn36f', [[0, FL], [.5, F], [1, FD]], 'cx=".62" cy=".3" r=".75"') + lin('sn36b', [[0, '#17A257'], [.5, G], [1, GD]]) + lin('sn36w', [[0, '#FFFFFF'], [.5, '#FFF6C8'], [1, Y]])
        + '<path id="sn36t" d="M' + wave(520) + '"/></defs>' + sil(all, K)
        + clip('sn36n', 'M-300,-400 H900 V484 H-300 Z', comb(GREEN, 'url(#sn36g)', '#8FE8B0') + comb(GOLD, 'url(#sn36y)', '#FFFFFF') + comb(RED, 'url(#sn36r)', '#FFA08C')) + star(146, 236, 48, G)
        + p(BEARD, 'url(#sn36r)', 11, K) + ln('M476,362 C496,378 506,392 510,412 M440,388 C460,402 472,422 474,444', K, 6, ' opacity=".5"') + ln('M494,356 C514,372 522,388 526,408 M458,384 C476,396 486,412 490,430', '#FFA08C', 6, ' opacity=".6"')
        + g(HT, p(MOUTH, '#5A0714', 9, K) + p('M352,322 C356,296 384,284 412,296 C428,304 430,320 424,334 L372,342 Z', '#F0566A', 6, K) + ln('M372,312 C384,304 398,304 410,310', '#FFB0B4', 5)
        + p('M432,262 L456,262 L446,306 Z', C, 6, K) + p('M380,262 L396,260 L390,282 Z M406,260 L420,262 L414,280 Z', C, 5, K) + p('M416,330 L438,328 L430,292 Z', C, 6, K)
        + p(FACE, 'url(#sn36f)', 11, K)
        + clip('sn36c', FACE, p('M420,196 C396,214 384,240 386,280 L480,280 L520,200 L470,190 C452,186 436,186 420,196 Z', '#FFF1CE') + p('M370,322 C366,356 384,384 420,398 L470,380 L460,310 Z', '#FFF1CE') + p('M250,330 C290,376 340,396 400,400 L250,420 Z', FD, 0, 'none', ' opacity=".6"') + p('M246,70 C262,170 262,270 300,360 L200,360 V60 Z', FD, 0, 'none', ' opacity=".55"') + ln('M330,300 C322,330 334,356 356,370', FD, 8) + ln('M398,128 C424,142 446,152 470,162', FL, 11))
        + p(FACE, 'none', 11, K)
        + p('M462,142 C490,150 512,170 502,196 C496,208 482,210 474,202 C466,190 452,176 452,160 C452,150 456,142 462,142 Z', '#2A1712', 8, K) + ln('M472,156 C484,162 492,170 494,180', '#8C6A5C', 6)
        + ln('M476,212 C466,226 446,232 428,228', K, 6) + [[424, 212], [442, 246], [416, 240], [402, 226]].map(([x, y]) => dot(x, y, 4, FD)).join('')
        + p('M346,140 C366,126 396,130 418,152 C400,164 372,166 356,156 Z', C, 7, K) + dot(392, 149, 10, G, 5, K) + dot(389, 145, 3, '#FFFFFF')
        + p('M326,124 C356,102 396,112 428,146 C398,136 364,132 338,142 Z', K) + ln('M352,170 C368,180 388,180 402,174', FD, 6)
        ) + p(FORE, 'url(#sn36r)', 10, K) + ln('M318,66 C334,22 366,6 398,18 M352,62 C372,42 400,40 424,58', K, 5, ' opacity=".45"') + ln('M334,58 C350,28 374,18 396,28 M412,20 C434,34 446,52 452,72', '#FFA08C', 7, ' opacity=".7"')
        + g(HT, p(EAR, 'url(#sn36f)', 11, K) + p('M262,88 C254,66 260,48 276,44 C294,44 304,60 306,78 C296,90 278,94 262,88 Z', '#6E2A12', 6, K))
        + clip('sn36d', FRINGE, p(FRINGE, 'url(#sn36r)') + ln('M284,130 C262,170 276,196 262,232 M300,206 C272,240 292,276 276,310 M330,268 C300,296 318,330 300,366 M366,326 C340,346 352,370 340,396', K, 7, ' opacity=".55"') + ln('M276,150 C262,180 268,200 256,220 M290,226 C272,250 282,276 268,300 M318,292 C300,312 306,336 292,356 M392,366 C380,378 378,390 372,400', '#FFFFFF', 7, ' opacity=".38"')) + ln('M330,40 C300,60 282,92 286,120 L304,112 C288,146 286,170 296,196 L312,182 C300,214 304,240 318,262 L330,246 C324,280 334,304 354,322 L360,304 C366,336 384,356 410,368 L408,350 C424,376 446,390 474,392', K, 9)
        + ln('M330,8 C236,24 236,214 300,440', K, 8) + seam + p(BAND, 'url(#sn36b)', 12, K) + ln('M' + wave(438).replace(/^-60,\S+ L/, '').replace(/ L580,\S+$/, ''), Y, 6) + ln('M' + wave(532).replace(/^-60,\S+ L/, '').replace(/ L580,\S+$/, ''), Y, 6)
        + wd(K, halo(K, 18), 5) + wd(K, halo(K, 18)) + wd('url(#sn36w)')
        + box(-88, -122, 696, 706); } };

  // ---------- Praia: the conch of the tabanka ----------
  out['allstar_2045.png'] = { colors: ['#F2735E', '#16285C', '#F3D9A4', '#FFF9EA'],
    about: "Praia hosts the 2045 All-Star Game for the first time. The shell is a búzio, a conch with its point cut off so that it can be blown. Conches and drums lead the tabanka through the streets. Three neighborhoods of Praia keep it up, Várzea, Achada Grande and Achada de Santo António, each in a style of its own. At the center of it is a theft. A band of thieves makes off with the saint, who is stood in for by a white flag with a red cross, and at the end of July everybody goes in a procession to get him back. In 1896 the governor, Serpa Pinto, prohibited the tabanka in Praia, and it stayed banned in the towns until independence, which came in 1975. The conch lies on pano di terra, the cotton cloth of the islands, dark blue and white and woven in narrow strips. Jogo das Estrelas is All-Star Game.",
    svg: () => { const K = '#14122A', S = '#F3D9A4', SL = '#FFF6DC', SD = '#C98A48', B = '#A2542A', BD = '#6A2C1C', P = '#F2735E', PL = '#FFC0A6', PD = '#A92E48', PX = '#4A1238', N = '#16285C', NL = '#4668B8', ND = '#0B1638', C = '#FFF9EA', FN = 'Cooper Black';
      // the shell lies on its side, the blowing end up at the left; each whorl is a slanted barrel, the smaller tucked under the larger
      const TILT = 'rotate(9 250 170)';
      const W = [[-104, -64, 17, 24], [-76, -22, 28, 42], [-40, 38, 46, 68], [14, 116, 74, 106]];
      const wh = ([a, b, h, k]) => 'M' + a + ',' + (170 - h) + ' C' + (a + (b - a) * .4) + ',' + (170 - k - 6) + ' ' + (b - 8) + ',' + (170 - k - 4) + ' ' + (b + 14) + ',' + (170 - k + 8) + ' L' + (b - 12) + ',' + (170 + k - 4) + ' C' + (b - 30) + ',' + (170 + k + 6) + ' ' + (a + (b - a) * .2) + ',' + (170 + k - 6) + ' ' + a + ',' + (170 + h) + ' C' + (a - 9) + ',' + (170 + h * .4) + ' ' + (a - 9) + ',' + (170 - h * .4) + ' ' + a + ',' + (170 - h) + ' Z';
      const BODY = 'M92,84 C116,26 176,-14 252,-22 C340,-34 440,0 508,70 C552,110 596,130 616,164 C630,190 616,214 590,220 C566,226 548,240 528,262 C470,326 370,362 270,350 C180,342 108,308 84,248 C64,196 70,132 92,84 Z';
      const LIP = 'M172,170 C176,92 250,34 342,38 C424,44 486,92 528,136 C556,164 580,166 592,180 C598,196 580,202 560,210 C536,220 520,244 488,274 C436,320 350,336 280,318 C210,300 168,244 172,170 Z';
      const HOLE = 'M200,172 C204,112 266,66 342,70 C412,74 464,116 502,150 C522,168 546,176 556,186 C540,192 516,206 494,230 C450,280 372,306 296,292 C236,280 198,234 200,172 Z';
      const CL = 'M-70,384 C60,404 180,372 300,382 C420,392 500,398 586,376 C594,410 594,444 586,474 C490,496 410,490 300,480 C190,470 60,502 -70,482 C-78,450 -78,416 -70,384 Z';
      const fr = x => range(6, i => { const y = 392 + i * 16; return 'M' + (x < 0 ? -66 : 582) + ',' + y + ' l' + (x < 0 ? -30 : 30) + ',' + (i % 2 ? 4 : -2) + ' '; });
      const all = (c, w) => g(TILT, W.map(q => p(wh(q), c, w, c)).join('') + p(BODY, c, w, c)) + p(CL, c, w, c) + ln(fr(-1) + fr(1), c, w + 7);
      // the brown crescents of the shell, in rows round each whorl
      const spots = (id, d, xs, y0, y1, k) => clip(id, d, xs.map((x, j) => range(Math.ceil((y1 - y0) / k), i => { const y = y0 + i * k + (j % 2) * k / 2, z = k * .42; return p('M' + n1(x - z * .7) + ',' + n1(y - z) + ' Q' + n1(x + z * .9) + ',' + n1(y) + ' ' + n1(x - z * .7) + ',' + n1(y + z) + ' Q' + n1(x + z * .1) + ',' + n1(y) + ' ' + n1(x - z * .7) + ',' + n1(y - z) + ' Z', (i + j) % 3 ? B : BD, 3, BD); })).join('') + p('M-140,250 C100,250 300,330 640,250 V420 H-140 Z', BD, 0, 'none', ' opacity=".28"'));
      const teeth = range(30, i => { const a = i * 12 * Math.PI / 180, r = z => [368 + 206 * z * Math.cos(a), 180 + 146 * z * Math.sin(a)]; return p('M' + r(.7).map(n1) + ' L' + [368 + 214 * Math.cos(a - .05), 180 + 152 * Math.sin(a - .05)].map(n1) + ' L' + [368 + 214 * Math.cos(a + .05), 180 + 152 * Math.sin(a + .05)].map(n1) + ' Z', i % 2 ? PD : B, 0, 'none', ' opacity=".8"'); });
      const wd = (y, z, w, t, o, f) => { const q = (c, k = '', dy = 0) => text(354, y + dy, z, c, FN, t, fit(w) + k); return q(K, halo(K, o), 5) + q(K, halo(K, o)) + q(f); };
      const dia = x => range(3, i => { const y = 432 + (i - 1) * 32; return p('M' + (x - 17) + ',' + y + ' L' + x + ',' + (y - 15) + ' L' + (x + 17) + ',' + y + ' L' + x + ',' + (y + 15) + ' Z', C) + p('M' + (x - 7) + ',' + y + ' L' + x + ',' + (y - 6) + ' L' + (x + 7) + ',' + y + ' L' + x + ',' + (y + 6) + ' Z', N); });
      const chk = x => range(18, i => range(2, j => (i + j) % 2 ? '' : '<rect x="' + (x + j * 9) + '" y="' + (366 + i * 8) + '" width="9" height="8" fill="' + C + '"/>'));
      const end = x => dia(x) + chk(x - 42) + chk(x + 24);
      const cy = (c, k = '', dy = 0) => g('translate(0 ' + dy + ')', '<text font-family="' + FN + '" font-size="68" fill="' + c + '" text-anchor="middle"' + k + '><textPath href="#as45t" startOffset="50%"' + fit(396) + '>PRAIA 2045</textPath></text>');
      return '<defs>' + lin('as45s', [[0, SL], [.35, S], [.75, '#DDA765'], [1, SD]]) + rg('as45b', [[0, '#FFFFFF'], [.3, SL], [.65, S], [1, SD]], 'cx=".35" cy=".18" r=".9"') + rg('as45p', [[0, PX], [.45, PD], [.8, P], [1, PL]], 'cx=".52" cy=".52" r=".56"') + lin('as45l', [[0, '#FFE9D6'], [.5, PL], [1, P]]) + lin('as45n', [[0, NL], [.35, N], [1, ND]]) + lin('as45w', [[0, '#FFFFFF'], [1, '#FFE7B0']])
        + '<path id="as45t" d="M-20,457 C80,456 180,444 280,450 C380,460 460,460 540,452"/></defs>' + sil(all, K)
        + ln(fr(-1) + fr(1), K, 17) + ln(fr(-1) + fr(1), C, 7)
        + p(CL, 'url(#as45n)', 12, K) + clip('as45c', CL, end(-12) + end(528) + range(9, i => ln('M-90,' + (374 + i * 14) + ' H610', '#FFFFFF', 1.6, ' opacity=".16"')) + p('M40,376 C160,360 420,360 520,392 V360 H40 Z', ND, 0, 'none', ' opacity=".7"')) + p(CL, 'none', 12, K)
        + g(TILT,
          W.map((q, i) => p(wh(q), 'url(#as45s)', 10, K) + spots('as45w' + i, wh(q), i < 2 ? [q[0] + 24] : [q[0] + 30, q[0] + 66, q[0] + 102].slice(0, i), 170 - q[3], 170 + q[3], [16, 22, 27, 34][i]) + ln('M' + (q[0] + 8) + ',' + (170 - q[2] + 5) + ' Q' + (q[0] + 22) + ',' + (170 - q[3] + 10) + ' ' + (q[1] - 8) + ',' + (170 - q[3] + 12), '#FFFFFF', 6, ' opacity=".9"') + p(wh(q), 'none', 10, K)).join('')
          + ell(-105, 170, 9, 14, '#3A1626', 7, K)
          + p(BODY, 'url(#as45b)', 12, K) + spots('as45d', BODY, [112, 156, 200, 250, 300, 350, 400, 450, 500, 550], -24, 370, 44) + ln('M120,80 C146,30 196,4 256,-2', '#FFFFFF', 11, ' opacity=".9"') + p(BODY, 'none', 12, K)
          + p(LIP, 'url(#as45l)', 10, K) + clip('as45e', LIP, teeth) + p(LIP, 'none', 10, K) + p(HOLE, 'url(#as45p)', 9, K) + ln('M222,150 C234,112 274,88 326,88', '#FFFFFF', 7, ' opacity=".6"'))
        + wd(172, 58, 200, 'JOGO DAS', 17, 'url(#as45w)') + wd(242, 76, 272, 'ESTRELAS', 21, 'url(#as45w)')
        + cy(K, halo(K, 16), 4) + cy(K, halo(K, 16)) + cy('#FFE08A')
        + box(-134, -72, 788, 588); } };

  return out;
};
