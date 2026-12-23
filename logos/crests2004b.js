// National crests for the World Baseball Classic that were due and not drawn (CLASSIC.md, data/classic-crests.json): Aruba,
// Curaçao, Qatar, Hong Kong and Turkey, each the crest of a baseball team built on its country's own emblem.
// `data-edge` marks the outline the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ln = (d, c, w) => p(d, 'none', w, c);
  const fade = (o, g) => `<g opacity="${o}">${g}</g>`;
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const circ = (x, y, r) => `M${x - r},${y} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0 Z`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const at = (x, y, g, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${g}</g>`;
  const flip = g => `<g transform="scale(-1 1)">${g}</g>`;
  const both = g => g + flip(g);
  const cubic = ([a, b, c, d], t) => { const u = 1 - t, f = i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i], g = i => 3 * u * u * (b[i] - a[i]) + 6 * u * t * (c[i] - b[i]) + 3 * t * t * (d[i] - c[i]), l = Math.hypot(g(0), g(1)) || 1; return [f(0), f(1), g(0) / l, g(1) / l]; };
  const off = ([x, y, tx, ty], a, c) => `${n1(x + tx * a - ty * c)},${n1(y + ty * a + tx * c)}`;
  // Baseball stitches along a cubic: n little v's, `a` long and `w` wide.
  const stitches = (c, n, a, w, col, sw, t0 = .05, t1 = .95) => ln(range(n, i => { const q = cubic(c, t0 + (t1 - t0) * i / (n - 1)); return `M${off(q, -a, -w)} L${off(q, a, 0)} L${off(q, -a, w)} `; }), col, sw);
  const curve = c => `M${c[0]} C${c[1]} ${c[2]} ${c[3]}`;
  const sPt = (x, y, r, i, k, n) => { const a = (-90 + i * 180 / n) * Math.PI / 180, q = i % 2 ? r * k : r; return `${n1(x + q * Math.cos(a))},${n1(y + q * Math.sin(a))}`; };
  const starD = (x, y, r, k = .4, n = 5) => 'M' + Array.from({ length: 2 * n }, (_, i) => sPt(x, y, r, i, k, n)).join(' L') + ' Z';
  // The shaded side of each arm of a star.
  const facets = (x, y, r, c, k = .4, n = 5) => p(range(n, i => `M${x},${y} L${sPt(x, y, r, i * 2, k, n)} L${sPt(x, y, r, i * 2 + 1, k, n)} Z `), c);
  const text = (s, x, y, size, fam, len, c, w = 0, st = c, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" text-anchor="middle" ${len ? `textLength="${len}" lengthAdjust="spacingAndGlyphs"` : ''} fill="${c}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" ${extra}>${s}</text>`;
  // Dark, white, dark: the three outlines every crest here shares.
  const rims = (sil, K, W = '#FFFFFF') => sil(K, 42) + sil(W, 28) + sil(K, 14);

  // ---------- Aruba: the lion of the arms ----------
  out['wbc_aru_1986.png'] = { colors: ['#418FDE', '#EF3340', '#FFD100'], about: 'On January 1, 1986 Aruba left the Netherlands Antilles and became a country of its own within the Kingdom of the Netherlands, the status it calls status aparte. The crest takes the red lion from the island\'s arms, in use since November 15, 1955, where he lies on top of the shield and stands for power and generosity. Here he lies on a home plate with a baseball under his paw. The plate is the flag of 1976: light blue, two narrow yellow stripes, and the red star with four points, edged in white.',
    svg: () => { const K = '#0C1F3F', W = '#FFFFFF', S = '#C9D8EA', R = '#E32B3A', Rl = '#FF6A6A', Rd = '#A81426', Rx = '#740A1A', B = '#418FDE', Bl = '#7DB8F2', Bd = '#2566AE', Y = '#FFD100', Yd = '#D99A00';
      const PLATE = 'M50,322 H550 V452 L300,592 L50,452 Z';
      const TAIL = 'M520,316 C600,300 606,236 566,200 C540,176 534,150 548,124 L572,134 C566,154 572,166 592,186 C644,240 620,336 530,344 Z';
      const TUFT = 'M546,136 C516,122 508,88 526,60 C530,76 538,82 548,80 C544,58 556,36 580,26 C578,44 584,54 596,60 C606,56 610,50 612,42 C626,74 616,122 576,142 Z';
      const BODY = 'M250,180 C330,170 380,196 430,192 C500,188 548,232 548,290 C548,310 546,322 540,332 H210 Z';
      const THIGH = 'M424,250 C446,212 510,212 534,254 C552,290 546,316 538,332 H362 C346,332 342,306 364,300 L416,296 C408,284 412,266 424,250 Z';
      const LEG = 'M270,236 C262,280 236,296 190,296 L104,290 C76,290 68,332 98,332 H262 C300,326 316,280 310,240 Z';
      const HEAD = 'M214,64 C184,62 160,76 148,100 C134,112 112,124 92,136 C76,140 70,154 76,168 C80,176 84,180 82,190 C80,204 90,208 98,212 C98,228 112,240 134,238 C158,250 200,246 226,216 C256,180 256,90 214,64 Z';
      const lock = (a, L, w, cx = 214, cy = 158, r = 40) => { const t = a * Math.PI / 180, q = (d, s) => `${n1(cx + d * Math.cos(t) - s * Math.sin(t))},${n1(cy + d * Math.sin(t) + s * Math.cos(t))}`; return [`M${q(r, -w)} C${q(L * .7, -w * 1.25)} ${q(L * .88, -w * .5)} ${q(L, w * .8)} C${q(L * .82, w * .9)} ${q(L * .6, w * 1.2)} ${q(r, w)} Z`, `M${q(r, w * .1)} C${q(L * .7, w * .1)} ${q(L * .88, w * .2)} ${q(L, w * .8)} C${q(L * .82, w * .9)} ${q(L * .6, w * 1.2)} ${q(r, w)} Z`]; };
      const M1 = [-122, -98, -74, -50, -26, -2, 22, 46, 70, 94, 116].map((a, i) => lock(a, [112, 128, 140, 150, 156, 160, 162, 160, 152, 140, 122][i], 27));
      const M2 = [-108, -82, -56, -30, -4, 22, 48, 74, 98].map((a, i) => lock(a, [92, 104, 112, 116, 120, 120, 118, 112, 100][i], 22));
      const solids = [PLATE, TAIL, TUFT, BODY, THIGH, LEG, HEAD, ...M1.map(m => m[0]), circ(96, 288, 44)];
      const sil = (c, w) => solids.map(d => p(d, c, w, c)).join('');
      const ball = p(circ(96, 288, 44), W, 8, K) + clip('aru86b', circ(96, 288, 44), dot(110, 306, 46, S) + dot(90, 280, 44, W)) + [[[66, 254], [84, 272], [84, 304], [66, 322]]].map(c => ln(curve(c), R, 4) + stitches(c, 6, 3, 7, R, 3.5, .14, .86)).join('') + p(circ(96, 288, 44), 'none', 8, K);
      const paw = p('M80,262 C76,240 96,230 118,234 L214,262 C250,276 250,332 214,332 L170,332 C176,310 160,296 140,292 L112,286 C94,284 82,276 80,262 Z', R, 8, K) + p('M150,290 C176,300 180,316 178,328 H214 C236,326 240,300 228,282 C210,292 180,294 150,290 Z', Rd) + ln('M104,238 C98,250 100,262 108,272 M128,240 C122,252 124,264 132,274', K, 5) + p('M84,258 L70,268 L88,274 Z M104,270 L96,284 L116,284 Z M130,274 L124,290 L144,288 Z', W, 4, K);
      return box(6, 6, 632, 608) + rims(sil, K)
        + p(TAIL, R, 9, K) + ln('M534,336 C606,322 620,250 582,196', Rd, 9) + p(TUFT, R, 9, K) + p('M556,132 C540,112 544,96 552,88 C556,72 562,60 572,52 C574,66 584,72 600,70 C604,92 596,120 576,134 Z', Rd)
        + p(PLATE, B, 9, K) + clip('aru86p', PLATE, p('M50,322 H64 V446 L300,578 V600 L50,460 Z', Bl) + p('M550,322 H534 V446 L300,578 V600 L560,460 Z', Bd)
          + p('M40,432 L300,578 L560,432 V452 L300,598 L40,452 Z', 'none') + ln('M40,424 H560 M40,446 H560', Y, 11)) + p(PLATE, 'none', 9, K)
        + p(starD(300, 508, 72, .34, 4), K, 24, K) + p(starD(300, 508, 72, .34, 4), W, 12, W) + p(starD(300, 508, 72, .34, 4), R) + facets(300, 508, 72, Rd, .34, 4)
        + p(BODY, R, 9, K) + clip('aru86c', BODY, p('M300,332 C330,300 380,250 420,262 L420,340 Z', Rd) + p('M330,178 C390,190 430,186 470,190 L470,204 C420,208 380,210 330,200 Z', Rl))
        + p(THIGH, R, 9, K) + clip('aru86t', THIGH, p('M360,318 H470 C510,316 528,290 528,250 L560,250 V340 H350 Z', Rd) + p('M430,254 C450,224 490,222 510,240 C486,236 456,240 438,268 Z', Rl)) + ln('M382,304 V320 M402,303 V320', K, 5) + p('M362,306 L346,322 L366,326 Z', W, 4, K)
        + p(LEG, Rd, 9, K) + p('M120,262 L210,250 V330 H120 Z', Rx) + ball + at(26, -12, paw)
        + M1.map(m => p(m[0], Rd, 8, K) + p(m[1], Rx)).join('') + M2.map(m => p(m[0], R, 0) + p(m[1], Rd)).join('') + M2.map(m => ln(m[0], K, 0)).join('')
        + p('M150,226 C146,250 154,272 172,288 C176,276 184,270 194,268 C194,280 200,290 212,298 C212,284 220,274 232,268 L240,200 Z', Rd, 8, K) + p(HEAD, R, 9, K) + clip('aru86h', HEAD, p('M226,60 C250,120 230,190 160,196 C140,214 110,212 90,212 L120,260 H270 V60 Z', Rd) + p('M206,62 C176,66 160,84 154,104 L100,136 L84,150 L112,146 L170,118 C180,96 196,80 220,76 Z', Rl))
        + p('M196,84 C204,56 236,50 254,70 C258,96 244,118 218,122 C210,112 200,100 196,84 Z', R, 8, K) + p('M210,86 C216,72 230,68 242,76 C242,92 234,104 222,108 Z', Rx)
        + p('M92,134 C76,138 68,152 76,166 L98,160 C108,154 110,140 104,130 Z', K) + ln('M84,146 L92,141', Rl, 4)
        + ln('M82,190 C104,186 122,192 146,206 M98,161 C100,172 94,182 84,187', K, 7) + p('M96,188 L102,208 L112,191 Z', W, 4, K)
        + dot(118, 170, 3.5, Rx) + dot(132, 176, 3.5, Rx) + dot(130, 163, 3.5, Rx)
        + p('M140,136 L180,122 C182,142 156,152 140,136 Z', Y, 5, K) + dot(158, 135, 6.5, K) + p('M126,132 C148,122 166,106 192,108 L188,120 C166,118 150,132 134,140 Z', K, 3, K)
        + text('ARUBA', 300, 408, 84, "'Cooper Black','DejaVu Serif',serif", 420, K, 20) + text('ARUBA', 300, 408, 84, "'Cooper Black','DejaVu Serif',serif", 420, W); } };

  // ---------- Curaçao: the two stars ----------
  out['wbc_cur_1985.png'] = { colors: ['#002B7F', '#F9E814', '#FFFFFF'], about: 'Curaçao adopted a flag of its own on July 2, 1984, after that March\'s Classic, while it was still an island territory of the Netherlands Antilles. The field is blue for the sea and the sky, with a yellow stripe for the sun. The big star is Curaçao and the small one is Klein Curaçao, the little island off its coast. Each has five points, for the five continents the island\'s people came from. On the crest the points of the big star are sewn together like the panels of a baseball, and the yellow stripe carries the name.',
    svg: () => { const K = '#03113A', W = '#FFFFFF', S = '#CBD8EE', Sd = '#9FB4D8', R = '#D3202E', B = '#0B3FA8', Bl = '#3F7BE0', Bd = '#06256E', Y = '#F9DC14', Yl = '#FFF38A', Yd = '#D49A00';
      const X = 270, Y0 = 262, RAD = 262, k = .52, DISC = circ(X, 270, 210), BIG = starD(X, Y0, RAD, k), SMALL = starD(58, 74, 78, .5);
      const BELT = 'M-8,322 C160,350 380,350 548,322 L541,420 C380,448 160,448 -1,420 Z';
      const sil = (c, w) => [DISC, BIG, SMALL, BELT].map(d => p(d, c, w, c)).join('');
      const seam = i => { const a = (-90 + 72 * i) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], P = (d, s) => [X + u[0] * d + v[0] * s, Y0 + u[1] * d + v[1] * s]; return [P(0, 0), P(70, 16), P(140, -14), P(228, 0)]; };
      const F = "Rockwell,'DejaVu Serif',serif";
      const path = '<path id="cur85" d="M4,391 C160,419 380,419 536,391" fill="none"/>';
      const word = (c, w, st = c) => `<text font-family="${F}" font-size="72" font-weight="900" text-anchor="middle" fill="${c}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round"><textPath href="#cur85" startOffset="50%" textLength="440" lengthAdjust="spacingAndGlyphs">CURAÇAO</textPath></text>`;
      return box(-34, -14, 604, 530) + rims(sil, K)
        + p(DISC, B, 9, K) + clip('cur85d', DISC, p('M270,60 C400,70 480,160 480,270 C480,380 420,440 270,480 L500,500 V40 Z', Bd) + p('M60,270 C60,150 150,64 270,60 V76 C160,82 78,160 76,270 Z', Bl) + fade(.55, p(range(10, i => { const f = q => { const a = (-90 + 36 * i + q) * Math.PI / 180; return `${n1(X + 230 * Math.cos(a))},${n1(Y0 + 230 * Math.sin(a))}`; }; return `M${X},${Y0} L${f(12)} L${f(24)} Z `; }), Bl)))
        + p(DISC, 'none', 9, K) + p(BIG, W, 10, K) + facets(X, Y0, RAD, S, k) + clip('cur85e', BIG, ln(starD(X, Y0, RAD, k), Sd, 30)) + ln(BIG, K, 10) + [0, 1, 2, 3, 4].map(seam).map(c => ln(curve(c), R, 5) + stitches(c, 9, 5, 13, R, 5, .16, .9)).join('')
        + p(BELT, Y, 10, K) + clip('cur85b', BELT, ln('M-8,331 C160,359 380,359 548,331', Yl, 7) + ln('M0,413 C160,441 380,441 540,413', Yd, 7)) + p(BELT, 'none', 10, K)
        + p(SMALL, W, 10, K) + facets(58, 74, 78, S, .5) + clip('cur85f', SMALL, ln(SMALL, Sd, 20)) + ln(SMALL, K, 10)
        + path + word(Bd, 3) ; } };

  // ---------- Qatar: the horse whose mane is the flag's edge ----------
  out['wbc_qat_2000.png'] = { colors: ['#8A1538', '#FFFFFF'], about: 'The jagged edge of Qatar\'s flag has nine white points, usually explained as Qatar\'s place as the ninth of the Gulf emirates to sign a treaty with the British, in 1916. Here the edge is the mane of a white Arabian horse, nine points against the maroon. Horses are an old pride of the country, and in 1992 Sheikh Hamad bin Khalifa Al Thani founded the Al Shaqab stud to keep the Arabian breed going. The bridle is white leather with a baseball\'s red stitches. The name in Arabic is قطر, Qatar.',
    svg: () => { const K = '#2A0410', W = '#FFFFFF', S = '#E2D6D6', Sd = '#B9A3A8', M = '#8A1538', Ml = '#B83A5E', Md = '#5E0B24', G = '#6B5058', R = '#C8102E';
      const FIELD = 'M96,10 C200,34 340,34 464,10 C490,150 502,310 488,440 C476,524 400,594 280,630 C160,594 84,524 72,440 C60,310 72,150 96,10 Z';
      // The nape and its nine points.
      const N = [[250, 62], [294, 82], [328, 112], [350, 150], [363, 191], [368, 234], [367, 277], [361, 319], [353, 361], [344, 404]];
      const teeth = N.slice(0, -1).map(([x, y], i) => { const [a, b] = N[i + 1], l = Math.hypot(a - x, b - y), nx = (b - y) / l, ny = -(a - x) / l, h = 40; return `L${n1((x + a) / 2 + nx * h)},${n1((y + b) / 2 + ny * h)} L${a},${b}`; }).join(' ');
      const HORSE = `M214,58 L250,62 ${teeth} L340,480 L278,566 C200,540 150,510 118,452 C150,410 176,366 184,318 C168,330 150,332 134,330 C118,346 96,366 74,378 C58,392 34,392 22,378 C10,366 6,350 14,336 C22,306 44,270 66,232 C84,196 100,160 128,124 C144,98 170,72 214,58 Z`;
      const EAR = 'M196,74 C188,40 196,8 220,-22 C244,4 256,40 246,84 Z', EAR2 = 'M168,86 C158,58 160,34 172,8 C194,28 206,50 208,78 Z';
      const sil = (c, w) => [FIELD, HORSE, EAR, EAR2].map(d => p(d, c, w, c)).join('');
      const strap = (c, n) => ln(curve(c), K, 32) + ln(curve(c), W, 19) + stitches(c, n, 4, 6.5, R, 4, .08, .92);
      const en = (c, w) => text('QATAR', 280, 594, 36, "'Franklin Gothic Heavy','DejaVu Sans',sans-serif", 150, c, w);
      const ar = (c, w) => text('قطر', 280, 536, 150, "Dubai,'DejaVu Sans'", 0, c, w, c, 'font-weight="bold" direction="rtl"');
      return '<clipPath id="qat00k"><rect x="0" y="426" width="560" height="260"/></clipPath>' + box(-16, -44, 526, 696) + rims(sil, K)
        + p(FIELD, M, 9, K) + clip('qat00f', FIELD, p('M440,0 C470,160 478,300 466,440 H520 V0 Z', Md) + p('M90,0 L112,20 C92,140 84,240 100,340 L60,340 Z', Ml))
        + p(EAR2, S, 9, K) + p(HORSE, W, 9, K)
        + clip('qat00h', HORSE, p('M184,318 C230,300 262,260 268,214 C300,300 280,420 210,540 L110,470 Z', S) + p('M184,318 C210,306 232,290 246,268 C250,330 226,400 160,470 L110,460 Z', Sd)
          + p('M22,378 C40,372 60,360 84,336 C110,312 140,306 170,300 L190,330 L130,346 L60,400 H10 Z', S)
          + p(N.slice(0, -1).map(([x, y], i) => { const [a, b] = N[i + 1], l = Math.hypot(a - x, b - y), nx = (b - y) / l, ny = -(a - x) / l; return `M${n1(x - nx * 34)},${n1(y - ny * 34)} L${n1((x + a) / 2 + nx * 40)},${n1((y + b) / 2 + ny * 40)} L${a},${b} Z`; }).join(' '), Sd))
        + p(HORSE, 'none', 9, K) + clip('qat00g', FIELD, p('M40,434 C190,412 370,412 520,434 V650 H40 Z', M, 9, K) + ln('M40,448 C190,426 370,426 520,448', Ml, 9) + p('M280,650 C400,610 470,540 486,440 L540,440 V660 Z', Md)) + p(FIELD, 'none', 9, K).replace('stroke-width="9"', 'stroke-width="9" clip-path="url(#qat00k)"') + p(EAR, W, 9, K) + p('M210,66 C206,40 210,18 220,0 C234,20 240,44 236,72 Z', G)
        + strap([[60, 262], [84, 282], [104, 300], [120, 330]], 6) + strap([[164, 96], [196, 128], [230, 150], [276, 150]], 8) + strap([[232, 152], [222, 212], [176, 262], [104, 300]], 11)
        + dot(104, 302, 13, Sd, 6, K) + dot(232, 150, 13, Sd, 6, K)
        + p('M128,172 C146,156 172,158 184,176 C174,196 146,198 128,172 Z', K, 5, K) + dot(156, 177, 9, M) + dot(151, 172, 4, W) + ln('M120,162 C142,140 172,142 192,162', K, 7)
        + p('M34,336 C32,322 44,312 56,318 C58,332 48,344 34,336 Z', K, 4, K) + ln('M22,370 C40,366 54,362 68,352', K, 6)
        + ar(K, 18) + ar(W, 0) + en(K, 12) + en(W, 0); } };

  // ---------- Hong Kong: the bauhinia on its own leaf ----------
  out['wbc_hkg_1997.png'] = { colors: ['#DE2910', '#FFFFFF'], about: 'Hong Kong\'s flag since July 1, 1997 is a white bauhinia on red, with a red star on each of its five petals. The flower is Bauhinia blakeana, a hybrid first found in Hong Kong and its floral emblem since 1965. On the crest the vein of each petal is a line of baseball stitches, and the flower lies on the tree\'s own leaf, which is split at the tip into two round lobes. The Chinese name is 香港.',
    svg: () => { const K = '#3A0508', W = '#FFFFFF', S = '#F3D3D0', Sd = '#E0A5A2', R = '#DE2910', Rl = '#F7604A', Rd = '#A81608', Rx = '#7E0D06';
      const LEAF = 'M250,-6 C268,-50 320,-84 390,-74 C490,-58 550,50 544,180 C538,300 480,400 380,436 C330,456 280,452 250,446 C220,452 170,456 120,436 C20,400 -38,300 -44,180 C-50,50 10,-58 110,-74 C180,-84 232,-50 250,-6 Z';
      const PET = 'M-6,0 C-34,-34 -88,-66 -84,-122 C-80,-172 -30,-204 18,-192 C40,-206 74,-190 78,-160 C92,-116 66,-84 42,-56 C26,-38 14,-18 6,0 Z';
      const V = [[0, -34], [-26, -70], [-24, -106], [4, -128]];
      const pet = p(PET, W, 9, K) + clip('hkg97p', PET, p('M6,0 C14,-18 26,-38 42,-56 C66,-84 92,-116 78,-160 L62,-170 C70,-126 40,-90 18,-62 C6,-44 0,-20 -6,0 Z', S) + ln('M-14,-26 C-52,-62 -66,-96 -58,-130 M8,-30 C24,-66 50,-90 54,-124', Sd, 5)) + p(PET, 'none', 9, K)
        + ln(curve(V), R, 5) + stitches(V, 6, 4, 11, R, 5, .06, .86) + p(starD(10, -148, 24), R);
      const CX = 250, CY = 212, fl = a => [0, 72, 144, 216, 288].map(r => at(CX, CY, a, r, 1.06)).join('');
      const veins = [1, -1].map(q => `<g transform="translate(250 420) scale(${q} 1)">${p('M0,0 C60,-160 60,-340 126,-500 C76,-340 70,-160 8,0 Z M0,0 C120,-160 150,-300 236,-430 C166,-296 130,-150 8,0 Z M0,0 C130,-120 200,-200 290,-300 C214,-190 140,-108 8,0 Z M0,0 C120,-70 200,-120 290,-170 C210,-110 120,-56 8,0 Z', q < 0 ? Rd : Rx, 5, q < 0 ? Rd : Rx)}</g>`).join('');
      const F = "'Microsoft JhengHei','WenQuanYi Zen Hei',sans-serif";
      const zh = (c, w, st = c) => text('香港', 250, 500, 148, F, 0, c, w, st, 'font-weight="bold" letter-spacing="14"').replace('x="250"', 'x="257"');
      const en = (c, w) => text('HONG KONG', 250, 556, 44, "'Franklin Gothic Heavy','DejaVu Sans',sans-serif", 304, c, w);
      const PL = 'M92,376 H408 V570 H92 Z';
      const sil = (c, w) => p(LEAF, c, w, c) + fl(p(PET, c, w, c)) + zh(c, w + 8) + en(c, w + 8);
      return box(-60, -106, 620, 690) + rims(sil, K)
        + p(LEAF, R, 9, K) + clip('hkg97l', LEAF, p('M250,-6 C268,-50 320,-84 390,-74 C490,-58 550,50 544,180 C538,300 480,400 380,436 L250,470 Z', Rd) + ln('M250,-6 C232,-50 180,-84 110,-74 C10,-58 -50,50 -44,180 C-40,260 -14,320 26,370', Rl, 30) + veins) + p(LEAF, 'none', 9, K)
        + fl(p(PET, K, 22, K)) + fl(pet) + dot(CX, CY, 17, R, 7, K) + dot(CX - 4, CY - 5, 5, Rl)
        + p('M196,420 H304 V540 H196 Z', K) + zh(K, 26) + en(K, 20) + zh(W, 0) + en(W, 0); } };

  // ---------- Turkey: the Kangal in the crescent ----------
  out['wbc_tur_1984.png'] = { colors: ['#E30A17', '#FFFFFF'], about: 'The white crescent and star on red flew for the Ottoman Empire and stayed when the republic came in 1923; a law of September 22, 1983 set out the flag\'s exact proportions again. The crescent lies on its back here, with the star between its horns, and holds a Kangal, the big sheepdog named for a district of Sivas province: a pale coat, a black mask, and a spiked collar to guard its neck when it faces wolves. The collar is sewn with a baseball\'s red stitches. Türkiye is the country\'s name in Turkish.',
    svg: () => { const K = '#22090C', W = '#FFFFFF', S = '#D9D3D3', R = '#E30A17', Rl = '#FF5A5A', Rd = '#A3040F', F1 = '#E3BC82', Fl = '#F6DDB0', Fd = '#B58548', M = '#33262A', Ml = '#5C4A4E', Md = '#1B1114', I = '#B9BEC8', Id = '#767D8C', E = '#F2A51E';
      const half = s => s; const DOME = 'M250,-46 C258,8 312,34 376,72 C462,122 494,196 494,280 C494,372 450,430 400,470 H100 C50,430 6,372 6,280 C6,196 38,122 124,72 C188,34 242,8 250,-46 Z';
      const CRES = 'M163,82 A200,200 0 1 0 337,82 A165,165 0 1 1 163,82 Z';
      const SK = 'M0,-112 C56,-116 104,-90 114,-38 L128,-8 L116,2 L126,32 L108,36 L110,62 L88,68 C74,102 44,126 0,128 C-44,126 -74,102 -88,68 L-110,62 L-108,36 L-126,32 L-116,2 L-128,-8 L-114,-38 C-104,-90 -56,-116 0,-112 Z';
      const EARR = 'M56,-104 C92,-136 146,-126 160,-84 C168,-50 160,-14 144,14 C122,0 104,-24 90,-58 Z';
      const NECK = 'M-104,40 C-132,90 -140,130 -132,176 H132 C140,130 132,90 104,40 Z';
      const COL = 'M-138,122 C-70,166 70,166 138,122 L146,168 C76,214 -76,214 -146,168 Z';
      const MASK = 'M0,-46 C16,-44 22,-20 34,8 C58,16 72,38 66,68 C56,102 34,122 0,124 C-34,122 -56,102 -66,68 C-72,38 -58,16 -34,8 C-22,-20 -16,-44 0,-46 Z';
      const sp = (x, y, r) => at(x, y, p('M-13,0 L0,-40 L13,0 Z', I, 6, K) + p('M2,-32 L10,-2 H2 Z', Id), r);
      const dog = both(p(EARR, M, 9, K) + p('M76,-102 C108,-120 138,-108 146,-74 C130,-92 108,-94 86,-84 Z', Ml))
        + p(NECK, F1, 9, K) + clip('tur84n', NECK, p('M-140,40 H140 V104 C70,150 -70,150 -140,104 Z', Fd))
        + [[-150, 146, -80], [150, 146, 80]].map(a => sp(...a)).join('') + [[-104, 184, 200], [-54, 200, 188], [0, 206, 180], [54, 200, 172], [104, 184, 160]].map(a => sp(...a)).join('')
        + p(COL, W, 9, K) + clip('tur84c', COL, ln('M-146,172 C-76,218 76,218 146,172', S, 20)) + stitches([[-136, 146], [-70, 188], [70, 188], [136, 146]], 15, 5, 11, R, 5.5, .05, .95)
        + p(SK, F1, 9, K) + clip('tur84s', SK, p('M40,-112 C80,-80 92,-20 70,60 L40,130 H130 V-112 Z', Fd) + p('M-96,-60 C-80,-96 -40,-104 -8,-104 L-14,-40 C-40,-60 -70,-60 -96,-30 Z', Fl) + both(p('M14,-108 L10,-52 L30,-104 Z', Fd)))
        + p(MASK, M) + p('M-36,8 C-60,16 -72,36 -66,58 C-54,40 -44,30 -26,28 Z', Ml) + p('M-10,-30 C-14,-8 -20,6 -26,20 L-8,20 Z', Ml)
        + both(p('M22,-18 L84,-46 C84,-18 50,0 22,-18 Z', Md, 8, Md) + p('M34,-19 L76,-37 C74,-18 52,-9 34,-19 Z', E) + dot(56, -25, 7, Md) + dot(53, -27, 2.4, W) + p('M12,-24 C34,-34 58,-54 92,-62 L88,-46 C62,-42 40,-24 20,-14 Z', Md))
        + p('M-34,18 C-26,6 26,6 34,18 C36,40 16,52 0,54 C-16,52 -36,40 -34,18 Z', '#0C0607', 5, '#0C0607') + p('M-20,18 C-8,12 8,12 20,18 C10,24 -10,24 -20,18 Z', '#8A7A80')
        + both(ln('M0,54 V72 C14,92 44,92 62,72', '#0C0607', 8) + dot(34, 58, 3, Ml) + dot(48, 52, 3, Ml) + dot(44, 66, 3, Ml)) + ln('M-22,106 C-8,112 8,112 22,106', Ml, 6);
      const nm = (c, w) => text('TÜRKİYE', 250, 552, 100, "'Franklin Gothic Heavy','DejaVu Sans',sans-serif", 460, c, w);
      const sil = (c, w) => p(DOME, c, w, c) + nm(c, w + 6);
      return box(-14, -66, 528, 648) + rims(sil, K)
        + p(DOME, R, 9, K) + clip('tur84d', DOME, p('M250,-50 C258,8 312,34 376,72 C462,122 494,196 494,280 C494,372 450,430 400,470 H340 C420,420 462,360 462,280 C462,200 420,140 350,100 C300,72 262,40 250,-50 Z', Rd) + p('M250,-46 C242,8 188,34 124,72 C38,122 6,196 6,280 H22 C22,204 54,136 132,88 C200,48 244,20 250,-20 Z', Rl))
        + p(CRES, W, 9, K) + clip('tur84m', CRES, p('M337,82 A200,200 0 0 1 108,403 L124,396 A184,184 0 0 0 337,92 Z', S))
        + p(starD(250, 62, 50), K, 18, K) + p(starD(250, 62, 50), W) + facets(250, 62, 50, S)
        + at(250, 252, dog, 0, .88) + nm(K, 24) + nm(W, 0); } };

  return out;
};
