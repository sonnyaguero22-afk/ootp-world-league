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

  // ---------- New York: Liberty, as played by a pigeon ----------
  out['new_york_yankees_alt_1981.png'] = { colors: ['#132448', '#FFFFFF'], about: 'The bird that really runs New York has taken the job in the harbor. Pigeons are not from here either: European settlers brought them across the Atlantic in the 1600s, and the ones that got loose never left. This one wears Liberty\'s crown, with its seven rays, and carries her tablet under one wing. The torch the club has used since 1871 must have been too heavy, so the pigeon holds up a soft pretzel, which has been sold on the city\'s streets since at least the 1820s and was probably dropped by somebody.',
    svg: () => { const N = '#132448', K = '#0A142B', M = '#3D5488', L = '#7C92BF', W = '#FFFFFF', V = '#5FA58E', Vd = '#397561', Vl = '#A5D6C3', P = '#C9803A', Pd = '#8A4E1C', Pl = '#EDB36C', O = '#F39A2B', U = '#7A5AA6';
      const BODY = 'M138,206 C134,254 96,288 78,350 C64,406 74,456 92,488 H346 C372,444 372,372 338,318 C312,280 298,256 296,222 Z';
      const HEAD = 'M136,214 C122,150 158,104 214,104 C264,104 294,136 296,176 C297,198 296,214 298,232 C270,258 160,254 136,214 Z';
      const ARM = 'M262,392 C314,392 352,356 366,300 C376,262 372,232 366,206 C360,188 378,178 388,190 C390,170 410,166 416,184 C424,168 444,172 444,190 C458,184 468,198 462,212 C470,280 448,372 400,430 C360,474 300,470 262,452 Z';
      const PRET = 'M412,166 C370,150 342,112 356,78 C368,50 404,50 416,82 C428,50 464,50 476,78 C490,112 460,150 420,166 M416,82 C416,112 392,128 368,142 M416,82 C416,112 440,128 464,142';
      const RAYS = range(7, i => { const a = -96 + i * 23, c = [212, 152], q = (r, b) => `${n1(c[0] + r * Math.sin(rad(b)))},${n1(c[1] - r * Math.cos(rad(b)))}`; return `M${q(70, a - 8)} L${q(146, a)} L${q(70, a + 8)} Z `; });
      const BAND = 'M122,170 C118,112 160,72 214,72 C258,72 290,92 304,124 L284,142 C268,122 246,110 214,110 C174,110 148,136 150,178 Z';
      const TAB = 'M58,332 L206,296 L238,430 L90,466 Z';
      const all = (c, w) => [BODY, HEAD, ARM, BAND, TAB].map(d => p(d, c, w, c)).join('') + p(RAYS, c, w, c) + ln(PRET, c, 28 + w) + p('M292,160 L346,186 L336,204 L292,204 Z', c, w, c) + p('M46,350 C36,400 56,452 100,484 L130,484 Z', c, w, c);
      const sc = (x, y, c) => ln(`M${x - 15},${y - 7} q15,20 30,0`, c, 5);
      const neck = range(4, j => range(8, i => sc(128 + i * 27 + (j % 2) * 13 - j * 2, 234 + j * 19, [V, U, V, L][j])));
      const breast = range(6, j => range(7, i => sc(214 + i * 27 + (j % 2) * 13, 322 + j * 26, L)));
      return box(28, -26, 480, 546) + all(K, 48) + all(W, 32) + all(K, 14)
        + p(BODY, M, 8, K) + clip('ny81b', BODY, f('M60,200 H400 V300 C300,330 180,320 60,300 Z', N) + neck + breast) + ln(BODY, K, 8)
        + p(RAYS, V, 7, K) + range(7, i => { const a = -96 + i * 23; return ln(`M${n1(212 + 84 * Math.sin(rad(a)))},${n1(152 - 84 * Math.cos(rad(a)))} L${n1(212 + 122 * Math.sin(rad(a)))},${n1(152 - 122 * Math.cos(rad(a)))}`, Vl, 4); })
        + p(HEAD, M, 8, K) + clip('ny81h', HEAD, f('M120,210 C160,250 260,250 310,216 V270 H120 Z', N) + f('M144,190 C146,140 180,116 220,118 C186,132 168,156 166,196 Z', L)) + ln(HEAD, K, 8)
        + p('M290,170 C314,166 340,178 350,194 C352,202 344,206 336,204 C322,200 306,200 290,204 Z', '#4A4E5C', 7, K) + p('M290,166 C302,156 318,160 320,172 C312,180 300,182 290,180 Z', W, 6, K) + ln('M294,192 C312,190 330,192 340,198', K, 5)
        + p(BAND, V, 8, K) + range(7, i => { const a = -72 + i * 21.5, x = 213 + 82 * Math.sin(rad(a)), y = 172 - 82 * Math.cos(rad(a)); return at(x, y, a, 1, `<rect x="-7" y="-8" width="14" height="15" rx="3" fill="${K}"/>`); })
        + dot(248, 170, 23, W, 7, K) + dot(250, 171, 15, O) + dot(252, 171, 8, K) + dot(248, 167, 3, W) + p('M222,164 C230,144 262,142 274,162 C256,158 238,158 222,164 Z', N, 6, K)
        + ln(PRET, K, 40) + ln(PRET, Pd, 27) + ln(PRET, P, 22) + ln('M362,82 C370,66 392,64 404,82 M428,82 C440,64 462,66 470,82', Pl, 6)
        + [[358, 104], [368, 128], [390, 151], [474, 104], [464, 126], [442, 151], [402, 116], [430, 116], [384, 64], [448, 64]].map(([x, y], i) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${W}" transform="rotate(${i * 25} ${x} ${y})"/>`).join('')
        + p(ARM, M, 8, K) + clip('ny81a', ARM, f('M440,160 C446,280 420,380 330,470 H480 V160 Z', N) + f('M376,200 C384,270 380,340 330,392 L360,410 C410,360 420,280 412,196 Z', L) + ln('M392,206 C398,240 398,262 394,290 M418,200 C426,240 424,274 418,306 M442,206 C448,240 446,270 440,300', K, 6)) + ln(ARM, K, 8)
        + p(TAB, V, 8, K) + p('M71,340 L198,309 L225,422 L98,453 Z', 'none', 4, Vd)
        + `<g transform="translate(155 366) rotate(-13.7)" ${SERIF} fill="${W}" stroke="${K}" stroke-width="8" stroke-linejoin="round" paint-order="stroke" text-anchor="middle"><text y="-7" font-size="36" textLength="92" lengthAdjust="spacingAndGlyphs">NEW</text><text y="26" font-size="36" textLength="104" lengthAdjust="spacingAndGlyphs">YORK</text></g>`
        + p('M50,346 C32,396 44,446 88,488 H176 C190,480 188,468 172,466 C188,460 184,445 166,446 C174,436 164,426 148,431 C112,436 82,418 73,340 C66,332 56,334 50,346 Z', M, 8, K) + ln('M60,364 C60,410 84,448 124,462 M96,470 C110,476 130,478 146,476', L, 6);
    } };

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

  // ---------- San Francisco: a giant in a Victorian ----------
  out['san_francisco_giants_alt_1981.png'] = { colors: ['#EE712A', '#1D1D1B'], about: 'Many of San Francisco\'s wooden Victorians had gone gray under dull paint by 1963, when an artist named Butch Kardum did his own in loud blues and greens. Some neighbors complained and others copied him, whole streets followed, and in 1978 a book about the houses called them Painted Ladies. This one is in the club\'s orange, black and cream, and the giant has moved in. He gets the bay window, he keeps his shoes by the front door because they will not go anywhere else, and the number over it is the year the club was founded.',
    svg: () => { const O = '#EE712A', Od = '#B84A10', Ol = '#FFA766', K = '#1D1D1B', C = '#FFF1D6', W = '#FFFFFF', F = '#F2BC8E', Fd = '#D18C58', H = '#7A3A14', Hd = '#4F230A', Y = '#FFD36B', S = '#5C5A55';
      const WALL = 'M112,190 H388 V458 H112 Z', ROOF = 'M250,-6 L402,142 V190 H98 V142 Z', BAY = 'M112,214 L142,196 H358 L388,214 V322 L358,340 H142 L112,322 Z', STEP = 'M92,452 H408 V476 H430 V502 H70 V476 H92 Z';
      const SL = 'M124,344 C78,340 34,356 34,388 C34,412 62,424 96,424';
      const FIST = 'M84,392 C96,380 118,382 126,394 C138,398 142,414 136,426 C132,444 110,454 92,448 C76,442 72,406 84,392 Z';
      const FIN = 'M242,-34 H258 L262,4 H238 Z', GAB = 'M250,28 L372,146 V160 H128 V146 Z';
      const sil = (c, w) => p(WALL, c, w, c) + p(ROOF, c, w, c) + p(STEP, c, w, c) + p(FIN, c, w, c) + flip(ln(SL, c, w + 44));
      const boards = range(24, j => ln(`M100,${194 + j * 12} H400`, Od, 3));
      const shingles = range(8, j => range(14, i => ln(`M${84 + i * 24 + (j % 2) * 12},${34 + j * 19} q12,16 24,0`, Od, 4)));
      const brk = x => p(`M${x - 9},190 H${x + 9} V204 C${x + 9},214 ${x - 3},214 ${x - 3},224 H${x - 9} Z`, C, 5, K);
      const wd = (x, w) => `M${x},318 V236 C${x},214 ${x + w},214 ${x + w},236 V318 Z`;
      const win = (x, w, inner, id) => p(wd(x, w), Hd, 13, K) + clip(id, wd(x, w), inner) + ln(wd(x, w), C, 6);
      // the face, seen through three windows: an eye in each side one and the nose out of the middle
      const eye = s => el(s, 266, 25, 23, W, 6, K) + dot(s + (s < 250 ? 7 : -7), 270, 12, H) + dot(s + (s < 250 ? 7 : -7), 270, 7, K) + dot(s + (s < 250 ? 3 : -11), 265, 3.6, W);
      const face = f('M100,200 H400 V330 H100 Z', F) + f('M100,300 H400 V330 H100 Z', Fd);
      const brow = p('M136,250 C140,228 176,222 204,240 C200,252 196,254 190,252 C172,244 152,246 136,250 Z', H, 6, K) + ln('M150,240 L156,232 M166,238 L170,230 M182,240 L188,234', Ol, 3);
      const nose = p('M232,250 C234,240 266,240 268,250 C270,272 288,282 286,300 C284,318 262,322 250,318 C238,322 216,318 214,300 C212,282 230,272 232,250 Z', F, 7, K) + ln('M244,254 C242,268 238,280 230,290', '#FFE0C0', 6) + ln('M232,310 q6,-7 12,-1 M256,309 q6,-6 12,1', K, 5);
      const TACHE = 'M250,322 C236,308 206,312 188,326 C172,338 152,336 142,324 C142,352 172,370 206,364 C228,360 244,350 250,340 C256,350 272,360 294,364 C328,370 358,352 358,324 C348,336 328,338 312,326 C294,312 264,308 250,322 Z';
      const shoe = p('M176,452 C170,426 176,404 196,402 C216,400 240,404 242,424 V474 C242,492 230,498 208,498 C184,498 172,484 172,470 C172,462 174,458 176,452 Z', K, 6, K) + p('M174,466 C172,440 188,428 208,428 C228,428 242,440 242,466 C242,490 230,494 208,494 C184,494 174,484 174,466 Z', S, 6, K) + ln('M184,462 C186,446 196,438 208,438', '#A5A29A', 6) + ln('M196,410 L222,418 M222,410 L196,418', O, 6) + ln('M176,478 C190,488 226,488 240,478', C, 5);
      const sleeve = ln(SL, K, 50) + ln(SL, C, 36) + `<path d="${SL}" fill="none" stroke="${O}" stroke-width="36" stroke-dasharray="11 13"/>` + p(FIST, F, 7, K) + ln('M106,398 C118,400 126,404 130,412 M104,414 C116,414 126,418 130,426 M100,430 C110,430 118,434 122,440', K, 5);
      return box(-10, -60, 520, 588) + sil(K, 46) + sil(C, 30) + sil(K, 12)
        + p(WALL, O, 8, K) + clip('sf81w', WALL, boards) + ln(WALL, K, 8)
        + p(FIN, C, 6, K) + dot(250, -34, 9, O, 6, K) + p(ROOF, C, 8, K) + p(GAB, O, 7, K) + clip('sf81r', GAB, shingles) + ln(GAB, K, 7)
        // the sunburst in the gable
        + p('M186,160 A64,64 0 0 1 314,160 Z', C, 7, K) + range(9, i => { const a = rad(180 + (i + 0.5) * 20); return i % 2 ? '' : f(`M250,160 L${n1(250 + 58 * Math.cos(a - 0.17))},${n1(160 + 58 * Math.sin(a - 0.17))} L${n1(250 + 58 * Math.cos(a + 0.17))},${n1(160 + 58 * Math.sin(a + 0.17))} Z`, O); }) + p('M226,160 A24,24 0 0 1 274,160 Z', Y, 6, K)
        + p('M94,158 H406 V188 H94 Z', C, 7, K) + range(19, i => `<rect x="${n1(104 + i * 15.6)}" y="172" width="8" height="12" fill="${K}"/>`)
        + p(BAY, O, 8, K) + clip('sf81b', BAY, f('M112,196 H142 V340 H112 Z M358,196 H388 V340 H358 Z', Od)) + ln(BAY, K, 8)
        + win(134, 72, face + eye(172), 'sf81l') + win(294, 72, face + eye(328), 'sf81m') + win(222, 56, face, 'sf81c')
        + flip(brow) + p('M106,322 H394 V340 H106 Z', C, 7, K) + nose + p(TACHE, H, 8, K) + flip(ln('M236,332 C218,322 200,326 186,338 M226,346 C206,350 184,350 166,344', '#B0622C', 5)) + flip(brk(122))
        + p('M160,456 V392 C160,376 172,370 184,370 H316 C328,370 340,376 340,392 V456 Z', C, 7, K) + p('M174,456 V398 H326 V456 Z', Hd, 6, K) + `<text x="250" y="392" ${SERIF} font-size="21" fill="${K}" text-anchor="middle" textLength="62" lengthAdjust="spacingAndGlyphs">1871</text>`
        + p(STEP, C, 8, K) + ln('M92,476 H408', K, 6) + flip(shoe) + sleeve + `<g transform="translate(500 0) scale(-1 1)">${sleeve}</g>`;
    } };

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
