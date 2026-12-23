// 2005: Vienna (a W laid in the tiles of the cathedral roof, on a football crest cut like its gable), Little Rock (a timber
// rattlesnake coiled into a mountain, lettered on its coils) and Willemstad (a flamingo in flight along the top of its own
// wordmark). `data-edge` marks what the renderer trims to.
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

  // ---------- Vienna: the letter in the roof ----------
  out['vienna_emperors_2005.png'] = { colors: ['#203468', '#FFE300'],
    about: "The roof of St. Stephen's Cathedral stands out over the middle of Vienna: 111 meters long, pitched so steeply that snow seldom settles on it, and covered in about 230,000 glazed tiles laid in zigzags. A zigzag is a row of Ws, so the 2005 crest of the Waltz lays the club's own W in gold tiles, on a football crest cut to a gable at the top. The old wooden roof burned in April 1945, in the last weeks of the war there, and was rebuilt on more than 600 tons of steel. The real tiles are in ten colors; these keep to the club's navy and gold, with white.",
    svg: () => { const N = '#203468', NL = '#3B58A3', NM = '#2B4585', ND = '#142248', K = '#0B1430', G = '#FFE300', GL = '#FFF38A', GD = '#E0AC00', GX = '#A87600', W = '#FFFFFF', S = '#DCE5F6', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      const S0 = 'M250,-34 L452,172 V356 C452,470 352,548 250,596 C148,548 48,470 48,356 V172 Z';
      const S1 = 'M250,2 L427,182 V356 C427,454 340,522 250,567 C160,522 73,454 73,356 V182 Z';
      const PAN = 'M20,392 Q250,424 480,392 V620 H20 Z';
      const WW = 'M92,186 H156 L183,284 L228,96 H272 L317,284 L344,186 H408 L352,382 H295 L250,216 L205,382 H148 Z';
      // tiles: overlapping rounded ends, in courses, each course laid over the one below
      const tw = 18, th = 17, zz = x => { const u = Math.abs(((x - 250) / 86 % 2 + 2) % 2 - 1); return (1 - u) * 150; };
      const tiles = col => range(30, r => { const y = 430 - r * th; return range(26, i => { const x = 16 + i * tw + (r % 2) * tw / 2; return p(`M${n1(x)},${y - 8} V${y + th * .62} Q${n1(x + tw / 2)},${y + th * 1.35} ${n1(x + tw)},${y + th * .62} V${y - 8} Z`, col(x + tw / 2, y + th / 2, r, i), 1.8, K); }); });
      const field = (x, y) => { const v = ((y - zz(x) + 400) % 84 + 84) % 84; return v < 34 ? N : v < 52 ? NL : v < 70 ? S : N; };
      const gold = (x, y, r, i) => ((i * 7 + r * 5) % 9 === 0 ? GL : (i * 5 + r * 3) % 8 === 0 ? '#F7C800' : G);
      const fin = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, p('M-9,26 L-6,-6 H6 L9,26 Z', G, 6, K) + dot(0, -16, 13, G, 6, K) + ln('M-5,-20 A7,7 0 0 1 2,-24', W, 3.5));
      const sil = (c, w) => p(S0, c, w, c) + [[250, -48, 1.25], [54, 156, 1], [446, 156, 1]].map(([x, y, s]) => dot(x, y - 16 * s, 13 * s, c, w, c) + ln(`M${x},${y} v26`, c, w + 12)).join('');
      return box(18, -110, 464, 736) + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + fin(250, -48, 1.25) + fin(54, 156, 1) + fin(446, 156, 1)
        + p(S0, G, 8, K) + clip('vw0', S0, p('M250,-34 L452,172 V356 C452,470 352,548 250,596 Z', GD, 0, 'none', ' opacity=".75"') + ln('M250,-24 L56,175 V356', GL, 7))
        + p(S1, N, 8, K)
        + clip('vw1', S1, tiles(field)
          + g('translate(5 9)', p(WW, K, 22, K)) + p(WW, K, 17, K) + clip('vw2', WW, tiles(gold) + p('M205,382 L250,216 L295,382 H278 L250,276 L222,382 Z M92,186 L148,382 H163 L107,186 Z M317,284 L344,186 H359 L325,310 Z', GX, 0, 'none', ' opacity=".34"')) + ln('M99,190 H152 M232,100 H268 M348,190 H401', W, 5)
          + p(PAN, ND, 9, K) + ln('M20,402 Q250,434 480,402', G, 5) + p('M250,424 Q366,422 480,404 V620 H250 Z', K, 0, 'none', ' opacity=".35"'))
        + p(S1, 'none', 8, K)
        + def('vwt', 'M90,466 Q250,494 410,466') + onPath('vwt', 62, G, FN, 'WALTZ', 250, halo(K, 10) + ' font-weight="800"')
        + text(250, 527, 33, W, FN, 'WIEN', fit(92)); } };

  // ---------- Little Rock: the mountain has a rattle ----------
  out['little_rock_pinnacles_2005.png'] = { colors: ['#14532D', '#A9D6E5'],
    about: "A snake wound up into a mountain. Pinnacle Mountain, the cone west of the city, has been in every primary mark the club ever wore, and in 2005 it is a timber rattlesnake, coil on coil, with the city and the club's name on the two widest. The timber rattler is one of six venomous snakes among the 39 or so kinds native to Arkansas, and it likes rocky, wooded hills. Real ones wear dark bands bent into chevrons, as this one does in its club's green and ice blue. They den together in deep cracks in the rock and go back to the same ones for generations.",
    svg: () => { const G = '#1E7542', GL = '#39A062', GH = '#7CCB92', GD = '#14532D', GX = '#0C3A1E', K = '#061C0F', B = '#A9D6E5', BL = '#DDF1F7', BD = '#6FAFC6', W = '#FFFFFF', R = '#C8322B', FN = 'Rockwell Extra Bold, Rockwell, DejaVu Serif, serif';
      // coils: [center x, top y, half width, height, sag]
      const C = [[250, 412, 246, 118, 30], [252, 336, 196, 96, 25], [246, 268, 148, 86, 20], [254, 208, 102, 78, 15]];
      const coil = ([x, y, w, h, s]) => `M${x - w},${y + h * .42} C${x - w},${y + h * .08} ${n1(x - w * .8)},${y} ${n1(x - w * .55)},${y} H${n1(x + w * .55)} C${n1(x + w * .8)},${y} ${x + w},${y + h * .08} ${x + w},${n1(y + h * .42)} C${x + w},${n1(y + h * .82)} ${n1(x + w * .74)},${n1(y + h * .86 + s * .3)} ${n1(x + w * .5)},${n1(y + h * .92 + s * .4)} Q${x},${n1(y + h + s)} ${n1(x - w * .5)},${n1(y + h * .92 + s * .4)} C${n1(x - w * .74)},${n1(y + h * .86 + s * .3)} ${x - w},${n1(y + h * .82)} ${x - w},${n1(y + h * .42)} Z`;
      const NK = tube([[226, 282, 80], [198, 220, 78], [192, 156, 72], [232, 108, 68], [272, 96, 72]]);
      const TOP = 'M214,86 C222,54 262,30 312,32 C330,24 346,26 356,36 C392,44 420,60 430,78 C434,90 426,98 414,98 C388,100 362,106 340,120 L296,142 C250,150 210,128 214,86 Z';
      const JAW = 'M262,122 C290,136 318,136 344,146 C366,154 384,162 398,164 C404,174 396,184 380,184 C336,188 286,180 256,150 Z';
      const MOUTH = 'M284,122 L416,96 L392,168 Z';
      const RAT = [[432, 398, 36], [444, 374, 34], [453, 350, 31], [459, 327, 27], [462, 306, 22], [463, 288, 16]];
      const tail = tube([[424, 470, 62], [436, 440, 48], [430, 410, 38]]);
      const sil = (c, w) => C.map(k => p(coil(k), c, w, c)).join('') + p(NK.d, c, w, c) + p(TOP, c, w, c) + p(JAW, c, w, c) + p(MOUTH, c, w, c) + p('M206,150 H270 L330,190 L336,214 H214 Z', c, w, c) + RAT.map(([x, y, r]) => dot(x, y, r * .62, c, w, c)).join('') + p(tail.d, c, w, c);
      // a chevron band across a coil at x, following its curve
      const band = (x, y, w, h, s, q, b) => { const cx = x + w * q, dy = (1 - q * q) * s, sl = q * 16; const f = (e, u) => `M${n1(cx - e - sl)},${n1(y - 8)} L${n1(cx - e * .5 - 15 + sl * .2)},${n1(y + h * .5 + dy * .5)} L${n1(cx - e + sl)},${n1(y + h + dy + 12)} H${n1(cx + e + sl)} L${n1(cx + e * .5 - 5 + sl * .2 + u)},${n1(y + h * .5 + dy * .5)} L${n1(cx + e - sl)},${n1(y - 8)} Z`; return p(f(b, 0), B) + p(f(b - 6, -3), GX); };
      const draw = (k, i, qs, b) => { const [x, y, w, h, s] = k, d = coil(k); return p(d, G, 0) + clip('lr' + i, d,
        p(`M${x - w},${y + h * .62} Q${x},${y + h * 1.0 + s} ${x + w},${y + h * .62} V${y + h * 2} H${x - w} Z`, GD) + p(`M${x - w * .9},${y + h * .26} Q${x},${y + h * .12 + s} ${x + w * .9},${y + h * .26} L${x + w},${y - 10} H${x - w} Z`, GL)
        + qs.map(q => band(x, y, w, h, s, q, b)).join('')
        + ln(`M${n1(x - w * .84)},${n1(y + h * .24)} Q${n1(x - w * .78)},${n1(y + 11)} ${n1(x - w * .55)},${n1(y + 10)} H${n1(x + w * .1)}`, GH, 5, ' opacity=".9"')
        + p(`M${x + w * .72},${y - 10} C${x + w * .9},${y + h * .5} ${x + w * .8},${y + h} ${x + w * .5},${y + h * 1.4} H${x + w + 9} V${y - 10} Z`, K, 0, 'none', ' opacity=".28"')) + p(d, 'none', 10, K); };
      const scales = (x0, y0, nx, ny) => range(ny, r => range(nx, i => ln(`M${x0 + i * 15 + (r % 2) * 7},${y0 + r * 11} q6,8 12,0`, GX, 3, ' opacity=".55"')));
      return box(-26, -2, 552, 588) + sil(K, 42) + sil(W, 29) + sil(K, 14)
        // rattle
        + p(tail.d, GX, 10, K) + RAT.map(([x, y, r], i) => g(`translate(${x} ${y}) rotate(${14 - i * 3})`, p(`M${n1(-r)},8 C${n1(-r * 1.05)},-10 ${n1(-r * .6)},-16 0,-16 C${n1(r * .6)},-16 ${n1(r * 1.05)},-10 ${r},8 C${n1(r * .6)},17 ${n1(-r * .6)},17 ${-r},8 Z`, B, 7, K) + p(`M${n1(r * .2)},-11 C${n1(r * .75)},-10 ${n1(r * .85)},0 ${n1(r * .8)},6 L${n1(r * .3)},10 Z`, BD) + ln(`M${n1(-r * .7)},-1 Q${n1(-r * .5)},-9 ${n1(-r * .15)},-10`, W, 4))).join('')
        // coils, widest first
        + draw(C[0], 0, [-.93, .9], 15) + draw(C[1], 1, [-.86, .86], 14)
        // neck, rising from behind the two top coils
        + p('M206,150 H270 L334,186 L340,222 H214 Z', K)
        + p(NK.d, G) + clip('lrn', NK.d, p(NK.band(-1, -.35), GL) + p(NK.band(.35, 1), GD) + [.2, .46, .7].map(t => { const q = (a, s) => NK.at(a, s).map(n1).join(','), v = (e, c) => p(`M${q(t - e, -1.2)} L${q(t - e + .06, 0)} L${q(t - e, 1.2)} L${q(t + e, 1.2)} L${q(t + e + .06, 0)} L${q(t + e, -1.2)} Z`, c); return v(.075, B) + v(.05, GX); }).join('')) + p(NK.band(-1, 1, 0, 1), 'none', 10, K)
        + draw(C[2], 2, [-.8, -.4, .02, .44, .84], 19) + draw(C[3], 3, [-.62, 0, .62], 18)
        // head
        + p(JAW, GD, 9, K) + ln('M290,164 C326,174 356,176 386,175', G, 6) + p(MOUTH, '#5E1518', 8, K) + ln('M322,144 C362,140 398,130 436,140 M436,140 C450,142 458,136 466,128 M436,140 C450,146 460,150 468,160', K, 14) + ln('M322,144 C362,140 398,130 436,140 M436,140 C450,142 458,136 466,128 M436,140 C450,146 460,150 468,160', R, 7)
        + p('M386,98 C390,120 388,138 378,152 C366,138 360,120 362,102 Z', W, 6, K) + p('M352,150 L346,130 L334,146 Z', W, 5, K)
        + p(TOP, G, 10, K) + clip('lrh', TOP, p('M200,20 H440 V62 C400,58 372,48 340,48 C290,46 246,62 220,96 Z', GL) + p('M210,110 C262,132 316,112 350,98 C380,88 410,88 434,84 V160 H200 Z', B) + p('M226,130 C272,144 320,124 356,110 L340,150 H220 Z', BD) + scales(232, 78, 5, 3)) + p(TOP, 'none', 10, K)
        + p('M300,68 C322,56 350,58 372,72 C362,90 326,96 306,86 Z', '#F2C230', 7, K) + p('M341,63 C348,70 347,82 339,89 C331,82 333,70 341,63 Z', K) + p('M288,60 C316,44 352,46 384,68 L380,76 C352,62 322,60 296,74 Z', GX, 6, K) + ln('M410,72 l7,5', K, 7)
        // lettering on the two widest coils
        + def('lrt', 'M30,488 Q250,532 470,488') + onPath('lrt', 74, W, FN, 'PINNACLES', 392, halo(K, 13) + ' font-weight="800"') + def('lrc', 'M100,398 Q252,426 404,398') + onPath('lrc', 41, B, FN, 'LITTLE ROCK', 266, halo(K, 10) + ' font-weight="800"'); } };

  // ---------- Willemstad: up off the salt pans ----------
  out['willemstad_flamingos_2005.png'] = { colors: ['#EE6C8A', '#0B7A8C', '#FFFFFF'],
    about: "The club's first redesign puts the bird in the air. A flamingo flies stretched out flat, the long neck ahead and the legs trailing far behind, and only then shows the dark flight feathers it keeps folded away on the ground. The birds of the southern Caribbean do cross open water: Bonaire, about 50 kilometers from Curaçao, has its nesting ground, and in some years birds breeding there have flown some 90 kilometers to the coast of Venezuela to feed. The dark teal, turquoise and pink are the colors the club has worn since it joined in 1990.",
    svg: () => { const F = '#EE6C8A', FL = '#F893A8', FH = '#FFC4CE', FD = '#C7436A', FX = '#93264B', T = '#0B7A8C', TL = '#2BA3B0', TH = '#8ADCE0', TD = '#075865', K = '#062B36', KL = '#2A6473', W = '#FFFFFF', FN = 'Cooper Black, DejaVu Serif, serif';
      const NECK = tube([[296, 238, 92], [348, 238, 58], [396, 252, 40], [446, 246, 36], [488, 214, 36], [510, 196, 40]]);
      const BODY = 'M124,276 C156,236 214,204 280,204 C330,204 356,222 360,246 C346,284 276,304 212,298 C176,296 148,290 124,276 Z';
      const HEAD = 'M484,196 C486,168 510,154 534,162 C552,168 564,180 574,194 C584,208 586,226 578,246 C574,256 564,258 560,248 C556,234 548,224 536,220 C510,224 486,220 484,196 Z';
      const BILL = 'M556,176 C576,184 594,206 592,232 C590,250 580,266 568,262 C560,256 564,244 558,234 C552,226 546,222 538,220 C540,204 546,188 556,176 Z';
      const LEG = ['M150,272 C98,280 40,282 -28,270', 'M160,286 C110,300 50,304 -14,298'];
      const FOOT = ['M-22,262 L-68,244 L-58,264 L-76,278 L-24,280 Z', 'M-10,289 L-56,284 L-48,302 L-62,318 L-10,308 Z'];
      const fe = (o, a) => `<g transform="translate(${o[0]} ${o[1]}) rotate(${n1(a)})">`, fd = (r, w) => `M0,${n1(-w * .5)} C${n1(r * .5)},${-w} ${n1(r * .85)},${n1(-w * .9)} ${r},0 C${n1(r * .85)},${n1(w * .8)} ${n1(r * .5)},${n1(w * .9)} 0,${n1(w * .5)} Z`;
      const mk = (o, a0, da, n, r0, dr, w) => Array.from({ length: n }, (_, i) => [o, a0 + i * da, r0 + dr(i), w]);
      const rows = (L, c, hi, mid) => L.map(([o, a, r, w]) => fe(o, a) + p(fd(r, w), c, 7, K) + ln(`M${n1(r * .55)},${n1(-w * .28)} L${n1(r * .88)},${n1(-w * .1)}`, hi, 5) + (mid ? ln(`M${n1(r * .4)},${n1(w * .42)} C${n1(r * .6)},${n1(w * .55)} ${n1(r * .8)},${n1(w * .45)} ${n1(r * .9)},${n1(w * .2)}`, mid, 5) : '') + '</g>').join('');
      const O = [262, 246], Q = [300, 236];
      // near wing swept up and back, far wing up and ahead behind the neck
      const A1 = mk(O, -172, 10, 9, 208, i => i * 9 - (i > 7 ? 10 : 0), 19), A2 = mk(O, -168, 12, 8, 150, i => i * 6, 19), A3 = mk(O, -164, 15, 6, 98, i => i * 4, 18);
      const B1 = mk(Q, -78, 9.5, 6, 262, i => -i * 15, 18), B2 = mk(Q, -76, 11, 5, 190, i => -i * 10, 18);
      const LEAD = 'M240,258 C226,214 236,146 258,92 C284,140 306,212 294,254 C284,276 250,278 240,258 Z';
      const fsil = (L, c, w) => L.map(([o, a, r, u]) => fe(o, a) + p(fd(r, u), c, w, c) + '</g>').join('');
      const WP = 'M-60,412 Q252,376 564,412', tx = (id, fill, ex) => onPath(id, 122, fill, FN, 'Flamingos', 584, ex);
      const PL = 'M124,404 H380 L364,468 H140 Z';
      const sil = (c, w) => p(NECK.d, c, w, c) + [BODY, HEAD, BILL, ...FOOT, PL].map(d => p(d, c, w, c)).join('') + LEG.map(d => ln(d, c, w + 12)).join('') + fsil(A1, c, w) + fsil(B1, c, w) + tx('wfp', c, ` stroke="${c}" stroke-width="${w + 14}" stroke-linejoin="round"`);
      return def('wfp', WP) + def('wfs', 'M-56,419 Q256,383 568,419') + box(-98, -66, 706, 560) + sil(K, 42) + sil(W, 28) + sil(K, 12)
        // far wing
        + rows(B1.slice().reverse(), K, KL) + rows(B2.slice().reverse(), FD, F, FX)
        // legs
        + LEG.map((d, i) => ln(d, K, 23) + p(FOOT[i], FD, 7, K) + ln(d, i ? F : FD, 10)).join('')
        // neck and body
        + p(BODY, F, 9, K) + p(NECK.d, F, 9, K) + clip('wfn', NECK.d, p(NECK.band(-1, -.4), FL) + p(NECK.band(.35, 1), FD))
        + clip('wfb', BODY, p(BODY, F) + p('M110,280 C200,276 300,280 372,238 V320 H110 Z', FD) + p('M270,200 H362 V236 C330,250 290,240 270,200 Z', F) + range(6, i => ln(`M${160 + i * 26},${278 - Math.abs(i - 3) * 1} q12,17 24,0`, FX, 5)))
        + p('M124,276 C146,260 168,256 186,258 C178,272 152,282 124,276 Z', FL, 6, K)
        // head
        + p(HEAD, F, 8, K) + p('M494,186 C500,170 520,164 536,170 C520,172 506,178 494,186 Z', FH) + p(BILL, W, 7, K) + p('M590,216 C594,238 582,266 568,262 C560,256 564,246 560,238 C572,236 584,228 590,216 Z', K) + dot(530, 190, 10, W, 5, K) + dot(532, 190, 4.4, K)
        // near wing
        + rows(A1, K, KL) + rows(A2, F, FL, FD) + rows(A3, FL, FH, F) + p(LEAD, FL, 8, K) + clip('wfl', LEAD, p('M258,92 C284,140 306,212 294,254 C284,276 262,274 262,262 C276,220 268,140 258,92 Z', FH) + [[244, 232], [264, 232], [242, 206], [262, 206], [246, 180], [262, 180], [250, 156], [254, 134]].map(([x, y]) => ln(`M${x - 6},${y} q10,-13 20,0`, FD, 4.5)).join(''))
        // the name
        + p(PL, TD, 7, K) + tx('wfs', K, halo(K, 26)) + tx('wfp', K, halo(K, 24)) + tx('wfp', TL, halo(W, 11)) + `<linearGradient id="wfg" x1="0" y1="300" x2="0" y2="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${TL}"/><stop offset=".52" stop-color="${TL}"/><stop offset=".53" stop-color="${T}"/><stop offset="1" stop-color="${T}"/></linearGradient>` + tx('wfp', 'url(#wfg)', '')
        + text(252, 457, 30, W, 'Rockwell, DejaVu Serif, serif', 'WILLEMSTAD', fit(202) + ' font-weight="800"'); } };
  return out;
};
