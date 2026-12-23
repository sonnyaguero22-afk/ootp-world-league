// 2026: new marks for Singapore, Lisbon, Fukuoka, Marseille and Dhaka. `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none', extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const g = (t, ...s) => `<g transform="${t}">${s.join('')}</g>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const lin = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%"${fit(w)}>${t}</textPath></text>`;
  const rad = a => a * Math.PI / 180;
  const P = q => q.map(n1).join(',');
  // points along a smooth curve through the given ones
  const curve = (pts, k = 14) => { const o = [], q = i => pts[Math.max(0, Math.min(pts.length - 1, i))]; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; for (let j = 0; j < k; j++) { const t = j / k; o.push([0, 1].map(m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t))); } } return o.concat([pts[pts.length - 1]]); };
  // a trunk, arm, branch or horn: a tube of changing width along a curve; at(t, off) is a point on or beside its middle
  const tube = (pts, w) => { const c = curve(pts), N = c.length - 1, W = t => { const x = t * (w.length - 1), i = Math.min(w.length - 2, Math.floor(x)); return w[i] + (w[i + 1] - w[i]) * (x - i); };
    const nor = i => { const a = c[Math.max(0, i - 1)], b = c[Math.min(N, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const at = (t, off = 0) => { const i = Math.round(t * N), n = nor(i), r = W(i / N) / 2; return [c[i][0] + n[0] * off * r, c[i][1] + n[1] * off * r]; };
    const T = c.map((_, i) => i / N), r = w[w.length - 1] / 2;
    const d = 'M' + T.map(t => P(at(t, 1))).join(' L') + ` A${n1(r)},${n1(r)} 0 0 0 ${P(at(1, -1))} L` + T.slice().reverse().map(t => P(at(t, -1))).join(' L') + ' Z';
    const side = (off, a = 0, b = 1) => 'M' + T.filter(t => t >= a && t <= b).map(t => P(at(t, off))).join(' L');
    const rib = (t, a, b, bow = .02) => `M${P(at(t, a))} Q${P(at(Math.min(1, t + bow), (a + b) / 2))} ${P(at(t, b))}`;
    return { d, at, side, rib }; };
  const at = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
  const star5 = (x, y, q, k = .45, tilt = 0) => 'M' + range(10, i => (i ? ' L' : '') + P(at(x, y, i % 2 ? q * k : q, -90 + tilt + i * 36))) + ' Z';
  const range2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  const M = d => `<g transform="translate(500 0) scale(-1 1)">${d}</g>`;
  const both = d => d + M(d);
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  // a symmetric solid from its half profile [half width, y], about x = 250
  const turned = q => poly(q.map(([w, y]) => [250 + w, y]).concat(q.slice().reverse().map(([w, y]) => [250 - w, y])));

  // steady pseudo-random numbers, so a drawing never changes between renders
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  // words on a curve or a line: shadow, outline, fill
  const words = (id, size, fam, t, w, fill, K, o = 18, drop = 6, mid = '') => { const f = (c, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath(id, size, c, fam, t, w, e)}</g>`;
    return (drop ? f(K, halo(K, o + 6), drop) : '') + f(K, halo(K, o)) + (mid ? f(mid, halo(mid, o * .5)) : '') + f(fill); };
  const track = (id, d) => `<path id="${id}" d="${d}" fill="none"/>`;

  // ---------- Singapore: a Supertree ----------
  out['singapore_merlions_2026.png'] = { colors: ['#560F73', '#111111', '#F2B632', '#FFFFFF'],
    about: "A tree made of metal, in fish scales and a golden mane. The Supertrees of Gardens by the Bay went up on reclaimed land beside Marina Bay and opened to the public on June 29, 2012. There are 18 of them, between 25 and 50 meters tall, with real ferns, orchids and climbers growing up their trunks and a light show in the branches after dark. The club has crossed one with its own animal. The Merlion is a lion above and a fish below, so the trunk has the scales and the crown spreads like the mane.",
    svg: () => { const V = '#560F73', VL = '#8A3BB0', VH = '#C68BE6', VD = '#330546', VX = '#1D0229', K = '#111111', Y = '#F2B632', YL = '#FFD871', YH = '#FFF3C4', YD = '#B87812', W = '#FFFFFF', FN = "'Bauhaus 93'";
      const N = 15, tip = i => { const t = -1 + 2 * i / (N - 1), a = t * 78; return [250 + 236 * Math.sin(rad(a)) / Math.sin(rad(78)), 98 - 74 * Math.cos(rad(a))]; };
      const T = range2(N, tip);
      // the crown: lobes from tip to tip, then down both sides into the trunk
      const CROWN = `M${P(T[0])} ` + T.slice(1).map((q, i) => { const a = T[i], m = [(a[0] + q[0]) / 2, (a[1] + q[1]) / 2], dx = m[0] - 250, dy = m[1] - 260, l = Math.hypot(dx, dy); return `Q${P([m[0] + dx / l * 34, m[1] + dy / l * 34])} ${P(q)}`; }).join(' ') + ' C486,150 420,196 352,226 C312,244 294,262 290,290 H210 C206,262 188,244 148,226 C80,196 14,150 14,83 Z';
      const TR = 'M210,284 C214,330 206,372 172,424 H328 C294,372 286,330 290,284 Z';
      const PL = 'M20,398 H480 L464,494 H36 Z', CT = 'M138,488 H362 L346,540 H154 Z';
      const all = (c, w) => p(CROWN, c, w, c) + p(TR, c, w, c) + p(PL, c, w, c) + p(CT, c, w, c);
      const br = i => { const t = -1 + 2 * i / (N - 1), e = T[i], s = [250 + t * 34, 290], m1 = [250 + t * 50, 236], m2 = [250 + t * 142, 184 - 34 * (1 - Math.abs(t))]; return tube([s, m1, m2, [e[0] * .97 + 250 * .03, e[1] + 6]], [13, 15, 14, 9]); };
      const order = [1, 13, 3, 11, 5, 9, 7];
      const twig = (i, s) => { const a = br(i).at(.6), n = T[i + s], e = T[i]; return [a, [(a[0] + e[0]) / 2 + (n[0] - e[0]) * .45, (a[1] + e[1]) / 2 + (n[1] - e[1]) * .45], n]; };
      const cr = (c, w) => order.map(i => p(br(i).d, c, w, c) + [-1, 1].map(s => { const [a, m, n] = twig(i, s); return ln(`M${P(a)} Q${P(m)} ${P(n)}`, c === 'url(#sg26g)' ? YL : c, 7 + w); }).join('')).join('');
      const scales = [7, 6, 5, 4, 3, 2, 1, 0].map(r => range(9, c => { const x = 154 + c * 24 + (r % 2 ? 12 : 0), y = 278 + r * 16; return p(`M${x - 12},${y} C${x - 13},${y + 16} ${x - 6},${y + 25} ${x},${y + 30} C${x + 6},${y + 25} ${x + 13},${y + 16} ${x + 12},${y} Z`, 'url(#sg26s)', 3.4, VX) + ln(`M${x - 7},${y + 17} Q${x - 4},${y + 22} ${x},${y + 25}`, VH, 2.6); })).join('');
      const orch = (x, y, k, a = 0) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, [0, 72, 144, 216, 288].map(b => g(`rotate(${b})`, p('M0,2 C-13,-6 -11,-25 0,-28 C11,-25 13,-6 0,2 Z', W, 4, VX) + ln('M0,-7 V-18', VH, 3))).join('') + dot(0, 0, 6.5, Y, 3, VX));
      const leaf = (x, y, a, k = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, p('M0,0 C-12,-12 -10,-34 0,-46 C10,-34 12,-12 0,0 Z', VL, 5, VX) + ln('M0,-6 V-34', VH, 3));
      const word = (f, e = '', dy = 0) => text(250, 474 + dy, 84, f, FN, 'MERLIONS', fit(404) + e);
      return lin('sg26c', [[0, VL], [.45, V], [1, VX]]) + lin('sg26g', [[0, YH], [.35, Y], [1, YD]]) + lin('sg26s', [[0, V], [1, '#A252CC']]) + lin('sg26p', [[0, V], [1, VX]]) + lin('sg26w', [[0, YH], [.5, YL], [.56, Y], [1, '#E09A1E']])
        + box(-22, -38, 544, 606) + sil(all, K)
        + p(CROWN, 'url(#sg26c)', 9, K) + clip('sg26k', CROWN, p('M250,300 L-40,60 L80,-60 Z M250,300 L190,-60 L310,-60 Z M250,300 L540,60 L420,-60 Z', VH, 0, 'none', ' opacity=".16"') + `<g transform="translate(0 5)">${cr(VX, 7)}</g>` + cr(K, 7) + cr('url(#sg26g)', 0) + order.map(i => ln(br(i).side(.35, .05, .9), YH, 2.4)).join('')) + p(CROWN, 'none', 9, K)
        + T.map(([x, y]) => dot(x, y, 10, YH, 5, K) + dot(x - 2, y - 2, 3.5, W)).join('')
        + p(TR, V) + clip('sg26t', TR, scales + p('M270,280 H340 V430 H300 C284,380 274,330 270,280 Z', VX, 0, 'none', ' opacity=".45"')) + p(TR, 'none', 9, K)
        + p('M196,276 C230,290 270,290 304,276 V294 C270,308 230,308 196,294 Z', 'url(#sg26g)', 7, K) + ln('M206,286 C236,297 264,297 290,287', YH, 3)
        + leaf(180, 404, -52) + leaf(196, 404, -14, 1.1) + leaf(320, 404, 52) + leaf(304, 404, 14, 1.1) + leaf(168, 408, -78, .9) + leaf(332, 408, 78, .9) + orch(186, 384, .95, -14) + orch(314, 384, .95, 14) + orch(250, 346, .8)
        + p(CT, 'url(#sg26w)', 9, K) + p(PL, 'url(#sg26p)', 10, K) + ln('M36,412 H464', VH, 4, ' opacity=".8"')
        + word(K, halo(K, 18), 5) + word('url(#sg26w)') + text(250, 526, 30, K, 'Trebuchet MS', 'SINGAPORE', ' font-weight="700"' + fit(166)); } };

  // ---------- Lisbon: a caravel laid in paving stones ----------
  out['lisbon_caravels_2026.png'] = { colors: ['#00613A', '#D21034', '#F2C230'],
    about: "Lisbon walks on the sea. In 1842 Lieutenant-General Eusébio Furtado had prisoners at the Castle of São Jorge lay a pavement there in white limestone and black basalt, and it was admired so much that the city council approved one for the Rossio, its main square, in 1848: long black and white waves, called mar largo, the open sea. Pavements like it, small stones cut and set by hand, then spread across the city. The crest is laid the same way, stone by stone, with the club's green for the black. The caravel on the waves carries the three-cornered lateen sails that let such ships work against the wind, and the big one has the red cross of the Order of Christ, as the ship on the club's first badge did.",
    svg: () => { const G = '#00613A', GX = '#002A18', K = '#06180F', R = '#D21034', Y = '#F2C230', W = '#FFFFFF', FN = 'Rockwell" font-weight="800', q = rnd(77);
      const SH = 'M250,-14 C318,8 396,16 470,6 V262 C470,392 380,470 250,526 C120,470 30,392 30,262 V6 C104,16 182,8 250,-14 Z';
      const pal = { c: ['#FFFFFF', '#F6F1E2', '#EDE6D2', '#FBF8EE'], g: ['#00613A', '#0A7448', '#00512F', '#128455'], r: ['#D21034', '#E22B4A', '#B70A2A', '#D91A3C'], y: ['#F2C230', '#FFD658', '#DDA91A', '#F7CC45'], d: ['#003F25', '#004A2C', '#00351F', '#065635'] };
      // stones: a grid of slightly uneven cut squares inside a shape
      const lay = (id, d, k, [x0, y0, x1, y1], s = 17, rot = 0) => { let o = ''; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, m = rot ? s * 5 : 0; for (let y = y0 - m; y < y1 + m; y += s) for (let x = x0 - m; x < x1 + m; x += s) { const j = () => (q() - .5) * 3.4, h = s - 2.4; o += `<path d="M${P([x + j(), y + j()])} L${P([x + h + j(), y + j()])} L${P([x + h + j(), y + h + j()])} L${P([x + j(), y + h + j()])} Z" fill="${pal[k][Math.floor(q() * 4)]}"/>`; }
        return clip(id, d, p(d, k === 'c' ? '#BDB59C' : k === 'g' || k === 'd' ? GX : k === 'r' ? '#6E0319' : '#8E6500') + (rot ? g(`rotate(${rot} ${cx} ${cy})`, o) : o)); };
      const wave = (y, h) => { const a = 27, L = 220, x0 = -40; let t = `M${x0},${y}`, b = ''; for (let i = 0; i < 3; i++) { const x = x0 + i * L; t += ` C${x + 55},${y - a * 1.9} ${x + 70},${y - a * 1.2} ${x + 110},${y} S${x + 165},${y + a * 1.9} ${x + L},${y}`; } const X = x0 + 3 * L; b = ` L${X},${y + h}`; for (let i = 2; i >= 0; i--) { const x = x0 + i * L; b += ` C${x + 165},${y + h + a * 1.9} ${x + 150},${y + h + a * 1.2} ${x + 110},${y + h} S${x + 55},${y + h - a * 1.9} ${x},${y + h}`; } return t + b + ' Z'; };
      const S1 = 'M300,98 C356,150 392,214 398,282 C340,262 262,266 188,292 C240,238 282,172 300,98 Z', S2 = 'M160,152 C186,192 200,236 200,282 C166,268 122,272 82,290 C118,250 146,204 160,152 Z';
      const H = 'M74,296 C96,306 112,308 132,308 H352 C384,306 408,296 430,278 C428,330 396,372 350,384 H150 C108,372 78,340 74,296 Z';
      const CX = 'M302,186 L332,186 L326,206 L348,200 V230 L326,224 L332,246 H302 L308,224 L284,230 V200 L308,206 Z';
      return box(6, -40, 488, 594) + p(SH, K, 48, K) + p(SH, W, 34, W) + p(SH, K, 18, K)
        + lay('li26a', SH, 'g', [24, -16, 476, 530])
        + clip('li26z', SH, lay('li26b', 'M20,-20 H480 V84 C330,72 170,72 20,84 Z', 'c', [24, -16, 476, 90], 15) + ln('M20,84 C170,72 330,72 480,84', K, 13) + ln('M20,84 C170,72 330,72 480,84', Y, 5)
          + [[430, 40], [510, 40]].map(([y, h], i) => lay('li26w' + i, wave(y, h), 'c', [24, y - 44, 476, y + h + 44], 15) + p(wave(y, h), 'none', 6, GX)).join(''))
        // the ship, down in the first wave
        + clip('li26y', wave(366, 0).split(' L')[0] + ' V-20 H-40 Z',
          ln('M300,84 V310 M160,140 V310', K, 17) + ln('M300,84 V310 M160,140 V310', Y, 7)
          + lay('li26r', H, 'r', [68, 270, 434, 390], 15) + p(H, 'none', 9, K) + ln('M84,316 C110,326 130,326 150,326 H350 C380,324 402,316 420,302', K, 12) + ln('M84,316 C110,326 130,326 150,326 H350 C380,324 402,316 420,302', Y, 5))
        + [[S1, 'li26s', [180, 96, 402, 296], 28], [S2, 'li26t', [78, 150, 204, 294], 28]].map(([d, id, b, a]) => p(d, K, 20, K) + lay(id, d, 'c', b, 15, a) + p(d, 'none', 6, K)).join('')
        + clip('li26v', SH, lay('li26w9', wave(350, 40), 'c', [24, 300, 476, 436], 15) + p(wave(350, 40), 'none', 7, GX)) + p(CX, W, 9, W) + lay('li26x', CX, 'r', [282, 184, 350, 248], 11) + p(CX, 'none', 4, K)
        + p('M300,84 C318,74 332,92 352,82 V106 C332,116 318,98 300,108 Z', R, 6, K)
        + p(SH, 'none', 11, K)
        + text(250, 68, 66, W, FN, 'LISBOA', fit(300) + halo(W, 14)) + text(250, 68, 66, K, FN, 'LISBOA', fit(300) + halo(K, 7)) + text(250, 68, 66, G, FN, 'LISBOA', fit(300)); } };

  // ---------- Fukuoka: the hawk takes the lucky ball ----------
  out['fukuoka_hawks_2026.png'] = { colors: ['#091F40', '#EF4923'],
    about: "Every January 3, at Hakozaki Shrine in Fukuoka, a crowd of men in loincloths fights over a ball. The festival is called Tamaseseri, and it is hundreds of years old. The ball is wooden, weighs about eight kilograms and is purified before the start. One side stands for the land and the other for the sea, and the winner tells the town whether to expect a good harvest or a good catch. The hawk has never been told about sides. The mark is the end of the contest as it sees it: one foot, and the ball. The city's name is in kanji, 福岡.",
    svg: () => { const N = '#091F40', NL = '#1F447C', NH = '#6E9AD6', NX = '#040E20', O = '#EF4923', OL = '#FF7A4F', OH = '#FFC0A3', OD = '#B52C0C', OX = '#7A1802', W = '#FFFFFF', S = '#E8EDF5', SD = '#AEBBD0', FN = 'Impact', JP = 'Yu Gothic';
      const B = [250, 268, 132];
      const TH = 'M112,-66 L146,-52 L168,-92 L200,-62 L232,-104 L256,-66 L290,-100 L306,-58 L344,-82 L356,-46 L392,-56 C390,-6 364,54 322,96 L300,82 L286,112 L266,90 L250,120 L234,90 L214,112 L200,82 L178,96 C136,54 104,-8 112,-66 Z';
      const toe = (pts, w) => tube(pts, w);
      const T1 = toe([[214, 118], [150, 138], [108, 196], [104, 262]], [62, 60, 52, 40]), T2 = toe([[250, 112], [252, 160], [254, 214], [252, 262]], [64, 62, 54, 42]), T3 = toe([[286, 118], [350, 138], [392, 196], [396, 262]], [62, 60, 52, 40]);
      const CL = 'M-23,-6 C-32,30 -20,72 14,96 C10,64 14,34 23,-4 C12,-18 -12,-18 -23,-6 Z';
      const C1 = [104, 268, -14, 1], C2 = [252, 266, 0, 1.02], C3 = [396, 268, 14, -1];
      const cl = ([x, y, a, s], f) => g(`translate(${x} ${y}) rotate(${a}) scale(${s} ${Math.abs(s)})`, f);
      const SHK = 'M206,70 H294 L304,140 H196 Z';
      const PL = 'M22,372 H494 L470,484 H-2 Z', CT = 'M142,478 H352 L340,538 H130 Z';
      const all = (c, w) => tilt(p(TH, c, w, c) + dot(...B, c, w, c) + [T1, T2, T3].map(t => p(t.d, c, w, c)).join('') + [C1, C3].map(q => cl(q, p(CL, c, w, c))).join('')) + p(PL, c, w, c) + p(CT, c, w, c);
      const claw = q => cl(q, p(CL, 'url(#fk26n)', 8, NX) + p('M-14,0 C-19,28 -12,54 4,74 C-4,48 -5,24 -2,0 Z', NH, 0, 'none', ' opacity=".9"'));
      const scute = t => range(7, i => { const u = .1 + i * .125; return ln(t.rib(u, .84, -.84, .06), '#8A4A00', 4.5) + ln(t.rib(u + .025, .6, -.1, .06), W, 3.5, ' opacity=".75"'); });
      const tt = (t, id) => p(t.d, 'url(#fk26s)', 9, NX) + clip(id, t.d, ln(t.side(-.8), '#B86A00', 16, ' opacity=".5"') + scute(t)) + p(t.d, 'none', 9, NX);
      const rows = [5, 4, 3, 2, 1, 0];
      const feath = rows.map(r => range(9, c => { const x = 74 + c * 44 + (r % 2 ? 22 : 0), y = -132 + r * 36; return p(`M${x - 23},${y} C${x - 23},${y + 36} ${x - 9},${y + 50} ${x},${y + 58} C${x + 9},${y + 50} ${x + 23},${y + 36} ${x + 23},${y} Z`, 'url(#fk26h)', 4, NX) + ln(`M${x - 13},${y + 30} L${x},${y + 41} L${x + 13},${y + 30}`, r % 2 ? NH : W, 7); })).join('');
      const word = (f, e = '', dy = 0) => g('translate(246 466) skewX(-12)', text(0, dy, 104, f, FN, 'HAWKS', fit(388) + e));
      const tilt = f => g('rotate(16 250 268)', f);
      return lin('fk26h', [[0, N], [.5, NL], [1, '#3A68AE']]) + lin('fk26n', [[0, NL], [.5, N], [1, NX]]) + lin('fk26s', [[0, '#FFEFB0'], [.45, '#FFC93C'], [1, '#E8960C']]) + lin('fk26w', [[0, W], [.55, W], [.56, S], [1, SD]])
        + `<radialGradient id="fk26b" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="${OH}"/><stop offset=".3" stop-color="${OL}"/><stop offset=".65" stop-color="${O}"/><stop offset="1" stop-color="${OX}"/></radialGradient>`
        + box(-22, -118, 544, 676) + sil(all, NX)
        + tilt(dot(...B, 'url(#fk26b)', 10, NX) + clip('fk26c', `M${250 - 127},268 a127,127 0 1 0 254,0 a127,127 0 1 0 -254,0 Z`, [30, 56, 84, 114, 146, 180].map((r, i) => `<ellipse cx="196" cy="236" rx="${r * 1.1}" ry="${r}" fill="none" stroke="${OD}" stroke-width="${i % 2 ? 4 : 6}" opacity=".55" transform="rotate(-24 196 236)"/>`).join('') + ln('M150,214 C160,186 180,168 206,160', W, 9, ' opacity=".55"'))
        + dot(...B, 'none', 10, NX)
        + p(SHK, 'url(#fk26s)', 9, NX) + tt(T1, 'fk26t1') + tt(T3, 'fk26t3') + tt(T2, 'fk26t2') + claw(C1) + claw(C3) + claw(C2)
        + p(TH, N) + clip('fk26f', TH, feath + p('M300,-90 H400 V110 H300 C330,50 332,-20 300,-90 Z', N, 0, 'none', ' opacity=".28"')) + p(TH, 'none', 10, NX))
        + p(CT, O, 9, NX) + p(PL, 'url(#fk26n)', 10, NX) + ln('M36,386 H474', NH, 4) + word(NX, halo(NX, 16), 5) + word('url(#fk26w)', halo(O, 6)) + word('url(#fk26w)')
        + text(248, 527, 39, W, JP, '福岡', ' font-weight="700" letter-spacing="14"'); } };

  // ---------- Marseille: the tarot's sun turns corsair ----------
  out['marseille_corsairs_2026.png'] = { colors: ['#005087', '#ED2024'],
    about: "The city has lent its name to a pack of cards. The Tarot de Marseille takes its name from the card makers who printed it here, and the best known version is by Nicolas Conver of Marseille and carries the date 1760. Card 19 is Le Soleil, the sun, with a human face and a ring of colored rays. In the crest the sun has gone to sea and come back a corsair, with the red bandana the club's skull wore in 1871 and a patch over one eye. The lines on his face are cut like a woodblock's. The small shield is the city's own arms, a blue cross on white.",
    svg: () => { const B = '#005087', BL = '#1A7DBE', BH = '#8CCBF0', BD = '#003356', BX = '#001A2E', R = '#ED2024', RL = '#FF6560', RD = '#A80D14', RX = '#5E0408', W = '#FFFFFF', C = '#FFE3A6', CL = '#FFF4D6', CD = '#E8B254', CX = '#A96A1C', K = BX, FN = 'Bodoni MT Black';
      const SH = 'M250,54 C312,82 384,92 452,82 V318 C452,424 366,500 250,548 C134,500 48,424 48,318 V82 C116,92 188,82 250,54 Z', X = 250, Y = 184;
      const pt = (r, a) => at(X, Y, r, a);
      const straight = a => `M${P(pt(96, a - 12))} L${P(pt(216, a))} L${P(pt(96, a + 12))} Z`;
      const wavy = a => { const n = 14, L = [], Q = []; for (let i = 0; i <= n; i++) { const t = i / n, r = 96 + t * 106, w = 11.5 * (1 - t) , s = Math.sin(t * Math.PI * 2.1) * 6.5; L.push(pt(r, a + s - w)); Q.unshift(pt(r, a + s + w)); } return poly(L.concat(Q)); };
      const rays = range2(16, i => [i % 2, i % 2 ? wavy(-90 + i * 22.5) : straight(-90 + i * 22.5), -90 + i * 22.5]);
      const all = (c, w) => p(SH, c, w, c) + rays.map(q => p(q[1], c, w, c)).join('');
      const BAN = `M146,190 C140,130 186,84 250,84 C314,84 360,130 354,190 C322,164 286,154 250,154 C214,154 178,164 146,190 Z`;
      const KN = 'M346,168 C372,142 404,140 424,152 C408,164 402,176 404,194 C384,184 366,184 350,188 Z M348,180 C372,184 392,204 394,232 C378,224 366,222 352,228 C356,210 352,196 344,188 Z';
      const hatch = (n, f, c = CX, w = 3) => range(n, i => ln(f(i), c, w));
      const word = (id, f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ma26w', 66, f, FN, 'MARSEILLE', 322, e)}</g>`;
      return lin('ma26s', [[0, BL], [.5, B], [1, BD]]) + lin('ma26r', [[0, RL], [.45, R], [1, RD]]) + lin('ma26y', [[0, W], [1, C]])
        + `<radialGradient id="ma26f" cx=".42" cy=".38" r=".68"><stop offset="0" stop-color="${CL}"/><stop offset=".6" stop-color="${C}"/><stop offset="1" stop-color="${CD}"/></radialGradient>`
        + track('ma26w', 'M66,402 Q250,430 434,402') + box(8, -50, 484, 622) + sil(all, K)
        + p(SH, 'url(#ma26s)', 11, K) + clip('ma26c', SH, range(26, i => ln(`M${40 + i * 17},40 V560`, BX, 3, ' opacity=".28"'))) + p(SH, 'none', 11, K) + p('M250,72 C314,98 376,107 437,99 V318 C437,412 358,484 250,531 C142,484 63,412 63,318 V99 C124,107 186,98 250,72 Z', 'none', 4, BH)
        + rays.map(([w, d]) => p(d, K, 22, K)).join('') + rays.map(([w, d, a]) => p(d, w ? 'url(#ma26r)' : 'url(#ma26y)', 7, K) + (w ? '' : p(`M${P(pt(100, a))} L${P(pt(200, a))} L${P(pt(100, a + 10))} Z`, CD))).join('')
        + dot(X, Y, 112, K) + dot(X, Y, 104, 'url(#ma26f)')
        + clip('ma26d', SH, p('M20,336 Q250,370 480,336 V426 Q250,454 20,426 Z', W, 9, K) + ln('M20,350 Q250,384 480,350 M20,414 Q250,442 480,414', BL, 4)) + clip('ma26e', 'M0,310 H500 V600 H0 Z', p(SH, 'none', 11, K))
        // the face
        + g('translate(0 -12)', clip('ma26q', `M${X - 104},${Y + 12} a104,104 0 1 0 208,0 a104,104 0 1 0 -208,0 Z`,
          hatch(9, i => `M${352 - i * 2},${204 + i * 9} Q${330 - i * 4},${208 + i * 9} ${318 - i * 6},${216 + i * 9}`) + hatch(6, i => `M${146 + i * 2},${216 + i * 10} Q${160 + i * 4},${220 + i * 10} ${166 + i * 5},${228 + i * 9}`) + p('M216,290 Q250,306 284,290 L276,304 H224 Z', CD))
        + p('M158,240 C166,226 190,226 200,240 C196,256 166,258 158,240 Z', RL, 0, 'none', ' opacity=".55"') + p('M300,240 C310,226 334,226 342,240 C334,258 304,256 300,240 Z', RL, 0, 'none', ' opacity=".55"')
        + p('M250,186 C246,212 236,226 228,236 C232,250 268,250 272,236 C264,226 262,214 262,190 Z', CL, 6, K) + hatch(4, i => `M${263 + i},${204 + i * 8} L${273 + i * 1.5},${206 + i * 8}`)
        + p('M200,262 C224,270 276,270 306,250 C302,282 276,292 250,291 C226,290 206,280 200,262 Z', RX, 7, K) + p('M210,267 C234,274 274,273 298,258 C296,268 292,272 288,274 C262,282 232,280 212,274 Z', W) + ln('M190,256 L203,264 M300,254 L316,242', K, 7)
        + p('M176,210 C186,192 214,190 228,208 C216,222 190,224 176,210 Z', W, 7, K) + dot(204, 207, 9.5, B, 4, K) + dot(201, 204, 3, W) + ln('M174,190 C188,174 212,172 230,186', K, 10)
        + ln('M224,168 L282,196 M336,212 L352,226', K, 9) + p('M272,186 C290,176 326,180 338,192 C340,218 326,238 306,238 C286,238 272,216 272,186 Z', 'url(#ma26s)', 7, K) + ln('M284,194 C296,188 314,190 324,196', BH, 5)
        + p(KN, 'url(#ma26r)', 8, K) + p(BAN, 'url(#ma26r)', 9, K) + clip('ma26b', BAN, [[186, 142, 9], [218, 112, 9], [250, 138, 10], [284, 110, 9], [316, 142, 9], [250, 96, 7], [164, 170, 7], [338, 172, 7]].map(q => dot(...q, W, 3, RX)).join('')) + ln('M160,172 C190,152 220,146 250,146 C280,146 310,152 340,172', RX, 4) + dot(350, 178, 14, R, 7, K))
        + word('', B)
        + p('M224,448 H276 V482 C276,500 264,510 250,517 C236,510 224,500 224,482 Z', W, 7, K) + clip('ma26a', 'M224,448 H276 V482 C276,500 264,510 250,517 C236,510 224,500 224,482 Z', ln('M250,440 V520 M220,474 H280', BL, 13)) + p('M224,448 H276 V482 C276,500 264,510 250,517 C236,510 224,500 224,482 Z', 'none', 6, K)
        + text(182, 478, 32, W, FN, '18', halo(K, 8)) + text(318, 478, 32, W, FN, '71', halo(K, 8)); } };

  // ---------- Dhaka: a kite with a rickshaw painter's paint on it ----------
  out['dhaka_rickshaws_2026.png'] = { colors: ['#D81B60', '#FFC72C', '#141012', '#FFFFFF'],
    about: "On the last day of the Bengali month of Poush, in the middle of January, Old Dhaka goes up to the roof. The day is Shakrain, and it belongs to kites: people fly them from the housetops, and the sport is to cut the other flyer's string with yours. The club's kite has been to the rickshaw painter first. A lotus opens in front of the sun, flowers fill every corner, and the streamers come off a handlebar. In December 2023 UNESCO put the rickshaws of Dhaka and their painting on its list of the world's living heritage. ঢাকা is Dhaka in Bengali.",
    svg: () => { const M = '#D81B60', ML = '#F2558C', MH = '#FFB3CE', MD = '#96093C', MX = '#4E0220', Y = '#FFC72C', YL = '#FFE27A', YD = '#D98F0A', K = '#141012', W = '#FFFFFF', T = '#12A093', TL = '#5FD6C6', TD = '#07685F', G = '#1E8A46', GL = '#5CC36F', GD = '#0B5226', BN = 'Nirmala UI';
      const D = (r, cy = 220) => `M250,${cy - r} L${250 + r},${cy} L250,${cy + r} L${250 - r},${cy} Z`;
      const FIN = 'M250,408 L330,520 H170 Z';
      const ST = [tube([[486, 226], [520, 262], [494, 306], [524, 352]], [26, 24, 20, 8]), tube([[474, 236], [482, 280], [456, 322], [470, 372]], [26, 24, 20, 8]), tube([[462, 246], [446, 290], [424, 326], [424, 366]], [24, 22, 18, 8])];
      const str = f => ST.map(f).join(''), both2 = d => d + g('translate(500 0) scale(-1 1)', d);
      const all = (c, w) => p(D(246), c, w, c) + p(FIN, c, w, c) + both2(str(t => p(t.d, c, w, c)));
      const fl = (x, y, r, c = M, c2 = ML, n = 8, m = Y) => g(`translate(${x} ${y}) scale(${r / 30})`, range(n, i => g(`rotate(${i * 360 / n})`, p('M0,0 C-13,-10 -12,-29 0,-31 C12,-29 13,-10 0,0 Z', c, 4, K) + p('M0,-11 C-5,-16 -4,-25 0,-26 C4,-25 5,-16 0,-11 Z', c2))) + dot(0, 0, 9, m, 4, K) + dot(-2, -2, 3, W));
      const lf = (x, y, a, k = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, p('M0,0 C-16,-14 -12,-40 0,-54 C12,-40 16,-14 0,0 Z', G, 5, K) + p('M-2,-10 C-8,-20 -6,-34 0,-44 Z', GL) + ln('M0,-4 V-42', GD, 3));
      const pet = (a, l, w, f, x = 250, y = 158) => g(`translate(${x} ${y}) rotate(${a})`, p(`M0,0 C${-w},${-l * .3} ${-w * .9},${-l * .75} 0,${-l} C${w * .9},${-l * .75} ${w},${-l * .3} 0,0 Z`, f, 6, K) + ln(`M0,${-l * .25} V${-l * .78} M${-w * .3},${-l * .3} Q${-w * .42},${-l * .55} ${-w * .14},${-l * .78} M${w * .3},${-l * .3} Q${w * .42},${-l * .55} ${w * .14},${-l * .78}`, f === W ? ML : W, 2.6, ' opacity=".75"'));
      const BAND = 'M-40,166 H540 V286 H-40 Z';
      const bn = (f, e = '', dy = 0) => text(250, 266 + dy, 128, f, BN, 'ঢাকা', ' font-weight="700"' + e);
      const edge = range(11, i => { const u = 14 + i * 21; return [[250 + u, -26 + u, 45], [250 + u, 466 - u, 135], [250 - u, 466 - u, 225], [250 - u, -26 + u, 315]].map(([x, y, a]) => g(`translate(${n1(x)} ${n1(y)}) rotate(${a})`, p('M-15,2 V8 A15,17 0 0 0 15,8 V2 Z', i % 2 ? Y : W, 4, K) + dot(0, 12, 4.5, i % 2 ? M : T))).join(''); });
      return lin('dh26m', [[0, MH], [.5, ML], [1, M]]) + lin('dh26y', [[0, '#FFF6C9'], [.45, YL], [.55, Y], [1, YD]]) + lin('dh26t', [[0, TL], [.5, T], [1, TD]]) + lin('dh26k', [[0, '#3A1626'], [1, K]])
        + box(-58, -58, 616, 612) + sil(all, K)
        + both2(ST.map((t, i) => p(t.d, [M, Y, T][i], 7, K) + ln(t.side(.4, .08, .85), [MH, W, TL][i], 4)).reverse().join(''))
        + p(FIN, 'url(#dh26t)', 9, K) + clip('dh26n', FIN, range(7, i => ln(`M250,400 L${166 + i * 28},530`, TD, 5)) + ln('M160,508 H340', Y, 12) + ln('M160,498 H340', K, 5)) + p(FIN, 'none', 9, K) + fl(250, 478, 26)
        + p(D(246), M, 10, K) + clip('dh26d', D(246),
          edge + p(D(208), T, 7, K)
          + clip('dh26e', D(205), range(24, i => p(`M250,176 L${P(at(250, 176, 300, 180 + i * 7.5))} L${P(at(250, 176, 300, 183.75 + i * 7.5))} Z`, TL)) + dot(250, 150, 98, 'url(#dh26y)', 7, K) + p('M0,276 H500 V460 H0 Z', M) + range(9, i => p(`M250,250 L${P(at(250, 250, 300, 6 + i * 20))} L${P(at(250, 250, 300, 15 + i * 20))} Z`, MD)))
          + lf(178, 168, -62, 1) + lf(322, 168, 62, 1) + lf(158, 176, -84, .8) + lf(342, 176, 84, .8)
          + pet(-66, 92, 25, ML) + pet(66, 92, 25, ML) + pet(-44, 108, 27, 'url(#dh26m)') + pet(44, 108, 27, 'url(#dh26m)') + pet(-22, 118, 28, MH) + pet(22, 118, 28, MH) + pet(0, 124, 30, W)
          + lf(206, 300, -128, .9) + lf(294, 300, 128, .9) + lf(250, 340, 180, .9) + fl(250, 326, 40, Y, YL, 10, M) + fl(186, 306, 23, W, MH, 8, Y) + fl(314, 306, 23, W, MH, 8, Y) + fl(250, 388, 17, W, MH, 8, Y))
        + clip('dh26b', D(243), p(BAND, 'url(#dh26k)', 9, K) + ln('M-40,174 H540 M-40,278 H540', Y, 6) + range(36, i => dot(-6 + i * 15, 174, 2.6, M) + dot(-6 + i * 15, 278, 2.6, M)))
        + p(D(246), 'none', 10, K) + fl(66, 226, 25) + fl(434, 226, 25)
        + bn(MD, halo(MD, 12), 5) + bn('url(#dh26y)'); } };

  return out;
};
