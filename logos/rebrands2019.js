// 2019: new marks for San Francisco, Doha, Brisbane and Montevideo, and the first of the Georgetown Harpies.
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

  // ---------- San Francisco: the wordmark hangs from the cables of the bridge ----------
  out['san_francisco_giants_2019.png'] = { colors: ['#EE712A', '#1D1D1B'],
    about: "The bridge stays. It has been the Giants' badge since 1956, and all that has changed is that the name now hangs from it. The letters fill the space under the main cables, where the suspenders would be, so they are tallest at the tower and shrink on the way down. The tower itself is drawn closer to the real one: the architect Irving Morrow gave it stepped tops, legs that narrow as they rise and vertical fluting on the braces between them. He took its orange from the primer already on the steel, partly because it could be seen in fog. There is some fog.",
    svg: () => { const O = '#EE712A', OL = '#FF9C5C', OH = '#FFC99B', OD = '#B8481A', OX = '#74290C', K = '#1D1D1B', C = '#FBF3E2', CD = '#E4CFAE', F = '#F4F1EC', FD = '#CFCBC6', FX = '#A9A5A2';
      const mir = s => s + g('translate(500 0) scale(-1 1)', s);
      const top = x => 322 - 196 * Math.pow(Math.max(0, 1 - Math.abs(x - 250) / 240), 2), bot = x => 408 - 10 * Math.cos((x - 250) / 240 * 1.4), mid = x => (top(x) + bot(x)) / 2 + 4;
      const Y = { t: (x, o) => top(x) + o, b: (x, o) => bot(x) - o, m: (x, o) => mid(x) + o };
      // a letter is a list of corners: x, the line it is measured from (t top, m middle, b bottom) and how far
      const poly = pts => 'M' + pts.flatMap(([x, k, o = 0], i) => { const [u, l, q = 0] = pts[(i + 1) % pts.length], y0 = Y[k](x, o), y1 = Y[l](u, q), same = k === l && Math.abs(u - x) > 6; return same ? range2(8, j => { const s = j / 8, X = x + (u - x) * s; return P([X, Y[k](X, o + (q - o) * s)]); }) : [P([x, y0])]; }).join(' L') + ' Z';
      const T = 26, c = 11;
      const G = a => poly([[a + c, 't'], [a + 76 - c, 't'], [a + 76, 't', c], [a + 76, 't', 34], [a + 49, 't', 34], [a + 49, 't', 22], [a + 28, 't', 22], [a + 28, 'b', 20], [a + 49, 'b', 20], [a + 49, 'm', 16], [a + 40, 'm', 16], [a + 40, 'm', -2], [a + 76, 'm', -2], [a + 76, 'b', c], [a + 76 - c, 'b'], [a + c, 'b'], [a, 'b', c], [a, 't', c]]);
      const I = a => poly([[a, 't'], [a + 30, 't'], [a + 30, 'b'], [a, 'b']]);
      const A = a => poly([[a + 22, 't'], [a + 72, 't'], [a + 88, 'b'], [a + 58, 'b'], [a + 56, 'b', 34], [a + 33, 'b', 34], [a + 30, 'b'], [a, 'b']]) + poly([[a + 36, 'b', 58], [a + 54, 'b', 58], [a + 49, 't', 30], [a + 43, 't', 30]]);
      const N = a => poly([[a, 't'], [a + 32, 't'], [a + 56, 'm', 20], [a + 56, 't'], [a + 84, 't'], [a + 84, 'b'], [a + 54, 'b'], [a + 28, 'm', 0], [a + 28, 'b'], [a, 'b']]);
      const TT = a => poly([[a, 't'], [a + 80, 't'], [a + 80, 't', T], [a + 55, 't', T], [a + 55, 'b'], [a + 25, 'b'], [a + 25, 't', T], [a, 't', T]]);
      const SS = a => poly([[a + c, 't'], [a + 74 - c, 't'], [a + 74, 't', c], [a + 74, 't', 27], [a + 48, 't', 27], [a + 48, 't', 19], [a + 28, 't', 19], [a + 28, 'm', -8], [a + 74 - c, 'm', -8], [a + 74, 'm', 2], [a + 74, 'b', c], [a + 74 - c, 'b'], [a + c, 'b'], [a, 'b', c], [a, 'b', 26], [a + 26, 'b', 26], [a + 26, 'b', 18], [a + 46, 'b', 18], [a + 46, 'm', 10], [a + c, 'm', 10], [a, 'm', 0], [a, 't', c]]);
      const W = G(26) + I(111) + A(150) + N(256) + TT(344) + SS(429);
      // the tower: two stepped legs and the fluted braces between them
      const TW = 'M178,440 V120 L186,112 V20 L193,12 V-58 L200,-66 V-104 L208,-112 H224 V-122 H232 V-112 L236,-108 V-92 H264 V-108 L268,-112 V-122 H276 V-112 H292 L300,-104 V-66 L307,-58 V12 L314,20 V112 L322,120 V440 Z';
      const cab = o => 'M' + range2(49, i => { const x = -2 + i * 508 / 48; return P([x, top(x) - o]); }).join(' L');
      const BODY = cab(14) + ' L506,440 H-2 Z';
      const FOG = 'M20,414 C40,392 74,398 84,412 C104,392 146,392 160,410 C184,390 222,394 236,410 C260,390 300,392 314,408 C336,390 372,392 388,410 C404,394 440,392 456,406 C486,392 514,414 506,440 C512,470 480,484 458,476 C440,496 404,496 388,484 C362,502 322,500 304,488 C276,506 226,504 204,488 C180,502 138,500 118,484 C96,496 60,494 46,476 C16,484 -14,466 -6,438 C-10,420 6,410 20,414 Z';
      const all = (k, w) => p(TW, k, w, k) + p(BODY, k, w, k) + p(FOG, k, w, k);
      const hole = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${K}"/>`;
      const brace = (y, x, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${O}" stroke="${K}" stroke-width="5"/>` + range(Math.floor(w / 9), i => `<rect x="${x + 5 + i * 9}" y="${y + 5}" width="4" height="${h - 10}" fill="${i % 2 ? OL : OD}"/>`);
      return `<defs>${lin('sf19t', [[0, OL], [.5, O], [1, OD]])}${lin('sf19l', [[0, '#FFFFFF'], [.45, C], [1, CD]])}${lin('sf19f', [[0, '#FFFFFF'], [1, FD]])}</defs>` + box(-26, -142, 552, 664) + sil(all, K)
        + p(TW, 'url(#sf19t)', 8, K)
        + clip('sf19c', TW, hole(226, -76, 48, 60) + hole(223, 8, 54, 78) + hole(218, 112, 64, 90) + mir(p('M178,440 V120 L186,112 V20 L193,12 V-58 L200,-66 V-104 L208,-112 h6 V440 Z', OH) + ln('M222,-100 V230', OX, 4)) + mir(ln('M204,-60 V230', OD, 3)))
        + brace(-94, 222, 56, 20) + brace(-16, 219, 62, 26) + brace(86, 214, 72, 28) + p(TW, 'none', 8, K) + p(BODY, K)
        + ln(cab(14), K, 24) + ln(cab(14), O, 12) + ln(cab(17), OH, 3)
        + p(W, K, 20, K) + p(W, 'url(#sf19l)', 0, K, ' fill-rule="evenodd"') 
        + p(FOG, 'url(#sf19f)', 8, K) + ln('M92,420 C108,406 130,408 138,420 M246,416 C262,404 286,406 296,418 M400,418 C414,406 434,408 442,418 M10,440 C10,428 22,424 30,430', FX, 5)
        + text(250, 470, 52, K, 'Tw Cen MT Condensed', 'SAN FRANCISCO', ' font-weight="900"' + fit(392)); } };

  // ---------- Doha: a closed pearl oyster, the two dots of the city's last letter its pearls ----------
  out['doha_pearls_2019.png'] = { colors: ['#1E1E9E', '#FFFFFF'],
    about: "The first badge showed the oyster open, and so did those of 1909 and 1981. This one is shut, the way a diver brought it up, with no way of knowing what was in it. The shell is the pearl oyster of the Gulf, which grows in overlapping scales, one ring outside the last, and is often marked with rays. Across it is the city's name in Arabic, الدوحة, and the last letter gives the answer away: the two dots over it are pearls. The Gulf has a word of its own for an exceptional one, dana.",
    svg: () => { const B = '#1E1E9E', BL = '#4A50CC', BH = '#8D97EE', BD = '#12126B', K = '#0A0A3C', W = '#FFFFFF', N = '#E3E8FA', ND = '#B4BEE6';
      const U = [226, 44];
      // the outline of the shell, as distances from the beak; teeth grow where the rays reach each layer's edge
      const base = curve([[96, 30], [160, 26], [226, 22], [310, 26], [404, 34], [432, 60], [424, 104], [452, 170], [470, 256], [450, 346], [394, 424], [306, 470], [214, 470], [124, 430], [60, 360], [30, 270], [34, 186], [62, 118], [74, 72], [96, 30]], 40);
      const ring = (k, tooth) => 'M' + base.map(([x, y], i) => { const dx = x - U[0], dy = y - U[1], l = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx), z = a > .3 && a < 2.84 ? tooth * (Math.abs(Math.sin((a - .3) / 2.54 * Math.PI * 13)) - .3) * 1.5 : 0, q = k + z / l; return P([U[0] + dx * q, U[1] + dy * q]); }).join(' L') + ' Z';
      const L = [[1, 12], [.82, 11], [.64, 9], [.46, 7], [.29, 5]], S = ring(1, 12);
      const cols = [[N, W], [B, BL], [BD, BL], [B, BL], [BD, BL], [B, BL], [BD, BH]];
      const lay = ([k, t], i) => p(ring(k, t), i ? cols[i][0] : 'url(#do19n)', i ? 7 : 9, K) + (i ? p(ring(k - .022, t), 'none', 5, cols[i][1]) + p(ring(k - .05, t), cols[i][0]) : p(ring(.965, 11), 'none', 5, ND));
      const rays = range(13, i => { const a = 17.2 + (i + .5) * 11.2; return p(`M${P(at(U[0], U[1], 30, a))} L${P(at(U[0], U[1], 372, a - 1.5))} L${P(at(U[0], U[1], 372, a + 1.5))} Z`, BH, 0, 'none', ' opacity=".42"'); });
      const word = (f, e = '', dy = 0) => text(247, 300 + dy, 176, f, 'Dubai', 'الدوحه', ' font-weight="700" direction="rtl"' + fit(374) + e);
      // the word is set with a dotless last letter, and the pearls are its two dots: الدوحة
      const pearl = (x, y, r) => dot(x, y, r + 7, K) + dot(x, y, r, 'url(#do19p)') + p(`M${P(at(x, y, r * .72, 35))} A${n1(r * .72)},${n1(r * .72)} 0 0 1 ${P(at(x, y, r * .72, 125))}`, 'none', r * .16, '#C9D0F4') + dot(x - r * .32, y - r * .36, r * .24, W);
      return `<defs>${lin('do19n', [[0, N], [.6, W], [1, N]])}<radialGradient id="do19p" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#EEF0FC"/><stop offset="1" stop-color="#93A0DA"/></radialGradient><path id="do19a" d="M58,330 C110,424 184,452 256,452 C340,452 410,400 446,320"/></defs>` + box(-6, -12, 512, 520) + sil((c, w) => p(S, c, w, c), K)
        + L.slice(0, 2).map(lay).join('') + clip('do19c', ring(.82, 11), L.slice(2).map((l, i) => lay(l, i + 2)).join('') + rays)
        + word(K, halo(K, 32), 6) + word(K, halo(K, 24)) + word(W)
        + pearl(73, 168, 23) + pearl(128, 168, 23)
        + onPath('do19a', 52, B, 'Gill Sans MT', 'DOHA PEARLS', 372, ' font-weight="900"'); } };

  // ---------- Brisbane: the white bull that was stolen, masked in the club's red kerchief ----------
  out['brisbane_bandits_2019.png'] = { colors: ['#D8C18D', '#CC202A'],
    about: "In 1870 a stockman called Harry Readford and his friends stole about a thousand cattle from Bowen Downs in western Queensland and drove them some 1,300 kilometers down through the desert to South Australia. His mistake was a white bull. He swapped it for rations on the way, and it was recognized. When he was tried at Roma in February 1873 the jury was so taken with the ride that it found him not guilty, and the judge thanked God that the verdict was theirs and not his. The government shut the court for a while. So the bull has joined the gang: red kerchief up over the nose, like every Bandit since 1871, and nobody can identify him now.",
    svg: () => { const T = '#D8C18D', TL = '#F0E2BE', W = '#FFFBEE', TD = '#A98C55', TX = '#6B5430', R = '#CC202A', RL = '#EC5A5C', RD = '#8E1019', RX = '#5C070D', K = '#17110D', FN = 'Rockwell" font-weight="900';
      const mir = s => s + g('translate(500 0) scale(-1 1)', s), half = pts => 'M' + pts.concat(pts.slice().reverse().map(([x, y]) => [500 - x, y])).map(P).join(' L') + ' Z';
      const H = tube([[176, 92], [120, 96], [58, 74], [24, 14], [40, -52]], [68, 62, 50, 32, 7]);
      const HEAD = half([[250, 20], [206, 30], [168, 56], [146, 104], [138, 152], [140, 200], [156, 250], [170, 320], [250, 340]]);
      const EAR = 'M150,136 C112,118 58,124 18,162 C44,196 104,204 146,178 Z';
      const KER = 'M130,212 C160,220 204,206 250,206 C296,206 340,220 370,212 C384,238 432,254 460,290 C446,318 428,336 410,352 C372,414 320,462 250,506 C180,462 128,414 90,352 C72,336 54,318 44,290 C68,254 116,238 130,212 Z';
      const all = (c, w) => mir(p(H.d, c, w, c) + p(EAR, c, w, c)) + p(HEAD, c, w, c) + p(KER, c, w, c);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('br19a', 82, f, FN, 'BANDITS', 336, e)}</g>`;
      return `<defs>${lin('br19h', [[0, W], [.5, TL], [1, T]])}${lin('br19k', [[0, RL], [.3, R], [1, RD]])}${lin('br19n', [[0, TX], [.35, TD], [1, W]])}<path id="br19a" d="M66,346 Q250,318 434,346"/><path id="br19b" d="M120,398 Q250,382 380,398"/></defs>` + box(-8, -76, 516, 606) + sil(all, K)
        + mir(p(EAR, 'url(#br19h)', 9, K) + p('M136,146 C104,136 66,142 38,162 C64,182 104,184 138,168 Z', RD) + ln('M60,160 L100,158 M74,150 L112,150', T, 5))
        + mir(p(H.d, 'url(#br19n)', 10, K) + ln(H.side(.5, .1, .8), W, 7) + range(5, i => ln(H.rib(.06 + i * .09, -.9, .9), TX, 5)))
        + p(HEAD, 'url(#br19h)', 10, K)
        + clip('br19c', HEAD, mir(p('M130,100 L176,128 L190,180 L186,240 L130,240 Z', T) + p('M212,120 L232,150 L228,214 L204,214 Z', T) + p('M250,90 L236,110 L240,214 H250 Z', W)))
        + mir(p('M150,150 C166,132 204,140 224,178 C204,190 166,186 150,150 Z', K, 10, K) + p('M166,156 C180,148 200,156 212,174 C196,180 176,176 166,156 Z', '#E9A92B') + dot(194, 166, 8, K) + dot(189, 164, 2.6, '#fff') + p('M138,130 C166,116 208,128 236,176 L226,184 C200,152 168,144 144,152 Z', K, 4, K) + ln('M176,196 C190,204 206,204 220,198', TX, 6))
        + ['M250,20 C214,16 178,34 160,72 C184,66 196,70 206,82 C200,96 202,108 212,122 C220,108 230,104 240,110 C240,126 246,138 256,150 C260,134 268,124 280,124 C288,112 290,102 288,90 C304,96 318,92 334,74 C322,36 288,16 250,20 Z'].map(d => p(d, T, 9, K)).join('') + ln('M246,38 C226,50 218,68 220,88 M256,38 C250,64 250,84 256,112 M268,40 C284,52 288,64 284,82 M222,38 C200,46 188,54 182,62 M290,38 C304,46 312,56 316,66', TX, 6) + ln('M236,40 C216,56 210,68 212,82 M262,42 C260,66 264,80 270,98', W, 4)
        + p(KER, 'url(#br19k)', 10, K)
        + clip('br19d', KER, mir(p('M128,216 C130,250 104,300 62,336 L36,290 Z', RD) + p('M134,214 C152,250 150,276 128,306 C132,270 124,244 128,216 Z', RD) + p('M140,216 C170,236 184,256 186,292 C172,262 156,246 136,232 Z', RL)) + p('M186,200 C190,236 206,258 250,258 C294,258 310,236 314,200 Z', RL) + ln('M206,226 C212,240 224,244 232,238 M294,226 C288,240 276,244 268,238', RD, 8)
          + p('M250,540 L150,420 C190,440 220,470 250,500 Z', RX) + ln('M112,250 C156,232 200,224 250,224 C300,224 344,232 388,250', RD, 0)
          + ln('M66,306 C74,318 96,336 104,344 C140,406 190,446 250,484 C310,446 360,406 396,344 C404,336 426,318 434,306', TL, 9, ' stroke-dasharray=".1 21"'))
        + p(KER, 'none', 10, K)
        + nm(K, halo(K, 26), 6) + nm(K, halo(K, 20)) + nm(TL) + onPath('br19b', 44, TL, FN, 'BRISBANE', 220, halo(RX, 9)); } };

  // ---------- Montevideo: a candombe drum for a football crest, its staves the club's stripes ----------
  out['montevideo_charruas_2019.png'] = { colors: ['#6CB4E4', '#0B2A5B'],
    about: "A football crest that is also a drum. Candombe came from the Africans brought to Montevideo as slaves and from their descendants, and it is still played in the streets of the Sur, Palermo and Cordón districts; UNESCO put it on its list of the world's living heritage in 2009. The drums are wooden barrels with one head, made in three sizes, chico, repique and piano, and each is played with one bare hand and one stick. The staves of this one are the club's sky blue and white stripes, the hoops carry the names, and the Sun of May comes up behind the word Charrúas as it did on the last badge.",
    svg: () => { const S = '#6CB4E4', SL = '#A9D8F5', SD = '#3E84BC', N = '#0B2A5B', NL = '#2C5596', K = '#06142E', W = '#FFFFFF', WD = '#CFE0EE', Y = '#F5B93C', YL = '#FFE08A', YD = '#C27A12', C = '#F6E7C6', CD = '#D9BB86', BR = '#8A5426', BL = '#C98A48', FN = 'Elephant';
      // the barrel: its half width at each height, and points on it at an angle round the drum
      const prof = curve([[150, 62], [174, 130], [186, 210], [180, 290], [158, 370], [128, 440], [104, 500]], 12), R = y => { let i = prof.findIndex(q => q[1] >= y); if (i < 1) i = i < 0 ? prof.length - 1 : 1; const [a, b] = [prof[i - 1], prof[i]]; return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); };
      const pt = (y, s) => { const r = R(Math.min(500, Math.max(62, y))); return [250 + r * s, y + r * .2 * Math.sqrt(Math.max(0, 1 - s * s))]; };
      const arc = (y, a = -1, b = 1, n = 30) => range2(n + 1, i => P(pt(y, a + (b - a) * i / n)));
      const col = (a, b, y0, y1) => 'M' + range2(25, i => P(pt(y0 + (y1 - y0) * i / 24, a))).concat(range2(25, i => P(pt(y1 + (y0 - y1) * i / 24, b)))).join(' L') + ' Z';
      const band = (y0, y1) => 'M' + arc(y0).concat(range2(9, i => P(pt(y0 + (y1 - y0) * i / 8, 1))), arc(y1, 1, -1), range2(9, i => P(pt(y1 + (y0 - y1) * i / 8, -1)))).join(' L') + ' Z';
      const BODY = band(62, 500), ed = range2(10, i => Math.sin(rad(-90 + i * 20)));
      const staves = range(9, i => p(col(ed[i], ed[i + 1], 62, 500), i % 2 ? `url(#mo19w)` : `url(#mo19s)`, 4, N));
      const SKIN = `M100,62 A150,40 0 0 1 400,62 A150,40 0 0 1 100,62 Z`;
      const ST = tube([[232, 66], [330, 10], [452, -66]], [20, 24, 28]);
      const sun = range(9, i => { const a = -170 + i * 20, w = i % 2 ? 5 : 8, r = i % 2 ? 98 : 112; return p(`M${P(at(250, 252, 52, a - w * 1.3))} L${P(at(250, 252, r, a))} L${P(at(250, 252, 52, a + w * 1.3))} Z`, i % 2 ? YD : Y, 5, K); }) + dot(250, 252, 58, 'url(#mo19y)', 7, K);
      const hoop = (y0, y1) => p(band(y0, y1), 'url(#mo19n)', 8, K) + ln('M' + arc(y0 + 9, -.9, .9).join(' L'), NL, 4);
      const all = (c, w) => p(BODY, c, w, c) + p(SKIN, c, w, c) + p(ST.d, c, w, c);
      const rivets = (y) => [-.93, .93].map(s => { const q = pt(y, s); return dot(q[0], q[1], 6, YL, 3, K); }).join('');
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('mo19a', 66, f, FN, 'CHARRÚAS', 326, e)}</g>`;
      return `<defs>${lin('mo19s', [[0, SL], [.4, S], [1, SD]])}${lin('mo19w', [[0, W], [.55, W], [1, WD]])}${lin('mo19n', [[0, NL], [.5, N], [1, N]])}${lin('mo19y', [[0, YL], [1, Y]])}${lin('mo19k', [[0, C], [1, CD]])}${lin('mo19b', [[0, BL], [1, BR]])}<linearGradient id="mo19h" x1="0" x2="1"><stop offset="0" stop-color="${K}" stop-opacity=".5"/><stop offset=".22" stop-color="${K}" stop-opacity="0"/><stop offset=".74" stop-color="${K}" stop-opacity="0"/><stop offset="1" stop-color="${K}" stop-opacity=".6"/></linearGradient><path id="mo19a" d="M${arc(312, -.96, .96).join(' L')}"/><path id="mo19b2" d="M${arc(436, -.95, .95).join(' L')}"/></defs>` + box(40, -100, 444, 648) + sil(all, K)
        + staves + clip('mo19c', BODY, sun) + p(band(62, 90), 'url(#mo19n)', 8, K)
        + hoop(246, 334) + hoop(394, 448)
        + p(BODY, 'url(#mo19h)') + rivets(290) + rivets(421) + p(BODY, 'none', 9, K)
        + p(SKIN, 'url(#mo19k)', 9, K) + p('M118,62 A132,30 0 0 1 382,62 A132,30 0 0 1 118,62 Z', 'none', 4, CD) + p('M170,74 C210,88 300,88 336,70 L262,60 Z', CD)
        + p(ST.d, 'url(#mo19b)', 8, K) + ln(ST.side(-.4, .08, .94), '#F0BE80', 5)
        + nm(W) + onPath('mo19b2', 35, YL, FN, 'MONTEVIDEO', 222); } };

  // ---------- Georgetown, 2019: the harpy eagle, its black breast band the nameplate ----------
  out['georgetown_harpies.png'] = { colors: ['#2F5D46', '#E0B23C', '#22262B', '#2F5D46'],
    about: "The harpy eagle lives in the rainforest of Guyana, and its claws are the largest of any living eagle's, longer than 12 centimeters on a big female. It really does wear a broad black band across its breast, between the gray head and the white belly, so the club has written its name there. The double crest is the bird's own too, and so are the black stripes on its legs. It has come to town and landed on the eaves of a Georgetown house, trimmed with fretwork, in a city that built largely in wood. The Harpies joined the league in 2019. Guyana's coat of arms already has a bird on it, the Canje pheasant, and nobody has asked it to move.",
    svg: () => { const V = '#2F5D46', VL = '#4F8A6A', VH = '#86B79B', VD = '#1C3C2D', Y = '#E0B23C', YL = '#F8DC86', YD = '#A2761A', K = '#22262B', X = '#0E1114', G = '#C9D3CE', GL = '#EEF3F0', GD = '#8C9A94', GX = '#5A6862', W = '#FFFFFF', FN = 'Bernard MT Condensed';
      const mir = s => s + g('translate(500 0) scale(-1 1)', s);
      const WG = 'M196,168 C140,150 76,166 44,214 C14,262 10,330 30,398 L56,384 L62,430 L92,404 L104,444 L134,408 L156,430 L186,330 Z';
      const BOD = 'M172,170 C200,150 300,150 328,170 C352,230 356,300 340,372 L312,430 H188 L160,372 C144,300 148,230 172,170 Z';
      const BAND = 'M60,214 C120,196 180,204 250,204 C320,204 380,196 440,214 C452,250 450,284 440,316 L418,306 L406,330 L382,312 L366,338 L342,316 L322,342 L298,318 L276,344 L250,320 L224,344 L202,318 L178,342 L158,316 L134,338 L118,312 L94,330 L82,306 L60,316 C50,284 48,250 60,214 Z';
      const HEAD = 'M176,196 C168,160 172,122 188,92 C204,62 240,46 278,54 C316,62 336,94 336,130 C338,160 334,184 324,204 C280,222 220,222 176,196 Z';
      const CR = ['M262,70 C258,20 276,-24 318,-62 C324,-30 318,0 312,24 C326,10 344,2 362,0 C358,40 336,78 304,104 Z', 'M232,66 C210,30 206,-16 222,-70 C240,-50 250,-28 256,-6 C266,-28 276,-42 290,-52 C300,-10 290,40 270,78 Z', 'M292,82 C322,66 350,58 386,60 C382,78 372,90 360,98 C376,100 390,106 402,116 C374,140 344,150 312,142 Z'];
      const BK = 'M196,104 C166,96 128,108 116,142 C108,166 114,190 126,206 C132,186 144,176 162,176 C182,180 200,174 212,160 Z';
      const BR = 'M44,480 H456 V552 ' + range(8, i => `Q${456 - i * 51.5 - 25.75},${606} ${n1(456 - (i + 1) * 51.5)},552 `) + 'Z';
      const TH = 'M168,322 C128,350 122,404 146,440 L170,452 L220,448 C244,410 242,360 222,326 Z';
      const LOG = 'M20,452 H480 V486 H20 Z';
      const toe = (x, y, a) => g(`translate(${x} ${y}) rotate(${a}) scale(.96 .72)`, p('M-15,-34 C-20,-8 -18,12 -12,26 H12 C18,12 20,-8 15,-34 Z', 'url(#ge19y)', 7, X) + ln('M-11,-6 H11 M-11,8 H11', YD, 4) + p('M-14,20 C-14,6 14,6 14,20 C16,40 8,60 -4,72 C-2,54 -14,40 -14,20 Z', K, 6, X) + ln('M6,22 C7,34 4,44 0,52', GD, 4));
      const all = (c, w) => mir(p(WG, c, w, c)) + p(BAND, c, w, c) + p(HEAD, c, w, c) + CR.map(d => p(d, c, w, c)).join('') + p(BK, c, w, c) + p(BR, c, w, c) + p(LOG, c, w, c);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ge19a', 98, f, FN, 'HARPIES', 346, e)}</g>`;
      return `<defs>${lin('ge19w', [[0, VL], [.4, V], [1, VD]])}${lin('ge19y', [[0, YL], [.5, Y], [1, YD]])}${lin('ge19h', [[0, GL], [.6, G], [1, GD]])}${lin('ge19c', [[0, GX], [1, K]])}${lin('ge19b', [[0, '#3A4149'], [1, K]])}<path id="ge19a" d="M70,298 Q250,286 430,298"/></defs>` + box(-14, -94, 528, 712) + sil(all, X)
        + mir(p(WG, 'url(#ge19w)', 10, X) + clip('ge19g', WG, range(5, i => ln(`M${40 + i * 30},${300 + i * 6} C${44 + i * 26},${340} ${50 + i * 26},${380} ${62 + i * 24},440`, VD, 7) + ln(`M${50 + i * 30},${300 + i * 6} C${54 + i * 26},${340} ${60 + i * 26},${370} ${68 + i * 24},420`, VH, 4))))
        + p(BOD, W, 9, X)
        + mir(p(TH, W, 9, X) + clip('ge19l', TH, range(6, i => ln(`M112,${346 + i * 19} q14,12 28,2 t28,2 t28,2 t28,2 t28,2`, K, 6)) + p('M210,320 C236,360 236,410 214,456 L250,456 V320 Z', GD, 0, 'none', ' opacity=".45"')))
        + p(BR, 'url(#ge19w)', 9, X) + p(BR, 'none', 0) + clip('ge19r', BR, range(8, i => dot(456 - i * 51.5 - 25.75, 558, 8, W, 4, X)) + ln('M44,552 ' + range(8, i => `M${n1(456 - i * 51.5)},552 Q${n1(456 - i * 51.5 - 25.75)},606 ${n1(456 - (i + 1) * 51.5)},552 `), W, 13)) + p(BR, 'none', 9, X)
        + text(250, 545, 54, X, FN, 'GEORGETOWN', fit(376) + halo(X, 9)) + text(250, 543, 54, W, FN, 'GEORGETOWN', fit(376))
        + p(LOG, W, 9, X) + p('M25,472 H475 V482 H25 Z', G)
        + mir(toe(128, 450, 8) + toe(164, 446, 0) + toe(200, 450, -8))
        + CR.map((d, i) => p(d, 'url(#ge19c)', 9, X)).join('') + ln('M312,-34 C300,0 290,30 286,60 M352,14 C336,40 318,64 302,84 M224,-42 C224,-6 232,30 246,58 M280,-28 C276,0 270,30 264,54 M368,70 C346,78 330,88 312,100 M380,116 C356,124 338,126 322,122', GD, 5)
        + p(HEAD, 'url(#ge19h)', 10, X)
        + clip('ge19e', HEAD, p('M340,100 C318,130 306,160 300,214 H350 V90 Z', GD) + ln('M296,96 C284,130 276,166 276,210 M316,112 C304,140 298,176 298,208', GX, 6) + p('M196,104 C222,96 250,100 268,116 C250,124 232,140 224,168 L196,190 Z', GX))
        + p(BK, 'url(#ge19b)', 9, X) + p('M196,104 C182,100 166,102 154,108 C160,126 176,136 206,138 Z', GD, 6, X) + ln('M212,160 C196,172 178,170 164,164', X, 6) + ln('M142,122 C130,134 126,150 126,164', GD, 5) + p('M170,114 a7,5 0 1 0 14,2 Z', X)
        + dot(238, 122, 19, X) + dot(238, 122, 13, 'url(#ge19y)') + dot(235, 122, 6.5, X) + dot(232, 118, 2.6, W) + p('M204,98 C228,88 256,94 276,114 L268,122 C248,108 228,106 208,112 Z', X, 3, X)
        + p(BAND, 'url(#ge19b)', 10, X) + ln('M76,226 C130,212 190,216 250,216 C310,216 370,212 424,226', GX, 4)
        + nm(X, halo(X, 18), 4) + nm('url(#ge19y)'); } };

  return out;
};
