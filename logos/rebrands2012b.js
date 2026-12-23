// 2012: new marks for Sydney, Kaohsiung and Bucharest, the first ones for Ushuaia (the Fueguinos) and Kampala (the
// Cranes), and the All-Star Game in Rosario. `data-edge` marks what the renderer trims to.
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
  const onPathY = (id, size, fill, fam, t, w, extra, dy) => g(`translate(0 ${dy})`, onPath(id, size, fill, fam, t, w, extra));

  // ---------- Sydney: a cockatoo whose crest is five blue socks ----------
  out['sydney_blue_sox_2012.png'] = { colors: ['#233F94', '#D8C18D'],
    about: "Nobody in Sydney needs an introduction to the sulphur-crested cockatoo. It came out of the bush and did well for itself in town, on balconies, in parks and all over the Royal Botanic Garden, where researchers have hung numbered tags on the wings of about a hundred of them to see where they go. The crest is how it talks: up when it is frightened, cross or fond of someone. On the 2012 mark the crest is up, and the feathers are five blue socks with sand-colored toes.",
    svg: () => { const B = '#233F94', BL = '#4C6CCB', BH = '#94ABEC', BD = '#14265F', K = '#0A1233', S = '#D8C18D', SL = '#F0E2BE', W = '#FFFFFF', G = '#CBD4EA', GD = '#93A1C8', FN = 'Rockwell Extra Bold, Rockwell';
      const SOCK = 'M-23,0 L-23,-112 C-26,-122 -46,-124 -72,-122 C-106,-122 -112,-168 -80,-176 C-44,-184 -6,-186 14,-176 C32,-166 30,-142 26,-120 L23,0 Z';
      const fan = [[-46, .8], [-17, .98], [11, 1.08], [39, 1.06], [67, .98]], sk = (a, s, z) => g(`translate(262 296) rotate(${a}) translate(0 -72) scale(${s})`, z);
      const HEAD = 'M156,236 C188,192 256,182 308,206 C360,232 384,292 382,350 C382,392 392,430 402,470 H182 C196,440 192,412 172,394 C150,384 138,360 140,330 C136,296 138,258 156,236 Z';
      const UP = 'M166,232 C116,226 78,256 68,304 C62,338 70,362 88,384 C92,362 104,350 122,348 C142,348 156,354 172,362 C188,326 190,268 166,232 Z', LO = 'M112,352 C104,378 118,404 148,408 C172,410 184,394 184,368 L170,350 Z';
      const wd = (f, e = '', dy = 0) => text(250, 520 + dy, 118, f, FN, 'BLUE SOX', fit(500) + e), PL = 'M122,520 H378 L364,584 H136 Z';
      const sil = (c, w) => fan.map(([a, s]) => sk(a, s, p(SOCK, c, w / s, c))).join('') + [HEAD, UP, LO, PL].map(d => p(d, c, w, c)).join('') + wd(c, halo(c, w + 6));
      const sock = ([a, s], i) => sk(a, s, p(SOCK, B, 9, K) + clip('sbs' + i, SOCK, p('M-10,-194 H60 V10 H6 L8,-112 C6,-142 -10,-150 -10,-194 Z', BD) + ln('M-12,-46 L-12,-110 C-18,-130 -40,-134 -66,-134', BL, 8) + p('M-30,-34 H34 V-48 H-30 Z M-30,-60 H34 V-74 H-30 Z', S) + p('M-70,-194 C-60,-170 -60,-140 -72,-112 H-120 V-194 Z', S) + p('M-70,-194 C-64,-176 -62,-166 -62,-156 L-120,-150 V-194 Z', SL) + ln('M-70,-194 C-60,-170 -60,-140 -72,-112', K, 5) + p('M-14,-196 C-10,-168 6,-146 40,-140 V-196 Z', S) + p('M8,-196 C10,-174 20,-160 40,-156 V-196 Z', SL) + ln('M-14,-196 C-10,-168 6,-146 40,-140', K, 5)) + p(SOCK, 'none', 8, K));
      const tuft = (x, y, r, l, c) => p(`M${x},${y} q${-l * .1},${l * .8} ${-r},${l} q${r * 1.7},${-l * .05} ${r * 1.9},${-l * .8} Z`, c);
      return box(-14, -6, 528, 610) + sil(K, 54) + sil(W, 36) + sil(K, 16)
        + fan.map(sock).join('')
        + p(HEAD, W, 9, K) + clip('sbh', HEAD, p('M300,180 C340,230 344,300 330,360 C326,400 336,440 340,480 H420 V180 Z', G) + p('M350,210 C376,270 366,340 366,380 C366,420 380,450 390,480 H420 V200 Z', GD)
          + [[262, 352, 26, 36], [300, 330, 26, 36], [230, 386, 24, 32], [272, 396, 26, 34], [318, 380, 24, 34], [204, 346, 20, 26], [348, 330, 20, 34]].map(([x, y, r, l]) => tuft(x, y, r, l, x > 310 ? GD : G)).join('') + p('M248,310 C274,300 300,310 308,332 C290,346 262,342 248,310 Z', SL) + p('M262,314 C280,310 296,318 302,330 C288,338 272,332 262,314 Z', S))
        + p(LO, BD, 8, K) + ln('M124,372 C126,386 136,394 150,396', BL, 6)
        + p(UP, '#33406E', 9, K) + clip('sbu', UP, p('M190,250 C150,240 108,262 96,312 C90,340 94,366 96,390 H60 V210 H180 Z', '#5D6DA3') + ln('M148,246 C116,250 92,276 84,310', '#B9C5EC', 9) + p('M130,344 C150,322 170,300 182,280 L200,370 H140 Z', BD)) + dot(150, 262, 6, K)
        + dot(222, 282, 30, BH, 6, K) + dot(220, 283, 19, K) + dot(213, 275, 7, W) + ln('M184,256 C204,246 232,248 252,264', K, 10)
        + p(PL, B, 8, K) + p('M126,524 H374 L371,538 H129 Z', BD)
        + p('M150,452 H404 V526 H150 Z', K) + wd(K, halo(K, 20), 6) + wd(W) + `<clipPath id="sbw"><path d="M-20,420 H520 V478 Q250,464 -20,478 Z"/></clipPath><clipPath id="sbx"><path d="M-20,486 Q250,472 520,486 V560 H-20 Z"/></clipPath><g clip-path="url(#sbx)">${wd(BH)}</g>`
        + text(250, 573, 36, SL, FN, 'SYDNEY', fit(178)); } };

  // ---------- Kaohsiung: the whale carries the boxes, a letter on each ----------
  out['kaohsiung_whales_2012.png'] = { colors: ['#0057B8', '#00A3AD', '#FFFFFF'],
    about: "In 1998 only Singapore and Hong Kong moved more containers than Kaohsiung. Bigger ports have pushed past it since, and by 2012 it stood about twelfth, but the boxes still pile up along the harbor. The 2012 mark loads them where this club would: six on the whale's back to spell the name, and two more on top for the city, 高雄.",
    svg: () => { const B = '#0057B8', BL = '#3E8BE0', BD = '#003A80', K = '#04162F', T = '#00A3AD', TL = '#4FD0D4', TD = '#00737B', W = '#FFFFFF', G = '#D5E6F2', GD = '#9DBBD3', FN = 'Franklin Gothic Heavy, Arial Black', CJ = 'Microsoft JhengHei, Microsoft YaHei';
      const TOP = x => 262 + (x - 262) ** 2 / 2300, BW = 74, ang = x => Math.atan((x - 262) / 1150) * 180 / Math.PI;
      const box1 = 'M-36,-104 H36 V0 H-36 Z', big = 'M-52,-92 H52 V0 H-52 Z';
      const pos = range2(6, i => 262 + (i - 2.5) * BW), at1 = (x, z) => g(`translate(${n1(x)} ${n1(TOP(x))}) rotate(${n1(ang(x))})`, z), at2 = (x, z) => g(`translate(${x} ${n1(TOP(x) - 106)}) rotate(${n1(ang(x) * .6)})`, z);
      const can = (d, f, l, dd, w, h, t) => p(d, f, 8, K) + p(`M${-w + 4},${-h + 4} H${w - 4} V${-h + 15} H${-w + 4} Z`, l) + p(`M${-w + 4},-14 H${w - 4} V-4 H${-w + 4} Z`, dd) + range(Math.round(w / 6), i => ln(`M${-w + 9 + i * 12},${-h + 20} V-20`, dd, 3, ' opacity=".55"')) + [[-1, 0], [1, 0], [-1, 1], [1, 1]].map(([a, b]) => p(`M${a * w},${b ? 0 : -h} h${-a * 11} v${b ? -10 : 10} h${a * 11} Z`, W, 4, K)).join('') + t;
      const BODY = 'M44,300 C110,264 180,256 262,256 C350,256 430,262 484,296 C530,326 540,374 516,412 C484,456 400,474 310,470 C210,466 130,432 78,384 C48,356 30,330 44,300 Z';
      const TAIL = 'M20,360 C-8,330 -20,300 -22,268 C-58,268 -92,246 -104,204 C-70,202 -44,210 -28,230 C-16,204 8,186 42,184 C40,226 28,256 10,270 C16,292 34,306 60,310 L110,380 L90,410 C60,400 38,382 20,360 Z';
      const FIN = 'M300,404 C288,440 254,470 206,478 C204,444 220,408 252,390 Z';
      const SEA = 'M-60,448 C-20,420 20,420 56,446 C92,470 128,470 164,446 C200,424 236,424 262,446 C298,470 334,470 370,446 C406,424 442,424 478,446 C510,464 534,464 566,446 C560,500 520,540 470,548 H44 C-10,540 -50,500 -60,448 Z';
      const sil = (c, w) => pos.map(x => at1(x, p(box1, c, w, c))).join('') + [208, 316].map(x => at2(x, p(big, c, w, c))).join('') + [BODY, TAIL, SEA].map(d => p(d, c, w, c)).join('');
      return box(-136, 8, 736, 574) + sil(K, 54) + sil(W, 36) + sil(K, 16)
        + p(TAIL, B, 9, K) + clip('kwt', TAIL, ln('M-20,232 C-14,290 20,350 90,396', BD, 22) + ln('M-92,212 C-66,214 -44,226 -32,246 M34,192 C10,196 -8,212 -16,236', BL, 9))
        + p(BODY, B, 9, K) + clip('kwb', BODY, p('M30,330 C90,400 180,424 280,420 C370,416 450,396 560,372 V500 H20 Z', G) + range(6, i => ln(`M${130 + i * 34},${440 + i * 4} C${220 + i * 26},${446 - i * 2} ${330 + i * 22},${444 - i * 6} 540,${394 + i * 14}`, GD, 5)) + p('M30,330 C90,400 180,424 280,420 C370,416 450,396 560,372 V352 C450,376 370,392 280,394 C180,396 100,370 40,310 Z', BD) + ln('M70,302 C140,280 220,276 262,276 C350,276 420,282 470,306', BL, 12))
        + ln('M528,366 C480,384 430,386 398,366', K, 9) + dot(418, 330, 17, W, 6, K) + dot(422, 331, 9, K) + dot(418, 326, 3.5, W) + ln('M392,308 C406,296 428,296 442,306', K, 8)
        + p(FIN, B, 9, K) + ln('M282,408 C268,436 246,454 222,462', BL, 7)
        + pos.map(x => at1(x, p(box1, K, 16, K))).join('') + pos.map((x, i) => at1(x, can(box1, i % 2 ? T : B, i % 2 ? TL : BL, i % 2 ? TD : BD, 36, 104, text(0, -21, 88, W, FN, 'WHALES'[i], fit('WHALES'[i] === 'W' ? 60 : 46) + halo(K, 11))))).join('')
        + [208, 316].map((x, i) => at2(x, can(big, W, G, GD, 52, 92, text(0, -20, 72, B, CJ, '高雄'[i], ' font-weight="700"' + halo(W, 9))))).join('')
        + p(SEA, T, 9, K) + clip('kws', SEA, p('M-60,482 C40,462 140,500 262,480 C380,462 480,498 566,478 V560 H-60 Z', TD) + ln('M-52,456 C-16,432 20,432 52,456 C92,482 132,480 168,456 C200,436 234,436 262,456 C298,482 338,480 374,456 C406,436 440,436 474,456 C508,476 536,474 560,458', TL, 8))
        + text(262, 527, 52, W, FN, 'KAOHSIUNG', fit(330) + halo(K, 14)); } };

  // ---------- Bucharest: two pistols through a haiduk's belt ----------
  out['bucharest_haiduks_2012.png'] = { colors: ['#8C2F1B', '#E8D5A8', '#FFFFFF'],
    about: "The Romanian countryman's belt is the chimir, or șerpar: a hand's breadth of leather and more, pressed or stitched with ornament, with pockets in it for his money and tobacco. The outlaw on the club's first crest was only drawn to the shoulders. The 2012 crest starts lower down. It is a white shirt with red cross-stitch, the wide belt over it with the name worked into the leather, and two flintlock pistols pushed through. The words are Romanian: Haiducii, București.",
    svg: () => { const R = '#8C2F1B', RL = '#B9502F', RD = '#5A1A0D', K = '#230905', C = '#E8D5A8', CL = '#FBF1D6', CD = '#BC9F66', W = '#FFFFFF', G = '#EDE3CE', FN = 'Rockwell Extra Bold, Rockwell';
      const SH = 'M68,84 C130,100 190,92 250,62 C310,92 370,100 432,84 C444,170 446,250 434,326 C420,420 350,500 250,560 C150,500 80,420 66,326 C54,250 56,170 68,84 Z';
      const BELT = 'M6,300 C90,286 170,282 250,282 C330,282 410,286 494,300 V406 C410,392 330,388 250,388 C170,388 90,392 6,406 Z';
      const STOCK = 'M96,-15 L-34,-17 C-66,-18 -96,-12 -126,12 C-146,28 -156,48 -160,76 L-118,86 C-112,62 -102,48 -84,38 C-66,28 -50,24 -30,22 L96,17 Z', BAR = 'M-34,-24 L240,-18 V10 L-34,8 Z', CAP = 'M-168,68 C-150,60 -128,64 -112,76 C-106,96 -112,112 -130,116 C-156,120 -176,96 -168,68 Z';
      const pist = z => g('translate(250 353) rotate(56) translate(-84 0)', z), both = z => pist(z) + g('matrix(-1 0 0 1 500 0)', pist(z));
      const gun = p(STOCK, R, 9, K) + ln('M-146,64 C-136,34 -112,12 -78,2 C-60,-2 -40,-2 -20,-2', RL, 9) + p(BAR, '#C9BC9F', 8, K) + ln('M-26,-14 L232,-9', W, 6) + ln('M-26,4 L234,6', '#8F8061', 5)
        + p(CAP, C, 8, K) + ln('M-156,82 C-148,74 -136,74 -126,80', CL, 6) + p('M-58,-17 L6,-15 L10,11 L-46,16 Z', C, 7, K) + p('M-52,-16 C-66,-24 -70,-40 -56,-48 L-32,-42 L-40,-32 C-42,-24 -36,-20 -30,-15 Z', C, 7, K) + dot(-20, -1, 5, RD) + p('M164,-24 H182 V20 H164 Z', C, 6, K);
      const gsil = (c, w) => both(p(STOCK, c, w, c) + p(BAR, c, w, c) + p(CAP, c, w, c));
      const sil = (c, w) => p(SH, c, w, c) + p(BELT, c, w, c) + gsil(c, w);
      // cross-stitch: little squares laid out from a pattern
      const PAT = ['..x..', '.xxx.', 'xx.xx', '.xxx.', '..x..', 'x...x', '.x.x.', 'x...x'], sq = 8.4;
      const xs = (x0, y0, rows) => range(rows, r => [...PAT[r % 8]].map((c, i) => c === 'x' ? `<rect x="${n1(x0 + i * sq)}" y="${n1(y0 + r * sq)}" width="7.2" height="7.2" fill="${r % 8 > 4 ? RL : R}"/>` : '').join(''));
      const name = (f, e = '', dy = 0) => onPathY('bh1', 76, f, FN, 'HAIDUCII', 372, e, dy);
      return `<defs><path id="bh1" d="M20,369 C110,357 180,353 250,353 C320,353 390,357 480,369"/><path id="bh2" d="M84,158 C140,150 196,146 250,146 C304,146 360,150 416,158"/>${lin('bhb', [[0, RL], [.5, R], [1, RD]])}</defs>` + box(-24, 30, 548, 560)
        + sil(K, 54) + sil(W, 36) + sil(K, 16)
        + p(SH, W, 10, K) + clip('bhs', SH, p('M330,40 H460 V580 H250 C330,480 350,250 330,40 Z', G) + xs(88, 200, 40) + xs(370, 200, 40) + xs(229, 200, 10) + p('M50,40 H450 V176 C360,162 306,158 250,158 C194,158 140,162 50,176 Z', R, 9, K) + ln('M50,189 C140,175 194,171 250,171 C306,171 360,175 450,189', CD, 5)) + p(SH, 'none', 10, K)
        + onPath('bh2', 46, CL, 'Segoe UI Black, Arial Black', 'BUCUREȘTI', 296)
        + gsil(K, 26) + gsil(W, 14) + both(gun)
        + p('M208,458 H292 V500 L250,526 L208,500 Z', R, 8, K) + text(250, 494, 33, CL, FN, '1985', fit(68))
        + p(BELT, 'url(#bhb)', 10, K) + clip('bhc', BELT, ln('M0,313 C90,299 170,295 250,295 C330,295 410,299 500,313', C, 7) + ln('M0,393 C90,379 170,375 250,375 C330,375 410,379 500,393', CD, 7)) + [30, 470].map(x => [324, 350, 376].map(y => dot(x, y + 3, 9, C, 4, K) + dot(x - 2, y, 3, CL)).join('')).join('')
        + name(K, halo(K, 17), 5) + name(CL); } };

  // ---------- Ushuaia: a flag tree, combed flat by the wind, its crown a fire ----------
  out['ushuaia_fueguinos.png'] = { colors: ['#15465F', '#C8452B', '#FFFFFF'],
    about: "The Fueguinos join in 2012 from Ushuaia, on the Beagle Channel, often called the southernmost city in the world. The wind never lets the trees alone there. Where they stand exposed they grow the way it blows, trunk bent over and crown streaming out to one side, and people call them árboles bandera, flag trees. This one is a lenga, the beech of these mountains, in its autumn color. Tierra del Fuego, the land of fire, was named for the many bonfires of the people who already lived there.",
    svg: () => { const B = '#15465F', BL = '#2F7898', BH = '#8CC4DA', BD = '#0B2B3C', K = '#06171F', R = '#C8452B', RL = '#E56A45', RH = '#F9A877', RD = '#8E2917', W = '#FFFFFF', FN = 'Gill Sans Ultra Bold, Arial Black';
      const CR = 'M58,178 C40,150 52,116 88,110 C84,80 116,54 150,66 C168,30 214,20 246,42 C280,10 330,10 356,34 C398,14 442,16 478,2 C468,28 452,42 432,50 C484,50 526,44 566,24 C554,62 520,86 482,92 C530,98 570,96 604,82 C586,124 546,146 500,148 C540,158 572,160 600,154 C576,192 530,206 484,200 C508,214 530,220 552,220 C520,246 470,250 430,234 C400,252 366,254 336,240 C300,258 262,256 236,238 C204,254 168,250 148,230 C108,238 66,218 58,178 Z';
      const TR = tube([[118, 470], [112, 400], [128, 330], [176, 276], [250, 236], [340, 200]], [92, 58, 48, 42, 30, 14]), BR = tube([[132, 322], [136, 280], [122, 236], [128, 196]], [30, 26, 20, 10]), B2 = tube([[196, 264], [206, 238], [230, 206]], [26, 20, 10]);
      const BASE = 'M18,470 C30,446 70,446 112,436 C190,424 290,430 360,426 C440,422 520,424 566,440 C592,452 588,478 566,494 C480,540 130,540 44,502 C26,494 12,484 18,470 Z';
      const PK = 'M196,440 L246,372 L270,392 L330,304 L364,346 L396,318 L450,384 L476,362 L540,440 Z';
      const nm = (f, e = '', dy = 0) => onPathY('uf1', 100, f, FN, 'FUEGUINOS', 474, e, dy);
      const sil = (c, w) => [CR, TR.d, PK, BASE].map(d => p(d, c, w, c)).join('') + nm(c, halo(c, w + 4));
      // the leaves: layered tongues, all streaming the same way
      const lick = (x, y, l, h, c) => p(`M${x},${y} C${x + l * .2},${y - h} ${x + l * .6},${y - h * 1.05} ${x + l},${y - h * .55} C${x + l * .72},${y - h * .4} ${x + l * .8},${y} ${x + l * .62},${y + h * .2} C${x + l * .4},${y + h * .5} ${x + l * .1},${y + h * .4} ${x},${y} Z`, c);
      const L = [[64, 176, 90, 40, RL], [98, 104, 90, 34, RL], [168, 74, 100, 36, RL], [262, 56, 110, 34, RL], [368, 48, 90, 24, RL], [120, 142, 96, 30, R], [214, 112, 104, 30, R], [320, 96, 110, 30, R], [430, 82, 110, 24, RL], [452, 128, 120, 24, RL], [470, 184, 100, 18, RL], [84, 208, 90, 24, RD], [170, 236, 90, 20, RD], [270, 240, 90, 20, RD], [370, 236, 100, 18, RD], [110, 92, 52, 16, RH], [186, 58, 60, 16, RH], [282, 40, 64, 14, RH], [74, 164, 46, 16, RH], [452, 72, 66, 10, RH], [482, 116, 74, 10, RH]];
      return `<defs><path id="uf1" d="M70,214 Q160,176 300,178 Q440,180 540,150"/></defs>` + box(8, -26, 624, 594) + sil(K, 54) + sil(W, 36) + sil(K, 16)
        + p(PK, BL, 9, K) + clip('ufp', PK, p('M330,290 L300,440 H352 L364,346 L330,290 Z M396,300 L402,440 H500 L450,384 Z M246,360 L252,440 H300 L270,392 Z M476,350 L486,440 H560 Z', B) + p('M296,356 L330,290 L372,356 L350,348 L338,372 L322,350 L312,368 Z M376,344 L396,300 L436,372 L414,358 L402,372 L392,346 Z M222,410 L246,360 L266,392 L252,402 L242,394 Z M462,376 L476,350 L508,404 L486,390 L476,396 Z', W)) + p(PK, 'none', 9, K)
        + p(BASE, B, 9, K) + clip('ufb', BASE, p('M0,480 C160,460 420,456 600,470 V560 H0 Z', BD) + ln('M180,442 C300,436 440,434 552,450', BL, 8) + ln('M36,470 C60,460 90,460 116,456', BL, 8) + ln('M90,508 C180,526 420,528 520,498', BL, 7))
        + p(BR.d, B, 9, K) + p(B2.d, B, 9, K) + p(TR.d, B, 9, K) + clip('uft', TR.d, ln(TR.side(-.5), BH, 8) + ln(TR.side(.65), BD, 13) + ln(TR.side(.05, 0, .8), BL, 5)) + ln(BR.side(-.4), BL, 5)
        + p(CR, R, 9, K) + clip('ufc', CR, p('M40,190 C140,236 300,226 620,190 V270 H40 Z', RD) + L.map(q => lick(...q)).join('')) + p(CR, 'none', 9, K)
        + nm(K, halo(K, 24), 6) + nm(W)
        + text(344, 502, 64, W, FN, 'USHUAIA', fit(350) + halo(K, 14)); } };

  // ---------- Kampala: the crowned crane in a coiled basket ----------
  out['kampala_cranes.png'] = { colors: ['#2B2320', '#F0B41C', '#FFFFFF'],
    about: "The grey crowned crane is Uganda's national bird, and it wears a stiff crown of golden feathers that needs nothing added to it. It feeds in the marshes, and it can hold on to a branch with its long hind toe, so it also takes to the trees, which other cranes do not. The Cranes join in 2012, a bad year for the bird itself, which was moved onto the endangered list. The ring is a coiled basket, as Ugandan basket makers build them, from bundles of banana-stalk fiber wound round and round and wrapped in dyed raffia.",
    svg: () => { const K = '#2B2320', KL = '#5B4B44', KX = '#120C0A', Y = '#F0B41C', YL = '#FFD866', YH = '#FFF0B8', YD = '#B77A08', W = '#FFFFFF', G = '#D9D2CC', GD = '#A79A92', RD = '#B5321F', FN = 'Gill Sans Ultra Bold, Arial Black';
      const C = 262, start = 160, span = 220, N = 13, st = span / N; // the coils run over the top, the plain band with the name along the bottom
      const pt = (r, a) => P(at(250, C, r, a)), cell = (r0, r1, a0, a1, f) => `<path d="M${pt(r0, a0)} A${r0},${r0} 0 0 1 ${pt(r0, a1)} L${pt(r1, a1)} A${r1},${r1} 0 0 0 ${pt(r1, a0)} Z" fill="${f}"/>`;
      const arc = r => `M${pt(r, start)} A${r},${r} 0 1 1 ${pt(r, start + span)}`;
      const weave = range(6, r => { const r0 = 178 + r * 11.5, r1 = r0 + 11.5; return range(N, i => cell(r0, r1, start + i * st, start + (i + 1) * st, r % 2 ? YL : Y) + (w => cell(r0, r1, start + (i + .5) * st - w / 2, start + (i + .5) * st + w / 2, K))((6 - r) / 7 * st)) + range(110, i => { const a = start + i * span / 110; return `<path d="M${pt(r0 + 1, a)} L${pt(r1 - 1, a + .9)}" stroke="${KX}" stroke-width="1.3" opacity=".45"/>`; }) + ln(arc(r0), KX, 2.6); });
      const NECK = 'M116,460 C128,412 164,384 178,344 C186,320 186,300 196,282 L286,300 C290,336 280,360 276,392 C274,424 296,440 320,462 Z';
      const HEAD = 'M190,296 C176,256 190,208 232,194 C274,184 312,200 326,232 C332,248 334,258 332,270 C322,298 300,316 268,320 C234,322 204,320 190,296 Z';
      const CHEEK = 'M196,250 C214,226 252,222 284,244 C296,254 300,268 292,280 C276,300 236,308 212,292 C198,282 190,266 196,250 Z';
      const BILL = 'M322,228 C356,232 392,250 414,276 C384,284 350,288 322,286 C330,268 330,246 322,228 Z';
      const FO = [216, 214], F0 = -196, F1 = -34, n = 25, ray = (i, r) => at(FO[0], FO[1], r, F0 + (F1 - F0) * i / (n - 1));
      const len = i => 120 - 10 * Math.abs(i - 12) / 12;
      const FAN = `M${P(FO)} ` + range(n, i => `L${P(ray(i - .5, len(i) - 34))} L${P(ray(i - .16, len(i)))} Q${P(ray(i, len(i) + 9))} ${P(ray(i + .16, len(i)))} L ${P(ray(i + .5, len(i) - 34))} `) + 'Z';
      const inn = `M78,${C} A172,172 0 0 1 422,${C} A172,172 0 0 1 78,${C} Z`;
      return `<defs><path id="kc2" d="M${pt(233, 172)} A233,233 0 0 0 ${pt(233, 8)}"/></defs>` + dot(250, C, 274, KX, 0, 'none', ' data-edge=""') + dot(250, C, 266, W) + dot(250, C, 256, KX) + dot(250, C, 248, K)
        + weave + ln(arc(247), YD, 5) + dot(250, C, 175, YH, 10, KX)
        + clip('kci', inn, range(24, i => p(`M250,${C} L${pt(180, i * 15)} L${pt(180, i * 15 + 7.5)} Z`, W, 0, 'none', ' opacity=".6"')))
        + ln(`M${pt(176, start)} L${pt(250, start)} M${pt(176, start + span)} L${pt(250, start + span)}`, KX, 8)
        // the crown, then the neck and the head
        + p(FAN, Y, 9, KX) + range(n, i => ln(`M${P(ray(i, 40))} L${P(ray(i, len(i) - 8))}`, i % 2 ? YD : YL, 5) + dot(...ray(i, len(i) - 3), 3.6, YH))
        + clip('kcn', inn, p(NECK, G, 9, KX) + clip('kck', NECK, p('M230,300 H340 V470 H250 C262,420 240,360 230,300 Z', GD) + [[196, 330], [186, 362], [168, 392], [146, 420], [128, 446], [222, 352], [212, 386], [194, 416], [176, 444], [240, 402], [228, 434]].map(([x, y]) => ln(`M${x},${y} q-6,14 -18,24`, x > 215 ? KL : W, 6)).join(''))) + dot(250, C, 175, 'none', 10, KX)
        + p('M250,304 C240,330 244,352 260,362 C278,352 284,326 276,304 Z', RD, 7, KX) + ln('M256,322 C252,332 254,342 260,350', '#E8705A', 5)
        + p(BILL, KL, 8, KX) + ln('M326,260 C356,266 384,270 406,276', KX, 5) + ln('M334,240 C356,244 374,252 388,262', GD, 5)
        + p(HEAD, K, 9, KX) + ln('M208,226 C222,206 250,200 278,206', KL, 9)
        + p(CHEEK, W, 7, KX) + clip('kce', CHEEK, p('M190,272 C220,292 262,290 304,264 V330 H190 Z', G) + p('M186,262 C200,210 270,206 296,250 L282,254 C258,236 222,238 204,262 Z', RD))
        + dot(292, 238, 15, '#BFE0EE', 6, KX) + dot(295, 238, 7, KX) + dot(291, 235, 3, W)
        + onPath('kc2', 56, YL, FN, 'KAMPALA CRANES', 566); } };

  // ---------- Rosario 2012: three scoops in the colors of the flag ----------
  out['allstar_2012.png'] = { colors: ['#6FB7E6', '#0E2C5C', '#F2B93B', '#FFFFFF'],
    about: "Rosario hosted the 2012 All-Star Game. In 1999 Argentina's Congress made it official that the city is the national capital of artisanal ice cream. The logo is a cone of it, with scoops of sky blue, white and sky blue, because Manuel Belgrano first raised the Argentine flag here in 1812, two hundred years before this game. The blue is a real flavor: crema cielo, plain ice cream dyed blue, which children go crazy for. The star on top is a wafer.",
    svg: () => { const B = '#6FB7E6', BL = '#A9D8F5', BH = '#E2F4FF', BD = '#3D84BA', K = '#081B3A', N = '#0E2C5C', Y = '#F2B93B', YL = '#FFDC85', YD = '#BD7A17', O = '#D9923A', OL = '#F0BB6B', OD = '#9C5A18', W = '#FFFFFF', G = '#D3E1EE', FN = 'Cooper Black, Rockwell Extra Bold', FS = 'Gill Sans Ultra Bold, Arial Black';
      const S1 = 'M150,150 C140,86 188,38 250,38 C312,38 360,86 350,150 C364,168 350,184 330,178 C316,194 294,194 280,180 C264,196 238,196 222,180 C206,194 184,194 170,178 C150,184 136,168 150,150 Z';
      const S2 = 'M70,262 C62,204 120,156 250,156 C380,156 438,204 430,262 C450,284 436,310 410,304 C394,324 364,324 348,306 C328,326 300,326 284,308 C264,326 236,326 216,308 C198,326 170,326 152,306 C134,324 104,324 90,304 C64,310 50,284 70,262 Z';
      const S3 = 'M104,330 C98,286 160,262 250,262 C340,262 402,286 396,330 C414,348 402,372 380,368 C366,388 340,388 326,370 C312,404 282,404 270,374 C250,392 226,392 212,372 C196,390 168,390 154,370 C140,384 112,382 118,366 C98,368 88,348 104,330 Z';
      const CONE = 'M122,354 H378 L274,606 C264,626 236,626 226,606 Z', WRAP = 'M104,400 C200,430 300,430 396,400 L352,508 C290,530 210,530 148,508 Z';
      const ST = star5(250, 26, 58, .5);
      const w1 = f => text(250, 214, 40, f, FN, 'JUEGO DE', fit(190)), w2 = (f, e = '', dy = 0) => text(250, 292 + dy, 88, f, FN, 'ESTRELLAS', fit(430) + e);
      const sil = (c, w) => [ST, S1, S2, S3, CONE, WRAP].map(d => p(d, c, w, c)).join('') + w2(c, halo(c, w));
      const scoop = (id, d, f, l, h, dk, y0, y1, x0) => p(d, f, 9, K) + clip(id, d, p(`M330,${y0 - 40} C400,${y0 + 30} 380,${y1} 300,${y1 + 30} H460 V${y0 - 40} Z`, dk) + ln(`M${x0},${y0 + 62} C${x0 + 4},${y0 + 34} ${x0 + 26},${y0 + 18} ${x0 + 58},${y0 + 12}`, h, 13) + [[.3, 46], [.62, 26], [.5, 84], [.74, 70]].map(([t, q]) => ln(`M${n1(x0 + t * (500 - 2 * x0))},${y0 + q} q14,-9 28,0`, l, 6)).join('')) + p(d, 'none', 9, K);
      return `<defs>${lin('asc', [[0, O], [1, OL]], 'x1="1" y1="0" x2="0" y2="0"')}</defs>` + box(-2, -66, 504, 722) + sil(K, 54) + sil(W, 36) + sil(K, 16)
        + p(CONE, 'url(#asc)', 9, K) + clip('asw', CONE, range(14, i => ln(`M${40 + i * 34},340 l150,320`, OD, 5) + ln(`M${460 - i * 34},340 l-150,320`, OD, 5)) + range(14, i => ln(`M${45 + i * 34},340 l150,320`, YL, 2)) + p('M330,340 L250,640 H400 V340 Z', OD, 0, 'none', ' opacity=".35"')) + p(CONE, 'none', 9, K)
        + p(WRAP, N, 9, K) + clip('asp', WRAP, ln('M104,416 C200,446 300,446 396,416', Y, 6) + ln('M140,494 C210,518 290,518 360,494', Y, 6) + p('M340,380 L300,540 H420 V380 Z', K, 0, 'none', ' opacity=".35"'))
        + scoop('as3', S3, B, BL, BH, BD, 268, 390, 122) + scoop('as1', S1, B, BL, BH, BD, 50, 190, 174)
        + p(ST, Y, 9, K) + clip('ast', ST, range(9, i => ln(`M${170 + i * 20},-40 v140`, YD, 3) + ln(`M180,${-30 + i * 20} h140`, YD, 3)) + ln('M206,14 L238,12 L250,-20', YL, 7)) + p(ST, 'none', 8, K)
        + scoop('as2', S2, W, G, W, G, 164, 320, 90)
        + w1(N) + w2(K, halo(K, 19), 6) + w2(W) + `<clipPath id="asl"><path d="M0,262 Q250,248 500,262 V330 H0 Z"/></clipPath><g clip-path="url(#asl)">${w2(BL)}</g>`
        + text(250, 466, 39, W, FS, 'ROSARIO', fit(186)) + text(250, 502, 34, YL, FS, '2012', fit(96)); } };
  return out;
};
