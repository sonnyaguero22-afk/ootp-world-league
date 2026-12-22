// The 1981 alternate marks (cap insignia and sleeve patches) of New York (Yankees), Dallas, Charlotte, San Francisco and Dublin.
// Same rules as logos/sixties.js: a different idea each, built on the city's own streets and craft, no pinned baseball, no banner.
// `data-edge` marks the outline.
module.exports = ({ SERIF, SANS }) => {
  const out = {};
  const flip = s => `${s}<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const p = (d, fill, w, stroke, extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const f = (d, fill, extra = '') => `<path d="${d}" fill="${fill}"${extra}/>`;
  const ln = (d, c, w, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const el = (x, y, rx, ry, fill, w = 0, stroke = 'none') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const n1 = v => v.toFixed(1);
  const rad = a => a * Math.PI / 180;
  const at = (x, y, a, k, s) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${k})">${s}</g>`;

  // ---------- New York: Liberty's crown ----------
  out['new_york_yankees_alt_1981.png'] = { colors: ['#132448', '#FFFFFF'], about: 'A sleeve patch in the club\'s navy and white. The Yankees have carried the torch of the Statue of Liberty since 1871. This is her crown, with its seven rays and the row of windows that visitors look out of, over the name of the city.',
    svg: () => { const N = '#132448', W = '#FFFFFF', c = [250, 300], q = (r, a) => `${n1(c[0] + r * Math.sin(rad(a)))},${n1(c[1] - r * Math.cos(rad(a)))}`;
      const RAYS = range(7, i => { const a = -69 + i * 23; return `M${q(140, a - 9)} L${q(268, a)} L${q(140, a + 9)} Z `; });
      const BAND = `M${q(172, -90)} A172,172 0 0 1 ${q(172, 90)} L${q(98, 90)} A98,98 0 0 0 ${q(98, -90)} Z`, NAME = 'M20,322 H480 V420 H20 Z';
      const sil = (k, w) => [RAYS, BAND, NAME].map(d => p(d, k, w, k)).join('');
      return box(-22, 10, 544, 434) + sil(N, 40) + sil(W, 26) + sil(N, 10)
        + p(`M${q(156, -84)} A156,156 0 0 1 ${q(156, 84)}`, 'none', 7, W)
        + range(7, i => { const a = -66 + i * 22; return f(`M${q(112, a - 7)} L${q(141, a - 7)} L${q(141, a + 7)} L${q(112, a + 7)} Z`, W); })
        + `<text x="250" y="400" ${SERIF} font-size="76" fill="${W}" text-anchor="middle" textLength="424" lengthAdjust="spacingAndGlyphs">NEW YORK</text>`; } };

  // ---------- Dallas: a D in carved saddle leather ----------
  out['dallas_rangers_alt_1981.png'] = { colors: ['#005933', '#D8C18D'], about: 'A cap letter cut from saddle leather. Before oil and banking, Dallas made saddles: Padgitt Brothers, in business here from the 1870s, had rivals in town such as Schoellkopf and Tennison. The D is carved and stamped the way a saddlemaker decorates a skirt, with flowers and curling leaves on a beaten background, and stitched around the edge. The hole in the middle looks out on the newest thing on the skyline. Reunion Tower opened in 1978, 561 feet tall, with a ball of lights on top.',
    svg: () => { const G = '#005933', Gd = '#003A21', K = '#120E06', T = '#D8C18D', Tl = '#F1E2BA', B = '#9A6A34', Bd = '#5E3B18', Y = '#FFE9A8';
      const D = 'M52,36 H262 C396,36 466,126 466,250 C466,374 396,464 262,464 H52 V366 H92 V134 H52 Z', C = 'M196,130 H258 C334,130 364,182 364,250 C364,318 334,370 258,370 H196 Z';
      const leaf = 'M0,0 C-20,-10 -30,-30 -24,-52 C-16,-46 -12,-40 -10,-34 C-8,-48 -2,-60 8,-66 C10,-56 10,-48 8,-40 C16,-44 22,-44 28,-42 C24,-22 16,-8 0,0 Z';
      const lf = (x, y, a, k) => at(x, y, a, k, p(leaf, T, 6, Bd) + ln('M0,-6 C-2,-20 0,-34 4,-50 M-2,-16 q-10,-6 -13,-18 M2,-18 q8,-4 14,-14', B, 4));
      const fl = (x, y, a, k) => at(x, y, a, k, range(5, i => at(0, 0, i * 72, 1, p('M0,-6 C-20,-12 -24,-34 -10,-40 C-6,-42 -2,-40 0,-36 C2,-40 6,-42 10,-40 C24,-34 20,-12 0,-6 Z', Tl, 6, Bd) + ln('M0,-14 V-26 M-6,-15 L-9,-24 M6,-15 L9,-24', B, 3.4))) + dot(0, 0, 11, B, 5, Bd) + dot(-3, 0, 2.4, Tl) + dot(4, -3, 2.4, Tl) + dot(2, 5, 2.4, Tl));
      const scroll = d => ln(d, Bd, 17) + ln(d, T, 8);
      const stip = range(30, j => range(30, i => dot(48 + i * 15 + (j % 2) * 7.5, 40 + j * 15, 3, Bd)));
      const carve = f('M30,20 H480 V480 H30 Z', B) + stip
        + scroll('M146,440 C120,380 170,330 144,270 C120,220 168,160 142,70') + scroll('M160,84 C240,60 330,70 380,130 C430,190 434,300 384,366 C334,430 240,440 160,414')
        + lf(150, 356, -70, 0.8) + lf(142, 320, 75, 0.72) + lf(136, 214, -72, 0.74) + lf(150, 180, 70, 0.8)
        + lf(212, 78, 160, 0.62) + lf(290, 76, 20, 0.62) + lf(302, 82, 165, 0.66) + lf(378, 132, 40, 0.8) + lf(386, 150, 200, 0.74) + lf(424, 200, -60, 0.62) + lf(416, 306, 235, 0.62) + lf(392, 352, 130, 0.8) + lf(378, 366, -20, 0.74) + lf(300, 418, 15, 0.66) + lf(290, 424, 160, 0.6) + lf(212, 422, 20, 0.62)
        + fl(144, 268, 0, 1.02) + fl(142, 88, 12, 1.0) + fl(142, 414, 20, 1.0) + fl(414, 250, -18, 1.1) + fl(334, 106, 30, 0.98) + fl(334, 396, 10, 0.98) + fl(236, 84, 5, 0.86) + fl(236, 420, 30, 0.86);
      // the ball: a net of struts with a light at each joint
      const bx = 276, by = 214, R = 46, pts = [];
      [[0, 1, 0], [18, 6, 0], [34, 12, 15]].forEach(([r, n, o]) => { for (let i = 0; i < n; i++) pts.push([bx + r * Math.cos(rad(i * 360 / n + o)), by + r * Math.sin(rad(i * 360 / n + o))]); });
      const net = pts.flatMap((a, i) => pts.slice(i + 1).filter(b => Math.hypot(a[0] - b[0], a[1] - b[1]) < 21).map(b => ln(`M${n1(a[0])},${n1(a[1])} L${n1(b[0])},${n1(b[1])}`, T, 2.4))).join('');
      const tower = p('M262,256 H290 V372 H262 Z', T, 6, K) + ln('M271,262 V372 M281,262 V372', B, 4) + p('M240,250 H312 L300,268 H252 Z', T, 6, K) + dot(bx, by, R, Gd, 7, K) + net + pts.map(([x, y]) => dot(n1(x), n1(y), 4.6, Y)).join('') + ln(`M${bx},168 V146`, T, 5);
      const sky = p('M190,372 V318 H212 V300 H232 V332 H246 V372 Z', Gd, 5, K) + p('M306,372 V310 H322 V290 H338 V330 H370 V372 Z', Gd, 5, K) + [[202, 330], [202, 348], [222, 314], [222, 340], [316, 326], [330, 306], [330, 340], [316, 350]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 4}" width="6" height="8" fill="${Y}"/>`).join('');
      const rays = range(12, i => i % 2 ? '' : f(`M${bx},${by} L${n1(bx + 200 * Math.cos(rad(i * 30)))},${n1(by + 200 * Math.sin(rad(i * 30)))} L${n1(bx + 200 * Math.cos(rad(i * 30 + 26)))},${n1(by + 200 * Math.sin(rad(i * 30 + 26)))} Z`, '#1B7A50'));
      return box(20, 4, 478, 492) + p(D, K, 64, K) + p(D, G, 46, G) + p(D, T, 22, T) + p(D, B, 8, K)
        + clip('da81d', D, carve + ln(D, K, 50) + ln(D, T, 42) + ln(D, Bd, 5, ' stroke-dasharray="13 11" transform="translate(250 250) scale(0.945 0.95) translate(-250 -250)"') + ln(C, K, 42) + ln(C, T, 34)) + ln(D, K, 8)
        + ln(C, Bd, 4, ' stroke-dasharray="11 10" transform="translate(280 250) scale(1.09 1.065) translate(-280 -250)"')
        + p(C, G, 9, K) + clip('da81c', C, rays + sky + tower) + ln(C, K, 9);
    } };

  // ---------- Charlotte: the hornets' nest puts its helmet on ----------
  out['charlotte_knights_alt_1981.png'] = { colors: ['#00AFDB', '#C4CDE4'], about: 'The British held Charlotte for about two weeks in the fall of 1780, and the story goes that General Cornwallis called the place a hornets\' nest of rebellion. Nobody has found the paper that proves he said it, but the nest is on the city\'s seal all the same. The sleeve patch hangs one from a branch of dogwood, North Carolina\'s state flower since 1941. Hornets build in gray paper, made of chewed wood, and somebody has given this nest a knight\'s faceplate. It looks awake.',
    svg: () => { const A = '#00AFDB', Ad = '#0079A3', Al = '#8BE0F5', N = '#0B2D5B', K = '#08172E', S = '#C4CDE4', Sl = '#EEF2FA', Sd = '#8E9BBE', W = '#FFFFFF', Y = '#F2B90F', B = '#7A5232', Bl = '#A87B50', G = '#3E8E4E', Gd = '#25602F', P = '#E58FA6';
      const NEST = 'M250,78 C330,78 402,140 408,236 C414,330 356,410 290,470 C270,488 230,488 210,470 C144,410 86,330 92,236 C98,140 170,78 250,78 Z';
      const PLATE = 'M112,192 C160,172 210,166 226,166 V120 C234,112 266,112 274,120 V166 C290,166 340,172 388,192 L392,262 C350,250 300,246 282,246 V414 L250,440 L218,414 V246 C200,246 150,250 108,262 Z';
      const TWIG = 'M58,86 C130,54 200,76 262,62 C330,48 390,46 446,20';
      const LEAF = 'M0,0 C-24,-14 -28,-48 0,-74 C28,-48 24,-14 0,0 Z';
      const LV = [[120, 66, -40, 0.86], [92, 76, -140, 0.72], [330, 50, 150, 0.7], [396, 40, 20, 0.7], [424, 32, 130, 0.76], [184, 66, 25, 0.66], [66, 84, -95, 0.62]];
      const bract = 'M0,0 C-26,-10 -34,-38 -18,-50 C-10,-56 -4,-52 0,-44 C4,-52 10,-56 18,-50 C34,-38 26,-10 0,0 Z';
      const flower = (x, y, a, k) => at(x, y, a, k, range(4, i => at(0, 0, i * 90, 1, p(bract, W, 7, K) + ln('M0,-12 V-34 M-8,-14 L-14,-32 M8,-14 L14,-32', '#C9D3E6', 3.4) + ln('M-4,-46 L0,-41 L4,-46', P, 6))) + dot(0, 0, 11, '#B9CC4A', 5, K) + dot(-3, -2, 2.4, Gd) + dot(4, 1, 2.4, Gd));
      const FLW = [[262, 48, 20, 1.0], [160, 44, 50, 0.74], [364, 36, 5, 0.8]];
      const hornet = (x, y, a, k) => at(x, y, a, k, p('M-6,-12 C-34,-50 -58,-46 -56,-30 C-54,-16 -26,-8 -6,-6 Z', Al, 6, K) + p('M8,-14 C2,-52 -18,-66 -28,-54 C-34,-40 -12,-20 0,-8 Z', Sl, 6, K)
        + p('M-10,-12 C-40,-16 -66,0 -82,26 C-60,28 -26,22 -8,10 Z', Y, 7, K) + ln('M-28,-10 C-22,0 -22,10 -26,17 M-48,-2 C-42,6 -42,16 -46,22', K, 10) + el(4, 0, 20, 17, N, 7, K) + dot(32, 2, 15, Y, 7, K) + el(37, -2, 5, 7, K) + ln('M36,-12 C42,-24 50,-26 58,-24 M28,-14 C30,-28 38,-34 46,-34', K, 5) + ln('M-2,16 L-10,32 M10,16 L10,34', K, 5));
      const H = [[62, 178, -14, 0.82, 1], [424, 330, -10, 0.86, -1], [84, 396, 16, 0.8, 1]];
      const hs = H.map(([x, y, a, k, s]) => s > 0 ? hornet(x, y, a, k) : `<g transform="translate(${2 * x} 0) scale(-1 1)">${hornet(x, y, a, k)}</g>`).join('');
      const sil = (c, w) => p(NEST, c, w, c) + ln(TWIG, c, w + 12) + LV.map(([x, y, a, k]) => at(x, y, a, k, p(LEAF, c, n1(w / k), c))).join('') + FLW.map(([x, y, a, k]) => dot(x, y, 46 * k, c, w, c)).join('') + H.map(([x, y, a, k, s]) => el(x - 8 * s, y - 6, 56 * k, 40 * k, c, w, c)).join('');
      const rows = range(13, j => { const y = 466 - j * 33; return range(9, i => { const x = 60 + i * 50 + (j % 2) * 25, c = [S, Sl, S, Sd][(i * 2 + j * 3) % 4]; return p(`M${x - 30},${y - 40} V${y - 8} C${x - 24},${y + 26} ${x + 24},${y + 26} ${x + 30},${y - 8} V${y - 40} Z`, c, 5, N) + ln(`M${x - 18},${y - 8} C${x - 11},${y + 9} ${x + 11},${y + 9} ${x + 18},${y - 8} M${x - 8},${y - 12} q8,8 16,0`, c === Sd ? S : Sd, 4); }); });
      const rivets = [[134, 204], [134, 240], [366, 204], [366, 240], [250, 136], [232, 264], [268, 264], [232, 396], [268, 396]].map(([x, y]) => dot(x, y, 6, Sl, 4, K)).join('');
      const eyeS = p('M150,205 C180,196 212,194 232,196 V226 C208,224 178,226 150,234 Z', K, 6, K) + p('M172,206 L220,216 C216,224 200,226 190,224 C180,222 174,214 172,206 Z', Y, 3, K) + dot(204, 217, 5, K);
      return box(-12, -44, 520, 552) + sil(K, 46) + sil(A, 32) + sil(K, 12)
        + ln(TWIG, K, 22) + ln(TWIG, B, 12) + ln('M64,82 C130,54 200,72 262,58', Bl, 4)
        + LV.map(([x, y, a, k], i) => at(x, y, a, k, p(LEAF, i % 2 ? Gd : G, 8, K) + ln('M0,-8 V-60 M0,-22 C-6,-28 -10,-36 -10,-44 M0,-22 C6,-28 10,-36 10,-44', i % 2 ? G : '#7CC07F', 4))).join('')
        + p(NEST, S, 9, K) + clip('ch81n', NEST, rows + f('M330,70 C392,170 380,340 250,490 H430 V70 Z', N, ' opacity=".2"')) + ln(NEST, K, 9)
        + p(PLATE, A, 9, K) + clip('ch81p', PLATE, f('M250,100 H400 V450 H250 Z', Ad) + ln('M118,198 C160,180 210,174 232,174 V126', Al, 7) + ln('M226,252 V410', Al, 6)) + ln(PLATE, K, 9) + ln('M250,120 V430', K, 5)
        + flip(eyeS) + range(4, j => flip(`<rect x="229" y="${286 + j * 24}" width="13" height="11" rx="5" fill="${K}"/>`)) + rivets
        + FLW.map(a => flower(...a)).join('') + H.map(([x, y, a, k, s]) => el(x - 8 * s, y - 6, n1(56 * k), n1(40 * k), Sl)).join('') + hs;
    } };

  // ---------- San Francisco: the Pyramid ----------
  out['san_francisco_giants_alt_1981.png'] = { colors: ['#EE712A', '#1D1D1B'], about: 'A sleeve patch in orange and black. The Transamerica Pyramid was finished in 1972, 853 feet high, the tallest building in San Francisco: the giant of the skyline. It stands on a black disc and breaks out of the top, with its two wings at its sides.',
    svg: () => { const O = '#EE712A', K = '#1D1D1B', C = '#FFF6E6', T = 'M250,4 L338,352 H162 Z', WG = 'M164,352 V206 L200,164 V352 Z M336,352 V206 L300,164 V352 Z', cx = 250, cy = 290;
      const sil = (k, w) => dot(cx, cy, 186, k, w, k) + p(T, k, w, k);
      return box(38, -16, 424, 518) + sil(K, 40) + sil(C, 26) + sil(K, 10)
        + `<circle cx="${cx}" cy="${cy}" r="176" fill="none" stroke="${O}" stroke-width="13"/>` + p(T, K, 34, K)
        + f(WG, O) + p(T, K, 12, K) + f('M250,4 L338,352 H254 V4 Z', O) + f('M250,4 L162,352 H254 V4 Z', C) + ln('M222,112 H278', K, 8)
        + p('M58,356 H442 V436 H58 Z', K, 16, K) + p('M58,356 H442 V436 H58 Z', O) + `<text x="250" y="420" ${SERIF} font-size="68" fill="${K}" text-anchor="middle" textLength="340" lengthAdjust="spacingAndGlyphs">GIANTS</text>`; } };

  // ---------- Dublin: a coal hole cover ----------
  out['dublin_shamrocks_alt_1981.png'] = { colors: ['#008249', '#E6E6E6'], about: 'Look down in Georgian Dublin. Outside the old houses, small round iron lids are set into the pavement, each over a hole where the coal went down to the cellar. The foundries cast them in patterns, flowers in the older ones, stars and rings in the later, which gave a foot some grip in the rain, and many put their own names on. The sleeve patch is one in its square of granite, painted the club\'s green and worn bright where people step, with a shamrock for the flower and the city in the foundry\'s place, in English and in Irish.',
    svg: () => { const G = '#008249', Gd = '#00522E', Gl = '#3FB57C', K = '#06291A', S = '#E6E6E6', Sd = '#B4B9B6', Sk = '#8B938F', W = '#FFFFFF', O = '#FF883E';
      const c = 250, xy = (r, a) => [c + r * Math.sin(rad(a)), c - r * Math.cos(rad(a))], pt = (r, a) => xy(r, a).map(n1).join(',');
      const SLAB = 'M34,20 H466 L480,34 V466 L466,480 H34 L20,466 V34 Z';
      const speck = range(150, i => { const x = 24 + (i * 137.5) % 452, y = 24 + (i * 89.3 + (i % 7) * 31) % 452; return Math.hypot(x - c, y - c) < 212 ? '' : dot(n1(x), n1(y), n1(1.8 + i % 3 * 0.9), i % 4 ? Sd : Sk); });
      const LOBE = 'M0,4 C-14,-22 -62,-34 -62,-72 C-62,-100 -24,-112 0,-86 C24,-112 62,-100 62,-72 C62,-34 14,-22 0,4 Z';
      const STEM = 'M243,256 C242,298 246,322 262,347 L282,337 C267,314 259,294 259,256 Z', AN = [0, 118, 242];
      const lobe = a => at(250, 252, a, 0.86, p(LOBE, W, 8, K) + p('M0,-14 C-12,-32 -42,-44 -42,-70 C-42,-86 -18,-90 0,-66 C18,-90 42,-86 42,-70 C42,-44 12,-32 0,-14 Z', G, 5, K) + ln('M0,-22 V-54 M0,-34 L-20,-58 M0,-34 L20,-58', S, 6));
      const petal = i => at(...xy(134, i * 30 + 15), i * 30 + 15, 1, p('M0,17 C-15,6 -15,-10 0,-19 C15,-10 15,6 0,17 Z', S, 6, K) + ln('M0,8 V-7', G, 5));
      const studs = range(12, i => dot(...xy(137, i * 30).map(n1), 8.5, Gl, 5, K));
      const teeth = range(60, i => ln(`M${pt(199, i * 6)} L${pt(205, i * 6)}`, S, 6));
      const ringed = r => `<circle cx="250" cy="250" r="${r}" fill="none" stroke="${K}" stroke-width="12"/><circle cx="250" cy="250" r="${r}" fill="none" stroke="${S}" stroke-width="5"/>`;
      const T = (id, d, s, size, len) => `<defs><path id="${id}" d="${d}"/></defs><text ${SANS} font-size="${size}" fill="${W}" text-anchor="middle"><textPath href="#${id}" startOffset="50%" textLength="${len}" lengthAdjust="spacing">${s}</textPath></text>`;
      return `<path data-edge="" d="${SLAB}" fill="${K}" stroke="${K}" stroke-width="16" stroke-linejoin="round"/>` + p(SLAB, S, 5, W) + clip('du81s', SLAB, speck + ln('M250,14 V60 M250,440 V486 M14,250 H60 M440,250 H486', Sk, 5))
        + [[62, 62], [438, 62], [62, 438], [438, 438]].map(([x, y]) => at(x, y, Math.atan2(y - c, x - c) * 180 / Math.PI + 90, 0.24, AN.map(a => at(0, 0, a, 1, f(LOBE, O))).join('') + p('M-10,0 C-6,40 0,70 20,96 L36,82 C18,56 12,30 12,0 Z', O, 2, O))).join('')
        + dot(c, c + 5, 219, Sk) + dot(c, c, 216, K) + dot(c, c, 208, G) + teeth + `<circle cx="250" cy="250" r="190" fill="none" stroke="${K}" stroke-width="5"/>` + dot(c, c, 187, Gd)
        + T('du81a', `M${pt(162, -85)} A162,162 0 0 1 ${pt(162, 85)}`, 'DUBLIN', 32, 200) + T('du81b', `M${pt(185, -110)} A185,185 0 0 0 ${pt(185, 110)}`, 'BAILE ÁTHA CLIATH', 26, 350)
        + [-78, 78].map(a => at(...xy(173, a), a, 1, p('M0,-12 L10,0 L0,12 L-10,0 Z', Gl, 4, K))).join('')
        + ringed(157) + dot(c, c, 152, G) + range(12, petal) + studs + ringed(110) + dot(c, c, 105, Gd) + range(36, i => ln(`M${pt(20, i * 10)} L${pt(101, i * 10)}`, G, 4))
        // raised iron: a dark side below, a worn bright face on top
        + `<g transform="translate(250 256) scale(0.93) translate(-250 -256)"><g transform="translate(0 5)">${AN.map(a => at(250, 252, a, 0.86, p(LOBE, K, 20, K))).join('')}${p(STEM, K, 14, K)}</g>${p(STEM, S, 7, K)}${AN.map(lobe).join('')}${dot(250, 252, 9, O, 6, K)}</g>`;
    } };

  return out;
};
