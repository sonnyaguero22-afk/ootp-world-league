// The 1986 alternate marks (cap insignia and sleeve patches) of Maracaibo, Pyongyang, Jakarta, Bangkok and Hiroshima.
// Bodies that bend (toes, lizard, trunk, carp) are tubes along a spine: `spine` gives points on them by length and width.
// `data-edge` marks the outline.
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

  // ---------- Maracaibo: the eagle takes the lightning ----------
  out['maracaibo_águilas_alt_1986.png'] = { colors: ['#111111', '#20D0C6', '#FFFFFF'], about: 'An eagle\'s foot closing on a bolt of the Catatumbo lightning, for the cap. The storms at the mouth of the Catatumbo River flash over Lake Maracaibo on something like 150 nights a year, and can be seen from so far that they are called the Lighthouse of Maracaibo. The lightning is on the coat of arms of Zulia, the state around the city, and in its anthem. The club has worn it since the beginning; this time the eagle has caught it.',
    svg: () => { const K = '#111111', T = '#20D0C6', TL = '#8CF3EA', TD = '#0F9A94', W = '#FFFFFF', Y = '#F4B13A', YL = '#FFDC8A', YD = '#C47A12', F = '#2A3236', FL = '#56646A';
      const BP = [[-345, 62], [-40, -84], [-58, -6], [132, -92], [112, -12], [350, -84], [52, 104], [70, 24], [-112, 112], [-90, 30]].map(([x, y]) => [262 + x * .97 + y * .34, 312 - x * .24 + y * 1.38]), BOLT = poly(BP), mix = (a, b, u) => [0, 1].map(k => BP[a][k] + (BP[b][k] - BP[a][k]) * u);
      const LEG = 'M140,-96 L176,-74 L196,-112 L222,-78 L250,-118 L276,-78 L306,-112 L324,-74 L366,-96 C376,-10 360,70 330,132 L310,112 L298,152 L276,126 L256,160 L238,126 L214,150 L206,110 L184,128 C152,66 136,-10 140,-96 Z';
      const toe = (pts, w = 1) => spine(pts, [[0, 31 * w], [.25, 28 * w], [.5, 29 * w], [.75, 26 * w], [1, 21 * w]]);
      const A = toe([[236, 150], [180, 172], [128, 216], [98, 290], [106, 346]]), B = toe([[256, 160], [252, 214], [246, 280], [250, 350], [270, 404]], 1.06), C = toe([[280, 150], [340, 166], [398, 208], [424, 278], [410, 334]]);
      const CL = 'M-14,-25 C18,-30 60,-12 84,34 C50,22 18,26 -14,24 Z', CLm = 'M-14,24 C18,29 60,12 84,-34 C50,-22 18,-26 -14,-25 Z';
      const claws = [[A, CLm], [B, CLm], [C, CL]];
      const cl = (S, d, c, w, more = '') => at(...S.P(1, 0), S.ang(1), p(d, c, w, more ? K : c) + more, 1.12);
      const sil = (c, w) => [BOLT, LEG, A.body, B.body, C.body].map(d => p(d, c, w, c)).join('') + claws.map(([S, d]) => cl(S, d, c, w / 1.12)).join('');
      const scute = (S, id) => p(S.body, Y, 9, K) + clip(id, S.body, p(S.strip(0, 1, .35, 1.2), YL) + p(S.strip(0, 1, -1.2, -.4), YD) + range(7, i => { const t = .3 + i * .1; return ln(poly([S.P(t, -1.1), S.P(t + .035, 0), S.P(t, 1.1)], false), K, 5); })) + ln(S.body, K, 8);
      const feather = (x, y, a, k, c) => at(x, y, a, p('M0,-34 C20,-18 20,16 0,40 C-20,16 -20,-18 0,-34 Z', c, 5, K) + ln('M0,-20 V26', FL, 4), k);
      const rows = [-98, -66, -34, -2, 30, 62, 94];
      return box(-116, -152, 742, 682) + sil(K, 58) + sil(W, 38) + sil(K, 14)
        + p(BOLT, T, 10, K) + clip('mb86b', BOLT, p(poly([BP[0], BP[1], BP[2], BP[3], BP[4], BP[5], mix(5, 6, .28), mix(4, 7, .4), mix(3, 7, .45), mix(2, 9, .35), mix(1, 9, .5)]), TL) + p(poly([BP[0], BP[9], BP[8], BP[7], BP[6], BP[5], mix(6, 4, .3), mix(7, 3, .22), mix(8, 2, .25), mix(9, 1, .25)]), TD) + ln(poly([mix(0, 1, .3), mix(0, 1, .78)].map(q => [q[0] + 8, q[1] + 18]), false) + poly([mix(4, 5, .3), mix(4, 5, .72)].map(q => [q[0] + 4, q[1] + 18]), false), W, 8)) + ln(BOLT, K, 9)
        + claws.map(([S, d]) => cl(S, d, F, 9, p(d === CL ? 'M0,-14 C24,-16 48,-4 62,14 C40,4 18,-2 0,0 Z' : 'M0,14 C24,16 48,4 62,-14 C40,-4 18,2 0,0 Z', FL))).join('')
        + scute(A, 'mb86t') + scute(C, 'mb86u') + scute(B, 'mb86v')
        + p(LEG, K, 9, K) + clip('mb86l', LEG, rows.map((y, j) => range(9, i => { const x = 132 + i * 32 + (j % 2) * 16; return feather(x, y, (x - 258) * -.09, 1.02, j === 6 ? T : x < 206 ? FL : x > 316 ? '#171C1F' : F); })).reverse().join('')) + ln(LEG, K, 9); } };

  // ---------- Pyongyang: the orchid named for the ruler ----------
  out['pyongyang_supreme_leaders_alt_1986.png'] = { colors: ['#560F73', '#FFEA01', '#D3222A'], about: 'A flower named after a dictator. President Sukarno of Indonesia gave Kim Il Sung this violet orchid when he visited in 1965, and it was called Kimilsungia. North Korea began growing it in 1975, showed it to the public in 1977, and made it one of the symbols of its ruler. The 1986 cap badge sets it in ears of rice tied with a red ribbon, like those on the arms of the state, with the city\'s name in Hangul (평양). It looks harmless, and that was the use of it. In 1986 Kim had ruled for nearly four decades, his son had been named to follow him, and a one-party state that allowed no opposition held its critics, often with their whole families, in prison camps. The badge is what that state would have approved, and is kept as a record of it.',
    svg: () => { const D = '#560F73', DD = '#360649', M = '#8B2FAE', L = '#B565D2', H = '#E3B4F0', K = '#1C0427', Y = '#FFEA01', YL = '#FFF9A8', YD = '#D9A400', R = '#D3222A', RL = '#F0605A', RD = '#8F0F1B', cx = 250, cy = 240, k = 1.08;
      const SEP = 'M-16,0 C-58,-50 -52,-128 0,-186 C52,-128 58,-50 16,0 Z', PET = 'M-14,4 C-70,-26 -108,-84 -84,-138 C-64,-184 -22,-196 6,-190 C60,-184 98,-146 92,-94 C86,-46 48,-14 14,4 Z', PETm = 'M14,4 C70,-26 108,-84 84,-138 C64,-184 22,-196 -6,-190 C-60,-184 -98,-146 -92,-94 C-86,-46 -48,-14 -14,4 Z';
      const LIP = 'M-20,-6 C-58,-8 -78,22 -66,58 C-54,64 -44,60 -36,54 C-54,96 -34,134 0,160 C34,134 54,96 36,54 C44,60 54,64 66,58 C78,22 58,-8 20,-6 Z';
      const vein = (n, len, sp) => range(n, i => { const u = (i - (n - 1) / 2) / ((n - 1) / 2); return ln(`M${f1(u * 8)},-14 C${f1(u * sp * .9)},${f1(-len * .35)} ${f1(u * sp * 1.05)},${f1(-len * .65)} ${f1(u * sp * .62)},${f1(-len * (.88 - .12 * u * u))}`, D, 4); });
      // lit: which half catches the light (-1 left, 1 right), 0 in shadow
      const petal = (a, d, id, n, len, sp, lit) => at(cx, cy, a, p(d, M, 9, K) + clip(id, d, p(`M${lit > 0 ? 0 : -140},20 L0,-210 H${lit > 0 ? 140 : 0} V20 Z`, lit ? L : '#74209A') + (lit && n === 7 ? ln(lit > 0 ? 'M70,-76 C80,-112 62,-146 34,-164' : 'M-70,-76 C-80,-112 -62,-146 -34,-164', H, 11) : '') + vein(n, len, sp)) + ln(d, K, 8), k);
      const PARTS = [[0, SEP], [218, SEP], [142, SEP], [-74, PET], [74, PETm]];
      const ang = a => a * Math.PI / 180, stem = s => { const o = []; for (let a = 176; a >= 38; a -= 3) o.push([cx + s * 226 * Math.sin(ang(a)), 250 - 226 * Math.cos(ang(a))]); return poly(o, false); };
      const G = 'M0,16 C-19,6 -18,-20 0,-36 C18,-20 19,6 0,16 Z';
      const ears = (s, g) => range(16, i => { const a = 158 - i * 7.6, q = r => [cx + s * r * Math.sin(ang(a)), 250 - r * Math.cos(ang(a))], t = s * (a - 90); return g(...q(206), t - s * 24) + g(...q(246), t + s * 26); }) + g(cx + s * 226 * Math.sin(ang(34)), 250 - 226 * Math.cos(ang(34)), s * -58);
      const RIB = 'M112,424 C200,456 300,456 388,424 L396,494 C304,528 196,528 104,494 Z', TA = s => `M${250 + s * 128},438 L${250 + s * 214},408 L${250 + s * 196},448 L${250 + s * 226},480 L${250 + s * 128},504 Z`;
      const ST = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 19 : 46, a = i * Math.PI / 5; return [250 + r * Math.sin(a), -r * Math.cos(a)]; });
      const gs = (c, w) => (x, y, a) => at(x, y, a, p(G, c, w, c));
      const sil = (c, w) => ears(1, gs(c, w)) + ears(-1, gs(c, w)) + PARTS.map(([a, d]) => at(cx, cy, a, p(d, c, w, c), k)).join('') + [RIB, TA(1), TA(-1), poly(ST), 'M250,30 V460 H120 L60,300 L120,120 Z M250,460 H380 L440,300 L380,120 L250,30 Z'].map(d => p(d, c, w, c)).join('');
      const grain = (x, y, a) => at(x, y, a, p(G, Y, 6, K) + p('M0,12 C-13,4 -12,-16 0,-28 Z', YL) + p('M2,12 C15,4 14,-16 2,-28 Z', YD) + ln('M0,10 V-24', K, 2.5) + ln(G, K, 5));
      const text = o => `<text x="259" y="500" text-anchor="middle" font-family="'Malgun Gothic','WenQuanYi Zen Hei'" font-weight="700" font-size="66" letter-spacing="18" ${o}>평양</text>`;
      return box(-30, -86, 560, 632) + sil(K, 54) + sil(Y, 36) + sil(K, 22) + sil(D, 6)
        + [1, -1].map(s => ln(stem(s), K, 14) + ln(stem(s), YD, 6)).join('') + ears(1, grain) + ears(-1, grain)
        + p(poly(ST), R, 9, K) + range(5, i => p(poly([[250, 0], ST[i * 2], ST[(i * 2 + 9) % 10]]), RL) + p(poly([[250, 0], ST[i * 2], ST[(i * 2 + 1) % 10]]), RD)) + ln(poly(ST), K, 7)
        + petal(0, SEP, 'py86a', 5, 180, 34, -1) + petal(218, SEP, 'py86b', 5, 180, 34, 1) + petal(142, SEP, 'py86c', 5, 180, 34, 0)
        + petal(-74, PET, 'py86d', 7, 186, 66, 1) + petal(74, PETm, 'py86e', 7, 186, 66, -1)
        + at(cx, cy, 0, p(LIP, D, 9, K) + clip('py86l', LIP, p('M-80,-10 H0 V170 C-20,120 -50,60 -80,60 Z', '#74209A') + p('M-26,-10 H26 L20,70 L0,96 L-20,70 Z', Y) + p('M0,-10 H26 L20,70 L0,96 Z', YD) + ln('M-8,20 V62 M8,20 V62 M0,24 V78', DD, 4) + ln('M-30,74 C-34,100 -20,124 -4,140 M-54,10 C-62,24 -60,38 -56,46', L, 7) + ln('M30,74 C34,100 20,124 4,140', M, 5)) + ln(LIP, K, 8)
          + p('M-24,2 C-30,-30 -14,-46 0,-46 C14,-46 30,-30 24,2 C10,14 -10,14 -24,2 Z', H, 8, K) + p('M0,-40 C12,-38 22,-24 19,0 C12,6 6,8 0,8 Z', L) + p('M-8,-6 C-8,-16 8,-16 8,-6 C6,2 -6,2 -8,-6 Z', D, 4, K), k)
        + [1, -1].map(s => p(TA(s), s > 0 ? RD : R, 9, K)).join('') + p(RIB, R, 9, K) + clip('py86r', RIB, p('M100,424 C200,456 300,456 400,424 V440 C300,472 200,472 100,440 Z', RL) + p('M100,480 C196,514 304,514 400,480 V530 H100 Z', RD)) + ln(RIB, K, 8)
        + text(`fill="${K}" stroke="${K}" stroke-width="13" stroke-linejoin="round"`) + text(`fill="${Y}"`); } };

  // ---------- Jakarta: the dragon makes the J ----------
  out['jakarta_komodos_alt_1986.png'] = { colors: ['#1D556C', '#FFC001'], about: 'A Komodo dragon hangs in the shape of a J, with its head for the bar of the letter and its tail for the hook. Down its back runs a row of slanted, S-shaped blades in the manner of parang, a batik pattern once kept for the royal families of central Java. The dragon was a favorite of the New Order, the military-backed government of President Suharto: a museum of Indonesian animals built in the shape of a giant Komodo opened at the Taman Mini park in Jakarta in 1978, and the lizards\' own islands, far to the east, became a national park in 1980.',
    svg: () => { const B = '#1D556C', BL = '#3A86A0', BH = '#8CCBDB', BD = '#0F3546', K = '#061A23', Y = '#FFC001', YL = '#FFE27A', W = '#FFFFFF', RD = '#6E1410';
      const S = spine([[262, 78], [318, 92], [342, 150], [346, 230], [342, 320], [312, 402], [236, 440], [156, 412], [122, 346], [138, 292], [176, 290]], [[0, 44], [.08, 45], [.17, 54], [.3, 66], [.42, 60], [.52, 47], [.62, 38], [.74, 29], [.86, 18], [.95, 9], [1, 3]]);
      const UH = 'M314,46 C276,14 214,12 184,30 C150,34 104,44 74,62 C62,72 64,86 78,92 C120,92 166,100 206,112 L300,126 Z';
      const LJ = 'M212,104 C170,116 126,124 92,128 C84,140 92,152 108,154 C160,158 220,156 290,132 L296,96 Z', MO = 'M100,84 L230,96 L226,132 L104,140 Z';
      const TG = 'M176,112 C130,112 96,104 60,112 C36,118 24,110 8,96 C14,112 20,120 30,124 C18,128 8,136 0,150 C20,138 40,134 62,130 C98,124 132,128 176,126 Z';
      const limb = pts => spine(pts, [[0, 34], [.35, 31], [.6, 23], [.85, 20], [1, 22]]);
      const LB = [limb([[372, 176], [430, 158], [462, 112], [452, 66]]), limb([[318, 196], [262, 206], [228, 246], [226, 288]]), limb([[372, 318], [432, 330], [470, 372], [474, 420]])];
      const foot = (q, c, w) => at(...q.P(1, 0), q.ang(1), [-58, -29, 0, 29, 56].map(t => at(0, 0, t, c ? p('M0,-10 L34,-9 L62,0 L34,9 L0,10 Z', c, w, c) : p('M28,-9 C44,-12 58,-6 68,6 C54,4 42,8 28,9 Z', Y, 6, K) + p('M0,-11 L30,-10 C38,-6 38,6 30,10 L0,11 Z', B, 7, K) + ln('M8,-4 L28,-4', BL, 5))).join(''));
      const sil = (c, w) => [S.body, UH, LJ, MO, TG].map(d => p(d, c, w, c)).join('') + LB.map(q => p(q.body, c, w, c) + foot(q, c, w)).join('');
      const legs = LB.map((q, i) => foot(q) + p(q.body, B, 9, K) + dot(...q.P(1, 0), 17, B) + clip('jk86g' + i, q.body, p(q.strip(0, 1, i === 1 ? .3 : -1.2, i === 1 ? 1.2 : -.3), BL) + p(q.strip(0, 1, i === 1 ? -1.2 : .4, i === 1 ? -.4 : 1.2), BD) + range(6, j => dot(...q.P(.38 + j * .1, j % 2 ? .25 : -.2), 4, BH)))).join('');
      const blade = t => at(...S.P(t, 0), S.ang(t), p('M-34,38 C-10,34 -14,12 -2,0 C8,-12 6,-32 34,-38 C24,-24 26,-8 14,6 C4,18 2,36 -34,38 Z', Y, 5, K) + ln('M-14,26 C0,18 2,4 12,-8', YL, 5), S.w(t) / 58);
      const ts = []; for (let t = .15; t < .93; t += S.w(t) * .74 / S.len) ts.push(t);
      const pebb = range(43, i => { const u = .12 + i * .02; return [-.8, .8].map(v => dot(...S.P(u, v), Math.max(1.5, S.w(u) * .075), v > 0 ? BH : BL)).join(''); });
      return box(-34, -36, 610, 556) + sil(K, 56) + sil(W, 36) + p('M184,316 L262,330 L262,370 L220,392 L170,370 L162,330 Z', W, 14, W) + sil(K, 14) + legs
        + p(S.body, B, 9, K) + clip('jk86b', S.body, p(S.strip(.13, 1, .55, 1.2), BL) + p(S.strip(.17, 1, -1.2, -.55), BD) + p(S.strip(0, .17, -1.2, -.6), BL) + p(S.strip(0, .13, .45, 1.2), BD) + pebb + ts.map(blade).join('')) + ln(S.body, K, 9)
        + p(MO, RD, 8, K) + p(TG, Y, 6, K) + ln('M150,118 C110,116 86,114 56,121', YL, 4)
        + [[112, 0], [136, 2], [160, 4], [184, 8]].map(([x, y]) => p(`M${x - 9},${88 + y} L${x + 1},${108 + y} L${x + 9},${90 + y} Z`, W, 5, K)).join('')
        + p(LJ, B) + clip('jk86j', LJ, p('M80,140 C160,150 230,146 300,118 V170 H80 Z', BD) + ln('M112,136 C150,134 180,130 208,122', BL, 7) + [240, 262].map(x => dot(x, 128, 4, BH)).join('')) + ln('M212,104 C170,116 126,124 92,128 C84,140 92,152 108,154 C160,158 220,156 284,134', K, 8)
        + p(UH, B) + clip('jk86u', UH, p('M60,70 C110,40 150,34 186,28 C220,10 272,10 326,52 L318,66 C262,34 214,36 188,52 C150,58 110,60 74,78 Z', BL) + p('M70,84 C130,78 200,96 292,112 V130 H70 Z', BD) + [[214, 86], [238, 78], [246, 98], [262, 88], [270, 108], [262, 64], [226, 100], [150, 70], [128, 74], [170, 78]].map(([x, y]) => dot(x, y, 4.5, BH)).join('')) + ln('M314,46 C276,14 214,12 184,30 C150,34 104,44 74,62 C62,72 64,86 78,92 C120,92 166,100 206,112 L244,118', K, 8)
        + dot(90, 72, 6, K) + ln('M172,42 C190,38 212,42 226,56', K, 12) + p('M180,54 C192,44 212,46 220,62 C208,72 188,70 180,54 Z', Y, 7, K) + p('M200,50 L205,59 L200,68 L195,59 Z', K); } };

  // ---------- Bangkok: the war elephant ----------
  out['bangkok_elephants_alt_1986.png'] = { colors: ['#233F94', '#E6E6E6', '#E5A823'], about: 'A war elephant at the charge. The best-known story in Thai history is a duel on elephant back in 1593, when King Naresuan of Ayutthaya is said to have killed the crown prince of Burma at Nong Sarai. Historians doubt that it happened that way, but a statue of the king on his elephant stands at Don Chedi, on the site where the battle is remembered. The 1986 cap badge puts the club\'s white elephant in the dress of such a mount, blue cloth and gold fringe, over the city\'s Thai name, Krung Thep (กรุงเทพ).',
    svg: () => { const E = '#E6E6E6', EL = '#FFFFFF', ED = '#B4BCCF', EDD = '#7C88A6', B = '#233F94', BL = '#4A6BD0', BD = '#14265E', K = '#0A1433', Y = '#E5A823', YL = '#FFDD7E', YD = '#A86C0C', R = '#C8322B', IV = '#FFF6DC', IVD = '#D9C48E';
      const BODY = 'M72,214 C78,150 140,112 210,112 C270,108 330,120 372,150 L392,330 C360,372 300,374 250,362 C200,372 150,372 112,352 C82,320 66,268 72,214 Z';
      const HN = 'M84,250 C64,300 60,334 74,366 C70,392 44,412 30,440 C34,458 74,466 104,458 C116,430 138,412 156,384 C176,356 186,330 184,290 Z';
      const HF = 'M150,300 C160,350 176,372 206,392 C204,416 194,430 192,452 C214,464 246,462 262,452 C262,420 262,390 250,350 L226,290 Z';
      const FF = 'M330,300 C322,350 306,374 298,404 C294,424 280,436 276,454 C300,466 332,464 348,452 C352,424 366,398 384,370 L400,300 Z';
      const FN = 'M330,290 C340,336 372,356 410,362 C420,384 414,404 416,424 C440,440 474,434 490,420 C488,392 486,356 470,326 C450,306 420,300 400,270 Z';
      const HEAD = 'M330,150 C336,96 384,66 434,78 C482,88 512,128 516,176 C518,212 506,240 486,262 C462,284 420,290 390,276 C350,258 326,208 330,150 Z';
      const TR = spine([[488, 170], [516, 226], [526, 290], [548, 344], [596, 352], [618, 308], [600, 272]], [[0, 44], [.2, 42], [.45, 31], [.7, 23], [.9, 18], [1, 15]]);
      const EAR = 'M392,150 C366,96 306,74 264,96 C224,118 220,176 238,226 C252,268 282,304 312,312 C326,290 338,280 352,268 C384,250 404,204 392,150 Z';
      const TU = 'M438,254 C466,290 530,300 592,232 C566,320 474,354 420,284 Z', TU2 = 'M480,246 C520,262 560,250 604,196 C592,262 540,300 480,282 Z';
      const CLO = 'M106,144 C150,112 220,104 290,118 L300,300 C240,324 160,324 104,300 C88,250 90,190 106,144 Z';
      const TA = 'M84,196 C50,180 30,150 -2,152 C-30,154 -40,130 -44,108 C-54,140 -46,176 -12,178 C14,180 36,216 76,232 Z';
      const CAP = 'M356,112 C382,72 450,64 490,112 C508,134 516,158 516,182 L486,206 L462,168 C424,160 384,150 356,112 Z';
      const BIG = g => `<g transform="translate(330 240) scale(1.2) translate(-338 -236)">${g}</g>`, PL = 'M40,436 C200,470 400,470 560,436 L590,470 L566,540 C400,574 200,574 34,540 L10,470 Z';
      const sil = (c, w) => [BODY, HN, HF, FF, FN, CLO, TA, PL].map(d => p(d, c, w, c)).join('') + BIG([HEAD, TR.body, EAR, TU, TU2].map(d => p(d, c, w / 1.2, c)).join(''));
      const name = o => `<text x="300" y="534" text-anchor="middle" font-family="'Leelawadee UI','Tahoma','Loma'" font-weight="700" font-size="82" ${o}>กรุงเทพ</text>`;
      const nails = a => a.map(([x, y, r = 0]) => at(x, y, r, p('M-10,8 C-10,-8 10,-8 10,8 Z', YL, 5, K))).join('');
      const band = d => ln(d, K, 26) + ln(d, Y, 14) + ln(d, YL, 4);
      return box(-86, -8, 802, 614) + sil(K, 58) + sil(EL, 38) + p('M130,384 H468 L488,344 H532 L548,440 H130 Z', EL) + BIG(dot(572, 314, 24, EL)) + sil(K, 14)
        + p(TA, ED, 9, K) + p('M-44,108 C-54,140 -46,170 -20,176 L0,152 C-26,152 -40,130 -44,108 Z', B, 7, K)
        + p(HF, ED, 9, K) + clip('bk86a', HF, p('M226,280 L280,300 V470 H238 Z', EDD)) + band('M206,406 C220,414 242,414 256,404') + ln(HF, K, 8) + nails([[212, 450], [236, 452]])
        + p(FF, ED, 9, K) + clip('bk86b', FF, p('M350,300 L410,300 L340,470 H316 Z', EDD)) + band('M304,404 C318,412 338,412 354,404') + ln(FF, K, 8) + nails([[298, 452], [322, 453]])
        + p(HN, E, 9, K) + p(BODY, E, 9, K) + clip('bk86c', BODY + ' ' + HN, p('M60,300 C120,350 220,350 392,320 V390 H190 L104,470 H70 L150,360 L60,340 Z', ED)) + ln('M84,262 C66,306 62,336 74,366 C70,392 44,412 30,440 C34,458 74,466 104,458 C116,430 138,412 156,384', K, 9) + band('M56,416 C70,426 92,434 114,434') + nails([[48, 447, 6], [72, 453, 4]])
        + p(CLO, B, 9, K) + clip('bk86d', CLO, p('M90,130 H150 C126,190 130,260 150,320 H80 Z', BL) + p('M250,100 H310 V320 H240 C262,240 262,170 250,100 Z', BD)
          + [[160, 170], [206, 162], [184, 206], [230, 200], [150, 240], [206, 244], [252, 236]].map(([x, y]) => at(x, y, 0, p('M0,-17 L12,0 L0,17 L-12,0 Z', Y, 5, K) + p('M0,-10 L-7,0 L0,10 Z', YL))).join('')
          + ln('M94,286 C160,310 240,310 304,284', K, 44) + ln('M94,286 C160,310 240,310 304,284', Y, 32) + range(17, i => ln(`M${98 + i * 13},276 V330`, YD, 4)) + ln('M94,268 C160,292 240,292 304,266', K, 14) + ln('M94,268 C160,292 240,292 304,266', R, 7)
          + ln('M106,150 C150,118 220,110 292,124', K, 30) + ln('M106,150 C150,118 220,110 292,124', Y, 18) + ln('M106,146 C150,114 220,106 292,120', YL, 5)) + ln(CLO, K, 9)
        + p(FN, E, 9, K) + clip('bk86e', FN, p('M330,300 C360,372 400,370 420,372 L412,440 H440 C436,380 430,350 380,320 Z', ED)) + band('M420,394 C438,402 464,400 484,390') + ln(FN, K, 8) + nails([[430, 422, -4], [454, 424, -6], [477, 418, -10]])
        + BIG(p(TU2, IVD, 8, K)
        + p(TR.body, E, 9, K) + clip('bk86t', TR.body, p(TR.strip(0, 1, .2, 1.2), ED) + range(12, i => { const u = .3 + i * .055; return ln(poly([TR.P(u, -.95), TR.P(u + .012, 0), TR.P(u, .7)], false), EDD, 4); })) + ln(TR.body, K, 9)
        + p(HEAD, E, 9, K) + clip('bk86h', HEAD, p('M380,290 C430,290 480,270 500,226 L560,240 L520,300 H380 Z', ED)) + p(TR.strip(0, .2, -.86, .7), E) + ln('M454,214 C474,232 486,244 492,262', EDD, 6)
        + p(CAP, B, 8, K) + clip('bk86k', CAP, p('M356,112 C382,72 450,64 490,112 L476,120 C446,92 400,96 380,130 Z', BL) + range(6, i => ln(`M${360 + i * 30},60 L${420 + i * 30},220 M${440 + i * 26},60 L${350 + i * 26},200`, Y, 4)) + dot(438, 118, 20, K) + dot(438, 118, 14, R) + dot(434, 113, 4.5, '#FF9A8C')) + ln('M356,112 C384,150 424,160 462,168 L486,206 L516,182', K, 20) + ln('M356,112 C384,150 424,160 462,168 L486,206 L516,182', Y, 10)
        + p('M430,194 L482,206 C472,220 442,218 430,194 Z', EL, 7, K) + dot(460, 207, 6.5, K) + ln('M422,186 L486,202', K, 11)
        + p(TU, IV, 9, K) + clip('bk86i', TU, p('M420,290 C480,340 560,300 600,226 L590,330 L440,350 Z', IVD)) + ln(TU, K, 8) + ln('M432,246 C430,264 440,282 456,292', K, 20) + ln('M433,250 C433,264 441,278 453,287', Y, 10)
        + p(EAR, E, 9, K) + clip('bk86r', EAR, p('M250,120 C290,90 350,110 372,160 C384,210 350,250 316,280 L330,330 L230,260 L210,150 Z', ED) + p('M264,130 C296,108 344,128 360,170 C364,206 338,236 308,262 C276,236 252,180 264,130 Z', '#F2B8B4') + p('M330,120 C356,150 362,190 340,222 C330,240 316,252 308,262 L296,250 C330,220 344,170 330,120 Z', '#D98F8F') + ln('M276,82 C246,100 232,130 238,170', EL, 9)) + ln('M372,166 C350,170 326,190 312,216 M368,150 C340,144 314,146 292,158', EDD, 5) + ln(EAR, K, 9))
        + p(PL, B, 10, K) + clip('bk86p', PL, p('M0,436 C200,474 400,474 600,436 V462 C400,500 200,500 0,462 Z', BL) + p('M0,520 C200,556 400,556 600,520 V600 H0 Z', BD)) + ln('M34,470 L52,526 C200,558 400,558 548,526 L566,470', Y, 7) + ln(PL, K, 9) + name(`fill="${K}" stroke="${K}" stroke-width="14" stroke-linejoin="round"`) + name(`fill="${YL}"`); } };

  // ---------- Hiroshima: a carp in a ring ----------
  out['hiroshima_carp_alt_1986.png'] = { colors: ['#C8102E', '#1A1A1A', '#FFFFFF'], about: 'A carp bent into a ring, as Japanese family crests bend a crane or a spray of wisteria into a circle. It is an ornamental koi of the kind called Taishō Sanshoku, white with red and black, which came in with the Taishō era (1912 to 1926), and those are the club\'s three colors. At the center is 広, the first character of Hiroshima, which means wide.',
    svg: () => { const R = '#C8102E', RL = '#EC4A5C', RD = '#8A0A20', K = '#1A1A1A', KL = '#4A4A50', W = '#FFFFFF', G = '#DADDE4', GD = '#A9AEBB', rad = Math.PI / 180;
      const ring = [314, 290, 262, 232, 202, 172, 142, 112, 84, 58].map((a, i) => { const r = 162 + (i > 6 ? (i - 6) * 3 : 0); return [250 + r * Math.sin(a * rad), 250 - r * Math.cos(a * rad)]; });
      const S = spine(ring, [[0, 20], [.012, 31], [.035, 42], [.08, 53], [.16, 63], [.26, 67], [.42, 62], [.58, 50], [.74, 36], [.88, 25], [1, 21]]);
      const blob = [[.29, -.55, .075, .8, R], [.36, .5, .035, .4, K], [.47, .35, .075, .9, R], [.545, -.6, .03, .4, K], [.66, -.2, .06, 1.3, R], [.76, .5, .03, .7, K], [.86, 0, .055, 1.4, R], [.215, .72, .03, .35, K]];
      const colour = (t, v) => (blob.find(([a, b, c, d]) => ((t - a) / c) ** 2 + ((v - b) / d) ** 2 < 1) || [0, 0, 0, 0, W])[4];
      const sc = []; for (let t = .185, i = 0; t < .985; i++) { const q = S.w(t), g = q > 45 ? .44 : q > 30 ? .58 : .84, th = S.ang(t) * rad, lit = -.6 * -Math.sin(th) - .8 * Math.cos(th); for (let j = -3; j <= 3; j++) { const v = (j + (i % 2 ? .5 : 0)) * g; if (Math.abs(v) > 1.15) continue; const c = colour(t, v), l = v * lit, dk = l < -.35; sc.push([t, v, q * g * .65, c === R ? (dk ? RD : l > .3 ? RL : R) : c === K ? (dk ? '#000' : KL) : dk ? G : W]); } t += q * g * .92 / S.len; }
      const scales = sc.reverse().map(([t, v, r, c]) => at(...S.P(t, v), S.ang(t), p('M-1.2,-1 L0,-1 C0.75,-1 1.25,-0.45 1.25,0 C1.25,0.45 0.75,1 0,1 L-1.2,1 Z'.replace(/-?[\d.]+/g, n => f1(n * r)), c, 4, K))).join('');
      // a fin: n rays fanned about direction a
      const fan = (x, y, a, len, spread, n, notch = 0) => { const pt = (u, k) => { const b = (a + (u - .5) * spread) * rad, l = len * k * (1 - notch * (1 - Math.abs(2 * u - 1) ** 1.5)); return [x + l * Math.cos(b), y + l * Math.sin(b)].map(f1).join(','); };
        let d = `M${f1(x)},${f1(y)} L${pt(0, 1)}`, rays = ''; for (let k = 0; k < n; k++) { d += ` Q${pt((k + .5) / n, 1.13)} ${pt((k + 1) / n, 1)}`; if (k) rays += `M${pt(k / n, .3)} L${pt(k / n, .97)} `; } return { d: d + ' Z', rays }; };
      const fin = (F, id, c, more = '') => p(F.d, c, 9, K) + (more ? clip(id, F.d, more) : '') + ln(F.rays, GD, 4.5) + ln(F.d, K, 8);
      const F = [[.21, .75, .2, -46, 90, 66, 5]].map(([t, v, u, da, l, sp, n]) => fan(...S.P(t, v), S.ang(u) - da, l, sp, n));
      const [tx, ty] = S.P(.985, 0), TF = fan(tx, ty, S.ang(.99) - 4, 122, 84, 8, .36);
      const HD = 'M0,-63 C-40,-66 -78,-50 -98,-24 C-108,-10 -108,10 -98,24 C-78,50 -40,66 0,63 C16,38 24,16 24,0 C24,-16 16,-38 0,-63 Z', head = g => at(...S.P(.165, 0), S.ang(.13), g, 1.1);
      const DF = poly([...S.run(.33, .62, u => -.12 + .05 * u, 20), S.P(.655, .5), ...S.run(.34, .63, u => .06 + .46 * Math.sin(Math.PI * Math.min(1, .25 + u * .55)) * Math.min(1, u * 5), 20).reverse()]);
      const BD = S.strip(.14, 1, -1, 1), sil = (c, w) => [BD, TF.d, ...F.map(f => f.d)].map(d => p(d, c, w, c)).join('') + head(p(HD, c, w, c)) + dot(258, 256, 94, c);
      const Q = [S.body, TF.d, ...F.map(f => f.d)].join(' ').match(/-?[\d.]+,-?[\d.]+/g).map(q => q.split(',').map(Number)), lo = k => Math.min(...Q.map(q => q[k])) - 30, hi = k => Math.max(...Q.map(q => q[k])) + 30;
      return box(lo(0), lo(1), hi(0) - lo(0), hi(1) - lo(1)) + sil(K, 56) + sil(W, 36) + sil(K, 14)
        + dot(258, 256, 80, R)
        + fin(F[0], '', W) + fin(TF, 'hi86e', W, dot(tx, ty, 62, R) + dot(tx, ty, 40, RD))
        + p(BD, W, 9, K) + clip('hi86s', BD, scales) + ln(BD, K, 9)
        + p(DF, W, 7, K) + clip('hi86f', DF, range(9, i => { const u = .36 + i * .034; return ln(poly([S.P(u, -.1), S.P(u + .035, .75)], false), GD, 4.5); })) + ln(DF, K, 7)
        + head(p(HD, W, 9, K) + clip('hi86h', HD, p('M-110,-20 C-70,-36 -30,-42 30,-36 V-70 H-110 Z', G) + p('M-70,-6 C-74,-26 -52,-34 -38,-24 C-24,-40 4,-34 14,-18 C28,-4 22,20 4,26 C-8,40 -30,34 -36,20 C-52,26 -68,14 -70,-6 Z', R) + p('M-58,2 C-54,14 -44,14 -34,8 C-26,24 -10,26 2,16 C-4,34 -28,32 -34,18 C-48,22 -58,16 -58,2 Z', RL))
          + [-1, 1].map(v => ln(`M-34,${v * 60} C-20,${v * 52} -14,${v * 42} -10,${v * 30}`, K, 6) + ln(`M-94,${v * 22} C-88,${v * 32} -92,${v * 40} -84,${v * 46}`, K, 7) + dot(-82, v * 13, 4, K) + dot(-60, v * 45, 12, K) + dot(-60, v * 45, 7.5, '#F2C14E') + dot(-61, v * 46, 4.5, K)).join('') + ln('M-93,-13 C-98,-5 -98,5 -93,13', K, 6) + ln(HD, K, 8))
        + `<text x="258" y="285" text-anchor="middle" font-family="'Yu Mincho','MS Mincho',serif" font-weight="700" font-size="84" fill="${W}" stroke="${W}" stroke-width="3">広</text>`; } };

  return out;
};
