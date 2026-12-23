// 2003: Vancouver (a sockeye salmon for the tail of a baseball script), Pittsburgh (a crane hook), Manchester (a bee whose body is
// the city's shield) and London (the Crown's swan under a coronet). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const mirror = s => g('translate(500 0) scale(-1 1)', s);
  const both = s => s + mirror(s);
  const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  // a body of changing width along a curve through [x, y, width] points; `at(t, s)` is the point t along it, s half-widths off its line
  const tube = P => {
    const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    const N = P.length - 1, q = i => P[Math.max(0, Math.min(N, i))];
    const raw = t => { const u = Math.min(N - 1e-6, Math.max(0, t * N)), i = Math.floor(u), f = u - i; return [0, 1, 2].map(k => cr(q(i - 1)[k], q(i)[k], q(i + 1)[k], q(i + 2)[k], f)); };
    const at = (t, s) => { const [x, y, w] = raw(t), a = raw(t - .004), b = raw(t + .004), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [x - dy / l * w / 2 * s, y + dx / l * w / 2 * s]; };
    const line = (s, a = 0, b = 1, n = 90) => 'M' + Array.from({ length: n + 1 }, (_, i) => at(a + (b - a) * i / n, s).map(n1).join(',')).join(' L');
    const band = (s1, s2, a = 0, b = 1) => line(s1, a, b) + ' L' + line(s2, b, a).slice(1) + ' Z';
    return { at, line, band, d: band(-1, 1) };
  };

  // ---------- Vancouver: the tail of the script swims ----------
  out['vancouver_canadians_2003.png'] = { colors: ['#D50032', '#FFFFFF'],
    about: "A sockeye salmon in place of the plain swoosh that runs under so many old baseball scripts, with the city's name where such a tail carries it. The Fraser River meets the sea at Vancouver, and the sockeye go up it to spawn. At sea they are silver and blue; by the time they reach the spawning grounds the body has turned red and the head green. The name comes from the language of the people of the lower Fraser, whose word for it, suk-kegh, means red fish. Every fourth year the run to the Adams River, far up the Fraser system, is a big one, and 2002 was one of those years. The club has worn an orca, a leaf and a goose, and the orcas would have liked this one.",
    svg: () => { const R = '#D50032', RL = '#F23A5E', RH = '#FF8A9B', RD = '#97001F', RX = '#6B0016', K = '#1A0A10', G = '#5E7A3A', GL = '#8CA85A', GH = '#BDD08C', GD = '#3B5226', W = '#FFFFFF', Y = '#F4D35E', FN = 'Brush Script MT, Forte', SZ = 246;
      const B = tube([[-56, 262, 40], [6, 322, 64], [90, 384, 136], [190, 424, 176], [300, 426, 188], [400, 390, 172], [478, 316, 130], [520, 250, 104]]);
      const TAIL = 'M-30,262 C-24,216 -30,150 -66,96 C-70,150 -82,182 -104,206 C-138,214 -170,232 -196,266 C-150,262 -116,274 -76,304 Z';
      const HEAD = 'M447,250 C470,196 510,160 560,140 C590,128 612,108 622,84 C642,104 640,142 620,166 C606,184 590,192 576,200 C592,204 612,198 634,184 C638,214 622,244 592,262 C584,300 556,340 520,366 C480,344 450,300 447,250 Z';
      const MOUTH = 'M620,166 C606,184 588,192 560,204 C548,210 540,220 532,232 C556,226 600,216 634,184 L632,176 Z';
      const DOR = 'M196,346 C190,312 176,290 150,268 C200,262 254,280 292,344 Z', PEC = 'M436,404 C466,430 472,474 454,518 C424,500 386,466 380,420 Z', PEL = 'M222,484 C234,514 226,544 202,568 C184,544 168,512 166,470 Z', ANAL = 'M118,432 C120,458 108,480 84,494 C76,472 70,446 74,412 Z';
      const parts = [TAIL, B.d, PEC, PEL, ANAL, HEAD], word = (c, w) => text(208, 344, SZ, c, FN, 'Canadians', fit(500) + (w ? ` stroke="${c}" stroke-width="${w}" stroke-linejoin="round"` : ''));
      const sil = (c, w) => parts.map(d => p(d, c, w, c)).join('') + word(c, w + 14);
      return `<defs><path id="vat" d="${B.line(.56, .17, .83)}"/>${lin('vaw', [[0, W], [.62, W], [.63, '#F3D9DE'], [1, '#F3D9DE']])}</defs>` + box(-218, 62, 880, 536)
        + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + p(PEL, RD, 8, K) + p(ANAL, RD, 8, K) + ln('M196,508 l6,34 M96,452 l-4,22', RL, 5)
        + p(TAIL, R, 8, K) + clip('vatl', TAIL, p('M-60,90 L-20,250 L-60,280 C-60,220 -70,170 -90,150 Z', RL) + p('M-200,268 C-150,250 -110,262 -70,306 L-100,310 Z', RD) + ln('M-66,150 L-58,236 M-84,196 L-68,248 M-150,240 L-86,258 M-112,220 L-78,254', RX, 6)) + p(TAIL, 'none', 7, K)
        + p(B.d, R, 9, K) + clip('vab', B.d, p(B.band(.42, 1.1), RD) + p(B.band(.74, 1.1), RX) + p(B.band(-1.1, -.62), RL)
          + range(3, r => range(24, i => { const t = .1 + (i + (r % 2) / 2) * .034, a = B.at(t, -.6 + r * .22), b = B.at(t, -.38 + r * .22), c = B.at(t + .022, -.49 + r * .22); return ln(`M${a.map(n1)} Q${c.map(n1)} ${b.map(n1)}`, RD, 4.5); })))
        + p(B.d, 'none', 8, K)
        + p(HEAD, G, 9, K) + clip('vah', HEAD, p('M440,240 C470,180 520,146 566,128 C600,116 616,100 622,70 L660,90 L600,150 C540,170 490,200 474,262 Z', GL) + p('M520,366 C500,340 520,280 560,244 L640,190 L640,300 L560,380 Z', GD) + ln('M508,232 C482,262 484,308 520,340', K, 9) + ln('M494,232 C470,262 474,306 506,342', GH, 5) + ln('M566,264 l14,-8 M552,284 l14,-6', G, 5)) + p(HEAD, 'none', 8, K)
        + p(MOUTH, '#5A0A18', 7, K) + p('M604,180 L612,204 L588,192 Z M622,170 L632,188 L616,186 Z', W, 4, K) + p('M556,212 L566,206 L566,222 Z', W, 3, K)
        + dot(530, 188, 17, Y, 6, K) + dot(533, 188, 8.5, K) + dot(530, 184, 3, W)
        + p(PEC, R, 8, K) + clip('vap', PEC, p('M430,396 C466,430 476,480 454,522 L436,510 C452,470 444,438 416,412 Z', RL) + ln('M410,432 L438,486 M398,442 L420,482', RD, 6)) + p(PEC, 'none', 7, K)
        + word(K, 32) + word('url(#vaw)', 7)
        + onPath('vat', 58, W, 'Franklin Gothic Heavy, Arial Black', 'VANCOUVER', 300, halo(K, 10)); } };

  // ---------- Pittsburgh: a hook the size of a mill's ----------
  out['pittsburgh_pirates_2003.png'] = { colors: ['#FDB827', '#000000', '#FFFFFF', '#8D959B'],
    about: "A pirate's hook, in a size for lifting steel. It hangs from the block of an overhead crane, with the tops of the two pulleys showing and the club's first year on the hook. Across the bottom of the block runs the black and gold checkered band of the city's coat of arms, which the club first wore in 1911. The Homestead Works, up the Monongahela, shut in 1986, six years after the club's steel ship came in, and a shopping center opened on the site in 1999. The hook is for the people who worked the cranes.",
    svg: () => { const Y = '#FDB827', YL = '#FFD76B', YH = '#FFF1C2', YD = '#C27F0E', YX = '#85520A', K = '#0B0B0C', K2 = '#24272B', K3 = '#3F454B', W = '#FFFFFF', S = '#8D959B', SL = '#C9CFD3', SD = '#5A6167', FN = 'Rockwell Extra Bold, Rockwell';
      const KEY = 'M24,86 L56,54 H444 L476,86 L452,190 H426 L372,300 H128 L74,190 H48 Z', KI = 'M44,92 L64,72 H436 L456,92 L437,172 H414 L360,282 H140 L86,172 H63 Z';
      const H = tube([[250, 320, 60], [268, 350, 62], [320, 390, 68], [354, 456, 78], [332, 532, 94], [250, 572, 104], [168, 538, 86], [128, 466, 52], [104, 392, 3]]);
      const NECK = 'M196,296 H304 L296,332 H204 Z', NUT = 'M206,326 H294 V356 H206 Z';
      const wheel = x => dot(x, 66, 62, Y, 9, K) + dot(x, 66, 48, YD, 6, K) + dot(x, 66, 36, Y, 6, K);
      const sil = (c, w) => p(KEY, c, w, c) + p(H.d, c, w, c) + p(NECK, c, w, c) + p(NUT, c, w, c) + [146, 354].map(x => dot(x, 66, 62, c, w, c)).join('') + text(250, 210, 124, c, FN, 'PIRATES', fit(500) + ` stroke="${c}" stroke-width="${w + 12}" stroke-linejoin="round"`);
      const lat = (y, sz, w, t, f) => text(250, y, sz, K, FN, t, fit(w) + halo(K, sz > 90 ? 28 : 14)) + text(250, y, sz, f, FN, t, fit(w));
      return `<defs>${lin('pig', [[0, YH], [.42, YL], [.5, Y], [1, YD]])}<path id="pih2" d="${H.line(.04, .4, .84).slice(1).split(' L').reverse().join(' L').replace(/^/, 'M')}"/></defs>` + box(-34, -20, 568, 670)
        + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + wheel(146) + wheel(354)
        // the hook
        + p(H.d, Y, 9, K) + clip('pih', H.d, p(H.band(.3, 1.1), YD) + p(H.band(.68, 1.1), YX) + p(H.band(-.86, -.5, .1, .95), YL) + p(H.band(-.8, -.62, .22, .8), YH)) + p(H.d, 'none', 8, K)
        + onPath('pih2', 50, K, FN, '1871', 132)
        + p(NUT, S, 8, K) + p('M214,330 H236 V352 H214 Z', SL) + p('M270,330 H290 V352 H270 Z', SD) + ln('M242,328 V354 M266,328 V354', K, 5)
        + p(NECK, K3, 8, K)
        // the block
        + p(KEY, Y, 9, K) + p('M56,54 H444 L476,86 L470,112 H30 L24,86 Z', YL) + p(KEY, 'none', 9, K)
        + p(KI, K2, 7, K) + clip('pik', KI, p('M40,60 H460 L300,300 H40 Z', K3, 0, 'none', ' opacity=".45"') + range(14, i => range(2, r => (i + r) % 2 ? '' : p(`M${110 + i * 20},${246 + r * 18} h20 v18 h-20 Z`, Y))) + ln('M100,244 H400', Y, 5)) + p(KI, 'none', 7, K)
        + [[88, 94], [412, 94]].map(([x, y]) => dot(x, y, 8, Y, 4, K)).join('')
        + lat(112, 34, 270, 'PITTSBURGH', W) + lat(210, 124, 500, 'PIRATES', 'url(#pig)'); } };

  // ---------- Manchester: the shield has a sting ----------
  out['manchester_bees_2003.png'] = { colors: ['#FCB713', '#000000'],
    about: "On the club's 1963 badge two bees held up the city's shield. In 2003 the bee and the shield became one thing. The body of the bee is the shield, and its stripes are the three gold bends from the arms granted to Manchester in 1842, which came from the Grelleys, medieval lords of the manor. On the city's shield they are on red; the Bees have them on black, in their own colors, and with a furry edge. The bees in the arms themselves are up on the crest, seven of them flying over a globe, for the industry of the city. This one kept the sting.",
    svg: () => { const Y = '#FCB713', YL = '#FFD45C', YH = '#FFF0BD', YD = '#C98306', K = '#0C0B09', K2 = '#26231D', K3 = '#4A443A', W = '#FFFFFF', C = '#FFF8E4', CD = '#E3D6B0', FN = 'Gill Sans Ultra Bold Condensed, Gill Sans MT Condensed, Gill Sans MT';
      const SH = 'M96,196 C150,210 206,206 250,190 C294,206 350,210 404,196 C416,300 410,384 366,448 C334,494 290,524 262,552 L250,600 L238,552 C210,524 166,494 134,448 C90,384 84,300 96,196 Z';
      const IN = 'M114,216 C160,226 208,222 250,208 C292,222 340,226 386,216 C394,306 388,380 350,436 C322,478 282,506 250,536 C218,506 178,478 150,436 C112,380 106,306 114,216 Z';
      const FW = 'M136,236 C60,210 -20,130 -78,40 C-88,20 -74,4 -52,8 C40,24 128,96 172,186 Z', HW = 'M124,250 C60,226 -10,212 -66,214 C-90,216 -96,236 -80,252 C-30,300 50,330 116,318 Z';
      // the fur round the neck
      const fur = Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (1 + i / 16), o = i % 2 ? 1 : .86; return [250 + Math.cos(a) * 116 * o, 212 + Math.sin(a) * 78 * o]; });
      const FUR = 'M' + fur.map(q => q.map(n1).join(',')).join(' L') + ' C330,224 290,216 250,204 C210,216 170,224 134,212 Z';
      const HEAD = 'M250,36 C296,36 324,62 324,100 C324,140 292,176 250,186 C208,176 176,140 176,100 C176,62 204,36 250,36 Z', EYE = 'M182,82 C196,66 222,74 228,98 C232,124 224,146 212,150 C190,140 172,110 182,82 Z';
      const ANT = 'M222,46 C214,12 196,-16 164,-26 M164,-26 C146,-30 130,-26 118,-14', LEG = 'M98,392 C70,398 52,416 44,444 L28,456';
      const sil = (c, w) => both(p(FW, c, w, c) + p(HW, c, w, c) + ln(ANT, c, w + 14)) + p(SH, c, w, c) + p(HEAD, c, w, c) + p(FUR, c, w, c);
      const wing = (d, id, veins, hi) => p(d, C, 9, K) + clip(id, d, hi + ln(veins, K, 6)) + p(d, 'none', 8, K);
      return `<defs>${lin('mag', [[0, YH], [.3, YL], [.6, Y], [1, YD]])}<path id="mat" d="M116,280 C200,296 300,296 384,280"/></defs>` + box(-124, -64, 748, 690)
        + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + both(wing(HW, 'mah', 'M124,268 C60,262 0,250 -76,234 M60,263 L44,318 M4,250 L-8,298', p('M124,290 C40,290 -40,270 -100,230 V340 H130 Z', CD))
          + wing(FW, 'maf', 'M150,226 C80,180 10,110 -60,26 M156,204 C110,150 40,80 -20,40 M60,156 L78,120 M8,102 L28,72 M96,186 C70,186 40,176 16,160', p('M150,240 C60,210 -30,130 -90,30 L-60,26 C10,120 80,180 156,216 Z', CD)))
        + both(ln(ANT, K, 14) + ln('M218,40 C210,12 194,-12 166,-21', K3, 4))
        // the shield
        + p(SH, 'url(#mag)', 9, K) + p('M250,548 L262,552 L250,600 L238,552 Z', K)
        + p(IN, K2, 8, K) + clip('mai', IN, [0, 1, 2].map(i => { const y = 292 + i * 66, z = Array.from({ length: 15 }, (_, k) => `${90 + k * 23},${y + 33 + k * 11 + (k % 2 ? 10 : 0)}`).join(' L'); return p(`M90,${y - 6} L412,${y + 148} V${y + 200} L${z.split(' L').reverse().join(' L')} Z`, Y, 6, K) + ln(`M90,${y + 4} L412,${y + 158}`, YL, 9); }).join('')
          + p('M100,196 H400 V286 C300,308 200,308 100,286 Z', K, 6, K) + p('M250,190 H420 V560 H250 Z', K, 0, 'none', ' opacity=".14"')) + p(IN, 'none', 7, K)
        + clip('mai2', IN, ln('M100,298 C200,316 300,316 400,298', Y, 6))
        + onPath('mat', 62, W, FN, 'MANCHESTER', 236)
        // fur, then the head
        + p(FUR, Y, 8, K) + range(9, i => { const a = Math.PI * (1.08 + i * .105); return ln(`M${n1(250 + Math.cos(a) * 82)},${n1(208 + Math.sin(a) * 48)} L${n1(250 + Math.cos(a) * 96)},${n1(210 + Math.sin(a) * 58)}`, YD, 6); })
        + p(HEAD, K2, 9, K) + p('M250,46 C278,46 300,56 308,72 C286,62 268,60 250,60 C232,60 214,62 192,72 C200,56 222,46 250,46 Z', K3)
        + both(p(EYE, Y, 7, K) + clip('mae', EYE, p('M176,70 L212,70 L190,120 Z', YH) + p('M212,160 L236,160 V90 C228,120 220,140 200,146 Z', YD)) + p(EYE, 'none', 6, K))
        + p('M230,152 L250,142 L270,152 L262,172 L250,178 L238,172 Z', Y, 5, K) + ln('M250,146 V174', K, 4) + [[242, 72], [258, 72], [250, 86]].map(([x, y]) => dot(x, y, 5, Y)).join(''); } };

  // ---------- London: a bird of the Crown ----------
  out['london_monarchs_2003.png'] = { colors: ['#E41E2D', '#203468'],
    about: "A mute swan, wings up, under a coronet with five pearls. By an old right the Crown can claim any unmarked mute swan in open water, and it uses the right mostly on the Thames, where it shares the swans with two London livery companies, the Vintners and the Dyers. Each July the swan uppers row up the river to count the birds and mark the cygnets, the Crown's men in red. The practice goes back to the 12th century. The club has always worn a crown of some kind, and this is its first badge with an animal on it. The gold collar is the club's own idea; the Crown's real birds carry no mark at all.",
    svg: () => { const R = '#E41E2D', RL = '#F4606A', RD = '#A5101D', N = '#203468', NL = '#3A549A', ND = '#121F42', K = '#0A1124', Y = '#E2B33C', YL = '#F6D77E', YH = '#FFF3CB', YD = '#A3761A', W = '#FFFFFF', S = '#D5DDEC', SD = '#9BA9C6', FN = 'Perpetua Titling MT, Felix Titling';
      const SH = 'M36,170 L22,62 L92,116 L136,30 L196,108 L250,10 L304,108 L364,30 L408,116 L478,62 L464,170 C470,300 470,380 424,454 C386,512 318,548 250,580 C182,548 114,512 76,454 C30,380 30,300 36,170 Z';
      const IN = 'M58,176 C130,160 370,160 442,176 C446,300 444,372 404,440 C370,494 312,524 250,554 C188,524 130,494 96,440 C56,372 54,300 58,176 Z';
      const BAND = 'M36,170 L31,130 C150,108 350,108 469,130 L464,170 C350,150 150,150 36,170 Z';
      const nk = tube([[230, 420, 90], [160, 408, 92], [124, 358, 66], [144, 306, 50], [180, 268, 44], [188, 224, 44], [158, 200, 52], [128, 212, 40]]);
      const BODY = 'M118,388 C112,430 150,462 220,466 C310,472 380,452 418,398 C424,388 440,378 452,374 C436,362 410,358 388,364 C330,330 180,330 118,388 Z';
      const fe = (x, y, a, l, w) => g(`translate(${x} ${y}) rotate(${a})`, p(`M${-w * .34},0 C${-w * .6},${-l * .5} ${-w * .56},${-l * .86} 0,${-l} C${w * .56},${-l * .86} ${w * .6},${-l * .5} ${w * .34},0 Z`, W, 7, K) + p(`M${w * .06},${-l * .1} C${w * .16},${-l * .5} ${w * .14},${-l * .8} ${w * .02},${-l * .94} C${w * .42},${-l * .8} ${w * .46},${-l * .5} ${w * .24},${-l * .1} Z`, S) );
      const far = range(5, i => fe(232 + i * 12, 372, 2 + i * 13, 196 - i * 6, 46));
      const wing = range(7, i => fe(244 + i * 13, 398 - i * 2, 4 + i * 12.5, 226 - i * 13, 52)) ;
      const cov = range(5, i => fe(240 + i * 15, 412, 0 + i * 17, 128 - i * 6, 46)) + range(4, i => fe(236 + i * 20, 424, -4 + i * 20, 72, 44));
      const RIB = 'M-6,428 C70,462 160,478 250,478 C340,478 430,462 506,428 L500,500 C424,534 340,548 250,548 C160,548 76,534 0,500 Z';
      const sil = (c, w) => p(SH, c, w, c) + p(RIB, c, w, c);
      return `<defs>${lin('log', [[0, YH], [.4, YL], [.7, Y], [1, YD]])}<path id="lot" d="M4,484 C80,516 160,530 250,530 C340,530 420,516 496,484"/></defs>` + box(-34, -16, 568, 624)
        + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + p(SH, 'url(#log)', 9, K) + [[22, 62, 36, 130, 84, 118], [136, 30, 144, 120, 192, 112], [250, 10, 258, 114, 302, 112], [364, 30, 356, 120, 408, 118], [478, 62, 422, 124, 466, 130]].map(([x, y, a, b, c, d]) => p(`M${x},${y + 10} L${a},${b} L${c},${d} Z`, Y)).join('') + [[22, 62], [136, 30], [250, 10], [364, 30], [478, 62]].map(([x, y]) => dot(x, y, 15, W, 7, K) + dot(x + 4, y + 4, 6, S)).join('')
        + p(IN, N, 8, K) + clip('loi', IN, range(9, i => p(`M250,420 L${n1(250 + Math.cos(Math.PI * (1 + i / 8) - .09) * 500)},${n1(420 + Math.sin(Math.PI * (1 + i / 8) - .09) * 500)} L${n1(250 + Math.cos(Math.PI * (1 + i / 8) + .09) * 500)},${n1(420 + Math.sin(Math.PI * (1 + i / 8) + .09) * 500)} Z`, NL, 0, 'none', ' opacity=".6"')))
        + p(BAND, Y, 7, K) + [[90, 140, R], [170, 131, NL], [250, 129, R], [330, 131, NL], [410, 140, R]].map(([x, y, c]) => p(`M${x - 17},${y} L${x},${y - 12} L${x + 17},${y} L${x},${y + 12} Z`, c, 5, K)).join('')
        + p(IN, 'none', 7, K)
        + far + p(BODY, W, 9, K) + p(nk.d, W, 9, K) + p(BODY, W) + p(nk.d, W) + clip('lob', BODY, p('M100,430 C200,470 360,460 460,372 V500 H100 Z', S))
        + clip('lon', nk.d, p(nk.band(-1.1, -.4, .3, .95), S))
        + wing + cov + p('M214,440 C196,412 204,376 232,362 C262,372 300,396 330,436 C300,462 240,462 214,440 Z', W, 7, K) + ln('M236,392 q12,2 20,14 M262,410 q12,4 18,16 M232,420 q12,2 20,14 M286,430 q8,2 12,8', S, 7)
        
        // the head and the black knob over the bill
        + p('M134,190 C108,204 88,226 76,262 C100,262 126,250 146,232 Z', R, 8, K) + ln('M122,212 C108,226 100,238 94,250', RL, 6) + p('M150,176 C128,172 116,186 120,202 C130,206 138,218 140,238 L148,232 C146,218 150,210 160,206 Z', K, 5, K) + dot(163, 204, 6, K)
        // its collar, a small coronet
        + p('M104,352 L98,322 L118,334 L134,312 L146,334 L172,324 L160,358 C144,350 122,348 104,352 Z', Y, 6, K) + ln('M108,347 C124,340 144,344 158,350', YH, 4)
        + p(RIB, R, 9, K) + clip('lor', RIB, p('M-10,420 C70,456 160,472 250,472 C340,472 430,456 510,420 V446 C430,480 340,494 250,494 C160,494 70,480 -10,446 Z', RL) + p('M-10,490 C70,524 160,538 250,538 C340,538 430,524 510,490 V560 H-10 Z', RD)) + p(RIB, 'none', 8, K)
        + onPath('lot', 58, W, FN, 'LONDON', 330, ` font-weight="700"${halo(K, 9)}`); } };
  return out;
};
