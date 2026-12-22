// The 1987 alternate marks (cap insignia and sleeve patches) of Cape Town, Zurich, Paris, Naples, Riyadh and Karachi.
// Bodies that bend are tubes along a spine: `spine` gives points on them by length and width. `data-edge` marks the outline.
module.exports = () => {
  const out = {};
  const f1 = n => +n.toFixed(1);
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const at = (x, y, a, s, k = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${k})">${s}</g>`;
  const clip = (id, d, s) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const poly = (a, close = true) => 'M' + a.map(q => q.map(f1).join(',')).join(' L') + (close ? ' Z' : '');
  const disc = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 Z`;
  // fill, inner tones clipped to the shape, outline on top
  const form = (id, d, fill, inner, K, w = 9) => p(d, fill) + clip(id, d, inner) + ln(d, K, w);
  const curve = (P, n = 14) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let j = 0; j < n; j++) { const t = j / n; o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } } o.push(P[P.length - 1]); return o; };
  const lerp = (T, t) => { let i = 1; while (i < T.length - 1 && T[i][0] < t) i++; const [a, b] = [T[i - 1], T[i]], u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * u; };
  const spine = (pts, prof) => { const c = curve(pts), W = curve(prof, 8), L = [0]; for (let i = 1; i < c.length; i++) L.push(L[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const len = L[L.length - 1];
    const pos = t => { const s = Math.min(1, Math.max(0, t)) * len; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [0, 1].map(k => c[i - 1][k] + (c[i][k] - c[i - 1][k]) * u); };
    const dir = t => { const a = pos(t - .012), b = pos(t + .012), d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
    const w = t => lerp(W, t), P = (t, v) => { const q = pos(t), d = dir(t), k = v * w(t); return [q[0] - d[1] * k, q[1] + d[0] * k]; };
    const run = (a, b, v, n = 60) => Array.from({ length: n + 1 }, (_, i) => P(a + (b - a) * i / n, typeof v === 'function' ? v(i / n) : v));
    return { len, P, w, run, ang: t => { const d = dir(t); return Math.atan2(d[1], d[0]) * 180 / Math.PI; }, strip: (a, b, v0, v1) => poly([...run(a, b, v0), ...run(a, b, v1).reverse()]), body: poly([...run(0, 1, -1, 90), ...run(0, 1, 1, 90).reverse()]) }; };
  // the sticker edge: dark, light, dark around every shape of the figure
  const edge = (D, K, W, w = [56, 36, 14]) => [K, W, K].map((c, i) => D.map(d => p(d, c, w[i], c)).join('')).join('');

  // ---------- Cape Town: a penguin leaps out of the sea ----------
  out['cape_town_penguins_alt_1987.png'] = { colors: ['#EE9C21', '#111111'], about: 'An African penguin leaping from the sea against an orange sun. In the early 1980s a few of these penguins came ashore at Boulders Beach in Simon\'s Town, just south of the city, and began a colony that was still growing in 1987. They could settle where they liked. Under apartheid most people could not: in 1967 Simon\'s Town had been declared a white area, and its Coloured families were forced out. A national state of emergency was declared in June 1986, and more than 20,000 people were detained under it by one estimate. In August 1989 thousands of protesters went to the whites-only beaches at Strand and Bloubergstrand, where police met them with whips and birdshot; the beaches were opened to everyone that November.',
    svg: () => { const O = '#EE9C21', OL = '#FFC562', OD = '#C46F0C', K = '#111111', G = '#34383F', GL = '#66707C', W = '#FFFFFF', WD = '#CBD6E0', B = '#2B7FA8', BL = '#7CC4DE', BD = '#17506E', PK = '#F08FA0';
      const S = spine([[84, 412], [150, 346], [232, 268], [318, 190], [392, 138], [448, 116]], [[0, 16], [.14, 54], [.36, 92], [.58, 92], [.76, 64], [.88, 46], [.96, 44], [1, 40]]);
      const BK = 'M488,84 C522,82 552,98 566,126 C570,142 560,148 550,142 C534,140 512,146 490,152 Z';
      const F1 = 'M330,182 C384,198 430,262 446,352 C448,368 444,382 436,388 C428,392 420,388 414,380 C384,338 340,302 292,280 C258,258 280,180 330,182 Z';
      const F2 = 'M300,150 C280,104 238,60 178,36 C150,26 122,24 98,30 C88,34 88,46 98,50 C146,76 178,120 206,176 C226,210 262,220 290,200 Z';
      const HD = disc(448, 120, 62), TL = 'M116,372 L46,392 L20,440 L70,446 L128,420 Z', SUN = disc(262, 262, 206);
      const SEA = 'M30,356 C70,330 96,350 112,372 C140,400 176,398 200,376 C222,400 262,406 290,380 C316,404 356,404 384,378 C410,398 450,390 494,350 C486,436 390,514 262,514 C134,514 44,440 30,356 Z';
      const D = [S.body, HD, BK, F1, F2, TL, SUN, SEA];
      const flip = (id, d, hi, lo) => form(id, d, K, p(hi, G) + p(lo, WD), K, 8);
      return box(-8, -2, 603, 544) + edge(D, K, W)
        + form('ct87s', SUN, O, range(12, i => p(`M262,262 L${f1(262 + 300 * Math.cos(i * Math.PI / 6 - .13))},${f1(262 + 300 * Math.sin(i * Math.PI / 6 - .13))} L${f1(262 + 300 * Math.cos(i * Math.PI / 6 + .13))},${f1(262 + 300 * Math.sin(i * Math.PI / 6 + .13))} Z`, OL)) + ln(disc(262, 262, 196), OD, 16), K)
        + form('ct87f', F2, K, p('M86,30 C170,40 240,100 280,190 L300,150 C270,70 180,10 90,20 Z', GL) + p('M94,44 C150,70 190,120 214,180 L190,176 Z', WD), K, 8)
        + form('ct87t', TL, K, p('M120,372 L46,392 L30,418 L120,396 Z', G), K, 8)
        + form('ct87b', S.body, W, p(S.strip(0, 1, .55, 1.3), WD) + p(S.strip(0, 1, -1.3, -.12), K) + p(S.strip(.06, .8, -.94, -.66), G) + p(S.strip(.2, .66, -.9, -.78), GL)
          + ln(poly([...S.run(.04, .66, .28), ...curve([S.P(.68, .34), S.P(.71, .66), S.P(.71, 1.1)])], false), K, 17)
          + p(S.strip(.8, 1.02, -1.3, 1.3), K) + p(S.strip(.84, .97, -.92, -.66), G)
          + range(7, i => dot(...S.P(.2 + i * .065, .6 + (i % 3) * .14), 4.5, K)), K)
        // black face inside a white band that runs over the eye and round the cheek to the chest
        + form('ct87h', HD, K, ln('M404,70 C392,82 388,96 388,112', G, 10), K) + p('M400,150 L446,186 L400,232 L356,206 Z', W) + ln('M448,186 L404,236', K, 9) + ln(poly([S.P(.8, -1), S.P(.93, -.98)], false), K, 12)
        + ln('M494,88 C474,66 440,66 422,86 C404,108 410,140 424,164', W, 21) + p('M400,150 C412,160 430,170 446,172 L440,196 L396,226 L366,200 Z', W) + p('M424,170 L450,184 L404,236 L392,222 Z', WD) + ln('M451,182 L404,236', K, 9)
        + form('ct87k', BK, G, p('M486,78 C528,82 556,102 570,130 L556,124 C538,108 516,102 488,106 Z', GL) + p('M486,132 C510,126 540,128 574,140 L560,160 H486 Z', K) + ln('M530,82 C524,104 524,126 530,152', WD, 9), K, 8) + ln('M492,122 C516,116 540,120 558,132', K, 5)
        + p('M456,96 C468,84 486,88 494,104 C488,116 472,118 458,110 Z', PK) + dot(462, 114, 13, W) + dot(465, 114, 9, K) + dot(468, 110, 3.2, W) + ln('M444,94 L478,106', K, 8)
        + flip('ct87g', F1, 'M280,190 L330,184 C380,204 420,258 438,334 C410,272 372,232 330,226 C300,226 288,244 286,276 L262,262 Z', 'M280,264 C340,290 394,330 432,392 L410,392 C376,346 330,310 276,290 Z')
        + ln('M344,206 C372,226 396,258 410,292', GL, 6)
        + form('ct87w', SEA, B, p('M30,400 C90,440 180,430 240,436 C320,444 420,440 494,390 V530 H30 Z', BD) + ln('M80,452 C120,470 170,462 200,472 M300,476 C350,470 400,466 430,446 M190,496 C230,504 280,504 320,496', BL, 8)
          + ln('M30,356 C70,330 96,350 112,372 C140,400 176,398 200,376 C222,400 262,406 290,380 C316,404 356,404 384,378 C410,398 450,390 494,350', BL, 46) + ln('M30,356 C70,330 96,350 112,372 C140,400 176,398 200,376 C222,400 262,406 290,380 C316,404 356,404 384,378 C410,398 450,390 494,350', W, 28), K)
        + [[72, 312, 12], [38, 304, 8], [150, 330, 8]].map(([x, y, r]) => dot(x, y, r, W, 6, K)).join(''); } };

  // ---------- Zurich: the gnome and the vault key ----------
  out['zurich_gnomes_alt_1987.png'] = { colors: ['#FFD700', '#111111'], about: 'The gnome stands guard with the key to the vault. British politicians made the word famous: in 1956 Harold Wilson spoke in Parliament of the "little gnomes" in Zurich who were betting against the pound, and in the sterling crisis of 1964 George Brown grumbled that the gnomes of Zurich were at work again. The city\'s bankers took the joke well enough. The key is almost twice the size he can manage, and in its bow is the plain shield of Zurich, white over blue, cut corner to corner.',
    svg: () => { const Y = '#FFD700', YL = '#FFF08A', YD = '#D19A00', YDD = '#8F6500', K = '#111111', KL = '#3B3F48', KH = '#6B7280', R = '#C8202F', RL = '#F0535A', RD = '#8A0F1E', W = '#FFFFFF', WD = '#CBD3DF', WDD = '#97A3B5', B = '#0F5FAE', BL = '#4C97DD', BD = '#083A6E', S = '#F3BE93', SD = '#D68F63';
      const HAT = 'M326,222 C326,130 286,34 192,14 C116,0 56,44 38,116 C34,138 52,148 66,134 C88,110 110,104 132,112 C114,146 106,182 104,222 C170,246 262,246 326,222 Z';
      const BAND = 'M96,208 C160,238 270,238 334,208 C346,220 346,246 336,258 C268,286 162,286 94,258 C84,246 84,220 96,208 Z';
      const BEARD = 'M98,254 C76,290 74,330 92,356 C84,362 78,362 72,360 C84,386 106,396 124,396 C136,426 172,454 212,470 C214,452 220,446 228,440 C262,434 292,416 306,392 C326,390 342,378 350,358 C342,360 336,358 330,352 C348,326 348,286 332,254 C260,280 170,280 98,254 Z';
      const COAT = 'M118,300 C64,316 44,372 52,452 C140,476 288,476 376,452 C384,372 366,316 312,300 Z';
      const ARMR = spine([[316, 330], [364, 366], [414, 344], [430, 320]], [[0, 38], [.4, 36], [.8, 30], [1, 30]]), ARML = spine([[112, 330], [48, 356], [34, 410], [84, 432]], [[0, 38], [.4, 34], [.8, 29], [1, 28]]);
      const BOOT = s => `M${215 + s * 24},444 L${215 + s * 116},444 C${215 + s * 122},466 ${215 + s * 156},474 ${215 + s * 176},496 C${215 + s * 184},510 ${215 + s * 176},522 ${215 + s * 160},522 L${215 + s * 24},522 C${215 + s * 12},500 ${215 + s * 12},470 ${215 + s * 24},444 Z`;
      const UP = s => at(0, -16, 0, s), KX = s => at(440, 290, 11, s), BOW = 'M0,-262 C22,-284 58,-270 58,-240 C88,-240 104,-206 84,-184 C106,-162 90,-126 58,-126 C54,-98 28,-88 0,-88 C-28,-88 -54,-98 -58,-126 C-90,-126 -106,-162 -84,-184 C-104,-206 -88,-240 -58,-240 C-58,-270 -22,-284 0,-262 Z', SH = 'M-17,-96 H17 V226 H-17 Z', COL = 'M-32,-92 H32 V-66 H-32 Z M-27,-52 H27 V-34 H-27 Z', BIT = 'M10,96 H92 V132 H66 V148 H92 V206 H62 V186 H44 V206 H10 Z';
      const KD = [BOW, SH, COL, BIT], fist = 'M392,296 C392,270 420,258 444,262 C470,266 482,286 478,312 C474,340 446,350 420,346 C400,342 390,322 392,296 Z';
      const sil = (c, w) => [BEARD, COAT, ARMR.body, ARML.body, BOOT(1), BOOT(-1), fist, 'M100,440 H330 V500 H100 Z'].map(d => p(d, c, w, c)).join('') + KX(KD.map(d => p(d, c, w, c)).join('')) + UP([HAT, BAND].map(d => p(d, c, w, c)).join(''));
      const SHD = 'M-42,-222 H42 V-172 C42,-144 22,-128 0,-116 C-22,-128 -42,-144 -42,-172 Z';
      return box(-28, -33, 627, 583) + sil(K, 56) + sil(W, 36) + sil(K, 14) + p('M366,350 H424 L404,470 H366 Z', K)
        + [1, -1].map(s => form('zg87o' + s, BOOT(s), B, p(`M${215 + s * 90},440 L${215 + s * 116},444 C${215 + s * 122},466 ${215 + s * 156},474 ${215 + s * 176},496 L${215 + s * 150},500 C${215 + s * 120},490 ${215 + s * 94},480 ${215 + s * 90},440 Z`, BL) + p(`M${215 - 200},504 H${215 + 200} V530 H15 Z`, BD), K, 8)).join('')
        + form('zg87c', COAT, KL, p('M60,440 C150,466 280,466 380,440 V490 H50 Z', K) + p('M250,290 H390 V470 H330 C350,400 340,330 250,290 Z', K) + ln('M66,440 C62,390 74,350 96,330', KH, 8), K)
        + ln('M54,446 C140,470 288,470 374,446', K, 30) + ln('M56,446 C140,470 288,470 372,446', Y, 15)
        + form('zg87l', ARML.body, KL, p(ARML.strip(0, 1, .1, 1.2), KH) + p(ARML.strip(0, 1, .55, 1.2), KL) + p(ARML.strip(0, 1, -1.2, -.3), K), K) + p('M72,404 C96,392 128,402 130,424 C132,448 100,460 74,454 Z', S, 8, K) + ln('M100,416 L122,418 M98,434 L122,436', K, 6) + ln('M72,402 V456', K, 24) + ln('M72,404 V454', Y, 11)
        // key
        + KX(form('zg87k1', BIT, Y, p('M10,96 H92 V108 H10 Z', YL) + p('M10,190 H92 V210 H10 Z M66,120 H92 V132 H66 Z', YD), K, 9) + form('zg87k2', SH, Y, p('M-17,-96 H-5 V230 H-17 Z', YL) + p('M7,-96 H20 V230 H7 Z', YD), K, 9) + form('zg87k3', COL, Y, p('M-34,-94 H-14 V-30 H-34 Z', YL) + p('M14,-94 H34 V-30 H14 Z', YD), K, 8)
          + form('zg87k4', BOW, Y, p('M0,-88 C60,-88 120,-140 90,-250 L60,-240 C80,-160 50,-112 -30,-100 Z', YD) + ln('M-6,-258 C-24,-270 -48,-258 -50,-232 C-80,-232 -92,-206 -76,-184 C-92,-166 -82,-142 -62,-136', YL, 9), K, 9)
          + form('zg87k5', SHD, W, p('M42,-226 V-110 H-60 Z', B) + p('M42,-190 V-110 H-30 Z', BD), K, 9))
        + form('zg87r', ARMR.body, KL, p(ARMR.strip(0, 1, -1.2, -.4), KH) + p(ARMR.strip(0, 1, .2, 1.2), K), K)
        + form('zg87f', fist, S, p('M392,330 C420,346 460,340 482,300 V360 H392 Z', SD), K) + ln('M424,276 L470,284 M420,298 L474,306 M420,321 L468,327', K, 7)
        + p('M108,236 H322 V320 H108 Z', S) + p('M108,236 H322 V262 C250,284 170,282 108,262 Z', SD)
        + form('zg87b', BEARD, W, p('M330,250 C356,330 330,400 226,440 L212,474 L200,440 C280,410 310,360 300,270 Z', WD) + ln('M128,340 C130,370 150,396 172,410 M170,356 C174,390 190,416 206,434 M254,356 C252,384 240,408 226,424 M298,340 C298,364 284,384 266,398', WDD, 7), K)
        // face
        + p('M118,262 C150,276 270,278 312,262 C318,290 306,316 284,322 C250,316 180,316 146,322 C124,314 112,290 118,262 Z', S, 8, K) + clip('zg87e', 'M118,262 C150,276 270,278 312,262 C318,290 306,316 284,322 C250,316 180,316 146,322 C124,314 112,290 118,262 Z', dot(140, 312, 20, '#EE8A72') + dot(292, 312, 20, '#EE8A72'))
        + [168, 262].map(x => dot(x, 298, 9.5, K) + dot(x + 3, 294, 3.2, W)).join('')
        + p('M128,282 C136,262 170,262 196,284 C172,280 150,284 134,294 Z', W, 7, K) + p('M302,282 C294,262 260,262 234,284 C258,280 280,284 296,294 Z', W, 7, K)
        + form('zg87m', 'M215,334 C190,320 150,326 124,356 C112,366 98,364 90,356 C102,390 170,396 215,362 C260,396 328,390 340,356 C332,364 318,366 306,356 C280,326 240,320 215,334 Z', W, p('M90,362 C130,392 190,376 215,354 C240,376 300,392 340,362 V400 H90 Z', WD), K, 8)
        + form('zg87n', 'M215,276 C240,276 254,296 252,316 C250,336 234,346 215,346 C196,346 180,336 178,316 C176,296 190,276 215,276 Z', '#F0A27A', p('M250,290 C250,330 220,340 184,330 L200,356 H260 Z', SD) + p('M196,298 C200,288 212,284 220,288 C216,296 206,300 200,308 Z', '#FFE0C8'), K, 8)
        + UP(form('zg87h', HAT, R, p('M326,230 C326,130 286,34 192,14 L170,14 C240,60 270,140 262,240 Z', RD) + p('M66,92 C90,48 132,32 176,40 C140,46 104,64 86,96 Z', RL) + p('M128,216 C132,176 146,142 166,116 C160,150 156,184 158,222 Z', RL) + ln('M132,112 C150,104 172,86 184,66 M262,120 C246,112 232,100 224,86', RD, 8), K)
        + form('zg87d', BAND, Y, p('M90,244 C170,276 260,276 340,244 V290 H90 Z', YD) + ln('M106,222 C170,248 230,250 280,242', YL, 8), K)); } };

  // ---------- Paris: the musketeer's gauntlet ----------
  out['paris_musketeers_alt_1987.png'] = { colors: ['#13285E', '#C8102E'], about: 'A gloved fist raises a rapier. The King\'s Musketeers were formed in 1622, when Louis XIII gave muskets to a company of his light cavalry, and it was as swordsmen that Alexandre Dumas made them immortal in his novel of 1844. The glove is a cavalier\'s, red, with a wide cuff in the club\'s blue, a gold lily of old France stitched on it and lace at the end. It is the second badge of a football club, made for a cap: no name, no shield, only the salute.',
    svg: () => { const N = '#13285E', NL = '#3558A8', NH = '#7C9BDD', ND = '#0A1638', K = '#070D22', R = '#C8102E', RL = '#EE4A5C', RD = '#840A1E', Y = '#E3B23C', YL = '#FFE08A', YD = '#A8761A', W = '#FFFFFF', WD = '#CAD3E2', ST = '#DCE4EE', STD = '#93A2B8', L = R, LL = RL, LD = RD;
      const BL = 'M-25,-96 L-22,-350 L0,-408 L22,-350 L25,-96 Z';
      const CUP = 'M-96,-74 C-92,-126 -46,-146 0,-146 C46,-146 92,-126 96,-74 C60,-60 -60,-60 -96,-74 Z';
      const Q = 'M-150,-92 C-120,-92 -90,-84 0,-84 C90,-84 120,-92 150,-92 L150,-68 C120,-66 90,-58 0,-58 C-90,-58 -120,-66 -150,-68 Z';
      const PO = disc(0, 116, 27), KB = 'M78,-66 C146,-40 136,86 22,112';
      const HAND = 'M-66,-46 C-60,-62 -40,-66 -16,-64 L48,-62 C70,-60 78,-44 72,-30 C84,-20 84,-2 74,6 C82,18 80,34 68,40 C74,54 66,70 50,72 L6,76 C-6,92 -34,104 -60,110 L-112,46 C-100,10 -84,-18 -66,-46 Z';
      const CUFF = 'M-50,64 L-112,14 C-160,30 -236,70 -286,136 C-280,212 -226,282 -146,308 C-92,250 -58,150 -50,64 Z';
      const D = [BL, CUP, Q, PO, HAND, CUFF], g = s => at(270, 300, 30, s);
      // lace: scallops along the open end of the cuff
      const A = [-286, 136], C1 = [-280, 212], C2 = [-226, 282], Z = [-146, 308], bz = t => [0, 1].map(k => (1 - t) ** 3 * A[k] + 3 * (1 - t) ** 2 * t * C1[k] + 3 * (1 - t) * t * t * C2[k] + t ** 3 * Z[k]);
      const SC = Array.from({ length: 7 }, (_, i) => { const q = bz(.01 + i * .163); return [q[0] - 14, q[1] + 14]; });
      const lace = SC.map(([x, y]) => disc(f1(x), f1(y), 31));
      const fing = [[-50, 60], [-18, 66], [14, 62], [44, 50]];
      const sil = (c, w) => D.concat(lace).map(d => p(d, c, w, c)).join('') + ln(KB, c, 18 + w);
      const lis = 'M0,-62 C26,-34 28,-6 14,20 C24,18 26,2 38,-6 C58,-18 76,2 66,20 C58,34 42,30 42,20 C32,24 26,32 22,38 H-22 C-26,32 -32,24 -42,20 C-42,30 -58,34 -66,20 C-76,2 -58,-18 -38,-6 C-26,2 -24,18 -14,20 C-28,-6 -26,-34 0,-62 Z M-26,44 H26 V54 H-26 Z M-14,60 H14 C12,76 6,84 0,92 C-6,84 -12,76 -14,60 Z';
      return box(-143, -83, 646, 640) + g(sil(K, 58) + sil(W, 38) + sil(K, 14)
        + lace.map((d, i) => p(d, W, 8, K)).join('') + SC.map(([x, y]) => dot(x - 8, y + 8, 6, WD, 4, STD)).join('')
        + form('pm87b', BL, ST, p('M0,-420 L34,-350 V-90 H0 Z', STD) + ln('M0,-336 V-100', K, 7) + ln('M-13,-342 V-110', W, 6), K, 9)
        + ln(KB, K, 34) + ln(KB, Y, 18) + ln('M90,-54 C134,-24 124,68 42,98', YL, 5)
        + form('pm87p', PO, Y, p(disc(9, 124, 24), YD) + dot(-8, 108, 7, YL), K, 9)
        + form('pm87c', CUFF, N, p('M-120,4 C-170,26 -250,70 -300,136 L-262,160 C-220,100 -160,60 -96,40 Z', NL) + p('M-40,80 C-60,170 -90,260 -146,320 L-190,300 C-130,240 -90,150 -76,50 Z', ND)
          + ln('M-286,136 C-280,212 -226,282 -146,308', K, 66) + ln('M-286,136 C-280,212 -226,282 -146,308', Y, 48) + ln('M-286,136 C-280,212 -226,282 -146,308', R, 22) + ln('M-262,140 C-254,204 -208,262 -140,284', YL, 4), K)
        + at(-160, 134, 49, p(lis, Y, 7, K) + p(lis, Y) + p('M0,-52 C-14,-30 -16,-8 -6,18 H-2 Z', YL) + p('M6,60 H14 C12,76 6,84 2,88 Z M46,-6 C60,-6 66,10 60,22 C56,12 52,4 46,-6 Z', YD), .92)
        + form('pm87h', HAND, L, p('M-112,46 C-100,10 -84,-18 -66,-46 L-30,-60 C-60,-20 -76,20 -80,60 Z', LL) + p('M-60,110 L-90,76 C-40,70 -10,60 10,70 V120 Z', LD), K)
        + ln('M-118,6 L-44,72', K, 30) + ln('M-116,8 L-46,70', Y, 14) + ln('M-110,8 L-52,60', YL, 4)
        + fing.map(([y, w], i) => { const d = `M-22,${y - 15} H${w - 8} C${w + 12},${y - 15} ${w + 12},${y + 16} ${w - 8},${y + 16} H-22 C-36,${y + 14} -36,${y - 12} -22,${y - 15} Z`; return form('pm87g' + i, d, L, p(`M-40,${y - 20} H90 V${y - 5} H-40 Z`, LL) + p(`M-40,${y + 7} H90 V${y + 20} H-40 Z`, LD), K, 8); }).join('')
        + form('pm87t', 'M-84,16 C-76,-22 -56,-44 -30,-46 C-6,-46 6,-30 -4,-14 C-18,-6 -30,2 -38,22 C-48,44 -78,44 -84,16 Z', L, p('M-84,16 C-76,-22 -56,-44 -30,-46 L-10,-42 C-40,-34 -60,-10 -66,24 Z', LL) + ln('M-40,14 C-32,-2 -20,-8 -8,-14', LD, 5), K, 8)
        + form('pm87q', Q, Y, p('M-150,-96 H150 V-84 C90,-76 -90,-76 -150,-84 Z', YL) + p('M-150,-70 C-90,-60 90,-60 150,-70 V-50 H-150 Z', YD), K, 8) + [-154, 154].map(x => dot(x, -80, 19, Y, 9, K) + dot(x - 5, -86, 5, YL)).join('')
        + form('pm87u', CUP, Y, p('M20,-150 C70,-140 100,-110 96,-60 H40 C60,-90 50,-126 20,-150 Z', YD) + p('M-80,-86 C-74,-116 -44,-132 -14,-134 C-40,-120 -56,-104 -60,-80 Z', YL) + [-52, 0, 52].map(x => at(x, -96, x * .35, p('M0,-24 C14,-10 14,6 0,16 C-14,6 -14,-10 0,-24 Z', R, 6, K) + p('M-2,-14 C-8,-6 -8,2 -3,7 Z', RL))).join(''), K, 9)
        + form('pm87e', 'M-26,-150 H26 V-130 C10,-124 -10,-124 -26,-130 Z', Y, p('M4,-150 H26 V-120 H4 Z', YD), K, 8)); } };

  // ---------- Naples: the mandolin ----------
  out['naples_vesuvians_alt_1987.png'] = { colors: ['#1E1E9E', '#F37A03'], about: 'The Neapolitan mandolin, with its deep bowl of thin wooden ribs and its four pairs of strings, took shape in the workshops of Naples in the 1700s. The best-known makers were the Vinaccia family, whose instruments are now in the Metropolitan Museum in New York and the Victoria and Albert in London. The club had worn the volcano, the coffee pot, the red horn and Pulcinella; for the second badge of 1987 it chose the sound of the city, in blue and orange, with a ribbon tied at the head.',
    svg: () => { const B = '#1E1E9E', BL = '#4C54DC', BH = '#9AA2FF', BD = '#101058', K = '#0A0A30', O = '#F37A03', OL = '#FFB04A', OH = '#FFD795', OD = '#B85200', W = '#FFFFFF', IV = '#FFF1D0', R = '#D3202A', T = '#7A2E0A', TD = '#4A1804';
      const TOP = 'M-30,-60 C-40,10 -122,60 -132,164 C-140,262 -72,316 0,316 C72,316 140,262 132,164 C122,60 40,10 30,-60 Z', BOWL = 'M24,-64 C52,0 156,50 172,160 C182,276 96,344 0,338 L0,300 Z';
      const NK = 'M-24,-232 H24 L30,-20 H-30 Z', HD = 'M-24,-290 L-46,-318 L-40,-424 C-22,-424 -16,-440 0,-440 C16,-440 22,-424 40,-424 L46,-318 L24,-290 Z';
      const pegs = [-398, -374, -350, -326].flatMap(y => [-1, 1].map(s => [s, y])), PEG = (s, y) => `M${s * 40},${y - 5} H${s * 60} C${s * 64},${y - 15} ${s * 84},${y - 14} ${s * 84},${y} C${s * 84},${y + 14} ${s * 64},${y + 15} ${s * 60},${y + 5} H${s * 40} Z`;
      const g = s => at(250, 250, 36, s, 1.08), DN = s => at(0, 64, 0, s);
      const RB1 = spine([[-10, -276], [-74, -250], [-128, -286], [-186, -250], [-232, -262]], [[0, 12], [.2, 24], [.6, 25], [1, 27]]), RB2 = spine([[-10, -270], [-60, -206], [-118, -204], [-146, -146], [-200, -132]], [[0, 12], [.2, 24], [.6, 25], [1, 27]]);
      const LOOP = 'M4,-276 C40,-330 104,-330 112,-290 C116,-256 60,-248 4,-268 Z';
      const D = [TOP, BOWL, NK], DH = [HD, RB1.body, RB2.body, LOOP, ...pegs.map(q => PEG(...q))];
      const strings = [-15, -10, -5.5, -1, 3.5, 8, 12.5, 17].map(x => `M${x - 1},-240 L${f1(x * 1.7 - 2)},238`).join(' ');
      const rib = (id, S) => form(id, S.body, B, p(S.strip(0, 1, -.42, .42), O) + p(S.strip(0, 1, -1.2, -.8), BL) + p(S.strip(.28, .46, -1.2, 1.2), 'rgba(10,10,48,.35)') + p(S.strip(.7, .82, -1.2, 1.2), 'rgba(10,10,48,.35)'), K, 8);
      return box(-42, -131, 610, 750) + g([K, W, K].map((c, i) => { const q = d => p(d, c, [56, 37, 14][i], c); return D.map(q).join('') + DN(DH.map(q).join('')) + (i === 1 ? dot(-63, -232, 26, W) : ''); }).join('')
        + DN(rib('nv87r', RB1) + rib('nv87q', RB2))
        + form('nv87w', BOWL, B, range(6, i => ln(`M${26 + i * 2},-64 C${44 + i * 5},0 ${128 + i * 12},60 ${134 + i * 11},162 C${140 + i * 12},${262 + i * 5} ${76 + i * 8},${318 + i * 7} 0,${316 + i * 7}`, i % 2 ? BL : OL, i % 2 ? 8 : 3)), K)
        + DN(pegs.map(q => p(PEG(...q), IV, 7, K)).join('')
        + form('nv87h', HD, B, p('M-60,-450 H-14 V-290 H-46 Z', BL) + p('M20,-450 H60 V-280 H14 Z', BD), K) + pegs.map(([s, y]) => dot(s * 22, y, 7, OL, 4, K)).join('')
        + at(0, -408, 0, p('M0,-16 L10,0 L0,16 L-10,0 Z', O, 5, K)))
        + form('nv87t', TOP, O, p('M-40,-70 C-50,10 -140,60 -150,180 C-140,260 -100,300 -60,318 C-110,240 -110,150 -60,80 C-30,40 -16,-10 -14,-70 Z', OL) + p('M20,-70 C40,20 104,80 104,180 C104,250 60,300 0,320 H140 V-40 Z', OD)
          + range(9, i => ln(`M${-104 + i * 26},${70 + Math.abs(i - 4) * 14} V310`, i < 5 ? 'rgba(255,215,149,.45)' : 'rgba(120,50,0,.35)', 4))
          + ln(TOP, K, 40) + ln(TOP, IV, 26) + `<path d="${TOP}" fill="none" stroke="${B}" stroke-width="15" stroke-dasharray="15 11"/>`, K)
        + form('nv87p', 'M-44,120 C-60,150 -62,200 -30,214 C-10,206 10,206 30,214 C62,200 60,150 44,120 C20,140 -20,140 -44,120 Z', T, p('M-44,120 C-60,150 -62,200 -30,214 C-36,180 -36,150 -20,134 Z', '#B4531C') + p('M44,120 C60,150 62,200 30,214 C30,180 30,150 20,134 Z', TD), K, 7)
        + `<ellipse cx="0" cy="84" rx="58" ry="48" fill="${K}"/><ellipse cx="0" cy="84" rx="50" ry="40" fill="${IV}"/><ellipse cx="0" cy="84" rx="50" ry="40" fill="none" stroke="${B}" stroke-width="9" stroke-dasharray="9 7"/><ellipse cx="0" cy="84" rx="40" ry="31" fill="${K}"/><path d="M-32,92 C-28,110 28,110 32,92 C24,118 -24,118 -32,92 Z" fill="${OD}"/>`
        + form('nv87n', NK, B, p('M-40,-300 H-10 V-20 H-40 Z', BL) + range(9, i => ln(`M-34,${-208 + i * 23 - i * i * .55} H34`, OH, 5)) + [-176, -132, -92].map(y => dot(0, y, 6, W)).join(''), K)
        + p('M-32,-242 H32 V-226 H-32 Z', IV, 6, K)
        + p('M-56,232 C-20,224 20,224 56,232 L50,252 C20,244 -20,244 -50,252 Z', IV, 8, K) + ln(strings, K, 5) + ln(strings, W, 2.6)
        + p('M-22,296 H22 V316 H-22 Z', IV, 6, K)
        + DN(form('nv87l', LOOP, B, p('M20,-280 C50,-316 90,-314 98,-290 C96,-268 60,-262 20,-272 Z', O), K, 8) + form('nv87k', 'M-26,-290 C-10,-298 14,-296 22,-286 C26,-272 22,-258 14,-252 C-4,-248 -20,-252 -28,-260 Z', B, p('M-28,-292 H-6 V-250 H-28 Z', BL), K, 8))); } };

  // ---------- Riyadh: the stallion at full stretch ----------
  out['riyadh_stallions_alt_1987.png'] = { colors: ['#111111', '#D8C18D'], about: 'The stallion had only ever shown his head. In 1987 he got the rest of himself: a black Arabian at full gallop, his mane and tail the color of the sand, under a cloth banded in the manner of sadu, the weaving with which Bedouin women dressed camels and horses. Horses were bred by the nomads of the Najd, the high plateau that Riyadh stands on. Such crafts had a new stage nearby: Janadriyah, the National Guard\'s festival of Saudi heritage, was first held just outside the city in 1985.',
    svg: () => { const K = '#111111', G = '#35333A', GL = '#6C6974', GH = '#A8A5B0', Y = '#D8C18D', YL = '#F7E9C4', YD = '#A5874A', YDD = '#6E5626', R = '#B3202A', RD = '#74101A', W = '#FFF9EA', H = '#8D7A52';
      const T = spine([[132, 226], [196, 204], [280, 212], [356, 208], [418, 226]], [[0, 50], [.16, 70], [.42, 60], [.7, 72], [.88, 66], [1, 40]]);
      const N = spine([[372, 214], [424, 156], [462, 100], [512, 66]], [[0, 82], [.35, 60], [.7, 42], [1, 34]]);
      const HE = 'M492,44 L506,4 L522,36 C540,42 556,56 566,76 C574,90 592,104 608,120 C620,134 616,154 600,160 C588,166 576,160 568,152 C552,146 538,144 526,136 C510,134 494,122 486,104 Z', EAR2 = 'M516,36 L534,6 L538,44 Z';
      const leg = (pts, w) => spine(pts, w), W1 = [[0, 48], [.3, 34], [.5, 20], [.56, 20], [.75, 12], [.93, 14], [1, 13]], W2 = [[0, 62], [.26, 50], [.5, 22], [.58, 19], [.78, 13], [.93, 14], [1, 13]];
      const L = [ // far fore, far hind, near fore, near hind
        leg([[392, 236], [470, 262], [534, 268], [592, 318], [622, 330]], W1), leg([[196, 244], [228, 312], [168, 366], [188, 424], [212, 446]], W2),
        leg([[376, 244], [436, 292], [492, 330], [446, 394], [408, 406]], W1), leg([[156, 238], [160, 306], [84, 340], [36, 400], [6, 420]], W2)];
      const hoof = (q, c, w) => at(...q.P(1, 0), q.ang(1), c ? p('M-4,-17 L22,-22 L38,20 L-2,18 Z', c, w, c) : p('M-4,-17 L22,-22 L38,20 L-2,18 Z', H, 7, K) + p('M0,-12 L18,-16 L22,-4 L2,-2 Z', YL));
      const TAIL = 'M150,176 C110,142 60,130 8,142 C-20,148 -50,138 -72,116 C-68,146 -50,166 -26,174 C-54,178 -84,172 -106,156 C-98,190 -70,212 -36,212 C-56,222 -76,224 -94,220 C-66,248 -20,252 16,236 C54,218 92,220 118,238 Z';
      const MANE = 'M508,30 C484,6 446,0 408,12 C430,16 440,22 446,30 C408,20 366,28 334,52 C362,50 378,54 388,62 C352,62 316,80 296,110 C322,102 342,102 356,108 C330,116 308,134 298,160 C330,146 366,144 392,156 L446,120 L490,70 Z';
      const CL = 'M218,134 C254,150 304,152 346,136 C356,176 360,220 350,262 C308,280 256,280 214,264 C204,220 206,174 218,134 Z';
      const D = [T.body, N.body, HE, EAR2, TAIL, MANE, CL, ...L.map(q => q.body)], sil = (c, w) => D.map(d => p(d, c, w, c)).join('') + L.map(q => hoof(q, c, w)).join('');
      const limb = (i, far) => hoof(L[i]) + form('rs87l' + i, L[i].body, far ? '#1E1D22' : G, far ? p(L[i].strip(.1, 1, .35, 1.2), '#3A3842') : p(L[i].strip(0, 1, -1.2, -.25), K) + p(L[i].strip(.1, 1, .35, .75), GL), K, 7);
      const tass = (x, y, c) => p(`M${x - 8},${y} L${x - 11},${y + 38} H${x + 11} L${x + 8},${y} Z`, c, 6, K) + dot(x, y, 8, Y, 5, K);
      return box(-135, -25, 817, 539) + sil(K, 58) + sil(Y, 38) + sil(K, 14)
        + limb(0, 1) + limb(1, 1)
        + form('rs87t', TAIL, Y, p('M160,170 C110,136 60,124 0,140 L-60,120 C-40,150 0,160 40,160 C90,160 120,180 140,210 Z', YL) + p('M-94,222 C-50,232 0,224 40,204 C80,190 110,210 130,240 L20,260 Z', YD) + ln('M130,190 C90,172 40,172 -20,192 M124,212 C90,198 50,200 10,216', YDD, 6), K)
        + p(EAR2, G, 7, K)
        + form('rs87b', T.body + ' ' + N.body, G, '', G, 0) + p(T.body, G) + p(N.body, G) + clip('rs87c', T.body, p(T.strip(0, 1, .4, 1.2), K) + p(T.strip(.04, .7, -.82, -.5), GL) + p(T.strip(.08, .26, -.74, -.58), GH)) + clip('rs87n', N.body, p(N.strip(.1, 1, .5, 1.2), K) + p(N.strip(.36, .98, .02, .34), GL))
        + limb(2) + limb(3)
        + p('M362,226 C376,190 420,196 432,236 C438,268 420,290 396,282 C374,276 356,252 362,226 Z', G) + ln('M370,214 C388,196 420,206 430,238', GL, 9)
        + p('M112,222 C126,184 190,190 206,232 C210,270 186,296 156,290 C126,284 104,258 112,222 Z', G) + ln('M124,206 C146,184 186,196 200,226', GL, 10)
        + form('rs87d', CL, R, p('M320,130 H370 V280 H330 C340,230 336,180 320,130 Z', RD)
          + ln('M212,164 C256,180 308,180 352,164', K, 22) + ln('M212,164 C256,180 308,180 352,164', W, 11) + ln('M208,236 C256,254 306,254 358,236', K, 26) + ln('M208,236 C256,254 306,254 358,236', W, 15)
          + range(9, i => { const x = 220 + i * 15.5, y = 200 + Math.sin(i / 8 * Math.PI) * 12; return p(`M${f1(x)},${f1(y - 13)} L${f1(x + 7.5)},${f1(y)} L${f1(x)},${f1(y + 13)} L${f1(x - 7.5)},${f1(y)} Z`, i % 2 ? Y : K); })
          + range(11, i => { const x = 214 + i * 13.5, y = 239 + Math.sin(i / 10 * Math.PI) * 13; return p(`M${f1(x - 5)},${f1(y + 6)} L${f1(x)},${f1(y - 6)} L${f1(x + 5)},${f1(y + 6)} Z`, K); }), K)
        + [[222, 268], [252, 276], [282, 279], [312, 276], [342, 267]].map(([x, y], i) => tass(x, y, i % 2 ? Y : R)).join('')
        + form('rs87h', HE, G, p('M486,100 C510,120 540,130 570,140 L600,164 H480 Z', K) + p('M508,14 L518,40 C540,46 552,60 560,80 L580,104 C560,98 540,84 528,66 L506,48 Z', GL), K) + p('M484,70 L520,60 L528,132 L486,112 Z', G)
        + dot(598, 134, 5.5, K) + ln('M604,150 C596,152 588,150 582,146', K, 5)
        + p('M536,74 C546,70 556,76 558,86 C548,90 540,86 536,74 Z', YL, 5, K) + dot(549, 80, 4, K)
        // halter
        + ln('M516,42 C510,72 514,104 530,134 M526,104 C546,108 566,108 588,96', K, 17) + ln('M516,44 C510,72 514,104 530,132 M526,104 C546,108 566,108 586,97', R, 8) + dot(527, 105, 8, Y, 5, K)
        + form('rs87m', MANE, Y, p('M508,26 C480,4 440,2 408,12 C440,14 460,24 474,40 C430,34 380,36 334,52 C390,46 420,56 440,70 C400,70 340,80 296,110 C350,92 390,94 410,104 L470,60 Z', YL) + p('M298,160 C330,130 370,120 420,130 L400,170 Z', YD) + ln('M486,50 C456,40 424,44 398,56 M462,84 C426,74 386,80 356,96 M430,120 C402,110 370,116 344,132', YDD, 6), K); } };

  // ---------- Karachi: the painted truck ----------
  out['karachi_kings_alt_1987.png'] = { colors: ['#0E4C6D', '#E8B23A', '#FFFFFF'], about: 'Every truck in Pakistan can be a king: the great painted prow built over the cab is called the taj, the crown. Karachi became a center of the art in the 1950s, when the palace painter Hajji Hussain settled there and turned to decorating trucks, and it still is one. The club\'s sleeve patch of 1987 is a truck met head-on, with the city\'s name in Urdu, کراچی, on its crown. It was a hard year for the city. General Zia ul-Haq, who took power in a coup in 1977, still ruled the country as president, riots broke out in Karachi that January, and in July car bombs in the crowded Bohri Bazaar killed more than 70 people.',
    svg: () => { const B = '#0E4C6D', BL = '#2F86AE', BH = '#8FD0E6', BD = '#07293D', K = '#04161F', Y = '#E8B23A', YL = '#FFE08E', YD = '#A97614', W = '#FFFFFF', WD = '#CBD9E0', R = '#C8302C', RL = '#F0695A', GR = '#2E8B57', GY = '#5C6B74';
      const TAJ = 'M86,262 L36,120 C24,96 34,78 56,76 C78,76 90,58 98,40 C108,18 138,16 152,34 C164,20 186,16 200,24 C206,-2 226,-24 250,-34 C274,-24 294,-2 300,24 C314,16 336,20 348,34 C362,16 392,18 402,40 C410,58 422,76 444,76 C466,78 476,96 464,120 L414,262 C310,238 190,238 86,262 Z';
      const CAB = 'M84,250 C190,226 310,226 416,250 L424,460 H76 Z', BUM = 'M52,432 H448 C458,432 462,440 460,450 L454,484 C452,492 446,496 438,496 H62 C54,496 48,492 46,484 L40,450 C38,440 42,432 52,432 Z', TY = 'M78,480 H154 V538 C154,550 146,556 136,556 H96 C86,556 78,550 78,538 Z', TYR = 'M346,480 H422 V538 C422,550 414,556 404,556 H364 C354,556 346,550 346,538 Z';
      const FIN = [[250, -34], [125, 22], [375, 22], [48, 76], [452, 76]], fin = (x, y) => disc(x, y - 16, 15);
      const D = [TAJ, CAB, BUM, TY, TYR, ...FIN.map(q => fin(...q)), 'M150,480 H350 V524 H150 Z'];
      const flower = (x, y, k, a = R, b = W, n = 8) => at(x, y, 0, range(n, i => at(0, 0, i * 360 / n, p('M0,-6 C-11,-14 -10,-28 0,-34 C10,-28 11,-14 0,-6 Z', a, 5, K) + p('M0,-12 C-5,-17 -5,-24 0,-28 Z', b))) + dot(0, 0, 10, Y, 5, K) + dot(-2, -2, 4, YL), k);
      const leaf = (x, y, r, k = 1, c = GR) => at(x, y, r, p('M0,0 C-15,-14 -13,-38 0,-54 C13,-38 15,-14 0,0 Z', c, 5, K) + ln('M0,-8 V-42', YL, 3.5), k);
      const PANEL = 'M106,240 L64,116 C76,106 100,104 118,78 C130,58 148,66 158,72 C178,56 200,56 216,64 C222,32 236,14 250,4 C264,14 278,32 284,64 C300,56 322,56 342,72 C352,66 370,58 382,78 C400,104 424,106 436,116 L394,240 C306,220 194,220 106,240 Z';
      const txt = o => `<text x="250" y="178" text-anchor="middle" font-family="'Segoe UI','Tahoma','DejaVu Sans'" font-weight="700" font-size="94" ${o}>کراچی</text>`;
      const hl = x => dot(x, 384, 35, Y, 9, K) + dot(x, 384, 24, W, 6, K) + p(`M${x - 17},390 C${x - 17},362 ${x + 6},360 ${x + 12},368 C${x - 2},370 ${x - 10},378 ${x - 8},396 Z`, BH) + ln(`M${x - 16},394 H${x + 16}`, WD, 4);
      const wind = 'M118,268 C200,250 300,250 382,268 L388,334 C300,322 200,322 112,334 Z';
      return box(3, -93, 494, 677) + edge(D, K, W)
        + [TY, TYR].map((d, i) => form('kk87y' + i, d, '#2B3338', range(5, j => ln(`M${i ? 350 : 82},${506 + j * 11} h68`, K, 5)), K)).join('')
        + form('kk87b', CAB, B, p('M70,240 H100 V470 H70 Z', BL) + p('M396,240 H430 V470 H396 Z', BD), K)
        // windshield with its fringe
        + form('kk87w', wind, '#123A4C', p('M130,250 L210,250 L150,340 H100 Z M300,250 H336 L290,340 H254 Z', '#3F7D96') + range(13, i => p(`M${108 + i * 22},250 h22 v20 l-11,16 l-11,-16 Z`, i % 2 ? Y : R, 5, K)), K)
        + ln('M250,254 V326', K, 15) + ln('M250,258 V324', Y, 6)
        // hood
        + form('kk87h', 'M160,338 C216,330 284,330 340,338 L346,440 H154 Z', Y, p('M150,330 H180 V440 H150 Z', YL) + p('M322,330 H350 V440 H322 Z', YD), K, 8)
        + form('kk87g', 'M178,354 C226,348 274,348 322,354 L326,424 H174 Z', BD, range(5, i => ln(`M170,${364 + i * 14} H330`, WD, 6)), K, 7) + flower(250, 388, .98, R, RL)
        + [118, 382].map(hl).join('')
        + form('kk87u', BUM, B, p('M40,432 H460 V446 H40 Z', BL) + p('M40,482 H460 V500 H40 Z', BD) + range(15, i => p(`M${60 + i * 27},452 l13,12 l-13,12 l-13,-12 Z`, i % 3 === 0 ? R : i % 3 === 1 ? Y : W, 4, K)), K)
        // chains and leaf pendants under the bumper
        + range(7, i => { const x = 172 + i * 26; return ln(`M${x},498 V508`, K, 9) + ln(`M${x},497 V508`, Y, 4) + p(`M${x},506 C${x - 13},516 ${x - 9},530 ${x},536 C${x + 9},530 ${x + 13},516 ${x},506 Z`, i % 2 ? Y : R, 5, K); })
        // the crown
        + form('kk87t', TAJ, Y, p('M86,270 L36,120 C24,96 34,78 56,76 L70,84 C56,96 56,108 62,122 L112,262 Z', YL) + p('M414,270 L464,120 C476,96 466,78 444,76 L430,84 C444,96 444,108 438,122 L388,262 Z', YD) + ln('M152,40 C164,26 186,24 200,34 C208,4 226,-16 250,-24', YL, 7), K)
        + form('kk87p', PANEL, B, p(PANEL, B) + p('M60,100 H150 C120,150 130,210 150,240 H100 Z', BL) + p('M350,60 H440 V240 H376 C392,190 390,120 350,60 Z', BD), K, 8)
        + leaf(214, 70, -64, .62) + leaf(286, 70, 64, .62) + flower(250, 60, .98, R, RL)
        + [[-1], [1]].map(([s]) => leaf(250 + s * 140, 112, s * 150, .6) + leaf(250 + s * 112, 92, s * -78, .5) + flower(250 + s * 138, 100, .68, W, BH)).join('')
        + txt(`fill="${K}" stroke="${K}" stroke-width="20" stroke-linejoin="round"`) + txt(`fill="${YL}"`)
        // reflector beads along the foot of the crown
        + ln('M92,246 C196,222 304,222 408,246', K, 30) + ln('M94,246 C196,222 304,222 406,246', R, 18) + range(15, i => { const u = i / 14, x = 100 + 300 * u; return dot(x, 245.5 - 17.5 * 4 * u * (1 - u), 6, i % 2 ? W : YL, 3, K); })
        + FIN.map(([x, y]) => p(fin(x, y), R, 8, K) + dot(x - 4, y - 21, 4.5, '#FFB3A8')).join(''); } };

  return out;
};
