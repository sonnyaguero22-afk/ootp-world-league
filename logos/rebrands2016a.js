// 2016: new marks for Havana Industriales, Cairo, Tehran and Boise.
// `data-edge` marks what the renderer trims to.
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


  // ---------- Havana: the welder ----------
  out['havana_industriales_2016.png'] = { colors: ['#000000', '#FFFFFF', '#1B62B5'],
    about: "The people in this club's name are workers, and the 2016 mark is one of them on the job, showing as much of the face as a welder ever does. It is a welding mask with the visor down, two eyes behind the glass and the flash of the arc all around. Cuba's largest steelworks, the Antillana de Acero, is in El Cotorro on the southeast side of Havana, and it poured the country's first steel ingots in May 1959. The old American car on the club's sleeve patch needs a good welder too.",
    svg: () => { const B = '#1B62B5', BL = '#4F9BEA', BH = '#A8D6FF', BD = '#0D3A75', K = '#000000', G1 = '#4A5361', G2 = '#2B313B', G3 = '#171B21', W = '#FFFFFF', S = '#CFDDEE', FN = 'Stencil', X = 250;
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      const burst = (a, b, tilt = 0) => 'M' + range(44, i => (i ? ' L' : '') + P(at(X, 222, i > 15 && i < 29 ? 150 : i % 2 ? b : a * [1, .92, 1.03, .95][(i / 2) % 4], -90 + tilt + i * 180 / 22))) + ' Z';
      const MASK = 'M250,2 C162,2 98,44 84,132 L72,236 C68,300 88,352 124,404 L166,456 C186,480 314,480 334,456 L376,404 C412,352 432,300 428,236 L416,132 C402,44 338,2 250,2 Z';
      const FRAME = 'M112,118 C160,100 340,100 388,118 C400,122 404,130 403,140 L396,226 C395,238 388,244 376,246 C330,256 170,256 124,246 C112,244 105,238 104,226 L97,140 C96,130 100,122 112,118 Z';
      const GLASS = 'M130,138 C176,124 324,124 370,138 C376,140 378,144 378,150 L373,214 C372,222 368,226 360,227 C320,234 180,234 140,227 C132,226 128,222 127,214 L122,150 C122,144 124,140 130,138 Z';
      const eye = p('M142,166 C166,170 204,184 232,204 C206,218 166,212 152,194 C146,186 142,176 142,166 Z', W, 0) + p('M152,186 C166,204 200,214 222,206 C206,218 166,212 152,194 Z', BH) + dot(196, 194, 13, B) + dot(196, 194, 6.5, K) + dot(201, 189, 3, W);
      const screw = (x, y) => dot(x, y, 9, S, 4, K) + ln(`M${x - 4},${y + 3} L${x + 4},${y - 3}`, K, 3);
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('hvi16', 98, f, FN, 'INDUSTRIALES', 582, e));
      const ct = (f, e = '') => text(X, 448, 38, f, FN, 'LA HABANA', fit(178) + e);
      const all = (c, w) => p(burst(268, 226), c, w, c) + p(MASK, c, w, c) + nm(c, halo(c, w + 6));
      const spark = (x, y, r, c = W) => g(`translate(${x} ${y})`, p(`M0,${-r} L${r * .2},${-r * .2} L${r},0 L${r * .2},${r * .2} L0,${r} L${-r * .2},${r * .2} L${-r},0 L${-r * .2},${-r * .2} Z`, c));
      return `<defs><path id="hvi16" d="M-70,366 Q250,398 570,366"/><radialGradient id="hvi16a" gradientUnits="userSpaceOnUse" cx="250" cy="222" r="272"><stop offset=".6" stop-color="#FFFFFF"/><stop offset=".78" stop-color="${BH}"/><stop offset="1" stop-color="${BL}"/></radialGradient>${lin('hvi16m', [[0, G1], [.5, G2], [1, G3]])}${lin('hvi16g', [[0, '#061A36'], [1, BD]])}${lin('hvi16b', [[0, BL], [.5, B], [1, BD]])}</defs>` + box(-66, -62, 632, 566) + sil(all, K)
        + p(burst(268, 226), B, 8, K) + p(burst(250, 206), 'url(#hvi16a)') 
        // hinge knobs, shell
        + both(p('M92,150 L62,156 C52,160 50,216 60,222 L88,224 Z', B, 8, K) + ln('M64,172 H84 M62,190 H82 M64,208 H82', BD, 5) + ln('M66,163 H84', BH, 4))
        + p(MASK, 'url(#hvi16m)', 10, K)
        + clip('hvi16c', MASK, p('M206,-10 H294 L286,120 H214 Z', 'url(#hvi16b)', 6, K) + ln('M226,8 L228,104', BH, 8) + ln('M196,2 L204,108 M304,2 L296,108', W, 5)
          + p('M60,250 L130,262 L176,480 H60 Z', G3) + p('M440,250 L370,262 L324,480 H440 Z', '#0C0F13') + p('M130,262 H370 L324,480 H176 Z', G2) + p('M130,262 H370 L366,282 H134 Z', G1)
          + ln('M100,118 C112,58 142,30 180,20', '#8894A6', 9) + ln('M92,262 C92,300 104,336 126,370', G1, 7))
        + p(MASK, 'none', 10, K)
        // the window, and who is behind it
        + p(FRAME, 'url(#hvi16b)', 9, K) + ln('M118,130 C166,113 334,113 382,130', BH, 6) + p(GLASS, 'url(#hvi16g)', 8, K)
        + clip('hvi16w', GLASS, p('M120,130 H380 V150 C330,150 280,168 250,190 C220,168 170,150 120,150 Z', K, 0, 'none', ' opacity=".55"') + eye + mir(eye) + p('M306,120 H334 L292,240 H264 Z M346,120 H356 L314,240 H304 Z', W, 0, 'none', ' opacity=".2"'))
        + both(screw(118, 134) + screw(124, 232))
        + ct(W) 
        + nm(K, halo(K, 34), 8) + nm(K, halo(K, 32)) + nm(W, halo(W, 17)) + nm(BD, halo(BD, 4), 4) + nm('url(#hvi16b)', halo(B, 1.5)); } };

  // ---------- Cairo: the sound eye ----------
  out['cairo_pharohs_2016.png'] = { colors: ['#F37A03', '#1F3A8A', '#FFFFFF'],
    about: "The Egyptians called this eye the wedjat, the one that is sound. It belonged to the god Horus, who had the shape of a falcon. Seth put it out in their fight for the throne and Thoth healed it, so it came to stand for anything that has been broken and made whole again. The mark on the cheek is like the ones real falcons have. People wore the eye as a charm while they lived and took it with them when they died; Tutankhamun's mummy was wrapped with one, in a pectoral now in Cairo. Eyes were painted on the sides of coffins, and on the bows of boats, perhaps so that the boat could see where it was going. The badge reads القاهرة, Cairo, over the top and الفراعنة, the Pharaohs, along the bottom.",
    svg: () => { const O = '#F37A03', OL = '#FFA63F', OH = '#FFD08A', OD = '#B04E00', N = '#1F3A8A', NL = '#3F66CF', NH = '#8FB0FF', ND = '#122559', K = '#0A1433', W = '#FFFFFF', S = '#DCE4F6', FN = `'Dubai', 'Segoe UI', sans-serif`, X = 250, V = 250;
      const BROW = 'M-34,214 C22,132 130,76 258,76 C368,76 462,112 532,176 L520,206 C448,158 362,132 262,134 C150,134 54,164 -6,232 Z';
      const LID = 'M-40,288 C-6,292 18,284 44,262 C96,206 164,172 246,172 C330,172 398,206 446,262 C458,274 474,284 494,290 L484,306 C464,306 446,302 430,294 C384,334 318,352 250,352 C178,352 110,334 58,296 C28,318 -8,324 -44,316 Z';
      const WHITE = 'M84,276 C124,226 180,200 246,200 C314,200 370,226 410,272 C366,308 312,324 250,324 C186,324 130,310 84,276 Z';
      const DROP = 'M318,338 C344,334 372,326 396,312 C392,350 394,392 408,440 C370,424 332,388 318,338 Z';
      const CURL = [[262, 340], [236, 382], [184, 414], [118, 418], [70, 392], [62, 350], [92, 332], [112, 352], [98, 370]];
      const curl = tube(CURL, [44, 40, 36, 32, 28, 24, 20, 17, 12]);
      const EYE = 'translate(27 9) scale(.89)';
      const parts = (c, w) => [BROW, LID, DROP, curl.d].map(d => p(d, c, w, c)).join('');
      const ar = (id, size, f, t, e = '', dy = 0) => `<text direction="rtl" lang="ar" font-family="${FN}" font-weight="700" font-size="${size}" fill="${f}" text-anchor="middle" transform="translate(0 ${dy})"${e}><textPath href="#${id}" startOffset="50%">${t}</textPath></text>`;
      const all = (c, w) => dot(X, V, 262, c, w, c) + g(EYE, parts(c, w));
      // inlaid cells between the gold wires
      const cells = (id, d, n, f) => clip(id, d, range(n, i => f(i)));
      return `<defs><path id="cai16t" d="M51,250 A199,199 0 0 1 449,250"/><path id="cai16b" d="M20,250 A230,230 0 0 0 480,250"/><radialGradient id="cai16s"><stop offset="0" stop-color="${OH}"/><stop offset=".55" stop-color="${OL}"/><stop offset="1" stop-color="${O}"/></radialGradient>${lin('cai16n', [[0, NL], [.5, N], [1, ND]])}<radialGradient id="cai16i" cx=".4" cy=".35"><stop offset="0" stop-color="${NL}"/><stop offset=".6" stop-color="${N}"/><stop offset="1" stop-color="${K}"/></radialGradient></defs>` + box(-56, -36, 602, 572) + sil(all, K, W, [44, 30, 12])
        + dot(X, V, 262, O, 8, K) + dot(X, V, 248, N, 5, K) + ln(`M${P(at(X, V, 248, 180))} A248,248 0 0 1 ${P(at(X, V, 248, 0))} L${P(at(X, V, 178, 0))} A178,178 0 0 0 ${P(at(X, V, 178, 180))} Z`, 'none', 0)
        + dot(X, V, 180, O, 8, K) + dot(X, V, 168, 'url(#cai16s)', 4, OD)
        + range(24, i => p(`M${P(at(X, V, 60, i * 15 - 2))} L${P(at(X, V, 166, i * 15 - 3.4))} L${P(at(X, V, 166, i * 15 + 3.4))} L${P(at(X, V, 60, i * 15 + 2))} Z`, O, 0, 'none', ' opacity=".55"'))
        + ar('cai16t', 66, W, 'القاهرة') + ar('cai16b', 66, W, 'الفراعنة')
        // the eye
        + `<g transform="${EYE}">` + parts(K, 30) + parts(OH, 14) + p(WHITE, W)
        + p(BROW, 'url(#cai16n)', 5, K) + cells('cai16p', BROW, 26, i => { const a = -166 + i * 6.2, q = at(258, 470, 300, a), z = at(258, 470, 420, a); return ln(`M${P(q)} L${P(z)}`, OL, 4); }) + ln('M4,196 C66,130 160,96 258,96 C350,96 430,122 496,164', NH, 6, ' opacity=".9"')
        + p(LID, 'url(#cai16n)', 5, K) + ln('M62,262 C112,214 174,186 246,186 C322,186 384,214 430,262', NH, 6)
        + p(WHITE, W, 6, K) + clip('cai16e', WHITE, p('M84,276 C124,226 180,200 246,200 C314,200 370,226 410,272 L420,250 V180 H70 V276 Z', S, 0) + p('M80,290 C124,240 180,218 246,218 C314,218 370,240 414,288 L420,190 H70 Z', S) + dot(247, 262, 66, 'url(#cai16i)', 7, K) + dot(247, 262, 48, 'none', 4, OL) + dot(247, 262, 27, K) + dot(226, 238, 13, W) + dot(270, 284, 6, NH))
        + p(DROP, 'url(#cai16n)', 5, K) + clip('cai16d', DROP, range(6, i => ln(`M310,${352 + i * 16} L420,${334 + i * 17}`, OL, 4)) + ln('M334,346 C346,378 364,400 386,418', NH, 5))
        + p(curl.d, 'url(#cai16n)', 5, K) + ln(curl.side(.35, .08, .72), NH, 5) + '</g>'; } };

  // ---------- Tehran: thirty birds ----------
  out['tehran_simurghs_2016.png'] = { colors: ['#6A2C70', '#F2A541', '#FFFFFF', '#C8283C'],
    about: "Count the birds in the feathers. There are thirty. In Attar of Nishapur's poem The Conference of the Birds, written in Persian around 1177, the birds of the world have no king, and the hoopoe tells them of one, the Simurgh, who lives a very long way off. A great many set out. Thirst, heat, sickness and wild beasts take most of them, and only thirty arrive. When they look for the king they see themselves. The end of the poem is a pun: si murgh is Persian for thirty birds. The two words under the head are سیمرغ, simurgh, and تهران, Tehran.",
    svg: () => { const V = '#6A2C70', VL = '#9A4FA3', VH = '#D09AD8', VD = '#431A49', K = '#1E0722', O = '#F2A541', OL = '#FFD084', OD = '#B8701B', R = '#C8283C', RL = '#EE6071', RD = '#861425', W = '#FFFFFF', S = '#EBDDF0', FN = `'Dubai', 'Noto Naskh Arabic', sans-serif`, C = [318, 196];
      // one bird from above, beak toward the head of the great one
      const BIRD = 'M0,-46 C7,-42 10,-34 10,-26 C24,-38 44,-38 60,-18 C52,-18 48,-14 46,-8 C38,-10 34,-6 32,2 C24,0 16,4 11,12 C12,24 16,34 24,46 L8,40 L0,50 L-8,40 L-24,46 C-16,34 -12,24 -11,12 C-16,4 -24,0 -32,2 C-34,-6 -38,-10 -46,-8 C-48,-14 -52,-18 -60,-18 C-44,-38 -24,-38 -10,-26 C-10,-34 -7,-42 0,-46 Z';
      const bird = (x, y, a, s, c, l, d) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${s})`, p(BIRD, c, 0) + ln('M16,-24 C28,-30 40,-28 48,-20 M-16,-24 C-28,-30 -40,-28 -48,-20', l, 5) + ln('M0,-14 V28', d, 5));
      const rows = [[4, 100, .52, OL, W, OD, R], [5, 150, .56, W, S, VH, V], [6, 203, .6, O, OL, OD, VD], [7, 258, .64, W, S, VH, R], [8, 316, .68, OL, W, OD, V]];
      const A0 = 126, A1 = 240;
      const pos = rows.map(([n, r]) => range2(n, i => { const a = A0 + (A1 - A0) * (n === 1 ? .5 : i / (n - 1)); return [...at(...C, r, a), a]; }));
      const FEA = 'M-46,-70 C-62,-20 -60,44 0,54 C60,44 62,-20 46,-70 Z';
      const feather = (x, y, a, k, c) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${n1(k * 10) / 10})`, p(FEA, c, 8, K) + ln('M-50,-4 C-46,28 -26,40 0,42 C26,40 46,28 50,-4', c === R ? RL : c === V ? VL : V, 6));
      const flock = pos.map((q, k) => [q, rows[k]]).reverse().map(([q, [, , s, c, l, d, u]]) => q.map(([x, y, a]) => feather(x, y, a - 90, s * 1.62, u) + bird(...at(x, y, 17, a), a - 90, s * .86, c, l, d)).join('')).join('');
      const fan = (c, w) => pos.flatMap((q, k) => q.map(([x, y]) => dot(x, y, 74 * rows[k][2], c, w, c))).join('');
      const HEAD = 'M262,234 C236,196 236,128 278,90 C318,56 380,60 412,98 C424,112 430,126 432,140 C470,142 506,164 516,202 C520,220 516,236 508,248 C500,226 482,214 456,214 C436,214 420,212 408,204 C396,232 390,262 398,300 C356,318 296,290 262,234 Z';
      const CR = [[[296, 104], [262, 60], [234, 8], [226, -44]], [[322, 86], [302, 24], [290, -40], [300, -92]], [[352, 80], [352, 20], [362, -36], [394, -84]]].map(q => tube(q, [34, 20, 14, 12])), TIP = [[225, -54, -8], [302, -102, 12], [400, -92, 34]];
      const EYEF = 'M0,20 C-24,8 -30,-20 0,-52 C30,-20 24,8 0,20 Z', tip = (c, w, i) => g(`translate(${TIP[i][0]} ${TIP[i][1]}) rotate(${TIP[i][2]})`, p(EYEF, c, w, c));
      const nm = (f, e = '', dy = 0) => `<text x="418" y="${420 + dy}" direction="rtl" lang="fa" font-family="${FN}" font-weight="700" font-size="150" fill="${f}" text-anchor="middle"${e}>سیمرغ</text>`;
      const ct = (f, e = '') => `<text x="446" y="514" direction="rtl" lang="fa" font-family="${FN}" font-weight="700" font-size="58" fill="${f}" text-anchor="middle"${e}>تهران</text>`;
      const all = (c, w) => fan(c, w) + p(HEAD, c, w, c) + CR.map((t, i) => p(t.d, c, w, c) + tip(c, w, i)).join('') + nm(c, halo(c, w + 14)) + ct(c, halo(c, w + 14));
      return `<defs>${lin('teh16', [[0, VL], [.55, V], [1, VD]])}${lin('teh16o', [[0, OL], [.5, O], [1, OD]])}</defs>` + box(-66, -186, 700, 740) + sil(all, K, W, [50, 34, 14]) + fan(VD, 0)
        + flock
        + CR.map((t, i) => p(t.d, i === 1 ? O : R, 8, K) + ln(t.side(.2, .05, .8), i === 1 ? OL : RL, 5) + tip(K, 16, i) + tip(O, 0, i) + g(`translate(${TIP[i][0]} ${TIP[i][1]}) rotate(${TIP[i][2]})`, dot(0, -9, 15, V) + dot(0, -7, 8, W) + ln('M-14,-14 C-12,-24 -6,-34 0,-40', OL, 4))).join('')
        + p(HEAD, 'url(#teh16)', 10, K)
        + clip('teh16c', HEAD, p('M432,132 C476,136 516,160 526,204 L510,256 C500,226 482,214 456,214 C436,214 420,212 406,204 C420,186 430,160 432,132 Z', 'url(#teh16o)', 8, K) + ln('M448,152 C476,158 496,176 504,200', '#FFF0CF', 7)
          + ln('M276,120 C262,150 262,186 278,216', VH, 8) + range(9, i => { const x = 292 + (i % 3) * 34 + (i > 5 ? 8 : 0), y = 222 + Math.floor(i / 3) * 26; return ln(`M${x - 13},${y - 6} Q${x},${y + 14} ${x + 13},${y - 6}`, VH, 5); }))
        + p(HEAD, 'none', 10, K)
        + p('M330,142 C348,112 396,108 420,142 C396,166 352,168 330,142 Z', W, 8, K) + dot(383, 138, 15, R) + dot(383, 138, 8, K) + dot(388, 133, 3.6, W) + p('M314,134 C340,96 402,94 428,132 C398,116 352,116 330,144 Z', K, 4, K) + ln('M330,144 C312,160 300,166 288,166', K, 8)
        + ln('M452,176 L462,182', K, 6)
        + nm(K, halo(K, 38), 8) + nm(K, halo(K, 36)) + nm(W, halo(W, 20)) + nm(VD, halo(VD, 6), 4) + nm(V, halo(V, 4)) + ct(K, halo(K, 26)) + ct(O, halo(O, 2)); } };

  // ---------- Boise: crinkle cut ----------
  out['boise_spuds_2016.png'] = { colors: ['#6B4226', '#F2C14E', '#FFFFFF'],
    about: "Every mark until now left the potato raw. This one cuts it up and fries it, with the skin still on the tips. Idaho had a lot to do with the frozen french fry. In the years after the war Ray Dunlap, a chemist at J. R. Simplot's plant in Caldwell, west of Boise, worked out how to blanch and fry the strips so that they came through the freezer well. Simplot moved his offices to Boise, and in 1967 he shook hands with Ray Kroc on a deal to sell frozen fries to McDonald's. The company still has its headquarters in the city. These are crinkle cut.",
    svg: () => { const B = '#6B4226', BL = '#9A663D', BH = '#C8935F', BD = '#432512', K = '#24120A', Y = '#F2C14E', YL = '#FFE08A', YH = '#FFF3C4', YD = '#C98A1E', W = '#FFFFFF', C = '#FFF6E0', CD = '#E6D2A8', FN = 'Showcard Gothic', X = 250;
      // a crinkle-cut fry standing on its foot: front face, shaded side, skin on the tip
      const wave = (x, y0, y1, a) => { const n = Math.round(Math.abs(y1 - y0) / 13), h = (y1 - y0) / n; return range(n, i => ` q${i % 2 ? -a : a},${n1(h / 2)} 0,${n1(h)}`); };
      const fry = (x, y, r, L, w = 40, s = 13) => { const m = Math.round(L / 13) * 13, F = `M${-w / 2},${-m} L${w / 2},${-m}${wave(0, -m, 0, 7)} H${-w / 2}${wave(0, 0, -m, 7)} Z`;
        const D = `M${w / 2},${-m} l${s},-10${wave(0, -m, 0, 7)} l${-s},10${wave(0, 0, -m, 7)} Z`, T = `M${-w / 2},${-m} l${s},-10 H${w / 2 + s} l${-s},10 Z`, n = m / 26;
        return g(`translate(${x} ${y}) rotate(${r})`, p(F, Y, 13, K) + p(D, YD, 13, K) + p(T, BL, 13, K) + p(F, Y, 0) + range(Math.ceil(n), i => ln(`M${-w / 2 + 2},${-m + 9 + i * 26} H${w / 2 + 2}`, YL, 8) + ln(`M${-w / 2 - 1},${-m + 21 + i * 26} H${w / 2 - 2}`, '#DDA233', 5)) + p(D, YD, 3, K) + p(T, BH, 3, K) + p(`M${-w / 2},${-m} H${w / 2} l3,12 q-9,8 -${w / 4},2 t-${w / 4},2 t-${w / 4},-3 t-${w / 4 + 1},1 Z`, B, 3, K)); };
      const BACK = [[106, 260, -24, 236], [158, 250, -13, 286], [212, 250, -4, 312], [268, 250, 3, 296], [324, 250, 12, 300], [376, 262, 24, 240]];
      const FRONT = [[92, 280, -31, 182], [138, 290, -17, 236], [190, 300, -9, 262], [246, 300, 0, 254], [298, 300, 6, 272], [350, 290, 17, 232], [394, 280, 32, 176]];
      const sf = (q, c, w) => q.map(([x, y, r, L]) => g(`translate(${x} ${y}) rotate(${r})`, p(`M-22,0 V${-L - 4} H34 V0 Z`, c, w, c))).join('');
      const CART = 'M46,208 C120,276 380,276 454,208 L406,492 C356,516 144,516 94,492 Z', BK = 'M46,208 C120,150 380,150 454,208 L440,270 H60 Z';
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('boi16', 172, f, FN, 'SPUDS', 520, e)), ct = (f, e = '') => text(X, 480, 54, f, FN, 'BOISE', fit(170) + e);
      const all = (c, w) => sf(BACK, c, w) + sf(FRONT, c, w) + p(CART, c, w, c) + nm(c, halo(c, w + 8));
      return `<defs><path id="boi16" d="M-60,376 Q250,396 560,376"/>${lin('boi16y', [[0, YH], [.45, YL], [1, Y]])}${lin('boi16b', [[0, BL], [.4, B], [1, BD]])}</defs>` + box(-56, -92, 612, 636) + sil(all, K, W, [48, 32, 12])
        + p(BK, BD, 9, K) + BACK.map(q => fry(...q)).join('') + FRONT.map(q => fry(...q)).join('')
        // the paper carton
        + p(CART, C, 10, K) + clip('boi16c', CART, range(7, i => { const t = [60, 122, 186, 250, 314, 378, 440][i], u = X + (t - X) * .8; return p(`M${t - 15},190 H${t + 15} L${u + 12},520 H${u - 12} Z`, 'url(#boi16b)'); }) + p('M46,208 C120,276 380,276 454,208 V226 C380,294 120,294 46,226 Z', BD, 0, 'none', ' opacity=".45"') + p('M360,240 L460,200 L410,520 H330 Z', BD, 0, 'none', ' opacity=".2"') + p('M60,424 H440 V520 H60 Z', B) + p('M60,424 H440 V432 H60 Z', BD)) + p(CART, 'none', 10, K) + ln('M62,230 C140,288 360,288 438,230', W, 6)
        + ct(YL)
        + nm(K, halo(K, 38), 10) + nm(K, halo(K, 36)) + nm(B, halo(B, 20)) + nm(YD, halo(YD, 4), 7) + nm('url(#boi16y)', halo(YL, 2)); } };

  return out;
};
