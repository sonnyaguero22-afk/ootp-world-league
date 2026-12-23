// 2006: Wellington (a yacht running before the wind, its spinnaker lettered), Hiroshima (a carp climbing, its tail a maple
// leaf) and Hagåtña (a coconut crab's great claw as the C of both its words). `data-edge` marks what the renderer trims to.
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
  // ---------- Wellington: the wind in the name ----------
  out['wellington_gales_2006.png'] = { colors: ['#1E3A5F', '#9FB4C7'],
    about: "The 2006 mark puts the wind to work. A yacht runs before it, the mainsail let right out and the spinnaker full, with the club's name bellying in the cloth and the city's along the hull. Wellington counts gusts of more than 60 kilometers an hour on 173 days in an average year, because the westerlies are squeezed through Cook Strait, the only big gap in the mountains that run the length of the two main islands. People have raced here from the start: the yacht club, founded in 1883, traces itself to a regatta committee of 1840. The navy and the pale blue-grey are the ones the club has always worn.",
    svg: () => { const N = '#1E3A5F', NL = '#345C8E', NH = '#5F8ABB', ND = '#12263F', K = '#081626', I = '#9FB4C7', IL = '#CBDAE6', ID = '#6F889F', W = '#FFFFFF', S = '#E3ECF3', FN = 'Arial Black, DejaVu Sans, sans-serif';
      const SP = 'M176,0 C400,-14 560,190 482,404 Q330,322 118,392 C92,280 118,110 176,0 Z';
      const MAIN = 'M146,-30 C122,100 66,260 -14,392 Q60,418 146,408 Z';
      const HULL = 'M-2,418 C60,436 380,430 526,398 C518,448 492,488 456,520 H70 C34,494 8,460 -2,418 Z';
      const FOAM = 'M-36,528 C-38,508 -12,498 8,508 C20,492 48,492 62,506 C82,494 112,496 126,508 C148,496 180,496 196,508 C220,494 252,494 268,508 C292,494 326,494 342,506 C356,486 384,476 410,484 C414,456 440,440 468,446 C480,432 512,434 522,452 C514,460 520,470 534,470 C556,470 572,484 570,504 C582,508 584,524 574,532 C530,552 440,560 270,560 C110,560 0,552 -36,528 Z';
      const mix = (a, b, t) => a + (b - a) * t, CP = t => [[mix(118, 400, t), mix(110, -14, t)], [mix(92, 560, t), mix(280, 190, t)], [mix(mix(118, 330, t), mix(330, 482, t), t), mix(mix(392, 322, t), mix(322, 404, t), t)]].map(q => q.map(n1).join(','));
      const edge = t => 'M176,0 C' + CP(t).join(' '), gore = (a, b, c) => { const A = CP(a), Z = CP(b); return p(edge(a) + ' L' + Z[2] + ' C' + Z[1] + ' ' + Z[0] + ' 176,0 Z', c); };
      const across = u => Array.from({ length: 21 }, (_, i) => { const P = [[176, 0], ...CP(i / 20).map(q => q.split(',').map(Number))], v = 1 - u; return [0, 1].map(k => n1(v * v * v * P[0][k] + 3 * v * v * u * P[1][k] + 3 * v * u * u * P[2][k] + u * u * u * P[3][k])).join(','); });
      const L = [['G', 164, 293, 80, 1.02, -6], ['A', 238, 286, 90, 1.3, -4], ['L', 312, 284, 74, 1.46, -1], ['E', 384, 283, 80, 1.46, 1], ['S', 460, 289, 84, 1.24, 5]];
      const word = (fill, ex = '') => L.map(([c, x, y, w, sy, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(1 ${sy})">${text(0, 0, 104, fill, FN, c, fit(w) + ex)}</g>`).join('');
      const FL = 'M148,-60 L222,-52 L202,-40 L224,-26 L148,-32 Z', tilt = s => g('rotate(-4 250 460)', s);
      const sil = (c, w) => tilt([SP, MAIN, HULL, FL].map(d => p(d, c, w, c)).join('') + ln('M148,-60 V420', c, w + 8)) + p(FOAM, c, w, c);
      return box(-52, -94, 636, 668) + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + tilt(p(FL, I, 6, K)
        + p(MAIN, I, 9, K) + clip('wgm', MAIN, p('M146,-30 C130,100 100,260 60,420 H160 V-30 Z', ID, 0, 'none', ' opacity=".55"') + range(5, i => ln(`M-20,${100 + i * 68} Q80,${112 + i * 68} 150,${70 + i * 68}`, ID, 4)))
        + ln('M148,-60 V420', K, 15) + ln('M148,-58 V420', IL, 5)
        + p(HULL, N, 9, K) + clip('wgh', HULL, p('M-10,400 V430 C60,450 380,444 530,410 V380 Z', W) + ln('M-10,434 C60,454 380,448 540,412', K, 7) + p('M-10,494 C200,506 400,498 540,452 V540 H-10 Z', ND)) + p(HULL, 'none', 9, K)
        // spinnaker
        + p(SP, N, 9, K) + clip('wgs', SP, gore(0, .13, W) + gore(.13, .27, I) + gore(.27, .43, N) + gore(.43, .61, NL) + gore(.61, .76, N) + gore(.76, .89, I) + gore(.89, 1, W)
          + p('M176,0 C330,30 500,180 420,420 H560 V-20 Z', K, 0, 'none', ' opacity=".24"') + p('M176,0 C140,110 120,280 150,400 L80,400 V0 Z', W, 0, 'none', ' opacity=".28"')
          + [.13, .27, .43, .61, .76, .89].map(t => ln(edge(t), K, 3.5)).join('') + [.3, .52].map(u => ln('M' + across(u).join(' L'), K, 3)).join('')
          + ln('M204,34 C226,60 240,92 246,130', NH, 7, ' opacity=".8"')
          + ln('M100,404 Q330,328 500,414', K, 34) + ln('M100,404 Q330,328 500,414', I, 24))
        + p(SP, 'none', 9, K)
        + g('translate(5 8)', word(K, halo(K, 24))) + word(K, halo(K, 22)) + word(W, '') + clip('wgw', 'M80,252 Q310,226 540,248 V340 H80 Z', word(IL))
        + text(238, 482, 42, W, FN, 'WELLINGTON', fit(356) + halo(K, 9)))
        // sea
        + p(FOAM, W, 9, K) + clip('wgf', FOAM, p('M-20,528 C40,508 80,536 130,522 C190,506 220,536 280,522 C340,506 380,534 440,510 C480,498 540,516 600,500 V570 H-40 L-40,526 Z', I) + p('M-20,544 C60,528 110,548 180,538 C250,528 300,550 370,536 C440,522 520,536 600,518 V570 H-40 Z', NL)) + ln('M400,500 C410,490 424,490 432,498 M462,462 C468,476 484,484 500,482 M524,494 q14,-4 22,6 M84,512 q12,-8 24,2 M220,512 q12,-8 24,2', ID, 5); } };

  // ---------- Hiroshima: up the falls ----------
  out['hiroshima_carp_2006.png'] = { colors: ['#C8102E', '#1A1A1A', '#FFFFFF'],
    about: "The carp is out of its ring and climbing. In the old Chinese story that Japan took up, a carp that gets to the top of the falls at the Dragon Gate becomes a dragon. This one belongs to Hiroshima by its tail, which opens into a maple leaf: the momiji is the tree of Hiroshima Prefecture. A carp suits the city anyway, since its castle was called Rijō, the castle of the carp. 広島, Hiroshima, stands beside it, and the red, black and white are the club's own.",
    svg: () => { const R = '#C8102E', RL = '#E8465A', RH = '#FF9AA2', RD = '#8F0B20', RX = '#560612', K = '#1A1A1A', G = '#4A4A4C', W = '#FFFFFF', S = '#E4E0DC', FN = 'Arial Black, DejaVu Sans, sans-serif', JP = 'Yu Gothic, Meiryo, sans-serif';
      const B = tube([[132, 420, 52], [186, 392, 78], [238, 338, 118], [262, 268, 142], [290, 196, 144], [340, 134, 128], [380, 104, 110]]);
      const HEAD = 'M314,92 C330,54 376,34 418,36 C444,36 462,44 470,56 C478,64 474,76 462,80 C468,92 462,104 450,108 C440,150 408,178 370,184 C344,170 318,132 314,92 Z';
      const DOR = 'M238,232 C204,210 188,176 196,132 C214,120 232,116 246,96 C262,98 270,84 284,74 C300,84 316,82 332,74 L340,110 C300,140 268,184 252,262 Z';
      const PEC = 'M330,212 C366,206 404,220 432,254 C414,256 408,264 404,276 C390,270 380,274 374,288 C360,278 350,280 340,290 C324,268 318,238 330,212 Z';
      const VEN = 'M286,322 C312,320 338,336 352,364 C338,362 330,368 326,378 C314,370 304,372 298,382 C280,366 272,346 286,322 Z';
      // maple leaf, seven lobes, stem at the origin and pointing along +x
      const lobe = (a, r, w) => { const c = Math.cos(a), s = Math.sin(a), at = (u, v) => [u * c - v * s, u * s + v * c].map(n1).join(','); return { d: `M${at(0, -w * .35)} L${at(r * .4, -w)} L${at(r * .46, -w * .8)} L${at(r * .62, -w * .82)} L${at(r * .66, -w * .6)} L${at(r, 0)} L${at(r * .66, w * .6)} L${at(r * .62, w * .82)} L${at(r * .46, w * .8)} L${at(r * .4, w)} L${at(0, w * .35)} Z`, half: `M${at(0, 0)} L${at(r, 0)} L${at(r * .66, w * .6)} L${at(r * .62, w * .82)} L${at(r * .46, w * .8)} L${at(r * .4, w)} L${at(0, w * .35)} Z`, v: `M${at(0, 0)} L${at(r * .86, 0)}` }; };
      const LV = [[0, 150, 27], [.66, 138, 25], [-.66, 138, 25], [1.32, 108, 21], [-1.32, 108, 21], [2.0, 66, 14], [-2.0, 66, 14]].map(l => lobe(...l));
      const leaf = s => g('translate(132 420) rotate(158)', s), all = (c, w, st) => LV.map(l => p(l.d, c, w, st)).join('');
      const kan = (fill, ex = '') => text(92, 142, 128, fill, JP, '広', ' font-weight="700"' + ex) + text(92, 272, 128, fill, JP, '島', ' font-weight="700"' + ex);
      const wd = (fill, ex = '') => `<g transform="translate(392 470) skewX(-10)">${text(0, 0, 118, fill, FN, 'CARP', fit(290) + ex)}</g>`;
      const sil = (c, w) => p(B.d, c, w, c) + p('M444,56 C456,42 484,38 504,50 C510,56 506,64 498,66 L492,86 C500,90 498,100 490,104 C474,112 452,110 438,102 Z', c, w, c) + [HEAD, DOR, PEC, VEN].map(d => p(d, c, w, c)).join('') + leaf(all(c, w, c)) + kan(c, ` stroke="${c}" stroke-width="${w + 4}" stroke-linejoin="round"`) + wd(c, ` stroke="${c}" stroke-width="${w + 18}" stroke-linejoin="round"`) + ln('M470,112 C490,120 500,138 496,158 M444,120 C462,132 468,150 460,170', c, w + 8);
      const scale = (t, s, m) => { const a = B.at(t + .034, s), e = B.at(t - .016, s - m), f = B.at(t - .016, s + m), k = B.at(t + .036, s - m * .9), l = B.at(t + .036, s + m * .9); return `M${e.map(n1)} C${k.map(n1)} ${l.map(n1)} ${f.map(n1)}`; };
      const rays = (o, P) => P.map(q => ln(`M${o} L${q}`, RX, 4)).join('');
      return box(-24, 0, 596, 560) + sil(K, 42) + sil(W, 28) + sil(K, 10) + kan(W, halo(W, 19)) + p('M60,140 H124 V170 H60 Z', W)
        // tail
        + leaf(all(K, 16, K) + all(R, 0, 'none') + LV.map(l => p(l.half, RD)).join('') + LV.map(l => ln(l.v, RH, 4)).join(''))
        // fins behind
        + p(DOR, R, 9, K) + clip('hcd', DOR, p('M196,240 C200,190 240,140 340,96 V280 H196 Z', RD) + rays('300,220', ['200,140', '222,122', '246,100', '264,92', '284,78', '308,82', '330,76']))
        + p(VEN, R, 8, K) + clip('hcv', VEN, rays('280,320', ['346,362', '326,374', '300,378']))
        // body
        + p(B.d, R, 9, K) + clip('hcb', B.d, p(B.band(-1, -.45), RD) + p(B.band(.42, 1), W) + p(B.band(.72, 1), S)
          + range(17, i => { const t = .02 + i * .054; return (i % 2 ? [-.84, -.5, -.17, .17, .5] : [-1, -.67, -.33, 0, .33]).map(s => ln(scale(t, s, .17), RX, 4)).join(''); })
          + range(15, i => { const t = .1 + i * .054; return ln(scale(t + .004, i % 2 ? -.17 : 0, .09), RL, 4); })) + p(B.d, 'none', 9, K)
        // head
        + p(HEAD, R, 9, K) + clip('hch', HEAD, p('M330,178 C370,170 420,130 446,96 L480,110 V210 H330 Z', W) + p('M306,96 C330,40 380,24 440,30 L420,44 C376,44 340,64 326,110 Z', RL) + ln('M352,66 C340,100 350,150 384,182', K, 7) + ln('M364,84 C358,108 366,140 392,162', RX, 5))
        + p(HEAD, 'none', 9, K) + p('M444,56 C456,42 484,38 504,50 C510,56 506,64 498,66 C484,66 474,70 468,78 C474,84 484,86 492,86 C500,90 498,100 490,104 C474,112 452,110 438,102 Z', R, 8, K) + p('M448,76 C460,62 482,56 501,60 C488,66 480,72 476,79 C480,84 486,88 493,92 C476,96 458,90 448,76 Z', K) + p('M434,54 L450,48 L456,66 L444,80 L450,96 L444,108 L430,98 Z', R) + p('M424,100 C436,94 456,98 482,99 C468,106 450,106 436,106 Z', W) + ln('M456,52 C468,45 484,44 495,50', RH, 5) + ln('M440,52 q5,-4 9,-4', RX, 5)
        + dot(404, 78, 17, W, 7, K) + dot(409, 78, 9, K) + dot(413, 74, 3.2, W) + p('M378,64 C392,50 414,52 432,68 L430,74 C414,66 398,64 382,72 Z', K)
        + ln('M470,112 C490,120 500,138 496,158 M444,120 C462,132 468,150 460,170', K, 13) + ln('M470,112 C490,120 500,138 496,158 M444,120 C462,132 468,150 460,170', R, 5)
        // near fin
        + p(PEC, R, 9, K) + clip('hcp', PEC, p('M320,250 C350,240 390,260 420,300 H310 Z', RD) + rays('326,214', ['426,256', '404,270', '374,282', '342,286'])) + ln('M340,218 C366,216 392,226 408,240', RH, 5)
        // lettering
        + kan(K, halo(K, 3)) + g('translate(5 7)', wd(K, halo(K, 20))) + wd(K, halo(K, 20)) + wd(R) + clip('hcw', 'M200,360 H560 V424 H200 Z', wd(RL)); } };

  // ---------- Hagåtña: one claw for two Cs ----------
  out['hagatna_coconut_crabs_2006.png'] = { colors: ['#E8622A', '#34307E', '#FFFFFF'],
    about: "One claw, two Cs. A coconut crab's great claw closes on the name and does for the first letter of both words, Coconut and Crabs, with the city's CHamoru name along the arm. The left one is the bigger of the two. In a study published in 2016, wild crabs on Okinawa squeezed with up to 1,765 newtons, and the researchers worked out about 3,300 for one of the heaviest, more than any other crustacean measured. The crab is the ayuyu in CHamoru.",
    svg: () => { const O = '#E8622A', OL = '#F78A4E', OH = '#FFC39A', OD = '#B53F12', OX = '#7A2708', V = '#34307E', VL = '#5A55B5', VH = '#8F8BDD', VD = '#221F57', K = '#121036', W = '#FFFFFF', S = '#FBE3C8', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const dn = d => d.replace(/,(-?[\d.]+)/g, (_, y) => ',' + (+y + 42));
      const UP = 'M44,148 C26,60 90,-30 210,-40 C300,-46 390,-24 444,40 C456,58 448,78 430,72 C410,48 356,32 300,34 C236,38 190,54 170,96 C158,124 164,170 178,206 Z';
      const LO = 'M178,184 C162,230 160,300 186,334 C214,360 300,364 360,352 C400,344 430,332 456,326 C474,324 480,340 468,356 C424,410 320,440 224,434 C110,424 26,340 26,240 C24,196 28,164 44,134 Z';
      const CAR = dn('M64,338 C36,350 20,384 32,418 C42,446 74,462 108,456 C142,448 156,420 150,386 Z');
      const ARM = 'M112,436 C230,446 380,440 452,400 C490,372 540,344 572,352 C604,362 606,404 586,430 C552,478 470,506 360,512 C270,516 180,512 120,500 C96,492 92,450 112,436 Z';
      const wd = (fill, ex = '') => text(388, 174, 118, fill, FN, 'OCONUT', fit(400) + ex) + text(390, 312, 166, fill, FN, 'RABS', fit(398) + ex);
      const sil = (c, w) => [UP, LO, CAR, ARM].map(d => p(d, c, w, c)).join('') + wd(c, ` stroke="${c}" stroke-width="${w + 16}" stroke-linejoin="round"`);
      return def('hgt', 'M136,491 C280,503 424,494 566,418') + box(-6, -70, 638, 612) + sil(K, 42) + sil(W, 28) + sil(K, 12) + p('M180,20 H410 L540,90 V330 L440,430 H180 Z', K)
        // arm and wrist
        + p(ARM, V, 9, K) + clip('hga', ARM, p('M90,484 C240,500 440,504 610,370 V560 H90 Z', VD) + ln('M500,380 C530,362 556,358 574,366', VL, 9))
        + p(CAR, V, 9, K) + clip('hgc', CAR, g('translate(0 42)', p('M20,420 C60,452 120,446 160,400 V470 H20 Z', VD) + ln('M44,404 C42,380 54,362 74,354', VL, 9))) + [[82, 434, 6], [104, 450, 5], [78, 458, 5]].map(([x, y, r]) => dot(x, y, r, VH, 3, VD)).join('')
        // claw
        + [[204, 62], [236, 48], [268, 41], [300, 37], [332, 37], [364, 41], [394, 48]].map(([x, y]) => dot(x, y, 15, S, 6, K)).join('') + [[232, 356], [266, 360], [300, 359], [334, 354], [368, 347], [402, 338]].map(([x, y]) => dot(x, y, 15, S, 6, K)).join('')
        + p(LO, O, 10, K) + clip('hgl', LO, p('M20,250 C50,360 170,412 280,398 C370,388 430,360 470,330 V450 H20 Z', OD) + p('M20,330 C80,420 200,434 330,414 L300,450 H20 Z', OX, 0, 'none', ' opacity=".5"') + ln('M46,246 C42,216 48,190 62,172', OH, 10) + p('M402,320 H490 V380 L436,400 C416,384 404,350 402,320 Z', VD) + ln('M420,352 C438,346 450,340 462,338', VL, 6)) + p(LO, 'none', 10, K)
        + p(UP, O, 10, K) + clip('hgu', UP, p('M178,210 C140,150 142,80 190,44 C250,8 340,10 440,60 V100 H200 V210 Z', OD) + ln('M58,96 C70,36 112,0 172,-14', OH, 11) + ln('M196,-19 q14,-3 28,-3', OH, 10) + p('M372,-50 C362,-20 368,20 392,90 H470 V-20 Z', VD) + ln('M388,2 C402,8 412,16 420,26', VL, 6)) + p(UP, 'none', 10, K)
        + [[96, 82, 7], [122, 48, 6], [116, 112, 5], [160, 24, 6], [204, 6, 6], [246, 0, 5], [90, 130, 5], [286, -10, 6], [326, -8, 5], [72, 252, 7], [100, 306, 6], [88, 212, 5], [128, 346, 7], [172, 376, 6], [122, 256, 5], [224, 386, 6], [274, 384, 5], [322, 376, 5], [124, 208, 6]].map(([x, y, q]) => dot(x, y, q, OL, 3, OX)).join('')
        // words
        + g('translate(5 8)', wd(K, halo(K, 20))) + wd(V, halo(V, 17)) + wd(W) + clip('hgw', 'M180,136 H600 V190 H180 Z M180,240 H600 V300 H180 Z', wd(S))
        + `<text font-family="${FN}" font-size="58" fill="${OL}" text-anchor="middle" font-weight="800"${halo(K, 9)}><textPath href="#hgt" startOffset="50%" textLength="376" lengthAdjust="spacingAndGlyphs">HAGÅTÑA</textPath></text>`; } };
  return out;
};
