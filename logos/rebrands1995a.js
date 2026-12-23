// 1995: Kansas City, Mexico City, Charleston, Mérida and Valencia redrawn, five different ideas: a Hereford bull in a
// crown, an axolotl with a devil's horns over ringed letters, a palmetto standing in the crescent, a mask of cut stones
// and a river dolphin over a compass star. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const ell = (x, y, a, b, r, fill, w = 0, stroke = 'none') => `<ellipse transform="translate(${n1(x)} ${n1(y)}) rotate(${r})" rx="${a}" ry="${b}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const at = (x, y, a, s, inner) => `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})">${inner}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const mirror = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + mirror(s);
  const text = (x, y, size, fill, fam, t, len, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle" textLength="${len}" lengthAdjust="spacingAndGlyphs"${extra}>${t}</text>`;
  // A smooth curve through points of any dimension, sampled; and a limb whose points are [x, y, width].
  const curve = (pts, k = 10) => { const q = [pts[0], ...pts, pts[pts.length - 1]], r = [];
    for (let i = 1; i < q.length - 2; i++) for (let j = 0; j < k; j++) { const t = j / k, [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
      r.push(b.map((_, m) => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3))); }
    return r.concat([pts[pts.length - 1]]); };
  const sides = pts => { const c = curve(pts), L = [], R = [];
    c.forEach(([x, y, w], i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      L.push([x - dy / l * w / 2, y + dx / l * w / 2]); R.push([x + dy / l * w / 2, y - dx / l * w / 2]); });
    return [L, R, c]; };
  const poly = a => 'M' + a.map(q => n1(q[0]) + ',' + n1(q[1])).join(' L');
  const limb = pts => { const [L, R] = sides(pts); return poly(L.concat(R.reverse())) + ' Z'; };

  // ---------- Kansas City: a Hereford bull in the crown ----------
  out['ger_royals_1995.png'] = { colors: ['#00685E', '#FDB515'],
    about: 'In the fall of 1899 the breeders of Hereford cattle put up tents at the Kansas City stockyards and showed 541 head, a national show for one breed. It grew into the American Royal, the livestock show the city still puts on. So in this town a Royal can be a bull. This one has the white face every Hereford wears, a brass ring in his nose and the club\'s crown between his horns.',
    svg: () => { const G = '#00685E', GD = '#00403A', GL = '#1F9A8B', Y = '#FDB515', YD = '#C47C08', YL = '#FFE08A', B = '#A8551C', BD = '#6F330E', BL = '#D17F38', K = '#06231F', W = '#FFFFFF', C = '#FBF3E2', CD = '#DCCBAA', PK = '#E9A98F', PD = '#B86F58', FN = "'Stencil', serif";
      const HORN = 'M176,182 C120,196 60,184 34,142 C14,110 16,66 40,30 C44,74 62,104 98,118 C130,130 160,130 184,138 Z';
      const EAR = 'M164,200 C130,186 80,190 40,216 C52,250 96,270 150,256 Z';
      const HEAD = 'M250,132 C300,132 344,148 356,180 C364,206 356,238 350,262 C344,292 336,316 334,340 C344,372 330,408 300,418 C272,426 228,426 200,418 C170,408 156,372 166,340 C164,316 156,292 150,262 C144,238 136,206 144,180 C156,148 200,132 250,132 Z';
      const CROWN = 'M146,164 L128,52 L184,104 L204,26 L250,94 L296,26 L316,104 L372,52 L354,164 C290,142 210,142 146,164 Z';
      const pearls = [[128, 46, 13], [204, 18, 14], [296, 18, 14], [372, 46, 13]];
      const RING = 'M222,392 C208,426 226,444 250,444 C274,444 292,426 278,392', WIDE = q => `<g transform="translate(-30 0) scale(1.12 1)">${q}</g>`;
      const NAME = (c, w, dy = 0) => text(250, 556 + dy, 126, c, FN, 'ROYALS', 520, w ? halo(c, w) : '');
      const BAR = 'M126,572 H374 L362,612 H138 Z', MUZ = 'M250,336 C290,332 324,344 334,366 C340,396 324,414 298,420 C272,426 228,426 202,420 C176,414 160,396 166,366 C176,344 210,332 250,336 Z';
      const all = (c, w) => both(p(HORN, c, w, c) + p(EAR, c, w, c)) + WIDE(p(HEAD, c, w, c)) + p(CROWN, c, w, c) + pearls.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('') + ln(RING, c, 16 + w) + NAME(c, w + 12) + p(BAR, c, w, c);
      const lock = (x, y, a, s, c) => at(x, y, a, s, p('M-13,-18 C-20,4 -12,24 4,36 C2,24 6,16 14,10 C18,-2 14,-14 8,-20 Z', c, 5, K) + ln('M-5,-10 C-9,4 -5,14 0,20', CD, 4));
      return box(-32, -22, 564, 656) + all(K, 38) + all(Y, 24) + all(K, 9)
        + both(p(HORN, C, 9, K) + clip('kc95h', HORN, p('M180,182 C120,196 60,184 34,142 C14,110 16,66 40,30 C30,100 70,156 184,158 Z', CD) + p('M10,20 H60 V92 C44,84 30,76 10,78 Z', '#5B4632') + ln('M150,146 L144,182 M124,140 L112,182', '#C2AB80', 6)) + ln(HORN, K, 9)
          + p(EAR, B, 9, K) + p('M150,216 C120,206 84,208 60,220 C76,240 110,246 146,240 Z', PK) + p('M150,232 C120,232 90,230 60,220 C76,240 110,246 146,240 Z', PD) + ln('M96,198 C80,202 66,208 56,214', BL, 6))
        + WIDE(p(HEAD, B, 9, K) + clip('kc95f', HEAD, both(p('M130,150 C130,260 150,330 170,420 H120 Z', BD) + ln('M158,196 C156,226 164,262 170,296', BL, 9))
          // the white face
          + p('M250,120 C300,130 326,170 322,206 C318,246 312,290 322,340 L340,430 H160 L178,340 C188,290 182,246 178,206 C174,170 200,130 250,120 Z', C)
          + both(p('M182,206 C184,250 192,290 180,336 L196,344 C212,300 206,262 204,236 Z', CD)) + p('M232,250 C240,292 238,320 226,344 H274 C262,320 260,292 268,250 Z', W))
        + ln(HEAD, K, 9)
        // muzzle, nostrils, ring
        + p(MUZ, PK, 8, K) + clip('kc95m', MUZ, p('M150,392 C200,408 300,408 350,392 V440 H150 Z', PD) + ln('M196,352 C214,346 236,346 250,347', '#F9CDB9', 8))
        + both(p('M176,366 C190,352 216,360 224,380 C214,392 196,386 188,380 C182,378 176,374 176,366 Z', K) + ln('M184,362 C196,354 212,360 219,370', '#F9CDB9', 4)) + ln('M200,406 C230,414 270,414 300,406', K, 6)
        + ln(RING, K, 26) + ln(RING, Y, 14) + ln('M219,404 C216,424 230,437 246,438', YL, 5) + ln('M281,404 C284,420 276,430 264,435', YD, 5)
        // eyes under heavy lids
        + both(p('M168,238 C178,222 206,222 222,246 C210,262 184,262 168,238 Z', Y, 7, K) + dot(201, 243, 9, K) + dot(198, 239, 3.4, W) + p('M150,212 C178,198 214,212 236,254 L222,254 C206,232 184,224 152,228 Z', K, 5, K) + ln('M180,268 C192,274 206,274 216,268', CD, 6)))
        // the crown, then the curls over its rim
        + p(CROWN, Y, 9, K) + clip('kc95c', CROWN, p('M296,26 L316,104 L372,52 L354,164 L300,150 L250,94 Z', YD) + p('M128,52 L184,104 L176,160 L146,164 Z M204,26 L250,94 V150 H214 Z', YL) + p('M296,26 L316,104 L306,140 L276,60 Z M372,52 L354,164 L340,160 L350,72 Z', Y) + p('M130,130 C210,108 290,108 370,130 V176 H130 Z', G) + ln('M130,133 C210,111 290,111 370,133', K, 6) + ln('M150,144 C210,126 290,126 350,144', GL, 5)) + ln(CROWN, K, 9)
        + pearls.map(([x, y, r]) => dot(x, y, r, C, 8, K) + dot(x - 4, y - 4, 4, W)).join('')
        + [[190, 170, 30, 1], [310, 170, -34, 1], [212, 172, 14, 1.15], [290, 172, -20, 1.15], [236, 176, 4, 1.3], [266, 178, -8, 1.3], [250, 172, 0, 1.2]].map(q => lock(...q, C)).join('')
        // the name, stencilled like a stockyard crate
        + p(BAR, G, 9, K) + text(250, 604, 34, W, "'Rockwell', serif", 'KANSAS CITY', 196, ' font-weight="800"')
        + NAME(K, 24, 4) + NAME(GD, 12, 6) + NAME(G, 10) + NAME(Y, 0) + `<clipPath id="kc95n"><rect x="-20" y="456" width="540" height="56"/></clipPath><g clip-path="url(#kc95n)">${NAME(YL, 0)}</g>`; } };

  // ---------- Mexico City: an axolotl with a devil's horns ----------
  out['mexico_city_diablos_rojos_1995.png'] = { colors: ['#9B0101', '#111111'],
    about: 'The axolotl is a salamander that never grows up: it keeps its feathery gills and spends its whole life in the water. In the wild it hangs on in the canals of Xochimilco, on the south side of Mexico City. The Aztecs told of the god Xolotl, who was to be sacrificed to set the sun and moon moving, ran, changed shape again and again, and hid at last as an axolotl. The club gave this one horns, and the gills do for flames. The letters are ringed in lines like the ones Lance Wyman drew for the 1968 Olympics here, and so is the whole mark.',
    svg: () => { const R = '#B80F0F', RD = '#7A0101', RL = '#E5402F', RLL = '#FF8A6B', K = '#111111', W = '#FFFFFF', C = '#F6E7C8', CD = '#CDB283', Y = '#F7B52C';
      const HEAD = 'M250,92 C318,90 382,112 408,158 C428,196 420,244 380,274 C346,298 300,306 250,306 C200,306 154,298 120,274 C80,244 72,196 92,158 C118,112 182,90 250,92 Z';
      const HORN = 'M156,122 C132,96 126,52 146,6 C152,46 176,72 214,92 C200,106 178,116 156,122 Z';
      // gills: a stalk with a fringe down both sides
      const G = [[[120, 150, 34], [76, 118, 28], [44, 74, 20], [36, 22, 9]], [[104, 196, 34], [52, 186, 28], [6, 160, 20], [-30, 116, 9]], [[116, 244, 32], [66, 256, 27], [16, 252, 19], [-32, 224, 8]]];
      const fr = G.map(g => { const [L, Q, c] = sides(g), o = []; for (let i = 5; i < c.length - 1; i += 3) for (const [S, sg] of [[L, 1], [Q, -1]]) { const a = c[i], b = c[Math.min(c.length - 1, i + 1)], an = Math.atan2(b[1] - a[1], b[0] - a[0]) + sg * .95; o.push([S[i][0], S[i][1], an * 180 / Math.PI, 40 - i * .5, sg]); } return o; });
      const FL = (L, s) => `M-8,${-7 * s} C${n1(L * .35)},${-11 * s} ${n1(L * .7)},${-6 * s} ${L},${-10 * s} C${n1(L * .8)},${5 * s} ${n1(L * .4)},${10 * s} -8,${8 * s} Z`;
      const fringe = f => fr.flat().map(([x, y, a, L, s]) => at(x, y, a, 1, f(FL(L, s), L, s))).join('');
      const gills = (c, w) => fringe(d => p(d, c, w, c)) + G.map(g => p(limb(g), c, w, c)).join('');
      // letters drawn as single strokes, so they can be ringed
      const LT = ['M0,0 V80 H18 A40,40 0 0 0 18,0 Z', 'M0,0 V80', 'M0,80 V30 A30,30 0 0 1 60,30 V80 M0,50 H60', 'M0,0 V80 H36 A20,20 0 0 0 36,40 H0 V0 H32 A20,20 0 0 1 32,40', 'M0,0 V80 H44', 'M30,0 A30,30 0 0 1 60,30 V50 A30,30 0 0 1 0,50 V30 A30,30 0 0 1 30,0 Z', 'M55,14 C49,3 40,0 29,0 A20,20 0 0 0 29,40 H34 A20,20 0 0 1 34,80 C20,80 8,78 1,65'];
      const WD = [58, 0, 60, 56, 44, 60, 55], GAP = 43, tot = WD.reduce((a, b) => a + b) + GAP * 6;
      const SC = .92, name = (c, w) => { let x = 250 - tot * SC / 2; return LT.map((d, i) => { const r = `<g transform="translate(${n1(x)} 350) scale(${SC})">${ln(d, c, w)}</g>`; x += (WD[i] + GAP) * SC; return r; }).join(''); };
      const HAND = 'M128,336 C112,330 108,312 120,300 C134,288 160,286 178,298 C196,310 200,330 190,346 C182,356 172,352 170,342 C168,356 154,360 150,346 C146,356 132,352 128,336 Z';
      const MOU = 'M112,220 C150,244 200,250 250,250 C300,250 350,244 388,220 C378,266 320,286 250,286 C180,286 122,266 112,220 Z';
      const all = (c, w) => both(gills(c, w) + p(HORN, c, w, c)) + p(HEAD, c, w, c) + name(c, 34 + w / SC) + p('M10,340 H490 V430 H10 Z', c);
      return box(-74, -28, 648, 502) + all(K, 54) + all(R, 43) + all(W, 24) + all(K, 9)
        + both(gills(K, 10) + fringe((d, L, s) => p(d, RL, 3.5, K) + ln(`M2,${-1 * s} C${n1(L * .4)},${-3 * s} ${n1(L * .6)},${-1 * s} ${n1(L * .78)},${-5 * s}`, RLL, 4)) + G.map(g => p(limb(g), R, 5, K) + ln(poly(curve(g.map(([x, y, w]) => [x, y - w * .2])).slice(6, -5)), RL, 6)).join('')
          + p(HORN, C, 9, K) + clip('mx95h', HORN, p('M150,130 C140,96 140,60 146,6 C152,46 176,72 214,92 L190,130 Z', CD) + ln('M128,74 C140,78 152,76 162,68 M134,98 C150,102 168,98 180,86', '#A58955', 5)) + ln(HORN, K, 9))
        + p(HEAD, R, 9, K) + clip('mx95f', HEAD, p('M70,200 C110,270 170,288 250,288 C330,288 390,270 430,200 V320 H70 Z', RD) + p('M112,170 C130,126 190,106 250,106 C310,106 370,126 388,170 C340,138 300,130 250,130 C200,130 160,138 112,170 Z', RL)
          + [[250, 150, 9], [222, 162, 6], [280, 164, 6], [250, 178, 5], [206, 142, 5], [296, 144, 5], [106, 214, 7], [122, 236, 5], [394, 214, 7], [378, 236, 5]].map(([x, y, r]) => dot(x, y, r, RD)).join('') + ln('M146,138 C170,122 200,114 230,113', RLL, 8)) + ln(HEAD, K, 9)
        // eyes far apart, brows low
        + both(ell(152, 184, 27, 25, 0, W, 8, K) + dot(158, 188, 14, Y) + dot(160, 189, 9.5, K) + dot(154, 183, 4, W) + p('M112,150 C140,140 176,156 202,190 L190,196 C164,176 140,168 114,170 Z', K, 5, K)) + both(ell(232, 206, 5, 3.6, 20, K))
        // the grin that goes from gill to gill
        + p(MOU, K, 8, K) + clip('mx95g', MOU, p('M170,300 C190,264 310,264 330,300 Z', '#D9483A') + range(9, i => { const x = 146 + i * 26, y = 236 + 12 * (1 - ((i - 4) / 4) ** 2) + 2; return p(`M${x - 12},${n1(y - 10)} H${x + 12} L${x},${n1(y + 19)} Z`, W); }))
        + both(ln('M100,212 C106,216 110,218 114,222', K, 8)) + p('M236,300 C240,322 246,334 250,346 C254,334 260,322 264,300 Z', K, 6, K)
        + p('M5,335 H495 V435 H5 Z', W) + name(K, 46) + name(W, 38) + name(R, 31) + name(W, 12.5) + name(K, 4.5)
        + both(p(HAND, R, 8, K) + ln('M128,310 C138,299 156,297 170,304', RL, 7) + ln('M150,345 C148,336 148,330 150,324 M170,342 C170,334 169,328 166,322', K, 6)); } };

  // ---------- Charleston: the palmetto in the crescent ----------
  out['charleston_palmettos_1995.png'] = { colors: ['#243B78', '#F08FA0'],
    about: 'The flag that William Moultrie made for South Carolina\'s troops in 1775 was plain blue with a white crescent, like the badge on their caps. The palmetto was added in 1861 for the log fort that had held off the British fleet at Charleston. People still argue over whether the crescent is a moon at all or a gorget, a piece of armor for the throat. The club settles it: a full pink moon, craters and all, with the sabal palmetto, the state tree since 1939, growing up out of it. The old leaf bases still on its trunk are called bootjacks.',
    svg: () => { const N = '#243B78', NL = '#4F6DBE', P = '#F08FA0', PD = '#CB5F78', PL = '#FFC4CC', PLL = '#FFE6E8', G = '#1E8A5B', GD = '#0E5238', GL = '#59BE86', GLL = '#A9E3B4', T = '#C08A52', TD = '#7E5228', TL = '#E6B983', K = '#0D1636', W = '#FFFFFF', FN = "'Brush Script MT', cursive";
      const MOON = 'M108,66 C44,120 16,190 32,268 C52,370 146,436 250,436 C354,436 448,370 468,268 C484,190 456,120 392,66 C424,138 416,214 372,262 C340,296 298,312 250,312 C202,312 160,296 128,262 C84,214 76,138 108,66 Z';
      const TRUNK = 'M230,150 C234,220 232,300 206,400 H294 C268,300 266,220 270,150 Z';
      const HUB = [250, 126];
      // a fan leaf: blades spread from one point
      const leaf = (a, d, L, f) => { const n = 9, sp = 66, o = []; for (let i = 0; i < n; i++) { const t = (i - (n - 1) / 2) / ((n - 1) / 2), l = L * (1 - .42 * Math.abs(t) ** 1.6); o.push([Math.abs(t), t * sp, l]); } o.sort((x, y) => y[0] - x[0]);
        return at(HUB[0] + d * Math.cos(a * Math.PI / 180), HUB[1] + d * Math.sin(a * Math.PI / 180), a, 1, o.map(([, b, l], i) => at(0, 0, b, 1, f(`M-4,-7 C${n1(l * .35)},-14 ${n1(l * .75)},-9 ${n1(l)},${n1(4 * Math.sign(b || 1))} C${n1(l * .75)},9 ${n1(l * .35)},13 -4,7 Z`, l, i))).join('')); };
      const LV = [[132, 34, 76], [48, 34, 76], [-112, 52, 92], [-68, 52, 92], [160, 46, 96], [20, 46, 96], [-154, 50, 102], [-26, 50, 102], [-128, 30, 92], [-52, 30, 92], [178, 4, 86], [2, 4, 86], [-90, 6, 104]];
      const crown = f => LV.map(q => leaf(...q, f)).join('');
      const NAME = (c, w) => `<g transform="translate(250 432) rotate(-6)">${text(0, 0, 176, c, FN, 'Palmettos', 520, w ? halo(c, w) : '')}</g>`;
      const TAIL = 'M150,484 C260,476 390,456 520,412 C522,428 496,448 440,464 C350,490 240,504 150,502 C138,500 138,486 150,484 Z';
      const all = (c, w) => p(MOON, c, w, c) + crown(d => p(d, c, w, c)) + p(TRUNK, c, w, c) + NAME(c, w + 12) + p(TAIL, c, w, c);
      return box(-44, -78, 594, 600) + all(K, 38) + all(W, 24) + all(K, 9)
        + p(MOON, P, 9, K) + clip('ch95m', MOON, p('M108,66 C44,120 16,190 32,268 C52,370 146,436 250,436 C180,420 100,370 74,280 C58,210 70,130 108,66 Z', PL) + p('M392,66 C456,120 484,190 468,268 C448,370 354,436 250,436 C340,410 412,350 430,262 C444,190 430,120 392,66 Z', PD)
          + [[100, 306, 20], [66, 236, 12], [150, 352, 13], [398, 304, 17], [360, 352, 10], [440, 214, 11], [120, 256, 8]].map(([x, y, r]) => dot(x, y, r, PD) + dot(x + r * .16, y + r * .2, r * .74, P) + ln(`M${n1(x - r * .5)},${n1(y + r * .95)} A${r},${r} 0 0 0 ${n1(x + r)},${n1(y + r * .4)}`, PLL, 4)).join('')
          + ln('M88,112 C52,162 44,216 54,264 C62,302 82,334 106,358', PLL, 9)) + ln(MOON, K, 9)
        + p(TRUNK, T, 9, K) + clip('ch95t', TRUNK, range(12, r => range(6, i => { const x = 195 + i * 22 + (r % 2) * 11, y = 397 - r * 21; return p(`M${x - 11},${y - 6} L${x - 3},${y + 20} H${x + 3} L${x + 11},${y - 6} L${x},${y + 4} Z`, i > 3 ? TD : i < 2 ? TL : T, 4.5, K); }))) + ln(TRUNK, K, 9)
        + dot(250, 126, 46, K) + crown(d => p(d, K, 9, K)) + LV.map((q, j) => leaf(...q, d => p(d, K, 9, K)) + leaf(...q, (d, l, i) => p(d, j < 4 ? GD : i % 2 ? G : j > 7 ? GL : '#2FA06E', 3.5, K) + ln(`M12,-1 L${n1(l * .72)},-1`, j < 4 ? G : j > 7 ? GLL : GL, 3.5))).join('')
        
        + p(TAIL, K, 24, K) + NAME(K, 26) + p(TAIL, W, 9, W) + NAME(W, 9) + p(TAIL, N) + NAME(N, 0) + ln('M164,491 C270,483 390,465 480,437', NL, 4); } };

  // ---------- Mérida: a mask of cut stones ----------
  out['merida_henequeneros_1995.png'] = { colors: ['#A8402E', '#E8D5A3'],
    about: 'In the Puuc hills south of Mérida the Maya put faces like this one all over their buildings, nearly 300 of them on the Palace of the Masks at Kabah. Each is a mosaic. Eyes, ears, fangs and the long curling nose were carved one stone at a time and fitted together on the wall. They are usually taken for Chaac, who brings the rain, and in hills with no streams or lakes he was the god to stay on good terms with. The headdress here is henequen, the spiny agave the club is named for.',
    svg: () => { const T = '#A8402E', TD = '#6E2115', TL = '#D2694F', S = '#E8D5A3', SD = '#B79A62', SL = '#FFF3D2', O = '#F37A03', G = '#4F7D62', GD = '#274C3A', GL = '#8DB893', K = '#26100A', FN = "Haettenschweiler, Impact, sans-serif";
      const LF = [[-90, 168, 24], [-108, 162, 24], [-72, 162, 24], [-126, 168, 24], [-54, 168, 24], [-144, 184, 24], [-36, 184, 24], [-162, 206, 22], [-18, 206, 22]];
      const blade = (L, w) => `M0,${-w * .7} C${L * .4},${-w} ${L * .7},${-w * .7} ${L},0 C${L * .7},${w * .7} ${L * .4},${w} 0,${w * .7} Z`;
      const leaves = f => LF.slice().reverse().map(([a, L, w]) => at(250, 128, a, 1, f(L, w))).join('');
      const FACE = 'M76,104 H424 V126 H470 V344 H424 V372 H76 V344 H30 V126 H76 Z';
      const PLQ = 'M6,384 H494 V494 H424 V522 H76 V494 H6 Z';
      // a cut stone: lit from the upper left
      const blk = (x, y, w, h, c = S, l = SL, d = SD, b = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>` + p(`M${x + 3},${y + h - 3} H${x + w - 3} V${y + 3} L${x + w - 3 - b},${y + 3 + b} V${y + h - 3 - b} H${x + 3 + b} Z`, d) + ln(`M${x + 6},${y + h - 8} V${y + 5} H${x + w - 8}`, l, 4) + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="${K}" stroke-width="6"/>`;
      const red = (x, y, w, h) => blk(x, y, w, h, T, TL, TD);
      const NOSE = [[250, 176, 58], [251, 236, 62], [240, 300, 58], [204, 340, 52], [154, 338, 46], [128, 306, 40], [142, 276, 32], [168, 280, 24]];
      const all = (c, w) => leaves((L, q) => p(blade(L, q), c, w, c)) + p(FACE, c, w, c) + p(PLQ, c, w, c);
      const [NL, NR, NC] = sides(NOSE), NOSED = limb(NOSE), mix = (A, k) => A.map((q, i) => [q[0] + (NC[i][0] - q[0]) * k, q[1] + (NC[i][1] - q[1]) * k]);
      return box(-28, -72, 556, 628) + all(K, 38) + all(S, 24) + all(K, 9)
        + leaves((L, w) => p(blade(L, w), G, 8, K) + p(`M20,0 L${L},0 C${L * .7},${w * .7} ${L * .4},${w} 20,${w * .7} Z`, GD) + ln(`M60,${-w * .45} C${L * .5},${-w * .6} ${L * .65},${-w * .5} ${L * .84},${-w * .2}`, GL, 5) + p(`M${L - 16},-5 L${L},0 L${L - 16},5 Z`, K, 4, K))
        + p(FACE, TD, 9, K)
        // the frieze over the eyes: stepped frets
        + range(6, i => red(79 + i * 57, 107, 57, 40)) + range(6, i => at(79 + i * 57, 107, 0, 1, ln('M12,30 V20 H22 V12 H36 V22 H46 V30', S, 6)))
        // ears with spools and pendants
        + both(blk(33, 129, 43, 40) + red(33, 169, 43, 62) + dot(54, 200, 14, S, 6, K) + dot(54, 200, 5, K) + blk(33, 231, 43, 40) + blk(33, 271, 43, 70) + ln('M46,284 V328 M62,284 V328', T, 6))
        // brows, eyes
        + both(blk(79, 147, 140, 26) + blk(79, 173, 140, 84, T, TL, TD, 7) + p('M96,188 H202 V242 H96 Z', K, 6, K) + dot(152, 214, 27, SL, 6, K) + dot(158, 218, 15, O, 5, K) + dot(158, 218, 6.5, K) + p('M88,180 H212 V200 H190 C178,190 130,190 116,204 H88 Z', S, 6, K) + ln('M96,187 H204', SL, 4))
        + blk(219, 147, 62, 40) + both(blk(79, 257, 52, 34) + blk(131, 257, 50, 34) + blk(181, 257, 40, 34))
        // mouth
        + p('M79,291 H421 V369 H79 Z', K) + p('M120,369 C150,330 350,330 380,369 Z', T) + both(blk(79, 291, 34, 78) + p('M113,291 H146 C150,322 142,346 118,360 C124,338 122,316 113,310 Z', SL, 6, K)) + range(4, i => p(`M${268 + i * 21},292 h21 v22 q-10.5,12 -21,0 Z`, SL, 5, K))
        // the nose, link by link
        + p(NOSED, K, 22, K) + p(NOSED, S, 5, K) + clip('me95n', NOSED, p(poly(NL.concat(mix(NL, .55).reverse())) + ' Z', SD) + ln(poly(mix(NR, .3).slice(4, -6)), SL, 7)) + [8, 17, 26, 35, 44, 53, 62].map(i => ln(`M${n1(NL[i][0])},${n1(NL[i][1])} L${n1(NR[i][0])},${n1(NR[i][1])}`, K, 6)).join('') + ln(NOSED, K, 7)
        + [[12, 9], [21, 9.5], [30, 9], [39, 8.5], [48, 7.5], [57, 6.5]].map(([i, r]) => dot(NC[i][0], NC[i][1], r, T, 4, K)).join('')
        // the name, on the course of stone below
        + p(PLQ, T, 9, K) + clip('me95p', PLQ, p('M0,380 H500 V394 H0 Z', TL) + p('M0,484 H76 V512 H424 V484 H500 V530 H0 Z', TD)) + ln(PLQ, K, 9)
        + text(250, 472, 94, K, FN, 'HENEQUENEROS', 452, halo(K, 22)) + text(250, 468, 94, SL, FN, 'HENEQUENEROS', 452)
        + text(250, 515, 28, SL, "'Segoe UI Black', sans-serif", 'MÉRIDA', 146, ' font-weight="900"'); } };

  // ---------- Valencia: a tonina over a compass star ----------
  out['valencia_navegantes_1995.png'] = { colors: ['#004C6D', '#F2B134'],
    about: 'The tonina is the pink dolphin of the Orinoco, and it is hard to lose. The rivers it lives in are too muddy to see through, so it steers by sound, clicking and listening for the echo, and when the forest floods it swims in among the trees. The bones of its neck are not fused, so it can turn its head to look round a trunk. Valencia is a long way from the Orinoco, but toninas lived at the city\'s aquarium. The gold star behind this one is a compass.',
    svg: () => { const N = '#004C6D', ND = '#002A40', NL = '#2E86AC', NLL = '#8CCBE3', T = '#20BFB6', TL = '#98EBE2', Y = '#F2B134', YD = '#B87410', YL = '#FFE09A', P = '#F2979C', PD = '#C9606F', PL = '#FFC9C6', PLL = '#FFE7E2', K = '#04182A', W = '#FFFFFF', FN = 'Britannic, sans-serif';
      const CX = 250, CY = 182;
      const pt = (R, q, a) => at(CX, CY, a, 1, p(`M0,0 L${-q},${-q} L0,${-R} Z`, YL, 6, K) + p(`M0,0 L${q},${-q} L0,${-R} Z`, YD, 6, K));
      const star = (c, w) => range(4, i => at(CX, CY, i * 90, 1, p('M0,0 L-46,-46 L0,-252 L46,-46 Z', c, w, c)) + at(CX, CY, 45 + i * 90, 1, p('M0,0 L-34,-34 L0,-196 L34,-34 Z', c, w, c)));
      const BODY = limb([[62, 312, 22], [84, 256, 40], [132, 196, 66], [208, 156, 92], [290, 148, 100], [354, 176, 96], [398, 220, 78], [416, 250, 54]]);
      const FLUKE = 'M56,292 C24,276 -18,286 -44,322 C-10,318 22,326 46,344 C54,372 78,398 112,408 C104,372 98,336 80,302 Z';
      const FLIP = 'M286,176 C318,186 334,214 326,246 C318,286 288,316 246,326 C240,302 242,272 254,244 C258,214 266,190 286,176 Z';
      const DORS = 'M178,136 C190,106 218,88 250,90 C244,100 250,106 266,106 L250,140 Z';
      const UP = 'M392,226 C424,228 444,250 452,282 L474,346 C476,358 462,364 454,354 L424,304 C410,292 396,280 390,262 Z', LOW = 'M388,254 C396,284 414,302 434,318 L452,352 C454,364 440,368 432,358 L408,334 C388,320 374,300 370,276 Z';
      const BASE = 'M-30,388 C20,352 64,352 108,372 C156,394 204,394 250,372 C296,350 344,350 392,372 C436,392 480,392 530,364 V470 C520,482 508,488 494,490 H6 C-10,488 -22,482 -30,470 Z', TAB = 'M136,488 H364 L346,532 H154 Z';
      const dol = (c, w) => [FLUKE, BODY, DORS, FLIP, UP, LOW].map(d => p(d, c, w, c)).join('');
      const all = (c, w) => star(c, w) + dol(c, w) + p(BASE, c, w, c) + p(TAB, c, w, c);
      return box(-66, -90, 620, 646) + all(K, 38) + all(W, 24) + all(K, 9)
        + dot(CX, CY, 132, 'none', 24, K) + dot(CX, CY, 132, 'none', 12, Y) + range(4, i => pt(196, 34, 45 + i * 90)) + range(4, i => pt(252, 46, i * 90))
        // the dolphin
        + dol(K, 18)
        + p(LOW, PD) + p(UP, P) + ln('M392,262 C404,290 424,302 440,322 L456,350', K, 7) + ln('M424,248 C436,262 442,280 448,298 L462,334', PLL, 7)
        + p(DORS, PD) + ln('M198,118 C206,106 220,98 234,98', PL, 6)
        + p(FLUKE, P) + p(BODY, P) + clip('va95f', FLUKE, p('M56,292 C24,276 -18,286 -44,322 L-40,332 C0,306 30,304 66,326 C74,360 92,390 112,408 L130,340 L84,290 Z', PD) + p('M-44,322 C-10,318 22,326 46,344 C54,372 78,398 112,408 C84,380 72,350 62,330 C34,312 -4,306 -44,322 Z', PL))
        + clip('va95b', BODY, p('M50,330 L78,316 C100,262 142,222 204,204 C266,188 322,200 358,250 L420,290 L380,330 H60 Z', PLL)
          + p('M46,316 C66,226 126,152 206,112 C280,78 366,98 420,180 L404,192 C350,134 280,124 214,148 C140,178 98,242 78,314 Z', PD) + ln('M112,196 C156,140 226,110 292,112 C320,113 344,122 362,134', PL, 8))
        // cheek crease, eye, blowhole
        + ln('M344,240 C338,220 342,202 354,186', PD, 6) + ell(390, 200, 10, 11, 0, K) + dot(393, 196, 3.6, W) + ln('M368,190 C378,176 396,174 410,186', K, 7) + ln('M394,264 C392,256 388,250 382,247', K, 7) + ln('M346,122 C352,124 358,128 362,132', K, 6)
        + p(FLIP, P) + clip('va95p', FLIP, p('M286,176 C264,196 252,256 246,330 L236,240 Z', PL) + p('M326,200 C330,260 290,300 240,330 H340 Z', PD)) + ln('M300,184 C334,200 334,226 326,246 C318,286 288,316 246,326 C240,302 242,272 254,244 C256,228 260,214 266,202', K, 9)
        // the name in the river
        + p(TAB, Y, 9, K) + p('M144,494 H356 L354,502 H146 Z', YD)
        + p(BASE, N, 10, K) + clip('va95w', BASE, p('M-30,388 C20,352 64,352 108,372 C156,394 204,394 250,372 C296,350 344,350 392,372 C436,392 480,392 530,364 V384 C480,412 436,412 392,392 C344,370 296,370 250,392 C204,414 156,414 108,392 C64,372 20,372 -30,408 Z', T) + ln('M-20,390 C24,362 62,362 106,382 M262,376 C304,360 344,362 388,382', TL, 5) + p('M-30,470 H530 V500 H-30 Z', ND)) + ln(BASE, K, 10)
        + text(250, 473, 84, K, FN, 'NAVEGANTES', 494, halo(K, 14)) + text(250, 470, 84, W, FN, 'NAVEGANTES', 494) + `<clipPath id="va95n"><rect x="-30" y="444" width="560" height="40"/></clipPath><g clip-path="url(#va95n)">${text(250, 470, 84, NLL, FN, 'NAVEGANTES', 494)}</g>`
        + text(250, 526, 31, K, FN, 'VALENCIA', 164); } };

  return out;
};
