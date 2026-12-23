// 2006: São Paulo (a roaring jaguar whose ruff is the club's name in the tall straight letters painted on the city's walls),
// Munich (a pretzel, the crossed arms of a praying monk, laid over a football crest) and Chihuahua (the front of a locomotive of
// the División del Norte, flags out, lettered on its buffer beam). `data-edge` marks what the renderer trims to.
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
  const def = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  // a body of changing width along a curve through [x, y, width] points
  const tube = P => {
    const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    const N = P.length - 1, q = i => P[Math.max(0, Math.min(N, i))];
    const raw = t => { const u = Math.min(N - 1e-6, Math.max(0, t * N)), i = Math.floor(u), f = u - i; return [0, 1, 2].map(k => cr(q(i - 1)[k], q(i)[k], q(i + 1)[k], q(i + 2)[k], f)); };
    const at = (t, s) => { const [x, y, w] = raw(t), a = raw(t - .004), b = raw(t + .004), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [x - dy / l * w / 2 * s, y + dx / l * w / 2 * s]; };
    const line = (s, a = 0, b = 1, n = 60) => 'M' + Array.from({ length: n + 1 }, (_, i) => at(a + (b - a) * i / n, s).map(n1).join(',')).join(' L');
    const band = (s1, s2, a = 0, b = 1) => line(s1, a, b) + ' L' + line(s2, b, a).slice(1) + ' Z';
    return { at, line, band, d: band(-1, 1) };
  };

  // ---------- São Paulo: the name off the walls ----------
  out['são_paulo_jaguares_2006.png'] = { colors: ['#B50514', '#000000'],
    about: "The letters come off the walls of São Paulo. Since the 1980s young people from the edge of the city have climbed its buildings to paint their names in pixação, tall, straight, pointed letters they took from the runes and blackletter on heavy metal record sleeves and turned into an alphabet of their own. It is illegal, and plenty of people in the city hate it. In 2006 the club put its own name into letters of that kind, longer at the two ends, and let them grow out of a roaring jaguar as its ruff. In September of the same year the city passed the Lei Cidade Limpa, the Clean City Law, which took down its billboards from 2007.",
    svg: () => { const R = '#B50514', RL = '#E3263A', RH = '#FF7A7F', RD = '#74030D', K = '#0B0608', O = '#EFA52E', OL = '#FFCB66', OD = '#C4711A', OX = '#8A4410', C = '#FFF3E0', CD = '#E3CDAE', W = '#FFFFFF';
      // letters: straight strokes with cut corners, drawn at the height each one needs; [d, bar]
      const w = 45, c = 17, B = 500;
      const L = { J: (x, t) => `M${x + 8},${t} H${x + w} V${B - c} L${x + w - c},${B} L${x},${B - 26} V${B - 62}`,
        A: (x, t) => `M${x},${B} V${t + 30} L${x + w / 2},${t} L${x + w},${t + 30} V${B} M${x},${B - 60} H${x + w}`,
        G: (x, t) => `M${x + w},${t + 34} L${x + w - 14},${t} L${x},${t + 16} V${B - c} L${x + c},${B} H${x + w} V${B - 66} H${x + 25}`,
        U: (x, t) => `M${x},${t} V${B - c} L${x + c},${B} H${x + w} V${t}`,
        R: (x, t) => `M${x},${B} V${t} L${x + w},${t + 22} V${B - 88} L${x},${B - 66} M${x + 12},${B - 70} L${x + w},${B}`,
        E: (x, t) => `M${x + w},${t} H${x + c} L${x},${t + c} V${B - c} L${x + c},${B} H${x + w} M${x},${B - 66} H${x + 34}`,
        S: (x, t) => `M${x + w},${t + 40} V${t + 14} L${x + w - 14},${t} L${x},${t + 18} V${B - 118} L${x + w},${B - 88} V${B - c} L${x + w - c},${B} L${x},${B - 22}` };
      const T = [196, 276, 338, 352, 352, 338, 268, 176], X = i => -14 + i * 68.5;
      const word = [...'JAGUARES'].map((l, i) => L[l](X(i), T[i])).join(' ');
      const st = (col, wd, ex = '') => `<path d="${word}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linejoin="miter" stroke-miterlimit="3" stroke-linecap="butt"${ex}/>`;
      const BACK = `M-14,196 L40,196 L${X(1)},276 L122,306 L190,352 H330 L397,268 L${X(7) - 4},176 H${X(7) + w} V500 H-14 Z`;
      // head, facing right
      const HEAD = 'M112,372 C78,330 62,272 72,214 C76,184 88,160 104,140 C92,112 96,76 118,54 C146,44 176,62 188,90 C208,82 232,82 256,90 C288,98 312,112 336,116 C356,112 382,118 392,132 C400,146 396,162 388,172 C386,190 376,206 358,210 C330,214 300,210 278,222 C262,232 256,246 260,262 C286,276 318,286 346,280 C366,280 372,300 364,318 C350,344 316,354 286,350 C262,360 240,372 222,392 Z';
      const MOUTH = 'M262,222 C290,208 330,212 366,200 L356,286 C322,290 284,282 258,262 C246,248 248,232 262,222 Z';
      const ros = (x, y, r, a) => g(`translate(${x} ${y}) rotate(${a})`, dot(0, 0, r * .6, OD) + `<circle r="${r}" fill="none" stroke="${K}" stroke-width="${n1(r * .56)}" stroke-dasharray="${n1(r * 1.35)} ${n1(r * .745)}"/>`);
      const sil = (col, wd) => p(HEAD, col, wd, col) + p(BACK, col, wd + 22, col);
      return box(-56, 6, 600, 592) + g('translate(0 0)', sil(K, 44) + sil(W, 30) + p('M118,548 H382 L372,586 H128 Z', K, 44, K) + p('M118,548 H382 L372,586 H128 Z', W, 30, W) + sil(K, 16) + p('M118,540 H382 L372,586 H128 Z', K, 14, K))
        + p(BACK, R, 10, K)
        // head
        + p(HEAD, O, 11, K) + clip('sph', HEAD,
          p('M60,400 L60,210 C70,180 92,150 110,136 C150,200 140,300 250,400 Z', OD, 0, 'none', ' opacity=".55"')
          + p('M104,140 C150,96 230,84 336,116 L330,132 C250,112 170,124 120,176 Z', OL)
          + p('M276,222 C296,176 322,150 346,150 C372,152 392,164 392,172 L384,214 C340,216 300,212 276,232 Z', C)
          + p('M300,212 C320,204 350,206 384,184 V216 H290 Z', CD)
          + p('M226,250 C250,286 310,300 372,284 V360 H270 C240,340 222,300 226,250 Z', C) + p('M240,300 C270,330 320,336 366,316 L350,360 H230 Z', CD)
          + [[96, 226, 13, 10], [106, 276, 14, 60], [142, 246, 13, 100], [128, 322, 14, 30], [172, 296, 14, 80], [172, 348, 13, 0], [136, 196, 12, 40], [176, 212, 12, 160], [212, 332, 12, 60], [214, 270, 10, 20], [200, 126, 9, 40], [228, 106, 7, 0], [172, 152, 9, 70], [232, 134, 6, 0]].map(a => ros(...a)).join(''))
        + p(HEAD, 'none', 11, K)
        // ear
        + p('M116,128 C102,102 106,78 122,66 C146,60 168,78 178,104 C158,104 134,112 116,128 Z', K) + p('M126,112 C118,96 122,82 130,78 C146,78 156,88 162,98 C148,100 136,104 126,112 Z', R)
        // mouth
        + p(MOUTH, RD, 9, K) + clip('spm', MOUTH, p('M262,262 C280,232 318,238 350,262 L350,300 H250 Z', RL, 6, K) + ln('M276,262 C292,248 316,250 336,264', RH, 5))
        + p('M334,208 C338,232 344,246 352,256 C362,240 366,222 366,200 Z', W, 6, K) + p('M322,284 C322,262 326,250 332,240 C342,252 348,268 348,284 Z', W, 6, K) + [[278, 216], [294, 212], [310, 211]].map(([x, y]) => p(`M${x},${y - 2} l5,16 l9,-17 Z`, W, 4, K)).join('') + [[284, 274], [302, 280]].map(([x, y]) => p(`M${x},${y + 3} l7,-15 l8,17 Z`, W, 4, K)).join('')
        // nose and eye
        + p('M352,116 C370,112 390,120 396,134 C398,148 386,156 374,156 C364,144 354,132 352,116 Z', RD, 7, K) + ln('M366,123 q12,1 18,9', RH, 5) + ln('M374,156 C372,172 366,182 356,190', K, 6)
        + ln('M300,132 C314,136 326,142 334,150 M306,122 C320,124 332,130 342,138', K, 5)
        + p('M228,164 C246,146 272,144 296,160 C282,176 252,182 228,164 Z', K, 10, K) + p('M236,163 C250,152 270,150 286,160 C274,170 252,174 236,163 Z', '#FFE24A') + dot(266, 160, 6.5, K) + p('M210,150 C240,128 276,130 306,152 L296,158 C272,144 244,144 216,162 Z', K, 5, K) + ln('M228,170 C224,184 214,196 206,202', K, 9)
        + [[322, 176], [338, 172], [330, 188], [348, 184]].map(([x, y]) => dot(x, y, 3.2, K)).join('')
        // the name
        + p('M64,366 H404 V500 H64 Z', R) + st(K, 40) + st(C, 23) + `<g transform="translate(6 5)">${st(R, 8)}</g>`
        + text(250, 580, 38, W, 'Agency FB, Arial Narrow, sans-serif', 'SÃO PAULO', fit(222) + ' font-weight="700"'); } };

  // ---------- Munich: arms crossed ----------
  out['munich_monks_2006.png'] = { colors: ['#111111', '#FFEA01'],
    about: "The new crest has no monk on it, only his arms. The German for pretzel, Brezel, and the Bavarian Breze come from the Latin brachium, arm, probably because the twist looks like forearms crossed over the chest, as monks folded theirs to pray. An old story, which nobody can prove, has a monk baking the first one after watching his brothers do it. Munich has a story of its own, set in 1839: a baker at a royal coffee house brushed his pretzels with the lye meant for cleaning instead of sugar water, and the dark, shiny crust came out by mistake. The belly of this one has split open in the oven, as it does in Bavaria, and says Mönche, monks.",
    svg: () => { const K = '#111111', KL = '#34322C', KM = '#22211D', Y = '#FFEA01', YL = '#FFF89A', YD = '#D9B800', O = '#E39A12', OL = '#FFC63C', OH = '#FFE596', OD = '#B26508', OX = '#7A3E06', C = '#FFF1C4', CD = '#F2D27E', W = '#FFFFFF', FN = 'Franklin Gothic Heavy, Arial Black, sans-serif';
      const S = e => `M${70 - e},${-20 - e} H${430 + e} V${300} C${430 + e},${430 + e * .5} ${340 + e * .6},${520 + e * .8} 250,${566 + e * 1.15} C${160 - e * .6},${520 + e * .8} ${70 - e},${430 + e * .5} ${70 - e},300 Z`;
      const BODY = tube([[212, 172, 44], [150, 128, 58], [82, 136, 66], [32, 200, 74], [44, 290, 88], [122, 372, 106], [250, 404, 118], [378, 372, 106], [456, 290, 88], [468, 200, 74], [418, 136, 66], [350, 128, 58], [288, 172, 44]]);
      const A = tube([[418, 136, 66], [350, 128, 58], [288, 172, 44], [238, 212, 38], [234, 246, 38], [276, 284, 42], [336, 326, 48], [372, 346, 48]]);
      const M = tube([[82, 136, 66], [150, 128, 58], [212, 172, 44], [262, 212, 38], [266, 246, 38], [224, 284, 42], [164, 326, 48], [128, 346, 48]]);
      const cap = (x, y, r) => dot(x, y, r, O);
      // a length of dough from a to b: side lines only, so lengths join without a seam
      const strand = (T, s, end, a = 0, b = 1) => { const [x, y] = end; return (end.length ? dot(x, y, 24, O, 18, K) : '') + ln(T.line(-1, a, b), K, 18, ' style="stroke-linecap:butt"') + ln(T.line(1, a, b), K, 18, ' style="stroke-linecap:butt"') + p(T.band(-1, 1, a, b), O, 1, O) + (end.length ? dot(x, y, 24, O) : '') + p(T.band(s * .3, s * 1, a, b), OD) + p(T.band(-s * .95, -s * .25, a, b), OL) + ln(T.line(-s * .52, a, end.length ? b - .05 : b), OH, 6, ' style="stroke-linecap:butt"'); };
      const SPLIT = 'M92,366 C150,392 200,398 250,398 C300,398 350,392 408,366 C404,396 372,430 330,444 C280,458 220,458 170,444 C128,430 96,396 92,366 Z';
      const salt = [[28, 190, 20], [52, 236, 50], [24, 262, 10], [62, 292, 70], [84, 134, 35], [134, 122, 60], [472, 190, 65], [446, 232, 20], [478, 262, 40], [440, 296, 10], [416, 130, 50], [364, 122, 15], [168, 384, 0], [250, 370, 30], [326, 381, 60], [84, 332, 10], [414, 334, 50], [208, 372, 50], [292, 372, 5]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-8,-6 H7 V7 H-8 Z', W, 4.5, OX) + p('M1,-5 H6 V6 H1 Z', CD))).join('');
      const loz = (c1, y0, y1) => range(12, r => range(8, i => { const x = 62 + i * 54 + (r % 2) * 27, y = y0 + r * 38; return y > y1 ? '' : p(`M${x},${y - 38} L${x + 27},${y} L${x},${y + 38} L${x - 27},${y} Z`, r % 2 ? 'none' : c1); }));
      const sil = (c, w) => p(S(18), c, w, c) + ln(BODY.line(0), c, w) + p(BODY.d, c, w + 18, c) + dot(372, 346, 24, c, w + 18, c) + dot(128, 346, 24, c, w + 18, c);
      return box(-50, -72, 600, 692) + sil(K, 42) + sil(W, 28) + sil(K, 12)
        + p(S(18), Y, 8, K) + clip('mus', S(18), p('M250,-60 H470 V620 H250 Z', YD, 0, 'none', ' opacity=".7"') + ln('M58,-32 H442', YL, 7)) + p(S(0), K, 8, K)
        + clip('mu0', S(0), p('M60,-30 H440 V600 H60 Z', KM) + loz(KL, 110, 420) + g('translate(0 0)', p('M60,440 H440 V600 H60 Z', Y) + range(5, r => range(9, i => { const x = 34 + i * 54 + (r % 2) * 27, y = 452 + r * 38; return p(`M${x},${y - 38} L${x + 27},${y} L${x},${y + 38} L${x - 27},${y} Z`, r % 2 ? K : 'none'); })))
          + p('M60,-30 H440 V72 H60 Z', K) + ln('M60,76 H440', Y, 7))
        + p(S(0), 'none', 8, K)
        + text(250, 52, 84, Y, FN, 'MÜNCHEN', fit(324))
        // the pretzel
        + strand(BODY, -1, [], 1 / 12, 11 / 12) + p(SPLIT, C, 8, OX) + clip('mub', SPLIT, p('M92,420 C180,448 320,448 408,420 V470 H92 Z', CD))
        + strand(M, 1, [128, 346], 1 / 7) + strand(A, -1, [372, 346], 1 / 7) + strand(M, 1, [], .6, .8)
        + salt
        + def('mut', 'M112,415 Q250,455 388,415') + onPath('mut', 47, K, FN, 'MÖNCHE', 196, ''); } };

  // ---------- Chihuahua: the train is coming ----------
  out['chihuahua_revolucionarios_2006.png'] = { colors: ['#4F5A2A', '#B3261E'],
    about: "The Revolution in the north went by train. Pancho Villa's División del Norte, raised in Chihuahua, moved its men, horses, guns and a hospital by rail, and in November 1913 it won a city with one train: Villa's men captured it at a station up the line, had the telegraph operator wire that the track was cut, and rode it back into Ciudad Juárez at two in the morning, hidden in the empty coal cars. The city was theirs by sunrise. The 2006 mark is a locomotive of that army seen from the track, with flags out in the club's own olive, cream and red. The number is 1910, the year the Revolution began, and the letters on the beam are tall wood type, as on an old poster.",
    svg: () => { const G = '#5E6B32', GL = '#7F8E48', GH = '#B4C07A', GD = '#4F5A2A', GX = '#2E3618', K = '#12140A', R = '#B3261E', RL = '#D9463A', RD = '#7E1712', Y = '#E9B43A', YL = '#FFE08A', YD = '#A8741A', C = '#FFF3D6', CD = '#DCC99C', W = '#FFFFFF', S = '#3A3D36', SL = '#666B5E', FN = 'Playbill, Rockwell Condensed, serif';
      const BEAM = 'M-34,352 Q250,318 534,352 L522,452 Q250,424 -22,452 Z';
      const PIL = 'M62,430 H438 L494,560 Q372,566 250,604 Q128,566 6,560 Z';
      const STACK = 'M206,-104 H294 L288,-76 H280 L286,40 H214 L220,-76 H212 Z';
      const flag = 'M196,64 L58,-52 C30,-40 14,-56 -16,-36 C-38,-22 -50,-34 -62,-28 L-14,86 C4,78 14,92 38,78 C62,62 84,82 104,74 Z';
      const F3 = [flag];
      const flagArt = id => p('M208,88 L52,-64', 'none', 20, K) + p(FL, C, 9, K) + clip(id, FL, p(T1, GD) + p(T1b, G) + p(T3, R) + p(T3b, RL) + ln('M20,-40 C30,10 40,50 62,96 M-30,-10 C-20,30 0,70 14,104', K, 9, ' opacity=".18"')) + p(FL, 'none', 9, K) + ln('M208,88 L52,-64', Y, 9) + dot(50, -66, 11, Y, 7, K);
      // flag flying back from its staff, three stripes
      const FL = 'M66,-50 C34,-58 18,-28 -14,-34 C-38,-38 -50,-20 -72,-20 C-62,14 -50,42 -30,76 C-8,72 4,92 32,88 C66,84 84,112 122,106 L150,32 Z';
      const T1 = 'M80,-70 L36,-52 C40,0 66,60 88,112 L170,110 V20 Z', T1b = 'M80,-70 L56,-52 C60,0 90,60 112,112 L170,110 V20 Z', T3 = 'M-90,-40 L-30,-44 C-24,0 -6,50 18,104 L-60,100 Z', T3b = 'M-90,-40 L-48,-36 C-42,0 -24,50 0,104 L-60,100 Z';
      const mir = s => g('translate(500 0) scale(-1 1)', s);
      const slats = range(6, i => { const a = i / 6.4, x0 = 250 - 180 * (1 - a), x1 = 250 - 236 * (1 - a), d = 23 - i * .8; return p(`M${n1(x0)},440 H${n1(x0 + d)} L${n1(x1 + d + 4)},${n1(556 + a * 36)} L${n1(x1)},${n1(553 + a * 36)} Z`, i % 2 ? RL : RL, 6, K) + p(`M${n1(x0 + d * .55)},440 H${n1(x0 + d)} L${n1(x1 + d + 4)},${n1(556 + a * 36)} L${n1(x1 + d * .6)},${n1(555 + a * 36)} Z`, RD); });
      const all = [BEAM, PIL, STACK];
      const sil = (c, w) => all.map(d => p(d, c, w, c)).join('') + dot(250, 200, 160, c, w, c) + dot(250, -16, 54, c, w, c) + p('M206,20 H294 L284,60 H216 Z', c, w, c) + [p(FL, c, w, c) + ln('M208,88 L52,-64', c, w + 14) + dot(50, -66, 11, c, w, c)].map(s => s + mir(s)).join('') + `<rect x="24" y="250" width="452" height="110" rx="20" fill="${c}" stroke="${c}" stroke-width="${w}"/>`;
      const cyl = p('M30,262 H110 V350 H30 Z', GD, 9, K) + p('M34,266 H106 V286 H34 Z', GL) + dot(70, 310, 26, S, 8, K) + dot(70, 310, 11, Y, 5, K);
      return box(-100, -126, 700, 756) + sil(K, 44) + sil(W, 30) + sil(K, 14)
        + flagArt('chf1') + mir(flagArt('chf2')) + cyl + mir(cyl)
        // stack, boiler front
        + p(STACK, S, 9, K) + p('M210,-100 H290 L286,-80 H214 Z', Y, 7, K)
        + dot(250, 200, 156, G, 11, K) + `<circle cx="250" cy="200" r="146" fill="none" stroke="${GH}" stroke-width="5" stroke-dasharray="250 700" stroke-dashoffset="-470"/>` + p('M250,200 L394,140 A156,156 0 0 1 250,356 Z', GD, 0, 'none', ' opacity=".6"')
        + dot(250, 208, 106, K) + dot(250, 208, 98, S) + p('M250,110 A98,98 0 0 0 152,208 A98,98 0 0 0 180,277 C176,190 210,140 300,124 A98,98 0 0 0 250,110 Z', SL)
        + range(16, i => { const a = i * Math.PI / 8 + .2; return dot(250 + 86 * Math.cos(a), 208 + 86 * Math.sin(a), 5.5, Y, 3.5, K); })
        + dot(250, 212, 62, K) + dot(250, 212, 56, Y) + p('M250,268 A56,56 0 0 0 306,212 L290,190 C290,240 250,250 210,250 Z', YD) + dot(250, 212, 46, R, 6, K)
        + text(250, 232, 58, C, 'Rockwell Condensed, Playbill, serif', '1910', fit(74) + ' font-weight="700"')
        + def('chc', 'M129.5,200 A120.500,120.500 0 0 1 370.5,200') + onPath('chc', 34, C, 'Rockwell Extra Bold, Rockwell, serif', 'CHIHUAHUA', 268, halo(K, 8))
        // headlamp
        + p('M204,30 H296 L288,52 H212 Z', S, 8, K) + g('translate(0 -40)', dot(250, 24, 54, Y, 10, K) + dot(250, 24, 41, YL, 7, K) + dot(250, 24, 30, C) + p('M228,46 A30,30 0 0 0 280,20 C274,40 250,50 228,46 Z', Y) + ln('M232,18 A20,20 0 0 1 246,6', W, 7))
        // pilot and beam
        + p(PIL, K, 9, K) + slats + mir(slats) + p('M238,440 H262 L264,600 L250,604 L236,600 Z', RL, 6, K)
        + p(BEAM, R, 10, K) + clip('chb', BEAM, p('M-40,430 Q250,402 540,430 V480 H-40 Z', RD) + ln('M-24,364 Q250,331 524,364', RL, 9)) + p(BEAM, 'none', 10, K)
        + def('cht', 'M-20,438 Q250,410 520,438') + onPath('cht', 118, C, FN, 'REVOLUCIONARIOS', 506, halo(K, 13)); } };
  return out;
};
