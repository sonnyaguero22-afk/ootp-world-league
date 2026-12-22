// The 1987 alternate marks (cap insignia and sleeve patches) of Havana, Kansas City, New Orleans, Houston, Mazatlán and Lima.
// `sym` closes a left half (from the top center to the bottom center) into a symmetrical outline around x = 250.
// `spine` gives points on a bent tube by length and width. `data-edge` marks the outline.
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
  // Catmull-Rom through points
  const curve = (P, n = 14) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
    for (let j = 0; j < n; j++) { const t = j / n; o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } } o.push(P[P.length - 1]); return o; };
  const lerp = (T, t) => { let i = 1; while (i < T.length - 1 && T[i][0] < t) i++; const [a, b] = [T[i - 1], T[i]], u = Math.min(1, Math.max(0, (t - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * u; };
  const spine = (pts, prof) => { const c = curve(pts), W = curve(prof, 8), L = [0]; for (let i = 1; i < c.length; i++) L.push(L[i - 1] + Math.hypot(c[i][0] - c[i - 1][0], c[i][1] - c[i - 1][1])); const len = L[L.length - 1];
    const pos = t => { const s = Math.min(1, Math.max(0, t)) * len; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return [0, 1].map(k => c[i - 1][k] + (c[i][k] - c[i - 1][k]) * u); };
    const dir = t => { const a = pos(t - .012), b = pos(t + .012), d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; };
    const w = t => lerp(W, t), P = (t, v) => { const q = pos(t), d = dir(t), k = v * w(t); return [q[0] - d[1] * k, q[1] + d[0] * k]; };
    const run = (a, b, v, n = 60) => Array.from({ length: n + 1 }, (_, i) => P(a + (b - a) * i / n, typeof v === 'function' ? v(i / n) : v));
    return { len, P, w, run, ang: t => { const d = dir(t); return Math.atan2(d[1], d[0]) * 180 / Math.PI; }, strip: (a, b, v0, v1) => poly([...run(a, b, v0), ...run(a, b, v1).reverse()]), body: poly([...run(0, 1, -1, 90), ...run(0, 1, 1, 90).reverse()]) }; };
  const sym = (P0, segs) => { let d = `M${P0}`; const pts = [P0]; for (const s of segs) { d += s.length === 1 ? ` L${s[0]}` : ` C${s.map(q => q.join()).join(' ')}`; pts.push(s[s.length - 1]); }
    const m = q => [500 - q[0], q[1]].join(); for (let i = segs.length - 1; i >= 0; i--) { const s = segs[i]; d += s.length === 1 ? ` L${m(pts[i])}` : ` C${m(s[1])} ${m(s[0])} ${m(pts[i])}`; } return d + ' Z'; };
  const flip = s => `<g transform="translate(500 0) scale(-1 1)">${s}</g>`;
  const both = s => s + flip(s);
  const mix = (a, b, t) => [0, 1].map(k => a[k] + (b[k] - a[k]) * t);

  // ---------- Havana: the car that would not die ----------
  out['havana_industriales_alt_1987.png'] = { colors: ['#000000', '#FFFFFF', '#1B62B5'], about: 'The front of an old American car, for the sleeve. After the revolution of 1959 and the American embargo that followed, neither new cars nor spare parts came from Detroit any more. Cuba\'s mechanics kept the big sedans of the 1940s and 1950s on the road with borrowed engines and parts they made themselves, and Cubans call them almendrones, big almonds. The people in this club\'s name are workers, and few things on the streets of Havana show their skill as well. The car is no particular make. The cog on its hood is from the club\'s first badge.',
    svg: () => { const K = '#0B0D12', B = '#1B62B5', BL = '#4C93E0', BH = '#A9D2FA', BD = '#0E3A75', C = '#F4F7FA', CM = '#B9C6D3', CD = '#6C7E91', CR = '#FBF3E0', CRD = '#D9CBA6', Y = '#F9B928', O = '#F47A20';
      const ROOF = sym([250, 44], [[[190, 44], [158, 56], [142, 92]], [[132, 120], [124, 150], [116, 184]], [[250, 200]]]);
      const GL = sym([250, 72], [[[200, 72], [176, 80], [166, 104]], [[158, 128], [152, 146], [148, 170]], [[190, 158], [220, 154], [250, 154]]]);
      const BODY = sym([250, 146], [[[196, 146], [152, 154], [118, 176]], [[70, 168], [26, 186], [14, 232]], [[6, 270], [8, 320], [18, 352]], [[60, 372], [160, 376], [250, 376]]]);
      const HOOD = sym([250, 150], [[[204, 150], [172, 158], [152, 176]], [[134, 200], [126, 230], [124, 262]], [[160, 244], [210, 240], [250, 240]]]);
      const GR = sym([250, 250], [[[190, 250], [140, 258], [112, 280]], [[98, 300], [104, 326], [126, 338]], [[170, 348], [210, 350], [250, 350]]]);
      const GI = sym([250, 270], [[[196, 270], [156, 276], [132, 290]], [[122, 302], [126, 316], [140, 322]], [[176, 330], [214, 331], [250, 331]]]);
      const BU = sym([250, 346], [[[170, 346], [80, 344], [4, 326]], [[-14, 340], [-14, 372], [2, 388]], [[80, 404], [170, 408], [250, 408]]]);
      const TI = 'M34,372 H112 V438 C112,452 100,458 88,458 H56 C42,458 34,450 34,438 Z', PL = 'M172,390 H328 L322,452 H178 Z';
      const sil = (c, w) => [ROOF, BODY, BU, PL].map(d => p(d, c, w, c)).join('') + both(p(TI, c, w, c));
      const cog = (x, y, r) => { const o = []; for (let i = 0; i < 12; i++) for (const [da, k] of [[-10, .8], [-6, 1.08], [6, 1.08], [10, .8]]) { const a = (i * 30 + da) * Math.PI / 180; o.push([x + r * k * Math.sin(a), y - r * k * Math.cos(a)]); } return p(poly(o), Y, 6, K) + dot(x, y, r * .42, B, 5, K); };
      const lamp = dot(66, 236, 45, C, 8, K) + p('M66,281 A45,45 0 0,1 30,209 L42,218 A31,31 0 0,0 66,267 Z', CD) + dot(66, 236, 31, '#FFE9A8', 6, K) + clip('hv87l', 'M35,236 a31,31 0 1,0 62,0 a31,31 0 1,0 -62,0 Z', [-20, -10, 0, 10, 20].map(v => ln(`M${66 + v},200 V272`, '#E2B95A', 3)).join('') + p('M34,226 L74,200 L92,204 L36,246 Z', '#FFFFFF')) + dot(66, 236, 31, 'none', 5, K)
        + p('M12,234 C14,192 44,176 76,178 C102,180 118,198 122,222 C106,202 88,192 68,193 C44,194 26,208 12,234 Z', B, 7, K) + ln('M30,206 C42,190 62,184 84,188', BH, 5);
      const teeth = range(9, i => { const x = 146 + i * 26; return p(`M${x - 9},266 C${x - 11},290 ${x - 9},314 ${x - 5},338 H${x + 5} C${x + 9},314 ${x + 11},290 ${x + 9},266 Z`, C, 5, K) + p(`M${x + 1},268 H${x + 7} C${x + 8},290 ${x + 7},314 ${x + 3},336 H${x + 1} Z`, CM); });
      const guard = p('M146,340 C146,322 178,322 178,340 L184,404 C182,420 142,420 140,404 Z', C, 7, K) + p('M166,330 C176,332 176,340 177,350 L181,402 C178,410 170,412 164,412 Z', CM) + ln('M154,342 L151,396', '#FFFFFF', 6);
      return box(-44, 16, 588, 470) + sil(K, 56) + sil(CR, 36) + sil(K, 14)
        + both(p(TI, '#22262E', 7, K) + [398, 412, 426, 440].map(y => ln(`M40,${y + 10} H106`, '#4B525E', 4)).join(''))
        + p(ROOF, CR, 9, K) + clip('hv87r', ROOF, p('M290,40 C340,50 360,100 384,190 H352 C340,130 330,84 290,60 Z', CRD))
        + p(GL, '#16283E', 7, K) + clip('hv87g', GL, p('M160,170 L214,66 H250 L196,170 Z M212,170 L266,66 H280 L226,170 Z', '#6FA9D8')) + ln(GL, K, 7) + ln('M250,72 V154', K, 6)
        + p(BODY, B, 9, K) + clip('hv87b', BODY, p('M0,300 C60,330 90,300 120,270 V390 H0 Z M500,300 C440,330 410,300 380,270 V390 H500 Z', BD) + both(ln('M118,190 C108,210 118,240 112,274', BD, 9))) + ln(BODY, K, 9)
        + p(HOOD, B, 7, K) + clip('hv87h', HOOD, p('M250,140 C204,148 172,160 160,176 C146,200 138,226 136,262 H176 C180,220 196,180 238,152 Z', BL) + p('M160,186 C152,206 148,226 147,250 L160,248 C161,226 166,206 176,186 Z', BH) + p('M262,140 C310,160 330,210 334,264 H390 C380,210 370,170 330,150 Z', BD)) + ln(HOOD, K, 7)
        + p('M243,150 H257 L262,196 H238 Z', C, 5, K) + cog(250, 214, 24)
        + p(GR, C, 8, K) + clip('hv87q', GR, p('M100,300 C160,352 340,352 400,300 V360 H100 Z', CM) + ln('M124,288 C160,262 210,260 250,260', '#FFFFFF', 7)) + p(GI, K, 7, K) + clip('hv87i', GI, teeth) + ln(GI, K, 7)
        + both(lamp + p('M30,296 C46,290 72,290 84,298 C80,314 40,314 30,296 Z', O, 6, K) + ln('M42,298 H62', '#FFD9A0', 4))
        + p(BU, C, 9, K) + clip('hv87u', BU, p('M-20,352 C80,372 170,376 250,376 S420,372 520,352 V420 H-20 Z', CM) + p('M-20,372 C80,390 170,394 250,394 S420,390 520,372 V420 H-20 Z', CD) + ln('M2,340 C80,356 170,358 250,358 S420,356 498,340', '#FFFFFF', 6)) + ln(BU, K, 9)
        + both(guard) + p(PL, B, 8, K) + p('M182,400 H318 L314,442 H186 Z', CR, 4, K)
        + `<text x="250" y="431" text-anchor="middle" font-family="Impact" font-size="29" textLength="118" lengthAdjust="spacingAndGlyphs" fill="${K}">LA HABANA</text>`; } };

  // ---------- Kansas City: the king's horn ----------
  out['ger_royals_alt_1987.png'] = { colors: ['#00685E', '#FDB515'], about: 'A crown on the bell of an alto saxophone, for the cap. Kansas City was the great jazz town of the 1930s, with music in more than a hundred of its clubs, many of them open all night under a political machine that looked the other way. Count Basie\'s band came out of it, and so did Charlie Parker, who was raised in the city and learned by listening behind the clubs on 12th Street. In a town where the bandleader was a Count, the crown of the Royals has a natural place to hang.',
    svg: () => { const G = '#FDB515', GL = '#FFDC7A', GH = '#FFF6D2', GD = '#C67A0A', GDD = '#7E4806', N = '#00685E', NL = '#2FA092', ND = '#003F39', K = '#04231F', W = '#FFFDF3';
      const S = spine([[62, 152], [96, 104], [156, 72], [208, 96], [226, 160], [238, 270], [252, 372], [290, 442], [350, 444], [386, 388], [396, 310], [408, 226]], [[0, 11], [.08, 13], [.2, 17], [.3, 24], [.45, 32], [.6, 39], [.74, 46], [.84, 52], [.92, 66], [1, 104]]);
      const E0 = S.P(1, 0), an = S.ang(1) + 90, bell = (c, w, k = 1, f = c) => at(...E0, an, `<ellipse rx="${106 * k}" ry="${30 * k}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`);
      const MP = 'M-10,-15 L18,-15 C40,-13 62,-8 84,2 C86,10 80,14 70,14 L-10,15 Z', m0 = S.P(0, 0), ma = S.ang(0) + 180;
      const CR = 'M-92,8 L-116,-92 L-62,-48 L-42,-122 L0,-58 L42,-122 L62,-48 L116,-92 L92,8 C40,26 -40,26 -92,8 Z', TIPS = [[-116, -98, 14], [-42, -130, 16], [42, -130, 16], [116, -98, 14]], cr = s => at(410, 206, an - 6, s, 1.08);
      const crownSil = (c, w) => cr(p(CR, c, w, c) + TIPS.map(([x, y, r]) => dot(x, y, r, c, w, c)).join(''));
      const cups = [[.36, 17], [.42, 18], [.48, 19], [.55, 20], [.61, 21], [.67, 22]];
      const side = [[.4, 1.75], [.46, 1.7], [.62, 1.65]];
      const keysSil = (c, w) => side.map(([t, v]) => dot(...S.P(t, v), 17, c, w, c)).join('');
      const sil = (c, w) => p(S.body, c, w, c) + at(...m0, ma, p(MP, c, w, c)) + bell(c, w) + crownSil(c, w) + keysSil(c, w);
      const cup = (x, y, r) => dot(x, y, r, GD, 7, K) + dot(x, y, r - 3, G) + p(`M${f1(x - r * .7)},${f1(y)} A${r * .7},${r * .7} 0 0,1 ${f1(x)},${f1(y - r * .7)}`, 'none', 4, GH) + dot(x, y, r * .45, W, 4, K);
      const band = (t, w = .014) => p(S.strip(t - w, t + w, -1.12, 1.12), GL, 6, K);
      return box(-14, -8, 590, 540) + sil(K, 56) + sil(W, 36) + sil(K, 14) + p('M240,150 L300,230 L350,330 L330,420 L260,380 Z', K, 12, K)
        + side.map(([t, v]) => { const [x, y] = S.P(t, v), a = S.P(t + .03, .8); return ln(`M${f1(x)},${f1(y)} L${a.map(f1)}`, K, 15) + ln(`M${f1(x)},${f1(y)} L${a.map(f1)}`, GL, 6) + dot(x, y, 16, N, 7, K) + dot(x - 4, y - 4, 5, NL); }).join('')
        + at(...m0, ma, p(MP, '#101A19', 7, K) + ln('M4,-7 L44,-4', '#5C7470', 5) + p('M14,-17 H34 V17 H14 Z', GL, 5, K))
        + p(S.body, G, 9, K) + clip('kc87s', S.body, p(S.strip(0, 1, -1.2, -.42), GD) + p(S.strip(.3, 1, -1.2, -.74), GDD) + p(S.strip(0, 1, .42, 1.2), GL) + p(S.strip(.02, .97, .6, .8), GH)
          + ln('M352,372 C372,352 366,322 388,304 C404,290 398,272 414,262 M376,340 C392,342 404,334 408,320 M384,308 C372,300 370,286 378,276 M400,282 C416,286 428,278 430,266 M360,366 C378,372 392,366 398,352', GDD, 5)) + ln(S.body, K, 9)
        + band(.27) + band(.31, .01) + band(.72) + band(.785, .01)
        + ln(poly(S.run(.33, .7, -.62, 30), false), K, 12) + ln(poly(S.run(.33, .7, -.62, 30), false), GL, 5)
        + cups.map(([t, r]) => cup(...S.P(t, -.02), r)).join('')
        + bell(K, 9, 1, GL) + bell(K, 6, .86, ND) + crownSil(K, 10)
        + cr(p(CR, G, 9, K) + clip('kc87c', CR, p('M-130,-140 H0 V40 H-130 Z', GL) + p('M-62,-48 L-42,-122 L-20,40 H-70 Z M42,-122 L62,-48 L50,40 H20 Z M116,-92 L92,8 L70,20 L62,-48 Z', G) + p('M42,-122 L62,-48 L66,40 H52 Z M116,-92 L92,30 H84 Z M-42,-122 L0,-58 V40 H-14 Z', GD)
            + p('M-100,-22 C-40,-6 40,-6 100,-22 L94,30 H-94 Z', N, 7, K) + p('M-98,-14 C-40,2 40,2 98,-14 V-6 C40,10 -40,10 -98,-6 Z', NL)) + ln(CR, K, 8)
          + [-58, 0, 58].map(x => at(x, 4 - Math.abs(x) * .1, 0, p('M0,-13 L14,0 L0,13 L-14,0 Z', GL, 5, K) + p('M0,-7 L-8,0 L0,2 Z', W))).join('') + TIPS.map(([x, y, r]) => dot(x, y, r, W, 7, K) + dot(x + 3, y + 4, r * .45, GL)).join('')); } };

  // ---------- New Orleans: the dive ----------
  out['new_orleans_pelicans_alt_1987.png'] = { colors: ['#EF4923', '#203468'], about: 'A brown pelican in its dive, for the sleeve. It is the state bird of Louisiana, and the only pelican that fishes by plunging from the air: it goes in bill first from as high as sixty feet, with sacs of air under the skin to cushion the blow. With a wing drawn up on either side, the bird falls in something like the shape of a fleur-de-lis, the city\'s flower, which the club put on its caps in 1947.',
    svg: () => { const N = '#203468', NL = '#3A5CA3', NH = '#7FA6D8', ND = '#14234C', K = '#0A1330', R = '#EF4923', RL = '#FF8A5C', RD = '#A82A10', Y = '#F7B733', YL = '#FFE3A0', YD = '#C27C14', W = '#FFF8EA', WD = '#D3D6DF';
      const fe = (a, b, w) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), n = [-dy / L * w, dx / L * w], q = (t, s) => [a[0] + dx * t + n[0] * s, a[1] + dy * t + n[1] * s].map(f1); return `M${q(0, -.7)} C${q(.4, -1.15)} ${q(.8, -1.1)} ${b.map(f1)} C${q(.9, .7)} ${q(.5, 1.1)} ${q(0, .7)} Z`; };
      // the right wing: flight feathers, two rows of coverts and the arm
      const F1 = [[[346, 214], [452, 64]], [[336, 214], [430, 26]], [[326, 214], [400, 4]], [[316, 216], [368, 2]], [[306, 220], [340, 20]], [[298, 226], [318, 48]]];
      const F2 = [[[356, 236], [434, 118]], [[344, 238], [406, 96]], [[332, 240], [376, 92]], [[318, 244], [346, 100]], [[304, 250], [320, 116]]];
      const F3 = [[[384, 232], [414, 166]], [[366, 246], [388, 158]], [[346, 258], [360, 158]], [[326, 268], [334, 164]], [[306, 278], [310, 174]]];
      for (const F of [F1, F2, F3]) for (const s of F) for (const q of s) q[0] = 262 + (q[0] - 262) * 1.42;
      const [P1, P2, P3] = [[F1, 28], [F2, 27], [F3, 24]].map(([F, w]) => F.map(([a, b]) => fe(a, b, w)));
      const ARM = 'M262,300 C316,292 387,270 418,226 C447,190 487,166 512,146 C504,196 478,254 430,294 C382,330 316,344 262,340 Z';
      const TAIL = [-24, 24, -12, 12, 0].map(x => fe([250 + x * .7, 170], [250 + x * 2.1, 52 + Math.abs(x) * .9], 17));
      const BD = sym([250, 120], [[[206, 130], [184, 190], [190, 250]], [[196, 300], [214, 330], [232, 350]], [[250, 360]]]);
      const NK = 'M206,290 C214,322 206,338 200,360 C190,392 206,420 236,424 C268,428 296,410 298,378 C300,346 286,322 296,286 C270,268 232,270 206,290 Z';
      const UB = 'M242,408 C262,424 284,412 292,396 C296,460 286,540 270,602 C268,618 250,620 252,604 C250,540 246,470 242,408 Z';
      const POU = 'M212,404 C182,430 170,476 186,520 C200,560 232,586 256,606 C262,540 258,470 250,408 Z';
      const tilt = s => `<g transform="rotate(-14 250 300)">${s}</g>`;
      const FILL = 'M262,300 L340,170 L420,110 L470,180 L410,290 Z';
      const sil = (c, w) => both([...P1, ...P2, ...P3, ARM, FILL].map(d => p(d, c, w, c)).join('')) + [...TAIL, BD, NK, UB, POU].map(d => p(d, c, w, c)).join('');
      const row = (P, F, cs, sh) => P.map((d, i) => p(d, cs[i % cs.length], 7, K) + ln(`M${mix(...F[i], .35).map(f1)} L${mix(...F[i], .86).map(f1)}`, sh[i % sh.length], 4)).join('');
      const wing = row(P1, F1, [N, ND], [NL, N]) + row(P2, F2, [NL], [NH]) + row(P3, F3, [R], [RL]);
      const arm = (id, c1, c2) => p(ARM, N, 8, K) + clip(id, ARM, p('M262,340 C316,340 376,326 424,286 C472,246 496,196 512,146 L530,150 V360 H262 Z', c1) + ln('M292,306 C352,296 408,272 438,236 C454,212 474,194 492,178', c2, 7)) + ln(ARM, K, 8);
      return box(-62, -58, 616, 710) + tilt(sil(K, 56) + sil(W, 36) + sil(K, 14)
        + TAIL.map((d, i) => p(d, i === 4 ? NL : N, 7, K)).join('')
        + wing + arm('no87a', ND, NL) + flip(wing + arm('no87b', NL, NH))
        + p(BD, N, 8, K) + clip('no87d', BD, p('M250,110 C206,130 180,190 190,250 C200,300 220,330 232,350 L240,350 C214,300 204,200 250,130 Z', NL) + range(4, r => range(5, i => p(`M${f1(196 + i * 27 + (r % 2) * 13 - 13)},${188 + r * 30} q13,24 26,0`, 'none', 5, r % 2 ? NH : NL)))) + ln(BD, K, 8)
        + p(POU, R, 8, K) + clip('no87p', POU, p('M212,404 C182,430 170,476 186,520 C200,560 232,586 256,606 L250,590 C214,556 200,500 222,430 Z', RL) + ln('M232,430 C222,480 228,530 250,574', RD, 6) + ln('M246,430 C238,480 244,520 254,556', RD, 6)) + ln(POU, K, 8)
        + p(UB, Y, 8, K) + clip('no87u', UB, p('M242,408 C246,470 250,540 252,610 L262,610 C264,540 264,470 262,420 Z', YL) + p('M296,396 C296,460 286,540 268,612 L262,612 C274,540 278,470 276,404 Z', YD)) + ln(UB, K, 8)
        + p(NK, W, 8, K) + clip('no87n', NK, p('M300,280 C284,322 306,350 300,384 C296,414 262,432 236,424 C270,412 280,380 272,350 C264,320 268,296 276,270 Z', WD) + p('M196,264 H304 V304 C286,296 276,312 262,302 C250,314 238,300 226,310 C218,300 206,308 196,304 Z', N, 6, K) + p('M214,346 C226,334 250,336 262,346 C250,352 226,356 214,346 Z', YL)) + ln(NK, K, 8)
        + dot(254, 378, 15, YL, 7, K) + dot(256, 381, 7, K) + dot(252, 376, 2.6, W) + ln('M232,366 C244,354 262,354 276,364', K, 8)); } };

  // ---------- Houston: a letter in orbit ----------
  out['houston_astros_alt_1987.png'] = { colors: ['#002D62', '#EB6E1F'], about: 'A cap letter for Space City: an H built like a spacecraft, with two wings of solar cells for the uprights and the ship between them for the bar. Houston had looked after one before. Skylab, the first American space station, lost one solar wing at its launch in May 1973 and had the other jammed shut, until two of its astronauts went outside and cut it loose, and Mission Control told them the power was coming in. In 1984 the Johnson Space Center was put in the lead for the next station.',
    svg: () => { const N = '#002D62', NM = '#0E4C96', NL = '#3C86D6', NH = '#A8D4FA', K = '#04142C', O = '#EB6E1F', OL = '#FFA45C', OH = '#FFD9AE', OD = '#A8420A', W = '#FFFFFF', G = '#DCE4EC', GD = '#8D9DB0';
      const L = 'M22,40 H206 V126 H176 V374 H206 V460 H22 V374 H52 V126 H22 Z', IN = 'M34,52 H194 V114 H164 V386 H194 V448 H34 V386 H64 V114 H34 Z', BAR = 'M140,192 H360 V308 H140 Z';
      const sk = s => `<g transform="matrix(1 0 -.13 1 33 0)">${s}</g>`;
      const out18 = s => `<g transform="translate(-20 0)">${s}</g>`, sil = (c, w) => both(out18(p(L, c, w, c))) + p(BAR, c, w, c) + dot(250, 250, 62, c, w, c) + p('M236,120 H264 V200 H236 Z', c, w, c) + dot(250, 116, 13, c, w, c);
      const cells = (id, fl) => { let s = ''; const xs = [34, 66, 99, 131, 162, 194];
        for (let j = 0; j < 12; j++) { const y = 52 + j * 33; for (let i = 0; i < 5; i++) { const g = ((fl ? 4 - i : i) + j * .8) % 7; s += p(`M${xs[i] + 2},${y + 2} H${xs[i + 1] - 2} V${y + 31} H${xs[i] + 2} Z`, g < 1.3 ? NL : g < 2.6 ? NM : N) + p(`M${xs[i] + 5},${y + 5} H${xs[i] + 15} L${xs[i] + 5},${y + 15} Z`, g < 1.3 ? NH : NL); } }
        return clip(id, IN, p('M20,30 H220 V470 H20 Z', K) + s); };
      const panel = (id, fl) => p(L, O, 9, K) + clip(id + 'f', L, ln('M22,42 H206 M24,40 V126 M54,126 V374 M24,374 V460', OH, 9) + ln('M22,458 H206 M204,40 V126 M174,126 V374 M204,374 V460', OD, 9)) + p(IN, K, 5, K) + cells(id, fl) + ln(IN, K, 6);
      const ribs = range(12, i => { const a = i * Math.PI / 6 + .26; return ln(`M${f1(250 + 22 * Math.cos(a))},${f1(250 + 22 * Math.sin(a))} L${f1(250 + 70 * Math.cos(a))},${f1(250 + 70 * Math.sin(a))}`, GD, 4); });
      return sk(`<rect data-edge="" x="-28" y="10" width="556" height="480" fill="none"/>` + sil(K, 56) + sil(W, 36) + sil(K, 14)
        + out18(panel('ho87a', 0)) + flip(out18(panel('ho87b', 1)))
        + p('M239,122 H261 V200 H239 Z', G, 6, K) + ln('M240,140 L260,158 L240,176', GD, 5) + dot(250, 116, 13, O, 7, K) + dot(246, 112, 4, OH)
        + p(BAR, O, 9, K) + p('M158,196 H342 V222 H158 Z', OL) + p('M158,202 H342 V210 H158 Z', OH) + p('M158,280 H342 V304 H158 Z', OD) + [176, 324].map(x => ln(`M${x},196 V304`, K, 5)).join('') + ln(BAR, K, 9)
        + at(250, 250, 0, at(-250, -250, 0, dot(250, 250, 80, G, 11, K) + clip('ho87d', 'M170,250 a80,80 0 1,0 160,0 a80,80 0 1,0 -160,0 Z', p('M160,250 A90,90 0 0,0 340,250 A96,70 0 0,1 160,250 Z', GD) + p('M170,250 A80,80 0 0,1 250,170 V184 A66,66 0 0,0 186,250 Z', W)) + dot(250, 250, 80, 'none', 8, K)
        + dot(250, 250, 63, W, 5, K) + clip('ho87e', 'M187,250 a63,63 0 1,0 126,0 a63,63 0 1,0 -126,0 Z', p('M250,187 A63,63 0 0,1 250,313 Z', G) + ribs) + dot(250, 250, 63, 'none', 5, K)
        + ln('M212,212 L250,250 L288,212 M250,250 V304', K, 10) + ln('M212,212 L250,250 L288,212 M250,250 V304', GD, 4) + dot(250, 250, 23, O, 8, K) + dot(244, 244, 7, OH)), .74)); } };

  // ---------- Mazatlán: the keeper ----------
  out['mazatlan_faroleros_alt_1987.png'] = { colors: ['#0B3C5D', '#F2A900'], about: 'The farolero himself, thirty years after a first crest that showed only his lighthouse. A light was first set on Cerro del Crestón in 1879, and it burned oil and kerosene in later years. The hill was still an island then, and was joined to the port by a breakwater only around 1930, so a keeper had the Pacific on every side. This one is the club\'s invention, with a lamp on his cap and the surf in his beard.',
    svg: () => { const N = '#0B3C5D', NL = '#1F6A9A', ND = '#062438', K = '#041722', Y = '#F2A900', YL = '#FFD766', YH = '#FFF2BE', YD = '#B06E00', S = '#C98352', SL = '#E9AE7C', SD = '#8E5230', B1 = '#2E7FB8', B2 = '#7CC0E4', B3 = '#D8F0FA', W = '#FFF8EA';
      const CAP = sym([250, 22], [[[170, 20], [84, 44], [52, 96]], [[40, 120], [62, 144], [92, 158]], [[96, 190]], [[150, 172], [200, 166], [250, 166]]]);
      const BANDC = sym([250, 134], [[[190, 134], [132, 142], [90, 160]], [[92, 206]], [[136, 190], [196, 182], [250, 182]]]);
      const VIS = sym([250, 178], [[[186, 178], [128, 186], [88, 206]], [[78, 226], [92, 240], [112, 244]], [[160, 222], [206, 218], [250, 218]]]);
      const FACE = sym([250, 190], [[[180, 190], [130, 200], [112, 216]], [[106, 270], [112, 330], [140, 370]], [[180, 400], [220, 410], [250, 410]]]);
      const EAR = 'M112,250 C88,236 76,252 82,276 C86,300 100,314 116,308 Z';
      const lock = (pts, w) => spine(pts, [[0, w * .1], [.08, w * .6], [.22, w], [.5, w * .92], [.8, w * .5], [1, 2]]);
      // the beard: waves of the left side, back to front, each curling over at its tip
      const LK = [
        [lock([[118, 262], [84, 310], [66, 360], [40, 384], [18, 366], [30, 346]], 25), B1], [lock([[124, 310], [96, 370], [82, 420], [52, 444], [26, 426], [40, 404]], 28), NL],
        [lock([[142, 350], [124, 410], [118, 464], [88, 494], [58, 480], [70, 456]], 31), B1], [lock([[178, 370], [168, 440], [170, 500], [142, 540], [108, 530], [118, 504]], 33), NL],
        [lock([[222, 380], [214, 460], [222, 530], [204, 580], [168, 580], [172, 552]], 35), B1]];
      const MID = spine([[250, 370], [250, 460], [254, 540], [262, 596], [250, 624]], [[0, 26], [.3, 34], [.6, 28], [.85, 14], [1, 2]]);
      const MU = lock([[256, 336], [206, 330], [158, 352], [118, 384], [84, 372], [94, 350]], 27);
      const FILL = 'M120,300 L250,380 V560 L140,470 Z';
      const BR = 'M226,256 C200,236 160,236 130,258 C126,268 130,276 138,276 C164,260 196,264 222,280 C232,276 232,264 226,256 Z';
      const sil = (c, w) => [CAP, BANDC, VIS, FACE, MID.body].map(d => p(d, c, w, c)).join('') + both(p(EAR, c, w, c) + p(FILL, c, w, c) + LK.map(([l]) => p(l.body, c, w, c)).join('') + p(MU.body, c, w, c));
      const hair = (l, c, id) => p(l.body, c, 8, K) + clip(id, l.body, p(l.strip(0, 1, -.05, -.55), c === B1 ? B2 : B1) + p(l.strip(0, 1, -.55, -1.3), B3) + ln(poly(l.run(.05, .8, .35, 24), false), c === B1 ? NL : N, 5)) + ln(l.body, K, 8);
      const side = k => LK.map(([l, c], i) => hair(l, c, `mz87${k}${i}`)).join('');
      const eye = p('M150,286 C164,272 194,274 208,290 C194,300 166,300 150,286 Z', W, 7, K) + dot(181, 287, 9.5, N) + dot(181, 287, 5, K) + dot(178, 284, 2.4, W) + ln('M146,284 C162,268 196,270 212,290', K, 9) + ln('M156,308 C170,314 188,314 200,308', SD, 5) + ln('M138,284 L122,276 M138,292 L122,294', SD, 5);
      const rays = [-64, -32, 0, 32, 64].map(a => at(250, 104, a, p('M-7,-34 L0,-62 L7,-34 Z', YL, 5, K))).join('');
      return box(-20, -8, 540, 662) + sil(K, 58) + sil(Y, 38) + sil(K, 16)
        + both(p(EAR, S, 8, K) + ln('M104,262 C94,260 92,276 100,290', SD, 6)) + p(FACE, S, 8, K) + clip('mz87f', FACE, p('M110,190 H250 V420 H110 Z', SL) + p('M100,190 H400 V236 C340,226 160,226 100,250 Z', SD) + p('M250,240 C268,270 272,300 282,320 L250,344 Z', SD) + p('M392,220 C384,270 384,320 372,380 H352 C368,320 366,270 360,230 Z', SD))
        + both(eye) 
        + side('l') + flip(side('r')) + p(MID.body, NL, 8, K) + clip('mz87m', MID.body, p(MID.strip(0, 1, .2, 1.3), B2) + p(MID.strip(0, 1, .65, 1.3), B3)) + ln(MID.body, K, 8)
        + p('M218,374 C236,364 264,364 282,374 C268,392 232,392 218,374 Z', '#5A1E1A', 7, K)
        + [0, 1].map(i => { const h = p(MU.body, B2, 8, K) + clip('mz87u' + i, MU.body, p(MU.strip(0, 1, .15, 1.3), B3) + p(MU.strip(0, 1, -1.3, -.5), B1)) + ln(MU.body, K, 8); return i ? flip(h) : h; }).join('')
        + p('M232,270 C228,296 212,312 214,328 C220,344 280,344 286,328 C288,312 272,296 268,270 Z', SL, 0) + ln('M234,276 C230,300 213,312 214,328 C220,344 236,338 250,342 C264,338 280,344 286,328 C287,312 270,300 266,276', K, 7) + p('M240,276 C240,300 236,316 246,322 C256,318 254,300 254,276 Z', '#FBD2A6')
        + both(p(BR, B3, 7, K) + ln('M150,258 C172,248 196,252 214,264', B2, 5))
        + p(CAP, N, 9, K) + clip('mz87c', CAP, p('M250,16 C170,18 84,40 50,100 L74,128 C100,76 170,48 250,50 Z', NL) + p('M250,16 C330,18 410,40 456,110 L410,170 C400,100 340,60 270,50 Z', ND) + both(ln('M100,140 C104,112 120,92 146,78', K, 6))) + ln(CAP, K, 9)
        + p(BANDC, Y, 8, K) + clip('mz87b', BANDC, p('M80,190 C180,160 320,160 420,190 V216 H80 Z', YD) + ln('M100,166 C160,148 200,144 250,144', YH, 6)) + ln(BANDC, K, 8)
        + p(VIS, '#0A141C', 9, K) + clip('mz87v', VIS, p('M96,214 C160,188 210,186 260,186 L256,198 C200,198 150,204 104,228 Z', '#54748A')) + ln(VIS, K, 9)
        + rays + p('M222,152 H278 L272,134 H228 Z', YL, 7, K) + dot(250, 106, 30, YH, 8, K) + dot(250, 106, 19, YL) + p('M250,88 C264,104 262,118 250,124 C238,118 236,104 250,88 Z', '#F47A20') + p('M224,84 H276 L262,66 H238 Z', YL, 7, K) + ln('M232,86 V136 M268,86 V136', K, 5); } };

  // ---------- Lima: the chessboard tunic ----------
  out['lima_incas_alt_1987.png'] = { colors: ['#7A1F2B', '#D9A62E'], about: 'An army\'s uniform, hung on a bat. When the Inca Atahualpa came to meet Francisco Pizarro at Cajamarca in 1532, Pizarro\'s secretary, Francisco de Jerez, wrote that the first of his troops wore livery like a chessboard. Tunics of that kind survive, woven in dark and light squares under a red yoke that steps down to a point. It was one of a few standard patterns made by the empire\'s own weavers. The club\'s sleeve patch has it in maroon and adds a hem of gold.',
    svg: () => { const M = '#7A1F2B', ML = '#A8394A', MD = '#4A0F18', K = '#1E0609', G = '#D9A62E', GL = '#FFDB7C', C = '#FFF6E4', CD = '#DCC7A0', WO = '#C98F4E', WL = '#EDC48A', WD = '#8A5524';
      // the cloth: u across (0-10), v down (0-11), hanging from the bat with a soft wave
      const X = (u, v) => 250 + (u - 5) * (34 + v * .75) + Math.sin(v * .35 + 1) * (u - 5) * .6, Yy = (u, v) => 70 + v * 36 + Math.sin(u * 1.257) * (1.2 + v * .75);
      const line = (a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const q = mix(a, b, i / n); return [X(...q), Yy(...q)]; });
      const shape = A => poly(A.flatMap((q, i) => line(q, A[(i + 1) % A.length]))), cell = (u, v, w = 1, h = 1) => shape([[u, v], [u + w, v], [u + w, v + h], [u, v + h]]);
      const CLO = cell(0, 0, 10, 11), FR = cell(0, 10.8, 10, .85);
      const step = k => { const a = [[k, 0]]; for (let i = 0; i + k < 5; i++) a.push([i + k, i + 1], [i + 1 + k, i + 1]); return shape([...a, ...a.map(([u, v]) => [10 - u, v]).reverse().slice(1)]); };
      const zig = range(10, i => p(shape([[i, 9.9], [i + .5, 9.15], [i + 1, 9.9]]), i % 2 ? MD : M));
      const BAT = 'M-34,58 C-36,46 -20,46 -18,54 L70,57 C190,50 330,34 500,30 C544,30 548,96 500,98 C330,96 190,82 70,75 L-18,78 C-20,86 -36,86 -34,74 Z';
      const fringe = range(31, i => { const u = i / 3, x = X(u, 11), y = Yy(u, 11); return p(`M${f1(x - 5)},${f1(y - 4)} L${f1(x + 5)},${f1(y - 4)} L${f1(x + 4)},${f1(y + 24)} L${f1(x - 4)},${f1(y + 24)} Z`, i % 2 ? G : GL, 4, K); });
      const sil = (c, w) => [CLO, FR].map(d => p(d, c, w, c)).join('') + at(250, 64, 0, at(-250, -64, 0, p(BAT, c, w / .87, c)), .87);
      const weave = range(64, i => ln(poly(line([0, i / 6], [10, i / 6], 24), false), 'rgba(30,6,9,.13)', 2.4));
      const fold = (u, w, c) => p(shape([[u, 0], [u + w * .5, 0], [u + w, 11], [u - w * .3, 11]]), c);
      let sq = ''; for (let v = 0; v < 9; v++) for (let u = 0; u < 10; u++) { const d = (u + v) % 2; sq += p(cell(u, v), d ? MD : C) + (d ? p(cell(u + .12, v + .12, .76, .14), '#7B2A36') : p(cell(u + .1, v + .78, .8, .14), CD)); }
      return box(-28, 6, 554, 526) + sil(K, 56) + sil(C, 36) + sil(K, 14)
        + at(250, 64, 0, at(-250, -64, 0, p(BAT, WO, 10, K) + clip('li87b', BAT, p('M-40,40 H560 V52 C330,52 190,64 70,64 L-40,62 Z', WL) + p('M-40,76 L70,70 C190,76 330,84 560,82 V110 H-40 Z', WD) + ln('M440,58 C470,54 500,56 520,62 M450,70 C480,68 500,70 516,74', WD, 4)) + ln(BAT, K, 10)), .87)
        + fringe + p(CLO, C, 9, K) + clip('li87c', CLO, sq
          + p(cell(0, 9, 10, 2), G, 6, K) + p(cell(0, 9.02, 10, 1), GL) + zig + ln(poly(line([0, 9.95], [10, 9.95], 24), false), K, 5) + range(10, i => p(shape([[i + .5, 10.12], [i + .85, 10.47], [i + .5, 10.82], [i + .15, 10.47]]), M, 4, K))
          + p(step(0), M, 8, K) + p(step(1), ML, 6, GL) + p(shape([[3, 0], [7, 0], [7, 1], [6, 1], [6, 2], [4, 2], [4, 1], [3, 1]]), M)
          + weave + fold(1.4, .8, 'rgba(30,6,9,.2)') + fold(8.2, .9, 'rgba(30,6,9,.28)') + fold(3, .5, 'rgba(255,255,255,.16)') + fold(6.6, .6, 'rgba(30,6,9,.13)') + p(cell(9.4, 0, .7, 11), 'rgba(30,6,9,.3)') + p(cell(0, 0, 10, .45), 'rgba(30,6,9,.35)'))
        + p(shape([[4.3, 0], [5.7, 0], [5.08, 3.1], [4.92, 3.1]]), K, 7, K) + ln(poly([...line([4.05, .1], [4.86, 3.4]), ...line([5.14, 3.4], [5.95, .1])], false), G, 6)
        + both(p(shape([[-.05, .5], [.42, .9], [.42, 3.1], [-.05, 3.6]]), K, 8, K) + ln(poly([...line([0, .3], [.55, .8]), ...line([.55, 3.2], [0, 3.8])], false), G, 6)) + ln(CLO, K, 9); } };

  return out;
};
