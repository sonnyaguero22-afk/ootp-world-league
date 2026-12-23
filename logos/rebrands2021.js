// 2021: new marks for Buenos Aires, Hermosillo, Zurich, Auckland and Sydney, and the All-Star Game in Karachi.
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

  // ---------- Buenos Aires: the ball with six handles ----------
  out['buenos_aires_gauchos_2021.png'] = { colors: ['#791730', '#FFE300'],
    about: "The ball is a pato. The word means duck, and in the first games, written about from 1610 on, gauchos on horseback tore at a basket with a live duck in it. It was banned several times, because players were trampled and knives came out. Today the ball is leather with six handles, so that a rider can grab it at a gallop, and in 1953 pato was declared the national sport of Argentina. Football is still waiting. The 2021 badge has a gaucho's fist on one handle and five to spare.",
    svg: () => { const M = '#791730', ML = '#A93350', MH = '#DD7389', MD = '#4C0B1C', Y = '#FFE300', YL = '#FFF6A3', YD = '#D79E00', YX = '#8F6200', K = '#1C060C', W = '#FFFFFF', S = '#D99B6C', SL = '#F2C49B', SD = '#A8683F', FN = 'Bernard MT Condensed';
      const C = [250, 330], R = 188, BALL = `M${C[0] - R},${C[1]} a${R},${R} 0 1 1 ${2 * R},0 a${R},${R} 0 1 1 ${-2 * R},0 Z`;
      const LP = 'M-54,-170 C-70,-232 -62,-268 -30,-272 H30 C62,-268 70,-232 54,-170', hs = f => range(6, i => g(`translate(${C[0]} ${C[1]}) rotate(${i * 60})`, f));
      const loops = hs(ln(LP, K, 48) + ln(LP, YD, 31) + ln('M-51,-172 C-67,-231 -59,-264 -30,-267 H30 C59,-264 67,-231 51,-172', Y, 20) + ln(LP, YX, 3.4, ' stroke-dasharray="8 8"') + p('M-78,-172 Q-52,-194 -24,-186 L-24,-150 H-72 Z M78,-172 Q52,-194 24,-186 L24,-150 H72 Z', Y, 7, K));
      const ARM = 'M196,68 C188,40 194,14 214,-4 L222,-40 H300 L306,-2 C322,16 324,44 314,70 Z', CUFF = 'M200,-52 Q262,-64 324,-52 L330,2 Q262,14 194,2 Z';
      const FG = [[196, 0], [227, -5], [258, -5], [289, 1]].map(([x, d]) => `M${x},${76 + d} q0,-16 14,-16 q15,0 15,16 v44 q0,17 -15,17 q-14,0 -14,-17 Z`);
      const BAND = 'M50,288 Q250,366 450,288 L456,352 Q452,372 444,394 Q250,476 56,394 Q48,372 44,352 Z';
      const all = (c, w) => hs(ln(LP, c, 34 + w)) + p(BALL, c, w, c) + g('translate(-84 -50) scale(1.32 1.2)', [ARM, CUFF, ...FG].map(d => p(d, c, w * .85, c)).join('')) + p(BAND, c, w, c);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ba21a', 92, f, FN, 'GAUCHOS', 346, e)}</g>`;
      return `<defs><radialGradient id="ba21b" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${ML}"/><stop offset=".5" stop-color="${M}"/><stop offset="1" stop-color="${MD}"/></radialGradient>${lin('ba21y', [[0, YL], [.3, Y], [1, YD]])}${lin('ba21s', [[0, ML], [.45, M], [1, MD]], 'x1="0" x2="1"')}${lin('ba21h', [[0, SL], [.45, S], [1, SD]], 'x1="0" x2="1"')}<path id="ba21a" d="M58,370 Q250,454 442,370"/><path id="ba21c" d="M112,440 Q250,512 388,440"/></defs>` + g('rotate(-9 250 250)', box(-60, -140, 620, 778), sil(all, K),
        loops, p(BALL, 'url(#ba21b)', 9, K),
        clip('ba21d', BALL, ln('M250,140 C210,196 196,260 196,330 M250,140 C290,196 304,260 304,330 M76,262 C146,264 206,226 238,148 M424,262 C354,264 294,226 262,148', K, 9) + ln('M250,140 C210,196 196,260 196,330 M250,140 C290,196 304,260 304,330 M76,262 C146,264 206,226 238,148 M424,262 C354,264 294,226 262,148', Y, 4, ' stroke-dasharray="9 8"') + ln('M88,270 C98,222 128,184 170,164', MH, 10) + p('M50,440 Q250,540 450,440 V530 H50 Z', MD, 0, 'none', ' opacity=".6"')),
        p(BAND, 'url(#ba21y)', 9, K), ln('M56,304 Q250,380 444,304 M60,384 Q250,462 440,384', YX, 3.5, ' stroke-dasharray="9 8"'),
        nm(MD), nm(M, '', -2),
        onPath('ba21c', 38, Y, FN, 'BUENOS AIRES', 214, halo(K, 8)),
        '<g transform="translate(-84 -50) scale(1.32 1.2)">', p(ARM, 'url(#ba21h)', 9, K), ln('M216,10 C208,28 206,44 208,58', SL, 6),
        p(CUFF, 'url(#ba21s)', 9, K), ln('M205,-40 Q262,-51 319,-40 M202,-8 Q262,3 322,-8', Y, 6), ln('M214,-28 V-18 M238,-31 V-20 M262,-32 V-20 M286,-31 V-20 M310,-28 V-18', Y, 6),
        FG.map(d => p(d, 'url(#ba21h)', 8, K)).join(''), [[203, 0], [234, -5], [265, -5], [296, 1]].map(([x, d]) => ln(`M${x},${78 + d} v26`, SL, 5)).join(''),
        p('M192,78 C172,84 168,104 184,116 C202,128 232,130 252,122 C264,114 258,98 244,98 C228,100 214,98 206,86 Z', S, 8, K), ln('M190,94 C194,106 214,112 240,110', SL, 5), '</g>'); } };

  // ---------- Hermosillo: a thrown orange, coming out of its peel ----------
  out['hermosillo_naranjeros_2021.png'] = { colors: ['#008253', '#F58A1F'],
    about: "In Hermosillo they know that an orange can be thrown. On the night of September 15, 1960, teachers who wanted the same pay as their federal colleagues pelted the governor's balcony on Plaza Zaragoza with green ones, and the Independence ceremony was called off. They got their raise from the president. Every year since, city crews have picked the trees of the square clean before the ceremony. The orange of 2021 is on its way somewhere, coming out of its peel as it goes, and the club's name is on the peel.",
    svg: () => { const G = '#008253', GL = '#3DB27D', GH = '#A4E0B8', GD = '#00553A', K = '#06281D', O = '#F58A1F', OL = '#FFB35A', OH = '#FFDCA0', OD = '#CF5F0A', OX = '#8E3C04', C = '#FFF4DA', CD = '#EBCF9C', FN = 'Berlin Sans FB" font-weight="700';
      const X = 318, Y = 168, R = 150, BALL = `M${X - R},${Y} a${R},${R} 0 1 1 ${2 * R},0 a${R},${R} 0 1 1 ${-2 * R},0 Z`;
      // the bare part, where the strip came away
      const BARE = `M${P(at(X, Y, R, 172))} C230,152 300,196 336,232 C366,262 380,284 ${P(at(X, Y, R, 62))} A${R},${R} 0 0 1 ${P(at(X, Y, R, 172))} Z`;
      const top = x => 330 + 26 * Math.sin((x + 10) / 540 * Math.PI * 1.0) - (x > 400 ? (x - 400) ** 2 / 900 : 0), wdt = x => 112 - (x > 420 ? (x - 420) * .42 : 0);
      const xs = range2(41, i => -8 + i * 13.4), MAIN = 'M' + xs.map(x => P([x, top(x)])).join(' L') + ' L' + xs.slice().reverse().map(x => P([x, top(x) + wdt(x)])).join(' L') + ' Z';
      const TURN = 'M172,140 C96,146 18,196 -20,262 C-40,300 -30,340 -8,340 L-8,440 C-54,432 -86,380 -78,316 C-66,222 30,120 176,92 Z';
      const FOLD = 'M528,330 C560,350 566,400 536,434 C510,462 470,476 430,486 L426,440 C466,430 494,414 504,394 Z', TAIL = 'M440,440 C380,462 270,476 176,468 C140,464 108,456 84,448 L112,486 L86,520 C180,540 340,532 446,488 Z';
      const LEAF = 'M322,30 C330,-34 380,-76 452,-74 C452,-10 402,40 322,30 Z', LEAF2 = 'M308,32 C262,24 222,-8 212,-56 C262,-62 304,-26 308,32 Z';
      const all = (c, w) => [BALL, TURN, MAIN, FOLD, TAIL, LEAF, LEAF2].map(d => p(d, c, w, c)).join('');
      const pores = (n, f) => range(n, i => { const [x, y] = f(i); return dot(x, y, 3.2, OD) + dot(x - 1.4, y - 1.6, 1.4, OH); });
      const nm = (f, e = '', dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy})">${onPath('he21a', 92, f, FN, 'NARANJEROS', 440, e)}</g>`;
      const seg = range(7, i => { const a = 74 + i * 15.5; return p(`M${P(at(X + 26, Y - 26, 40, a + 1))} L${P(at(X, Y, R - 13, a - 3))} Q${P(at(X, Y, R - 3, a + 4))} ${P(at(X, Y, R - 13, a + 11))} Z`, i % 2 ? O : '#FA9B33', 5, OL); });
      return `<defs><radialGradient id="he21b" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="${OL}"/><stop offset=".45" stop-color="${O}"/><stop offset="1" stop-color="${OD}"/></radialGradient>${lin('he21p', [[0, OL], [.4, O], [1, OD]])}${lin('he21t', [[0, OD], [.4, O], [1, OL]], 'x1="0" x2="1"')}${lin('he21g', [[0, GL], [.5, G], [1, GD]])}${lin('he21c', [[0, '#FFFFFF'], [1, C]])}<path id="he21a" d="M${range2(41, i => -4 + i * 12.6).map(x => P([x, top(x) + wdt(x) * .5 + 34 - (x > 380 ? (x - 380) * -.12 : 0)])).join(' L')}"/><path id="he21d" d="M120,512 C200,520 330,514 440,474"/></defs>` + box(-106, -100, 696, 664) + sil(all, K)
        + p(TAIL, C, 9, K) + ln('M120,478 C200,488 330,482 432,452', CD, 5) + onPath('he21d', 34, G, FN, 'HERMOSILLO', 262)
        + p(FOLD, 'url(#he21p)', 9, K) + ln('M536,352 C552,380 544,410 516,430', OL, 6)
        + p(TURN, C, 9, K) + ln('M160,112 C60,140 -30,220 -52,308 C-58,350 -46,390 -24,410', CD, 9)
        + p(BALL, 'url(#he21b)', 9, K) + clip('he21e', BALL, pores(70, i => { const q = 142 * Math.sqrt((i + .5) / 70); return at(X, Y, q, i * 137.5); }) + ln(`M${P(at(X, Y, 122, 196))} A122,122 0 0 1 ${P(at(X, Y, 122, 262))}`, OH, 15) + p(BARE, C, 9, K) + clip('he21f', BARE, seg) + p(BARE, 'none', 9, K))
        + p(BALL, 'none', 9, K) + p('M300,22 L306,-10 L328,-12 L330,24 Z', '#6E8F3A', 7, K)
        + p(LEAF2, 'url(#he21g)', 8, K) + ln('M304,26 C282,-6 252,-34 224,-46', GH, 4) + p(LEAF, 'url(#he21g)', 8, K) + ln('M330,24 C360,-10 398,-44 438,-62 M362,-8 l2,-24 M386,-28 l4,-24 M366,-10 l28,2 M390,-32 l26,0', GH, 4)
        + p(MAIN, 'url(#he21p)', 9, K) + clip('he21m', MAIN, pores(64, i => [-2 + (i * 83) % 530, top((i * 83) % 530) + 6 + (i * 37) % 104]) + ln('M' + xs.map(x => P([x, top(x) + 9])).join(' L'), OH, 6))
        + nm(K, halo(K, 22), 0, 5) + nm(K, halo(K, 16)) + nm('url(#he21c)'); } };

  // ---------- Zurich: the gold coin ----------
  out['zurich_gnomes_2021.png'] = { colors: ['#FFD700', '#111111'],
    about: "Swiss gold, with the owner's face on it. The most famous Swiss gold coin is the Vreneli, the 20-franc piece struck from 1897 to 1949, with a woman in plaits and a garland of edelweiss in front of the Alps. Fritz Landry, who designed it, was told that his first version looked too young and romantic. Nobody could say that of the gnome. He has the edelweiss on his cap and his beard in a plait, and the cap does not fit on the coin.",
    svg: () => { const Y = '#FFD700', YL = '#FFF2A0', YM = '#EDB90F', YD = '#C08A00', YX = '#7A5200', K = '#111111', KL = '#3A3833', R = '#D21F2B', RL = '#F4636A', RD = '#8C0E1A', W = '#FFFFFF', FN = 'Perpetua Titling MT" font-weight="700';
      const C = [250, 262], circ = r => `M${C[0] - r},${C[1]} a${r},${r} 0 1 1 ${2 * r},0 a${r},${r} 0 1 1 ${-2 * r},0 Z`;
      const CAP = 'M118,206 C124,128 168,34 262,-8 C330,-36 418,-14 468,52 C486,78 484,112 462,126 C452,100 430,84 402,86 C382,90 372,112 376,158 L386,200 C300,166 200,172 118,206 Z';
      const BRIM = 'M104,196 C190,158 306,152 398,188 C410,202 408,228 394,238 C306,202 200,206 116,244 C102,234 98,212 104,196 Z';
      const FACE = 'M132,226 C200,196 300,194 372,222 L372,320 L150,320 C138,308 134,296 136,284 Z';
      const NOSE = 'M146,232 C118,228 88,248 88,274 C88,300 118,310 146,298 C160,290 164,244 146,232 Z';
      const HAIR = 'M306,214 C346,214 392,226 396,262 C398,292 384,312 366,324 L306,300 Z';
      const BEARD = 'M150,300 C142,338 156,384 196,408 C232,428 276,420 300,398 C344,384 376,356 384,316 C390,288 376,262 344,250 C330,280 300,296 262,300 Z';
      const MST = 'M132,300 C152,284 186,284 208,300 C232,316 262,318 290,300 C286,336 246,356 208,346 C186,340 170,330 158,324 C142,334 122,332 112,318 C120,316 128,310 132,300 Z';
      const EAR = 'M300,236 C322,222 346,236 342,262 C338,284 316,292 304,280 C312,266 310,250 300,236 Z';
      // the beard goes back in a plait, as the lady's hair does on the old coin
      const PL = [[316, 372], [346, 356], [370, 330], [384, 298], [388, 264]].map(([x, y], i) => [x, y, 34 - i * 2.5]);
      const reeds = range(120, i => ln(`M${P(at(...C, 238, i * 3))} L${P(at(...C, 224, i * 3))}`, YX, 3.4));
      const edel = (x, y, r, t) => g(`translate(${x} ${y}) rotate(${t})`, range(8, i => g(`rotate(${i * 45})`, p(`M-5,0 C-9,${-r * .6} -4,${-r} 0,${-r} C4,${-r} 9,${-r * .6} 5,0 Z`, W, 3.4, K))), [0, 1, 2, 3, 4].map(i => dot(...at(0, 0, 5, i * 72), 3.6, Y, 1.6, K)).join(''));
      const all = (c, w) => p(circ(242), c, w, c) + p(CAP, c, w, c);
      return `<defs>${lin('zu21g', [[0, YL], [.35, Y], [.7, YM], [1, YD]], 'x1="0" y1="0" x2="1" y2="1"')}${lin('zu21f', [[0, YM], [.5, Y], [1, YL]], 'x1="0" y1="0" x2="1" y2="1"')}${lin('zu21r', [[0, RL], [.35, R], [1, RD]], 'x1=".1" y1="0" x2=".8" y2="1"')}${lin('zu21b', [[0, '#FFFFFF'], [.45, YL], [1, YM]], 'x1="0" y1="0" x2=".5" y2="1"')}<path id="zu21a" d="M${P(at(...C, 214, 160))} A214,214 0 0 0 ${P(at(...C, 214, 20))}"/></defs>` + box(-18, -44, 536, 574) + sil(all, K)
        + p(circ(242), 'url(#zu21g)', 9, K) + reeds + p(circ(222), K, 0) + p(circ(222), 'none', 5, YL) + p(circ(168), 'url(#zu21f)', 7, Y) + p(circ(168), 'none', 4, YX)
        + onPath('zu21a', 48, Y, FN, 'ZÜRICH', 226) + [152, 28].map(a => p(star5(...at(...C, 195, a), 15), Y)).join('')
        + p(HAIR, 'url(#zu21b)', 8, K) + ln('M330,226 C360,230 380,244 384,264', YD, 5)
        + p(FACE, 'url(#zu21g)', 8, K) + p(EAR, Y, 7, K) + ln('M318,246 C328,246 330,258 322,268', YX, 4)
        + p(BEARD, 'url(#zu21b)', 9, K) + ln('M176,346 C180,372 194,390 214,398 M204,356 C208,380 222,396 244,402 M238,356 C244,376 256,390 274,394 M272,344 C280,360 292,372 306,378', YD, 5.5)
        + PL.map(([x, y, w], i) => g(`translate(${x} ${y}) rotate(${[-22, -38, -54, -70, -82][i]})`, p(`M-20,${-w * .62} C4,${-w * .9} 26,${-w * .3} 22,0 C26,${w * .3} 4,${w * .9} -20,${w * .62} C-8,${w * .2} -8,${-w * .2} -20,${-w * .62} Z`, 'url(#zu21b)', 7, K) + ln(`M-6,${-w * .4} C6,${-w * .4} 12,-8 12,0 M-4,${w * .4} C6,${w * .36} 10,12 12,6`, YD, 4))).join('')
        + p(MST, W, 8, K) + ln('M150,304 C168,298 188,302 202,314 C222,328 248,330 268,322', YD, 5)
        + p(NOSE, 'url(#zu21g)', 8, K) + ln('M104,264 C108,252 120,246 132,248', W, 7) + ln('M112,296 C122,300 132,298 138,292', YD, 5)
        + ln('M196,262 q14,-12 28,0', K, 7) + dot(208, 262, 8, K) + p('M176,244 C196,222 230,220 252,236 C236,240 226,250 212,248 C198,246 186,252 176,244 Z', W, 6, K)
        + p(CAP, 'url(#zu21r)', 10, K) + ln('M152,164 C172,104 212,48 268,22 M306,6 C352,-6 402,10 434,42', RL, 11) + ln('M364,160 C352,112 366,74 396,62 M330,150 C320,120 322,96 334,72', RD, 8) + dot(466, 136, 21, 'url(#zu21g)', 8, K) + ln('M454,142 H478 M466,143 V151', K, 5) + dot(459, 128, 4, W)
        + p(BRIM, 'url(#zu21b)', 9, K) + ln('M118,226 C200,192 300,188 390,220', YD, 5) + edel(150, 208, 25, 8) + edel(212, 190, 28, 20) + edel(282, 186, 28, 0) + edel(346, 198, 25, 14); } };

  // ---------- Auckland: the tuatara curled up like a fern ----------
  out['auckland_tuatara_2021.png'] = { colors: ['#FFC001', '#171775'],
    about: "A tuatara curled up the way a fern frond is before it opens. Māori artists call that spiral the koru, and Te Ara, the encyclopedia of New Zealand, describes it as a symbol of creation: the circle suggests movement without end, and the coil a return to the beginning. The animal suits the shape, since it is in no hurry. Henry, a tuatara at the museum in Invercargill, became a father for the first time in January 2009, when he was thought to be about 111.",
    svg: () => { const N = '#171775', NL = '#3D3DB8', NH = '#A9ABF0', ND = '#0A0A42', K = '#07072E', Y = '#FFC001', YL = '#FFE588', YD = '#D08A00', G = '#7BA13E', GL = '#A9CB63', GH = '#DCEFA6', GD = '#4F7226', GX = '#2D4714', C = '#FFF9E6', FN = 'Eras ITC" font-weight="900';
      const CX = 238, CY = 212, rr = a => a < 0 ? 24 + (a + 450) / 450 * 80 : 104 + 72 * Math.min(1, a / 270) , A = range2(27, i => -450 + i * 29);
      const pts = A.map(a => at(CX, CY, rr(a), a)).filter((_, i) => A[i] <= 312).concat([[398, 128], [438, 152]]);
      const T = tube(pts, [10, 16, 20, 25, 30, 36, 42, 50, 62, 78, 94, 100, 88, 78]);
      const HEAD = 'M378,104 C404,82 452,84 484,108 C512,122 540,150 552,182 C556,202 542,212 522,212 C496,226 458,234 424,226 C396,222 378,206 370,186 Z';
      const spk = range(34, i => { const t = .16 + i * .0245, s = 10 + 30 * Math.min(1, t / .8), q = T.at(t - .010, -.93), z = T.at(t + .011, -.93), m = T.at(t + .001, -1); const c = T.at(t + .001, 0), l = Math.hypot(m[0] - c[0], m[1] - c[1]), u = [(m[0] - c[0]) / l, (m[1] - c[1]) / l]; return p(`M${P(q)} L${P([m[0] + u[0] * s, m[1] + u[1] * s])} L${P(z)} Z`, i % 2 ? Y : YL, 6, K); });
      const foot = (x, y, r, m = 1) => g(`translate(${x} ${y}) rotate(${r}) scale(${m} 1)`, range(5, i => g(`rotate(${-56 + i * 28})`, p('M-7,0 L-6,-30 Q0,-46 6,-30 L7,0 Z', G, 6, K) + p('M-4,-34 L0,-52 L4,-34 Z', Y, 3.5, K))), dot(0, 4, 17, G, 6, K), dot(0, 6, 14, G));
      const L1 = tube([[372, 190], [402, 236], [392, 282]], [54, 40, 28]), L2 = tube([[88, 262], [38, 272], [22, 316]], [66, 46, 28]);
      const DISC = `M${CX - 150},${CY} a150,150 0 1 1 300,0 a150,150 0 1 1 -300,0 Z`;
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('au21a', 112, f, FN, 'TUATARA', 500, e)}</g>`, ct = (f, e = '') => onPath('au21b', 42, f, FN, 'AUCKLAND', 250, e);
      const all = (c, w) => p(DISC, c, w, c) + p(T.d, c, w, c) + p(HEAD, c, w, c) + p(L1.d, c, w, c) + p(L2.d, c, w, c) + foot(390, 290, 170).replace(/fill="[^"]*"/g, `fill="${c}"`).replace(/stroke="[^"]*" stroke-width="[^"]*"/g, `stroke="${c}" stroke-width="${w}"`) + foot(20, 322, 200).replace(/fill="[^"]*"/g, `fill="${c}"`).replace(/stroke="[^"]*" stroke-width="[^"]*"/g, `stroke="${c}" stroke-width="${w}"`) + spk.replace(/fill="[^"]*"/g, `fill="${c}"`).replace(/stroke="[^"]*" stroke-width="[^"]*"/g, `stroke="${c}" stroke-width="${w}"`) + nm(c, halo(c, w + 18)) + ct(c, halo(c, w + 12));
      const scales = range(120, i => { const t = .2 + (i * .618 % 1) * .72, o = -.62 + (i * .377 % 1) * 1.0, q = T.at(t, o); return dot(...q, 3 + t * 3.4, i % 3 ? GD : GH); });
      return `<defs>${lin('au21g', [[0, GL], [.45, G], [1, GD]], 'gradientUnits="userSpaceOnUse" x1="120" y1="20" x2="330" y2="400"')}${lin('au21h', [[0, GL], [.55, G], [1, GD]])}<radialGradient id="au21n" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="${NL}"/><stop offset=".7" stop-color="${N}"/><stop offset="1" stop-color="${ND}"/></radialGradient>${lin('au21y', [[0, YL], [.35, Y], [1, YD]])}<path id="au21a" d="M-14,392 Q250,520 514,392"/><path id="au21b" d="M96,506 Q250,556 404,506"/></defs>` + box(-44, -56, 644, 640) + sil(all, K)
        + p(DISC, 'url(#au21n)', 0) + spk + p(L2.d, 'url(#au21h)', 9, K) + foot(20, 322, 200)
        + p(T.d, 'url(#au21g)', 9, K) + ln(T.side(.62, .3, .95), GH, 8) + ln(T.side(-.7, .34, .93), GX, 4, ' stroke-dasharray="3 13"') + scales
        + p(L1.d, 'url(#au21h)', 9, K) + ln(L1.side(.4, .2, .8), GH, 5) + foot(390, 290, 170)
        + p(HEAD, 'url(#au21g)', 9, K) + p('M352,96 L420,96 L404,214 L372,232 L330,170 Z', 'url(#au21g)') + clip('au21c', HEAD, p('M380,214 C430,204 500,200 556,188 V240 H380 Z', C) + ln('M396,106 C426,92 460,98 484,116', GH, 8) + range(12, i => dot(390 + (i * 29) % 74, 128 + (i * 17) % 62, 4.4, i % 2 ? GD : GH))) + ln('M552,186 C510,200 464,202 430,192', K, 8) + ln('M378,104 C404,82 452,84 484,108 C512,122 540,150 552,182 C556,202 542,212 522,212 C496,226 458,234 424,226', K, 9) + ln('M532,160 l5,6', K, 7)
        + dot(478, 146, 22, K) + dot(478, 146, 16, 'url(#au21y)') + p('M478,132 Q486,146 478,160 Q470,146 478,132 Z', K) + dot(472, 139, 4, C) + ln('M452,128 C466,114 488,116 504,132', K, 9)
        + nm(K, halo(K, 26), 6) + nm(K, halo(K, 20)) + nm('url(#au21y)') + ct(K, halo(K, 14)) + ct(C); } };

  // ---------- Sydney: a W of red bracts ----------
  out['sydney_waratahs_2021.png'] = { colors: ['#B3122F', '#0F4F46'],
    about: "W for waratah. What look like the petals of a waratah are bracts, a ring of red leaves around a dome that can hold as many as 250 small flowers, and four of them make the letter. The green leaf underneath has the coarse teeth of the real one. The plant's scientific name, Telopea, comes from the Greek for seen from afar, which is a fair thing to ask of a cap badge too.",
    svg: () => { const R = '#B3122F', RL = '#DE3B50', RH = '#FF9A9C', RD = '#760A1E', RX = '#48040F', G = '#0F4F46', GL = '#2F8A74', GH = '#9AD8BE', GD = '#07302B', K = '#14060A', C = '#FFF6E8', FN = 'Britannic';
      // a bract: broad in the middle, drawn to a point that curls
      const br = (pts, w) => { const t = tube(pts, w); return { d: t.d, s: (c = 'url(#sy21r)') => p(t.d, c, 9, K) + ln(t.side(-.52, .1, .8), RL, 8) + ln(t.side(0, .04, .93), RX, 5) + range(7, i => ln(t.rib(.14 + i * .11, .08, .72, .05) + ' ' + t.rib(.14 + i * .11, -.08, -.72, .05), RD, 3.6)) + ln(t.side(-.74, .22, .6), RH, 5) }; };
      const mir = f => f + g('translate(500 0) scale(-1 1)', f);
      const OUT = br([[158, 420], [112, 312], [70, 200], [32, 110], [-30, 66]], [30, 84, 96, 70, 5]);
      const INN = br([[146, 424], [178, 344], [210, 262], [250, 176]], [30, 80, 84, 40]);
      const B1 = br([[150, 390], [60, 320], [-4, 260], [-62, 246]], [40, 74, 56, 4]), B2 = br([[170, 330], [138, 210], [120, 120], [78, 36]], [50, 80, 64, 4]), B3 = br([[236, 330], [206, 200], [196, 110], [178, 26]], [40, 70, 54, 4]);
      const back = b => p(b.d, RX, 9, K) + ln(b.d, RD, 3);
      const DOME = 'M154,196 C146,110 188,14 250,-18 C312,14 354,110 346,196 C330,246 170,246 154,196 Z';
      const fl = range(8, j => { const y = 206 - j * 27, w = 96 * Math.sqrt(Math.max(0, 1 - ((j * 27) / 226) ** 2.1)), n = Math.max(1, Math.round(w / 16)); return range(n, i => { const x = 250 + (n > 1 ? (i / (n - 1) - .5) * 2 * (w - 6) : 0) , s = x < 250 ? -1 : 1, k = Math.abs(x - 250) / 100; return g(`translate(${n1(x)} ${n1(y + k * -10)}) rotate(${n1((x - 250) * .32)}) scale(${s} 1)`, p('M-11,16 C-17,-4 -9,-24 5,-26 C17,-26 19,-12 9,-9 C5,-5 9,6 9,16 Z', (i + j) % 2 ? R : RL, 5, K) + ln('M-5,8 C-8,-6 -3,-16 5,-18', RH, 4)); }); });
      const LEAF = (() => { const t = [], N = 11; for (let i = 0; i <= N; i++) { const u = i / N, x = -8 + 516 * u, h = 62 * Math.pow(Math.sin(Math.PI * (.06 + .88 * u)), .6); t.push([x, 468 - h * .9, h]); } const up = t.map(([x, y], i) => i && i < N ? `L${P([x - 12, y - 10])} L${P([x, y + 3])}` : `L${P([x, 468])}`).join(' '), dn = t.slice().reverse().map(([x, y, h], i) => i && i < N ? `L${P([x + 0, 468 + h * .9 - 3])} L${P([x - 12, 468 + h * .9 + 10])}` : `L${P([x, 468])}`).join(' '); return 'M-40,470 ' + up + ' L536,462 ' + dn + ' Z'; })();
      const all = (c, w) => mir(p(OUT.d, c, w, c) + p(INN.d, c, w, c) + p(B1.d, c, w, c) + p(B2.d, c, w, c) + p(B3.d, c, w, c)) + p(DOME, c, w, c) + p(LEAF, c, w, c);
      const nm = (f, e = '', dy = 0) => text(250, 494 + dy, 78, f, FN, 'SYDNEY', fit(330) + e);
      return `<defs>${lin('sy21r', [[0, RL], [.4, R], [1, RD]])}${lin('sy21d', [[0, R], [.5, RD], [1, RX]])}${lin('sy21g', [[0, GL], [.45, G], [1, GD]])}</defs>` + box(-92, -46, 684, 600) + sil(all, K)
        + mir(back(B2) + back(B1)) + p(DOME, RX, 9, K) + fl + [[K, 36], [C, 22]].map(([c, w]) => mir(p(OUT.d, c, w, c) + p(INN.d, c, w, c))).join('') + mir(OUT.s()) + mir(INN.s())
        + p(LEAF, 'url(#sy21g)', 9, K) + ln('M-20,470 H516', GL, 5) + range(9, i => ln(`M${40 + i * 52},470 l22,-34 M${40 + i * 52},470 l22,34`, GL, 4)) + nm(GD, halo(GD, 20), 3) + nm(C); } };

  // ---------- Karachi, All-Star Game 2021: the camel of Clifton beach ----------
  out['allstar_2021.png'] = { colors: ['#C8202F', '#C98F4E', '#1C8C86', '#F5B72E'],
    about: "The camels of Clifton beach dress better than the people who ride them, in tassels, beads and mirrors. The camel of the 2021 All-Star Game has sat down so that everyone can read it. It wears a cloth pieced and stitched in the manner of a ralli, the patchwork quilt that women make in the villages of Sindh, with the city's name at the top in Urdu, کراچی. There is no star on it. It thinks it is the star.",
    svg: () => { const T = '#C98F4E', TL = '#E8BC80', TH = '#FBE2B8', TD = '#96612B', TX = '#5E3813', R = '#C8202F', RL = '#EA5058', RD = '#8A0F1E', V = '#1C8C86', VL = '#5CC4BB', Y = '#F5B72E', YL = '#FFE08A', W = '#FFF9EC', K = '#23100A', M = '#D9338A', FN = 'Showcard Gothic';
      const BODY = 'M160,250 C200,190 250,130 330,96 C400,110 470,170 510,250 C540,300 548,360 530,404 C470,424 240,428 168,410 C130,380 130,300 160,250 Z';
      const NECK = 'M20,96 C44,84 74,90 88,112 C102,142 92,186 98,226 C106,262 138,270 176,246 L226,300 C230,366 212,410 176,418 C120,420 62,384 36,314 C20,266 26,214 16,170 Z';
      const HEAD = 'M88,58 C70,36 34,34 8,52 C-24,60 -62,78 -84,96 C-100,106 -102,126 -92,138 C-84,150 -66,152 -50,148 C-30,160 2,166 30,160 C70,152 98,120 88,58 Z';
      const EAR = 'M62,52 C62,26 78,10 100,8 C102,32 94,54 78,66 Z';
      const F1 = 'M96,372 C90,398 72,424 62,446 C70,466 110,468 150,464 H290 C308,460 308,436 290,428 L196,412 Z', F2 = 'M388,352 C450,330 520,344 544,388 C556,420 544,452 520,462 H352 C330,458 330,434 350,428 L420,420 Z';
      const TAILC = tube([[528, 290], [562, 330], [562, 392]], [16, 12, 9]);
      const CL = 'M330,72 C258,98 196,170 162,262 L150,372 C250,396 420,396 520,372 L504,262 C470,170 404,96 330,72 Z';
      const LINE = u => `M${150 + (1 - u) * 12},${372 - u * 110} C${252},${396 - u * 108} ${420},${396 - u * 108} ${520 - (1 - u) * 0 - u * 16},${372 - u * 110}`;
      const tas = (x, y, c, s = 1) => g(`translate(${x} ${y}) scale(${s})`, p('M-8,6 L-12,38 H12 L8,6 Z', c, 5, K) + ln('M-3,16 L-5,34 M4,16 L5,34', W, 2.4) + dot(0, 2, 9, Y, 5, K));
      const qy = x => 372 + 18 * (1 - ((x - 335) / 185) ** 2), cols = [Y, V, M, W];
      const hem = range(13, i => { const x = 162 + i * 28.8; return tas(x, qy(x) + 6, cols[i % 4], .95); });
      // the patchwork border: triangles pieced along the hem
      const patch = range(18, i => { const x = 152 + i * 20.5, a = qy(x), b = qy(x + 20.5); return p(`M${n1(x)},${n1(a)} L${n1(x + 10)},${n1(a - 30)} L${n1(x + 20.5)},${n1(b)} Z`, [Y, V, W][i % 3], 4, K); });
      const all = (c, w) => [BODY, NECK, HEAD, EAR, F1, F2, TAILC.d, CL].map(d => p(d, c, w, c)).join('') + dot(562, 404, 14, c, w, c) + range(13, i => { const x = 162 + i * 28.8; return ln(`M${x},${qy(x)} v44`, c, 22 + w); }) + dot(84, 22, 14, c, w, c);
      const nm = (y, s, t, w, f, e = '') => text(334, y, s, f, FN, t, fit(w) + e), lit = (y, s, t, w, f) => nm(y + 4, s, t, w, K, halo(K, 15)) + nm(y, s, t, w, K, halo(K, 12)) + nm(y, s, t, w, f);
      const bead = (d, c, w = 15) => ln(d, K, w + 9) + ln(d, c, w) + ln(d, W, w * .42, ' stroke-dasharray="1 13"');
      return `<defs>${lin('ka21t', [[0, TL], [.45, T], [1, TD]])}${lin('ka21n', [[0, TL], [.5, T], [1, TD]], 'x1="0" x2="1"')}${lin('ka21c', [[0, RL], [.35, R], [1, RD]])}${lin('ka21y', [[0, YL], [1, Y]])}</defs>` + box(-128, -18, 736, 510) + sil(all, K)
        + p(TAILC.d, T, 8, K) + p('M552,388 h20 l6,34 l-16,12 l-16,-12 Z', TX, 7, K)
        + p(BODY, 'url(#ka21t)', 9, K) + p(F2, 'url(#ka21t)', 9, K) + ln('M366,444 H512', TH, 5) + p('M352,428 C334,434 334,458 352,462 L384,462 L380,430 Z', TX, 6, K)
        + p(NECK, 'url(#ka21n)', 9, K) + clip('ka21k', NECK, ln('M34,190 C38,240 34,300 74,352 C96,380 130,396 160,398', TH, 11) + ln('M84,120 C84,160 78,210 92,244', TD, 7))
        + p(F1, 'url(#ka21t)', 9, K) + ln('M92,448 H268', TH, 5) + p('M288,428 C308,434 308,460 288,464 L256,464 L260,428 Z', TX, 6, K)
        + clip('ka21l', NECK, bead('M8,196 C40,220 70,214 104,190', R) + bead('M14,248 C48,280 82,270 112,238', V, 19) + bead('M20,304 C62,342 112,326 150,262', Y, 21)) + [[22, 326, R], [52, 344, M], [84, 344, V], [114, 330, W]].map(([x, y, c]) => tas(x, y, c, .95)).join('') + p(NECK, 'none', 9, K)
        + p(CL, 'url(#ka21c)', 10, K) + clip('ka21p', CL, patch + ln(LINE(.42), K, 12) + ln(LINE(.42), Y, 5) + ln(LINE(.42), K, 17, ' stroke-dasharray="0.1 27"') + ln(LINE(.42), W, 10, ' stroke-dasharray="0.1 27"') + ln('M330,88 C270,112 214,180 182,262 L172,338', Y, 6, ' stroke-dasharray="12 9"') + ln('M330,88 C396,112 452,180 484,262 L498,338', Y, 6, ' stroke-dasharray="12 9"')) + p(CL, 'none', 10, K) + hem
        + `<text x="332" y="172" font-family="DejaVu Sans" font-weight="700" font-size="50" fill="${W}" text-anchor="middle" direction="rtl"${halo(K, 9)}>کراچی</text>`
        + lit(250, 74, 'ALL-STAR', 258, 'url(#ka21y)') + lit(312, 54, 'GAME 2021', 262, W)
        + p(EAR, T, 8, K) + p(HEAD, 'url(#ka21t)', 9, K) + clip('ka21h', HEAD, p('M-104,120 C-84,106 -60,104 -42,118 C-34,132 -44,150 -56,156 H-104 Z', TH) + ln('M-60,86 C-30,68 2,56 34,56', TH, 9))
        + ln('M-90,134 C-66,136 -46,136 -26,124', K, 7) + ln('M-82,108 q8,-8 16,-2', K, 7) + p(HEAD, 'none', 9, K)
        + p('M12,86 C24,72 44,72 54,88 C44,98 24,100 12,86 Z', W, 6, K) + dot(32, 87, 9, K) + ln('M6,82 C20,62 48,62 60,84', K, 9) + ln('M14,68 l-6,-9 M28,62 l-3,-11 M44,64 l3,-11', K, 5)
        + bead('M-34,72 C-24,96 -22,126 -28,154', R, 14) + bead('M-26,112 C10,124 48,122 88,96', V, 14) + bead('M44,46 C60,80 62,118 50,152', R, 14) + dot(58, 116, 13, Y, 6, K) + tas(58, 140, M, .9) + tas(-28, 160, Y, .8) + dot(84, 18, 15, M, 7, K) + dot(80, 13, 5, W); } };

  return out;
};
