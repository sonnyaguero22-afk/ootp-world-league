// 2027 and 2028: new marks for Adelaide, Nagoya, Chihuahua and Algiers, first marks for Córdoba and Praia.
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

  const M = d => `<g transform="translate(500 0) scale(-1 1)">${d}</g>`;
  const both = d => d + M(d);
  const poly = q => 'M' + q.map(P).join(' L') + ' Z';
  // a symmetric solid from its half profile [half width, y], about x = 250
  const turned = q => poly(q.map(([w, y]) => [250 + w, y]).concat(q.slice().reverse().map(([w, y]) => [250 - w, y])));

  // steady pseudo-random numbers, so a drawing never changes between renders
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

  // ---------- Adelaide: the magpie on the washing line ----------
  out['adelaide_magpies_2027.png'] = { colors: ['#111111', '#1FA6A0'],
    about: "Young magpies play, and one of the things they do is hang upside down from the washing. Gisela Kaplan, who has studied the birds for years, describes one swinging from a towel on a Hills Hoist while two others pushed it back and forth. The Hoist, the turning clothesline in so many Australian backyards, is an Adelaide product: Lance Hill started building them there in 1945. In the 2027 mark the club's name is out to dry and one of them has found it. The last bird, in 2008, was coming down to attack. This one is just having a good time.",
    svg: () => { const K = '#07090A', X = '#111111', XL = '#3D474C', XH = '#7F8E95', T = '#1FA6A0', TL = '#57D3CB', TH = '#C4F7F1', TD = '#0E6A68', TX = '#073C3D', W = '#FFFFFF', C = '#F2F6F6', S = '#C4D0D3', SD = '#8798A0', O = '#E8641B', FN = 'Bernard MT Condensed';
      // the bird is drawn the right way up around (0, 0), then turned over
      const F = 'translate(250 404) rotate(180)';
      const wf = [[-13, 238, 44], [0, 232, 44], [15, 204, 42], [29, 176, 40], [44, 148, 38], [60, 122, 34]].map(([a, l, w], i) => { const o = [62 - i * 3, -40 + i * 8], q = at(...o, l, a), m = at(...o, l * .55, a - 6); return tube([o, m, q], [w * .8, w, w * .5]); });
      const ARM = 'M30,-62 C70,-88 124,-92 176,-76 C190,-68 190,-52 176,-46 C140,-34 104,-8 62,30 C40,20 26,-10 30,-62 Z';
      const Mx = d => `<g transform="scale(-1 1)">${d}</g>`, two = d => d + Mx(d);
      const wing = wf.map((t, i) => p(t.d, 'url(#ad27x)', 7, K) + ln(t.side(-.35, .3, .88), i < 3 ? TL : i < 5 ? T : XH, 5.5)).reverse().join('') + p(ARM, C, 8, K) + clip('ad27a', ARM, p('M20,-10 L200,-60 V60 H20 Z', S) + range(4, r => range(8, i => ln(`M${44 + i * 19 - r * 6},${-62 + r * 20} q-2,14 -17,13`, r < 1 ? S : SD, 4)))) + p(ARM, 'none', 8, K);
      const BODY = 'M0,-84 C48,-84 68,-46 66,2 C64,52 40,96 0,104 C-40,96 -64,52 -66,2 C-68,-46 -48,-84 0,-84 Z';
      const HEAD = 'M-46,-104 C-52,-152 -22,-178 14,-176 C48,-174 66,-152 64,-124 C62,-96 38,-74 4,-72 C-24,-72 -42,-84 -46,-104 Z';
      const BU = 'M50,-158 C96,-164 140,-148 176,-112 C166,-108 156,-108 146,-114 L60,-124 Z', BL = 'M56,-122 L128,-104 C114,-86 88,-80 56,-92 Z';
      const TAIL = 'M-34,70 L-58,196 H58 L34,70 Z';
      const LEG = 'M20,84 C42,84 54,98 50,112 L42,128 V176 H28 V126 L16,108 Z';
      const bird = (c, w) => g(F, two(wf.map(t => p(t.d, c, w, c)).join('') + p(ARM, c, w, c) + p(LEG, c, w, c)) + p(BODY, c, w, c) + p(HEAD, c, w, c) + p(BU, c, w, c) + p(BL, c, w, c));
      const LT = [['M', 6, 76], ['A', 88, 70], ['G', 164, 70], ['P', 240, 62], ['I', 308, 32], ['E', 346, 58], ['S', 410, 66]], ly = x => 224 + 22 * (1 - ((x - 241) / 240) ** 2), rt = x => -(x - 241) / 240 * 9;
      const let1 = (f, e = '', dy = 0) => LT.map(([c, x, w]) => g(`translate(${x + w / 2 + 9} ${n1(ly(x + w / 2) + dy)}) rotate(${n1(-rt(x + w / 2) * .55)})`, text(0, 0, 166, f, FN, c, fit(w) + e))).join('');
      const LINE = 'M-34,68 Q250,122 534,68';
      const PL = 'M130,-8 Q250,14 370,-8 L362,54 Q250,76 138,54 Z';
      const all = (c, w) => bird(c, w) + let1(c, halo(c, w + 14)) + p(PL, c, w, c) + ln(LINE, c, w + 12);
      const peg = (x) => { const y = 95 - 27 * ((x - 250) / 284) ** 2; return g(`translate(${x} ${n1(y)}) rotate(${n1((250 - x) / 30)})`, p('M-8,-22 L-3,-22 V-4 H3 V-22 H8 L10,2 L6,30 H-6 L-10,2 Z', '#F3CF86', 4.5, K) + ln('M-9,3 H9', '#8D959A', 5)); };
      return `<defs>${lin('ad27x', [[0, X], [1, '#2A3236']], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ad27b', [[0, XL], [.35, X], [1, '#050606']], 'x1="0" y1="1" x2="0" y2="0"')}${lin('ad27n', [[0, TH], [.34, TL], [.66, T], [1, TD]])}${lin('ad27p', [[0, TL], [.4, T], [1, TD]])}${lin('ad27k', [[0, W], [.6, S], [1, SD]], 'x1="0" y1="0" x2="0" y2="1"')}<path id="ad27c" d="M140,40 Q250,60 360,40"/></defs>` + box(-60, -36, 620, 660) + sil(all, K)
        + g(F, p(TAIL, C, 8, K) + ln('M-18,90 L-30,190 M18,90 L30,190 M0,90 V190', S, 5) + two(wing) + p(BODY, 'url(#ad27b)', 9, K)
          + clip('ad27d', BODY, range(6, r => range(8, i => ln(`M${-76 + i * 20 + (r % 2) * 10},${-54 + r * 26} q10,13 20,0`, r % 2 ? TD : XL, 4)))))
        + let1(K, halo(K, 26), 6) + let1(K, halo(K, 18)) + let1('url(#ad27n)') + ln(LINE, K, 13) + ln(LINE, S, 5) + LT.map(([, x, w]) => peg(x + w / 2 + 9)).join('')
        // the feet, holding on to the letters
        + g(F, two(p(LEG, SD, 7, K) + ln('M34,132 V162', W, 4.5) + ln('M18,172 H52', K, 19) + ln('M18,172 H52', S, 8) + [[-20, 2], [0, 9], [20, 2]].map(([x, h]) => p(`M${35 + x - 9},${170 - h * .1} C${35 + x - 11},${190 + h} ${35 + x + 11},${190 + h} ${35 + x + 9},${170 - h * .1} C${35 + x + 6},160 ${35 + x - 6},160 ${35 + x - 9},${170 - h * .1} Z`, S, 6, K)).join(''))
          + p(BL, SD, 7, K) + p('M58,-126 L134,-110 L60,-108 Z', '#C8433B', 4, K) + p(BU, 'url(#ad27k)', 8, K) + clip('ad27e', BU, p('M146,-170 H190 V-90 H134 Z', X)) + ln('M66,-146 C92,-150 114,-144 132,-132', W, 5)
          + p(HEAD, 'url(#ad27b)', 9, K) + clip('ad27h', HEAD, p('M-60,-180 C-30,-170 -26,-120 4,-66 H-70 Z', C) + ln('M-40,-138 l8,12 M-42,-116 l10,12 M-30,-100 l10,10 M-26,-150 l6,14', S, 5)) + p(HEAD, 'none', 9, K)
          + dot(26, -132, 15, O, 5.5, K) + dot(28, -133, 7.5, K) + dot(23, -128, 3.6, W) + ln('M6,-158 C18,-164 32,-164 42,-158', S, 5))
        + p(PL, 'url(#ad27p)', 8, K) + onPath('ad27c', 47, W, FN, 'ADELAIDE', 176, halo(TX, 7)); } };

  // ---------- Nagoya: the S ----------
  out['nagoya_shachi_2027.png'] = { colors: ['#1F6F5C', '#D9A520'],
    about: "The golden shachi of Nagoya Castle as a letter. The beast sits on the roof with its head down and its tail in the air, and it takes only one more bend to make an S. In March 2021 a helicopter lowered the pair from the castle keep, for the first time in 16 years, and people could see them up close in the city until July, when they were flown back up. The club has drawn its shachi alone, in a pair, from the front and on a samurai's helmet. This is the first time it has been a letter. The kanji are the city's name, 名古屋.",
    svg: () => { const G = '#1F6F5C', GL = '#3FA98D', GH = '#A8E8D4', GD = '#114539', K = '#06211B', Y = '#D9A520', YL = '#F5CF5B', YH = '#FFF3BF', YD = '#A06F0C', YX = '#5E3F05', W = '#FFFFFF', R = '#C8312B', C = '#FFF9E6', FN = 'Franklin Gothic Heavy';
      const T = tube([[424, 96], [368, 44], [282, 22], [186, 42], [140, 112], [176, 184], [264, 224], [352, 270], [392, 350], [352, 426], [262, 452], [180, 436]], [34, 54, 72, 88, 98, 104, 110, 112, 112, 112, 114, 116]);
      // the fins down the back, on the outside above and the inside below
      const sp = range2(15, i => { const t = .1 + i * .054, a = T.at(t, .8), b = T.at(t + .05, .8), m = T.at(Math.max(0, t - .006), 1.0), n = T.at(t + .025, 1), k = i < 7 || i > 11 ? 34 : 24, q = T.at(t + .025, 0), l = Math.hypot(n[0] - q[0], n[1] - q[1]); return poly([a, [m[0] + (n[0] - q[0]) / l * k, m[1] + (n[1] - q[1]) / l * k], b]); });
      const FAN = [[-118, 122], [-88, 140], [-56, 146], [-24, 136], [6, 116]].map(([a, l]) => { const o = [424, 104], q = at(...o, l, a), m = at(...o, l * .56, a + 5); return tube([o, m, q], [26, 48, 12]); });
      const WEB = poly([[410, 112], at(424, 104, 104, -112), at(424, 104, 96, -103), at(424, 104, 126, -86), at(424, 104, 108, -72), at(424, 104, 132, -56), at(424, 104, 108, -40), at(424, 104, 122, -24), at(424, 104, 94, -9), at(424, 104, 100, 6), [430, 130]]);
      const RUFF = 'M214,440 C240,436 262,444 280,462 C264,464 256,470 252,482 C262,488 266,498 264,510 C240,512 214,500 200,478 Z';
      // the head, a tiger's, looking left
      const SK = 'M220,356 C190,340 150,340 124,356 C104,350 84,352 70,366 C52,362 28,368 18,386 C10,402 20,418 38,420 L104,424 C124,432 130,444 128,456 L222,470 Z';
      const JAW = 'M222,440 L128,452 C118,462 104,466 90,464 L56,456 C44,456 36,464 40,476 C50,504 90,526 140,528 C180,528 214,512 236,490 Z';
      const FN1 = 'M196,330 C214,296 246,280 284,284 C268,298 266,308 272,322 C288,322 300,330 306,344 C288,346 280,356 282,370 C292,378 298,390 296,404 C268,404 226,392 206,366 Z';
      const PL = 'M50,552 H450 L474,606 L440,690 H60 L26,606 Z';
      const all = (c, w) => p(T.d, c, w, c) + sp.map(d => p(d, c, w, c)).join('') + FAN.map(t => p(t.d, c, w, c)).join('') + p(SK, c, w, c) + p(JAW, c, w, c) + p(FN1, c, w, c) + p(PL, c, w, c) + p('M200,500 H300 V570 H200 Z', c, w, c);
      const sc = range(30, r => { const t = .035 + r * .0305; return range(4, i => { const o = -.72 + i * .48 + (r % 2 ? .24 : 0); if (o > .95) return ''; const a = T.at(t, o - .25), b = T.at(t, o + .25), m = T.at(Math.min(1, t + .036), o); return p(`M${P(a)} Q${P(T.at(Math.min(1, t + .034), o - .27))} ${P(m)} Q${P(T.at(Math.min(1, t + .034), o + .27))} ${P(b)} Z`, o > .3 ? Y : o > -.4 ? YL : Y, 4, YX) + ln(`M${P(T.at(t + .006, o - .08))} L${P(T.at(Math.min(1, t + .02), o - .06))}`, YH, 4); }); });
      const nm = (f, e = '') => `<text x="250" y="627" font-family="Yu Gothic, MS Gothic" font-weight="700" font-size="74" fill="${f}" text-anchor="middle"${e} textLength="250" lengthAdjust="spacing">名古屋</text>`;
      return `<defs>${lin('na27y', [[0, YH], [.3, YL], [.65, Y], [1, YD]])}${lin('na27g', [[0, GL], [.45, G], [1, GD]])}${lin('na27f', [[0, YL], [.6, Y], [1, YD]])}</defs>` + box(-14, -72, 580, 788) + sil(all, K)
        + sp.map(d => p(d, 'url(#na27g)', 7, K)).join('') + p(WEB, YD, 8, K) + FAN.map((t, i) => p(t.d, 'url(#na27f)', 7.5, K) + ln(t.side(0, .25, .92), YX, 4) + ln(t.side(-.5, .3, .8), YH, 4)).join('')
        + p(T.d, Y, 10, K) + clip('na27t', T.d, sc + ln(T.side(-.96), YD, 22, ' opacity=".55"')) + p(T.d, 'none', 9, K)
        + p(FN1, 'url(#na27g)', 8, K) + ln('M222,352 C236,324 252,304 270,294 M232,360 C254,346 274,340 292,342 M238,374 C256,376 272,384 286,394', GH, 5)
        + p(RUFF, 'url(#na27g)', 8, K) + ln('M218,456 C236,452 250,456 262,462 M220,474 C234,476 244,484 250,494', GH, 5) + p('M44,412 L128,424 L222,450 L128,470 L60,470 Z', '#7D1512', 6, K) + p('M88,470 C104,446 134,440 168,452 L150,482 Z', '#E2574C', 5, K)
        + p(JAW, 'url(#na27y)', 9, K) + ln('M66,484 C92,506 140,510 184,500', YD, 6)
        + p(SK, 'url(#na27y)', 9, K) + p('M58,418 L66,450 L80,420 Z M96,422 L102,442 L114,424 Z M68,462 L74,432 L88,464 Z', C, 5, K)
        + p('M20,388 C26,372 46,368 60,374 C58,392 38,402 20,396 Z', GD, 5, K) + ln('M76,404 C92,408 110,408 122,400', YX, 5)
        + p('M108,378 C124,360 156,358 176,376 C160,396 126,398 108,378 Z', C, 6, K) + dot(140, 378, 12, G, 4, K) + dot(140, 378, 5, K) + dot(136, 373, 3, W)
        + p('M92,372 C112,336 156,326 198,346 C188,352 182,358 180,366 C152,350 122,352 104,376 Z', G, 6.5, K) + ln('M190,392 l22,8 M186,410 l26,8 M178,428 l28,8', YX, 8)
        + ln('M34,408 C4,414 -8,440 6,466 C10,474 20,474 22,466', K, 14) + ln('M34,408 C4,414 -8,440 6,466 C10,474 20,474 22,466', YL, 6)
        + p('M210,506 H290 V566 H210 Z', 'url(#na27g)', 8, K) + p(PL, 'url(#na27g)', 9, K) + ln('M66,567 H434 L450,600', GL, 5) + nm(K, halo(K, 12)) + nm(YL) + text(250, 677, 44, W, FN, 'SHACHI', fit(214) + halo(K, 8)); } };

  // ---------- Córdoba: the mountain donkey ----------
  out['cordoba_serranos.png'] = { colors: ['#7A4A2B', '#8FC1DE'],
    about: "Serranos are people of the sierras, the mountains west of the city of Córdoba, a favorite of summer visitors. Donkey rides are part of the trip, and in Mina Clavero, on the far side of the mountains, donkeys race each summer in what the town calls the Rally Mundial de Burros. This one carries the club's name between two woven saddlebags in sky blue and has no plans to hurry. The sprig in its mouth is peperina, the minty herb of the sierras that goes into the mate. The Serranos join in 2028, in the Southern Cone division, with Buenos Aires and Rosario.",
    svg: () => { const B = '#7A4A2B', BL = '#A9734A', BH = '#D6A57A', BD = '#4E2C17', BX = '#2F190C', K = '#170C06', S = '#8FC1DE', SL = '#C3E2F2', SH = '#EDF8FD', SD = '#4F8DB2', SX = '#1F506F', C = '#F7ECD9', CD = '#D9C3A0', W = '#FFFFFF', G = '#4E8B3A', GL = '#8CC46A', FN = 'Rockwell" font-weight="900';
      const EAR = 'M196,96 C160,60 124,8 92,-74 C86,-94 98,-104 114,-94 C172,-58 218,-6 238,74 Z', IN = 'M196,74 C166,40 136,-4 112,-66 C160,-30 196,16 214,68 Z';
      const HEAD = 'M250,46 C300,46 330,72 336,112 C340,152 326,188 316,232 C312,272 296,312 250,314 C204,312 188,272 184,232 C174,188 160,152 164,112 C170,72 200,46 250,46 Z';
      const MZ = 'M250,204 C284,204 306,220 312,250 C314,290 292,320 250,322 C208,320 186,290 188,250 C194,220 216,204 250,204 Z';
      const CH = 'M150,190 C90,210 50,250 30,310 V420 H470 V310 C450,250 410,210 350,190 Z';
      const BAG = 'M-52,286 C-40,262 60,250 112,262 L128,470 C80,492 0,490 -40,470 Z';
      const RB = 'M-62,346 Q250,408 562,346 L550,466 Q250,528 -50,466 Z';
      const PL = 'M126,512 Q250,534 374,512 L354,580 Q250,600 146,580 Z';
      const fr = range(13, i => p(`M${-42 + i * 13},478 l-3,40 h10 l1,-40 Z`, i % 2 ? S : C, 4, K));
      const all = (c, w) => both(p(EAR, c, w, c) + p(BAG, c, w, c) + p('M-44,476 H124 V520 H-44 Z', c, w, c)) + p(CH, c, w, c) + p(HEAD, c, w, c) + p(RB, c, w, c) + p(PL, c, w, c) + p('M282,292 C330,282 372,290 396,312 L340,336 Z', c, w, c);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('co28n', 112, f, FN, 'SERRANOS', 530, e)}</g>`;
      const bag = p(BAG, 'url(#co28s)', 9, K) + clip('co28b', BAG, range(4, i => p(`M-70,${272 + i * 54} H150 v18 H-70 Z`, i % 2 ? C : B) + ln(`M-70,${281 + i * 54} H150`, i % 2 ? SD : C, 7, ' stroke-dasharray="10 12"')) + p('M96,250 H150 V500 H110 Z', SX, 0, 'none', ' opacity=".35"')) + p(BAG, 'none', 9, K) + fr;
      return `<defs>${lin('co28b1', [[0, BL], [.5, B], [1, BD]])}${lin('co28h', [[0, BL], [.55, B], [1, BD]])}${lin('co28m', [[0, W], [.5, C], [1, CD]])}${lin('co28s', [[0, SL], [.5, S], [1, SD]])}${lin('co28r', [[0, BL], [.3, B], [1, BD]])}${lin('co28n1', [[0, W], [.5, SH], [1, S]])}<path id="co28n" d="M-40,440 Q250,502 540,440"/><path id="co28p" d="M140,562 Q250,582 360,562"/></defs>` + box(-88, -124, 676, 738) + sil(all, K)
        + p(CH, 'url(#co28b1)', 9, K) + both(bag) + both(p(EAR, 'url(#co28h)', 9, K) + p(IN, C, 5, BX) + ln('M196,66 C174,38 150,2 132,-36 M184,70 C166,50 150,28 140,10', CD, 6) + p('M92,-74 C86,-94 98,-104 114,-94 C128,-86 138,-76 146,-68 C128,-62 112,-50 104,-42 Z', BX, 6, K))
        + p(HEAD, 'url(#co28h)', 9, K) + clip('co28k', HEAD, both(ln('M182,130 C186,176 196,204 204,226', BD, 16, ' opacity=".6"')) + ln('M250,120 V210', BH, 22, ' opacity=".45"'))
        // forelock
        + p('M206,64 C214,30 236,14 250,6 C268,16 290,32 296,62 C286,60 282,72 284,92 C272,82 264,92 262,122 C252,102 242,102 238,114 C234,90 222,82 214,92 C216,78 212,66 206,64 Z', BX, 7, K) + ln('M238,36 C234,54 236,72 240,88 M264,38 C268,52 268,66 264,84', BL, 5)
        // eyes in their pale rings
        + both(p('M176,146 C186,124 220,126 232,150 C228,176 192,182 178,166 Z', C, 0) + p('M184,152 C194,136 216,138 226,154 C216,170 194,170 184,152 Z', K, 0) + dot(207, 153, 11.5, '#5B3418') + dot(207, 153, 6, K) + dot(203, 148, 4.4, W) + p('M174,144 C188,122 218,124 236,148 C216,140 196,138 180,154 Z', BD, 5, K))
        + p('M284,296 C322,284 356,292 392,316', 'none', 14, K) + ln('M284,296 C322,284 356,292 392,316', G, 7) + [[330, 288, -60], [352, 294, -40], [344, 294, 80], [368, 304, 95], [376, 304, -20], [394, 318, 30]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M0,0 C10,-14 30,-14 40,0 C30,12 10,12 0,0 Z', GL, 5, K) + ln('M6,0 H28', G, 4))).join('')
        + p(MZ, 'url(#co28m)', 8, K) + both(p('M212,244 C222,236 234,242 234,254 C230,264 214,262 212,244 Z', BX, 4, K)) + ln('M206,292 C226,304 270,306 298,288 M250,268 V298', BD, 6) + ln('M210,226 C224,216 240,214 256,214', W, 7)
        + p(RB, 'url(#co28r)', 9, K) + ln('M-46,366 Q250,426 546,366 M-38,452 Q250,512 538,452', S, 6, ' stroke-dasharray="16 11"')
        + nm(K, halo(K, 22), 5) + nm(K, halo(K, 16)) + nm('url(#co28n1)')
        + p(PL, 'url(#co28s)', 8, K) + onPath('co28p', 42, BX, FN, 'CÓRDOBA', 176); } };

  // ---------- Praia: the turtle with a guitar on its back ----------
  out['praia_mornas.png'] = { colors: ['#1D64AE', '#F08A24'],
    about: "The morna is the slow song of Cape Verde, played on guitar, violin and cavaquinho, and in 2019 it became the country's first entry on UNESCO's list of the world's living heritage. The turtle is a loggerhead. The islands are one of the most important places on earth for them to nest. Here its shell is a guitar, with the bridge for the city's name and a ring around the sound hole in checks of dark blue and white, after pano di terra, the islands' woven cloth. The Mornas join in 2028, in the Africa division.",
    svg: () => { const B = '#1D64AE', BL = '#4C9BE0', BH = '#BFE2FB', BD = '#123F73', BX = '#0B2646', K = '#081424', O = '#F08A24', OL = '#FFB65A', OH = '#FFE3AE', OD = '#B8570F', OX = '#6E2E08', C = '#FFF8EA', W = '#FFFFFF', FN = 'Cooper Black';
      const GT = turned([[30, 96], [74, 92], [112, 112], [126, 152], [122, 194], [106, 228], [108, 262], [136, 300], [160, 350], [162, 410], [140, 466], [92, 502], [0, 514]].reduce((a, q, i, all) => a.concat(i < all.length - 1 ? range2(8, j => { const e = k => all[Math.max(0, Math.min(all.length - 1, i + k))], t = j / 8; return [0, 1].map(m => .5 * (2 * e(0)[m] + (e(1)[m] - e(-1)[m]) * t + (2 * e(-1)[m] - 5 * e(0)[m] + 4 * e(1)[m] - e(2)[m]) * t * t + (3 * e(0)[m] - e(-1)[m] - 3 * e(1)[m] + e(2)[m]) * t ** 3)); }) : [q]), []));
      const FL = 'M350,120 C420,112 494,150 536,222 C560,266 566,318 546,352 C534,364 520,358 512,342 C488,294 440,262 372,246 Z';
      const RF = 'M352,438 C396,440 436,474 450,528 C454,552 440,566 422,556 C392,540 344,520 320,486 Z';
      const HD = 'M250,-66 C284,-66 306,-40 304,-4 C302,18 292,34 284,46 L290,104 H210 L216,46 C208,34 198,18 196,-4 C194,-40 216,-66 250,-66 Z';
      const NK = 'M226,34 H274 L280,218 H220 Z';
      const RB = 'M44,318 Q250,264 456,318 L470,416 Q250,362 30,416 Z';
      const PG = s => [58, 82].map(y => g(`translate(${250 + s * 40} ${y})`, p(`M0,-4 H${s * 18} V4 H0 Z`, C, 5, K) + dot(s * 26, 0, 10, C, 5.5, K))).join('');
      const scal = (id, d, pts) => p(d, 'url(#pr28b)', 9, K) + clip(id, d, pts.map(([x, y, r], i) => p('M' + range2(6, j => P(at(x, y, r, j * 60 + i * 17))).join(' L') + ' Z', i % 3 ? BL : B, 4.5, BD)).join('')) + p(d, 'none', 9, K);
      const all = (c, w) => both(p(FL, c, w, c) + p(RF, c, w, c)) + p(GT, c, w, c) + p(HD, c, w, c) + p(RB, c, w, c) + p('M196,48 H304 V92 H196 Z', c, w, c);
      const fl = scal('pr28f', FL, [[392, 150, 24], [434, 158, 23], [470, 184, 23], [500, 216, 22], [522, 252, 21], [536, 290, 18], [540, 324, 14], [400, 196, 22], [440, 202, 21], [474, 230, 19], [500, 264, 17], [516, 300, 13], [388, 232, 13], [424, 240, 13]]) + ln('M372,132 C430,130 484,164 516,216', BH, 6) + scal('pr28r', RF, [[366, 464, 18], [398, 474, 17], [424, 502, 16], [436, 534, 13], [380, 498, 15], [404, 526, 14]]);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('pr28n', 98, f, FN, 'MORNAS', 370, e)}</g>`;
      // a rosette woven like pano di terra
      const ros = dot(250, 224, 56, BX, 7, K) + range(24, i => { const a = i * 15, q = (r, t) => P(at(250, 224, r, t)); return p(`M${q(53, a)} L${q(53, a + 7.5)} L${q(46, a + 7.5)} L${q(46, a)} Z M${q(46, a + 7.5)} L${q(46, a + 15)} L${q(39, a + 15)} L${q(39, a + 7.5)} Z`, C); }) + dot(250, 224, 36, K, 5, OL);
      return `<defs>${lin('pr28b', [[0, BL], [.5, B], [1, BD]])}<radialGradient id="pr28g" gradientUnits="userSpaceOnUse" cx="250" cy="250" r="280"><stop offset="0" stop-color="${OH}"/><stop offset=".3" stop-color="${OL}"/><stop offset=".62" stop-color="${O}"/><stop offset="1" stop-color="${OD}"/></radialGradient>${lin('pr28r1', [[0, BL], [.4, B], [1, BD]])}${lin('pr28n1', [[0, W], [.55, C], [1, OL]])}<path id="pr28n" d="M52,396 Q250,342 448,396"/></defs>` + box(-84, -86, 668, 670) + sil(all, K)
        + both(fl) + both(PG(1)) + p(HD, 'url(#pr28b)', 9, K)
        + clip('pr28h', HD, [[250, -34, 20], [222, -22, 15], [278, -22, 15], [250, 2, 17], [226, 14, 13], [274, 14, 13], [250, -60, 11]].map(([x, y, r], i) => p('M' + range2(6, j => P(at(x, y, r, j * 60 + 30))).join(' L') + ' Z', i % 2 ? B : BL, 4.5, BD)).join(''))
        + both(p('M286,-32 C304,-30 308,-10 298,2 C284,2 278,-20 286,-32 Z', C, 5, K) + dot(295, -15, 6.5, K)) + p(HD, 'none', 9, K)
        + p(GT, 'url(#pr28g)', 10, K) + clip('pr28t', GT, both(ln('M250,280 L330,250 L420,270 M330,250 L322,180 L400,150 M322,180 L250,150 M322,180 L300,90 M250,470 L320,440 L420,460 M320,440 L336,400 M320,440 L330,520', OX, 5, ' opacity=".55"')) + p(GT, 'none', 26, OD, ' opacity=".6"')) + clip('pr28u', GT, p(GT, 'none', 16, C) + p(GT, 'none', 16, BX, ' stroke-dasharray="13 13" stroke-linecap="butt"').replace('stroke-linecap="round"', '')) + p(GT, 'none', 9, K)
        + ros + p(NK, OX, 7, K) + [66, 92, 118, 142, 164, 184, 202].map(y => ln(`M225,${y} H275`, OL, 4)).join('') + p('M222,34 H278 V46 H222 Z', C, 5, K)
        + p('M184,440 H316 L326,484 H174 Z', OX, 8, K) + range(5, i => ln(`M${236 + i * 7},46 L${230 + i * 10},444`, i % 2 ? C : W, 3.2))
        + text(250, 477, 40, OH, FN, 'PRAIA', fit(114))
        + p(RB, 'url(#pr28r1)', 9, K) + ln('M56,330 Q250,280 444,330 M46,400 Q250,346 454,400', OL, 5) + nm(K, halo(K, 20), 5) + nm(K, halo(K, 14)) + nm('url(#pr28n1)'); } };

  // ---------- Chihuahua: the soldadera ----------
  out['chihuahua_revolucionarios_2028.png'] = { colors: ['#4F5A2A', '#B3261E'],
    about: "Women went with the armies of the Mexican Revolution. They found the food and cooked it, nursed the wounded, carried weapons and in some cases fought, and many traveled with Pancho Villa's División del Norte, raised in Chihuahua. They are called soldaderas, or Adelitas, after a song about one of them. Nobody knows for certain who she was. The club's earlier marks were a hat with nobody under it, a centaur and a train. In 2028 the hat has someone in it, with her braids tied in red and two cartridge belts across her blouse.",
    svg: () => { const G = '#4F5A2A', GL = '#7D8B48', GH = '#C3CC8E', GD = '#323A18', R = '#B3261E', RL = '#E0503F', RH = '#FF9A84', RD = '#7A120E', K = '#140D08', C = '#FBF1DA', CD = '#DCC79C', S = '#E2BE7C', SL = '#F6DDA8', SD = '#AE8443', SX = '#6E4E20', F = '#B97848', FL = '#D99A68', FD = '#8A522C', H = '#1E1410', HL = '#54382A', Y = '#E0A93A', YL = '#FFE08C', YD = '#94661A', W = '#FFFFFF', FN = 'Playbill';
      const cx = 250, cy = 150;
      const HAT = 'M250,-62 C392,-62 496,20 496,132 C496,230 398,300 250,300 C102,300 4,230 4,132 C4,20 108,-62 250,-62 Z';
      const FACE = 'M250,68 C308,68 334,108 332,164 C330,222 300,274 250,290 C200,274 170,222 168,164 C166,108 192,68 250,68 Z';
      const SH = 'M196,300 C150,318 74,326 46,372 L20,470 H480 L454,372 C426,326 350,318 304,300 Z';
      const NECK = 'M212,250 H288 V318 Q250,356 212,318 Z';
      const BR = tube([[330, 204], [352, 268], [366, 334], [372, 408]], [46, 50, 46, 38]);
      const RB = 'M-56,430 Q250,382 556,430 L536,538 Q250,490 -36,538 Z';
      const PL = 'M116,524 Q250,504 384,524 L364,586 Q250,568 136,586 Z';
      const all = (c, w) => p(HAT, c, w, c) + p(SH, c, w, c) + both(p(BR.d, c, w, c)) + p(RB, c, w, c) + p(PL, c, w, c);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ch28n', 122, f, FN, 'REVOLUCIONARIOS', 540, e)}</g>`;
      const belt = tube([[110, 312], [190, 360], [290, 420], [380, 474]], [46, 46, 46, 46]);
      const bl = p(belt.d, '#6B3F1E', 8, K) + range(9, i => { const t = .05 + i * .09, a = belt.at(t, .82), b = belt.at(t, -.95); return ln(`M${P(a)} L${P(b)}`, K, 17) + ln(`M${P(a)} L${P(b)}`, Y, 10) + ln(`M${P(a)} L${P(belt.at(t, .45))}`, YL, 10); }) + ln(belt.side(.1, 0, 1), '#8E5A30', 11);
      const eye = p('M268,160 C280,146 304,146 316,160 C304,170 280,171 268,160 Z', C, 4, K) + dot(292, 159, 8.6, '#3A2012') + dot(292, 159, 4.6, K) + dot(289, 156, 2.8, W) + ln('M264,160 C278,142 306,142 320,157 L326,152', K, 6.5) + p('M260,138 C280,120 308,118 326,134 C306,130 284,134 264,146 Z', H, 4, H);
      const br = p(BR.d, H, 8, K) + range(6, i => { const t = .1 + i * .14, a = BR.at(t, -.8), m = BR.at(t + .1, .1), b = BR.at(t + .02, .8); return ln(`M${P(a)} Q${P(BR.at(t + .1, -.4))} ${P(m)} M${P(b)} Q${P(BR.at(t + .1, .6))} ${P(m)}`, HL, 6); });
      return `<defs><radialGradient id="ch28h" gradientUnits="userSpaceOnUse" cx="250" cy="150" r="260"><stop offset="0" stop-color="${SX}"/><stop offset=".42" stop-color="${SD}"/><stop offset=".68" stop-color="${S}"/><stop offset="1" stop-color="${SL}"/></radialGradient>${lin('ch28f', [[0, FL], [.6, F], [1, FD]])}${lin('ch28g', [[0, GL], [.4, G], [1, GD]])}${lin('ch28r', [[0, RL], [.4, R], [1, RD]])}${lin('ch28n1', [[0, W], [.55, C], [1, CD]])}<path id="ch28n" d="M-22,520 Q250,474 522,520"/><path id="ch28p" d="M130,570 Q250,552 370,570"/></defs>` + box(-82, -84, 664, 690) + sil(all, K)
        + p(HAT, 'url(#ch28h)', 10, K) + clip('ch28a', HAT, range(48, i => ln(`M250,140 L${P([250 + 300 * Math.cos(rad(i * 7.5)), 130 + 230 * Math.sin(rad(i * 7.5))])}`, SX, 3, ' opacity=".4"')) + [.62, .74].map(k => ln(`M${250 - 246 * k},130 a${n1(246 * k)},${n1(181 * k)} 0 1 0 ${n1(492 * k)},0 a${n1(246 * k)},${n1(181 * k)} 0 1 0 ${n1(-492 * k)},0 Z`, SX, 3, ' opacity=".45"')).join('') + p(HAT, 'none', 58, R) + p(HAT, 'none', 58, C, ' stroke-dasharray="15 15" style="stroke-linecap:butt"') + p(HAT, 'none', 24, G)) + p(HAT, 'none', 10, K)
        + p(SH, 'url(#ch28n1)', 9, K) + ln('M92,364 C84,390 78,420 74,450 M408,364 C416,390 422,420 426,450', CD, 7) + p(NECK, FD, 7, K)
        + p('M196,300 L250,372 L304,300 L330,310 L250,410 L170,310 Z', 'url(#ch28r)', 7, K) + M(bl) + bl
        // hair, then the face
        + p('M250,48 C330,46 366,104 352,206 C346,226 330,236 318,236 H182 C170,236 154,226 148,206 C134,104 170,46 250,48 Z', H, 9, K)
        + p(FACE, 'url(#ch28f)', 8, K) + clip('ch28c', FACE, p('M250,56 C196,60 172,96 158,170 V50 H342 V170 C328,96 304,60 250,56 Z', H) + p('M250,64 C262,100 310,112 338,176 V50 H162 V176 C190,112 238,100 250,64 Z', H) + p('M336,160 C326,226 296,270 250,292 H350 V160 Z', FD, 0, 'none', ' opacity=".4"') + both(p('M282,196 a26,15 0 1 0 1,0 Z', RL, 0, 'none', ' opacity=".28"')))
        + ln('M236,66 C214,84 188,104 176,140 M264,66 C286,84 312,104 324,140 M226,60 C196,74 172,98 162,130 M274,60 C304,74 328,98 338,130', HL, 5)
        + eye + M(eye) + ln('M256,168 C260,188 264,198 268,206 C262,216 240,216 234,207', FD, 6) + ln('M247,166 V194', FL, 7)
        + p('M218,240 C232,230 244,230 250,234 C256,230 268,230 282,238 C270,254 262,258 250,258 C238,258 228,254 218,240 Z', R, 4.5, K) + ln('M222,240 C240,244 262,244 278,239', RD, 4) + ln('M240,250 H258', RH, 4)
        + both(br + dot(168 + 164, 212, 8, Y, 5, K))
        + both(g('translate(373 398)', p('M0,0 C14,-26 42,-26 44,-6 C44,12 18,14 0,0 C-14,-26 -42,-26 -44,-6 C-44,12 -18,14 0,0 Z', 'url(#ch28r)', 7, K) + dot(0, -2, 9, RL, 5, K)))
        + p(RB, 'url(#ch28g)', 9, K) + ln('M-40,444 Q250,398 540,444 M-26,524 Q250,478 526,524', GH, 5) + nm(K, halo(K, 13), 3) + nm('url(#ch28n1)')
        + p(PL, 'url(#ch28r)', 8, K) + onPath('ch28p', 48, C, FN, 'CHIHUAHUA', 196); } };

  // ---------- Algiers: the leap ----------
  out['algiers_fennecs_2028.png'] = { colors: ['#006233', '#FFFFFF', '#D21034'],
    about: "A fennec can jump about two feet straight up and four feet forward, which is a lot for the smallest fox there is. It hears its prey moving under the sand, and this one has heard something. The city's name is under it twice. الجزائر is the Arabic, and below that is ⴷⵣⴰⵢⵔ, Dzayer, in Tifinagh, the script of the Berber languages. Algeria made Tamazight an official language beside Arabic in its constitution of 2016. The first badge was in Arabic and French, the 1991 one in Arabic alone, and the 2028 one has two scripts again.",
    svg: () => { const G = '#006233', GL = '#1E9A5C', GH = '#A5E6C2', GD = '#00391E', K = '#04190F', R = '#D21034', RL = '#F2506A', RD = '#8C0820', W = '#FFFFFF', C = '#FFF6E4', T = '#E6C38E', TL = '#F6DFB6', TD = '#B98A52', TX = '#6F4A22';
      const BD = tube([[126, 262], [160, 196], [232, 148], [316, 142], [384, 176], [418, 232]], [110, 124, 112, 110, 108, 82]);
      const TAIL = tube([[112, 244], [52, 236], [-4, 190], [-20, 116], [18, 48]], [38, 62, 82, 74, 14]);
      const HL = tube([[140, 250], [118, 306], [62, 330], [8, 366], [-34, 400]], [88, 62, 36, 28, 24]), HL2 = tube([[176, 250], [160, 310], [106, 344], [58, 384], [20, 420]], [56, 60, 36, 28, 24]);
      const FLG = tube([[366, 212], [348, 268], [376, 306], [392, 344]], [66, 40, 28, 26]), FLG2 = tube([[334, 208], [306, 264], [328, 306], [340, 346]], [66, 40, 28, 26]);
      const HEAD = 'M404,196 C436,170 486,176 512,212 C532,240 530,270 520,292 C516,320 510,348 498,372 C492,384 478,384 470,374 C454,350 430,330 412,306 C388,276 380,226 404,196 Z';
      const E1 = 'M424,208 C380,170 344,92 350,-6 C352,-22 366,-26 376,-14 C430,44 470,112 474,184 Z', E1I = 'M430,184 C396,144 370,84 368,14 C410,62 444,122 456,176 Z';
      const E2 = 'M470,194 C464,120 492,36 548,-26 C560,-36 572,-28 572,-14 C578,72 556,158 514,222 Z', E2I = 'M488,186 C486,122 510,58 554,6 C556,72 538,140 508,198 Z';
      const PL = 'M10,440 C150,396 350,396 490,440 L516,530 C350,570 150,570 -16,530 Z', P2 = 'M112,544 Q250,566 388,544 L366,612 Q250,630 134,612 Z';
      const HT = 'translate(462 196) scale(1.1 .8) translate(-462 -196)', TH = 'M118,204 C152,176 206,186 214,236 C216,272 196,300 170,312 L132,300 C104,274 98,232 118,204 Z';
      const all = (c, w) => [BD, TAIL, HL, HL2, FLG, FLG2].map(t => p(t.d, c, w, c)).join('') + g(HT, p(HEAD, c, w, c)) + p(E1, c, w, c) + p(E2, c, w, c) + p(PL, c, w, c) + p(P2, c, w, c);
      const ar = (f, e = '') => `<text x="250" y="516" font-family="Dubai" font-weight="700" font-size="128" fill="${f}" text-anchor="middle"${e}>الجزائر</text>`;
      const leg = (t, f, s = '') => p(t.d, f, 8, K) + ln(t.side(-.45, .2, .85), TL, 5) + s;
      return `<defs>${lin('al28t', [[0, TL], [.45, T], [1, TD]])}${lin('al28d', [[0, T], [1, TD]])}${lin('al28g', [[0, GL], [.4, G], [1, GD]])}${lin('al28r', [[0, RL], [.4, R], [1, RD]])}${lin('al28e', [[0, RD], [.6, R], [1, RL]])}</defs>` + box(-78, -52, 690, 702) + sil(all, K)
        + p(TAIL.d, 'url(#al28t)', 9, K) + clip('al28a', TAIL.d, p('M-80,-20 H80 V92 L48,74 L30,100 L8,78 L-14,106 L-30,84 L-70,110 Z', '#2A2018') + ln(TAIL.side(.5, .1, .7), C, 12) + ln(TAIL.side(-.5, .15, .7), TD, 9)) + p(TAIL.d, 'none', 9, K)
        + leg(HL, 'url(#al28d)') + leg(FLG2, 'url(#al28d)')
        + p(E1, 'url(#al28t)', 9, K) + p(E1I, 'url(#al28e)', 6, K) + p('M430,184 C416,166 404,146 394,124 L416,142 L412,112 L434,148 L436,124 L456,176 Z', C, 4, TX)
        + p(BD.d, 'url(#al28t)', 9, K) + clip('al28b', BD.d, ln(BD.side(.9, .1, 1), C, 44) + ln(BD.side(-.72, .1, .8), TL, 9) + range(11, i => { const q = BD.at(.12 + i * .075, -.25 + (i % 3) * .22); return ln(`M${P(q)} l16,${i < 5 ? -5 : 7}`, TD, 5); })) + p(BD.d, 'none', 9, K)
        + leg(HL2, 'url(#al28t)') + p('M104,250 C96,214 122,190 156,190 C196,192 214,226 206,262 C202,286 190,300 180,312 L128,298 C114,286 106,270 104,250 Z', T) + ln('M160,190 C196,194 214,226 206,262 C202,286 186,300 172,312', K, 8) + ln('M126,232 C134,216 150,208 166,210', TL, 9) + leg(FLG, 'url(#al28t)') + clip('al28f', BD.d, dot(366, 200, 44, T)) + ln('M336,200 C332,218 334,226 337,236', K, 8)
        + [HL, HL2].map(t => { const [x, y] = t.at(.97); return ln(`M${n1(x - 8)},${n1(y - 2)} l7,9`, K, 4.5); }).join('') + [FLG, FLG2].map(t => { const [x, y] = t.at(.96); return ln(`M${n1(x - 4)},${n1(y + 1)} v10 M${n1(x + 5)},${n1(y + 1)} v9`, K, 4.5); }).join('')
        + p(E2, 'url(#al28t)', 9, K) + p(E2I, 'url(#al28e)', 6, K) + p('M488,186 C486,166 490,146 494,130 L502,152 L514,122 L516,150 L532,134 L508,198 Z', C, 4, TX)
        + g(HT, p(HEAD, 'url(#al28t)', 9, K) + clip('al28h', HEAD, p('M380,250 C410,250 440,268 460,300 C470,320 480,340 482,360 L470,400 L380,330 Z', C) + p('M540,250 C520,262 506,290 502,330 L496,372 L540,360 Z', C)) + p(HEAD, 'none', 9, K)
        + p('M470,366 C474,352 502,352 504,366 C502,384 492,392 484,390 C476,388 470,378 470,366 Z', K, 4, K) + ln('M480,364 H490', '#8FA79A', 4)
        + p('M424,256 C438,244 460,252 466,274 C450,284 430,276 424,256 Z', K, 5, K) + dot(446, 264, 8.5, G) + dot(446, 265, 4.4, K) + dot(442, 260, 3.2, W) + p('M506,262 C514,252 524,252 527,262 C525,278 514,284 506,280 Z', K, 4, K) + dot(516, 267, 5, G) + ln('M424,236 C438,230 454,236 464,248', TX, 6) + ln('M462,286 C466,300 470,316 474,330', TX, 6))
        + p(PL, 'url(#al28g)', 9, K) + clip('al28p', PL, ln('M0,456 C150,412 350,412 500,456', GH, 6)) + ar(K, halo(K, 16)) + ar(W)
        + p(P2, 'url(#al28r)', 8, K) + `<text x="250" y="604" font-family="Ebrima" font-weight="700" font-size="46" fill="${W}" text-anchor="middle" textLength="176">ⴷⵣⴰⵢⵔ</text>`; } };

  return out;
};
