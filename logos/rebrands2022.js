// 2022: first marks for Quebec City and Yangon, new marks for St. Louis, Dallas and Calgary.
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

  // ---------- Quebec City: the bugle horn bent into a Q ----------
  out['quebec_city_voltigeurs.png'] = { colors: ['#56616B', '#B3202E', '#14181D'],
    about: "A bugle horn bent into a Q. Light infantry fought spread out in the woods, where a drum was no way to pass an order, so they used the horn and made it their emblem. Canada's own were the Voltigeurs, raised in 1812 under Charles de Salaberry and dressed in grey with black collars and cuffs. The grey is theirs, the red is the club's, and the horn is no regiment's badge. Voltigeur is French for vaulter. Napoleon's were meant to get to battle by jumping up behind the cavalry, on the same horse. That never worked, but the name was too good to give back.",
    svg: () => { const G = '#56616B', GL = '#8A97A2', GH = '#D3DBE1', GD = '#363F47', K = '#14181D', R = '#B3202E', RL = '#DE4A55', RD = '#74101B', W = '#FFFFFF', C = '#F3F5F7', FN = 'Bodoni MT Black';
      const T = tube([[338, 330], [396, 262], [408, 178], [356, 82], [250, 42], [140, 84], [92, 198], [134, 316], [232, 366], [336, 380], [420, 424]], [17, 24, 31, 38, 45, 52, 59, 66, 74, 84, 106]);
      const BELL = 'M404,358 C436,378 470,378 506,350 C524,392 498,470 420,524 C424,488 408,462 374,456 Z';
      const RIM = 'M506,344 C546,372 480,512 414,530 C388,520 462,350 506,344 Z', HOLE = 'M502,360 C520,382 462,496 422,512 C412,502 474,368 502,360 Z';
      const TIP = 'M352,302 L374,320 L346,350 C336,360 314,344 322,332 Z';
      const DISC = 'M100,204 a150,150 0 1 1 300,0 a150,150 0 1 1 -300,0 Z';
      const cord = [.3, .36, .42, .74, .8].map(t => { const a = T.at(t, 1.04), b = T.at(t + .035, -1.04); const d = `M${P(a)} L${P(b)}`; return ln(d, K, 25) + ln(d, R, 14) + ln(d, RL, 4, ' stroke-dasharray="5 7"'); }).join('');
      const band = t => { const d = T.rib(t, 1, -1, .012); return ln(d, K, 21) + ln(d, GH, 11); };
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('qc22a', 92, f, FN, 'VOLTIGEURS', 510, e)}</g>`;
      const all = (c, w) => p(DISC, c, w, c) + p(T.d, c, w, c) + p(BELL, c, w, c) + p(RIM, c, w, c) + nm(c, halo(c, w * 1.02));
      return `<defs>${lin('qc22g', [[0, GH], [.28, GL], [.62, G], [1, GD]])}${lin('qc22r', [[0, RL], [.45, R], [1, RD]])}${lin('qc22w', [[0, W], [.55, C], [1, '#C3CCD3']])}<path id="qc22a" d="M-16,258 Q250,206 516,258"/><path id="qc22b" d="M160,142 Q250,92 340,142"/></defs>` + box(-34, -14, 582, 576) + sil(all, K)
        + p(DISC, RD, 9, K) + clip('qc22d', DISC, range(24, i => p(`M250,204 L${P(at(250, 204, 170, i * 15))} L${P(at(250, 204, 170, i * 15 + 7.5))} Z`, R)))
        + p(T.d, 'url(#qc22g)', 9, K) + clip('qc22t', T.d, ln(T.side(-.7), GD, 13) + ln(T.side(.45, .04), GH, 6) + ln(T.side(.45, .04), W, 2.5))
        + cord + band(.1) + band(.17) + band(.9) + p(T.d, 'none', 9, K)
        + p(BELL, 'url(#qc22g)', 9, K) + ln('M420,384 C444,396 470,394 490,380', GH, 7) + ln('M398,448 C416,454 430,470 434,492', GD, 8)
        + p(RIM, GH, 9, K) + p(HOLE, RD, 6, K) + ln('M498,382 C500,410 474,464 440,490', R, 8)
        + p(TIP, GH, 8, K)
        + onPath('qc22b', 50, W, 'Bodoni MT Black', 'QUÉBEC', 190, halo(K, 13)) + text(250, 322, 46, W, 'Bodoni MT Black', '2022', fit(104) + halo(K, 12))
        + nm(K, halo(K, 24), 7) + nm(K, halo(K, 20)) + nm('url(#qc22w)'); } };

  // ---------- Yangon: the pagoda ----------
  out['yangon_pagodas.png'] = { colors: ['#7A1F34', '#E3AE2B', '#22201E'],
    about: "A Burmese pagoda is solid. There is no room in it and no door, only brick in the shape of a bell, and people walk around it. Every part has its name. Over the bell come a band like a turban, a monk's alms bowl turned upside down, rings that grow smaller, lotus petals pointing down and then up, and the long swelling called the banana bud. The top is the hti, the umbrella, with a jewel at its tip. The club's pagoda is none in particular, and stands before the flame-edged gable of a Burmese shrine. The city's name, ရန်ကုန်, is in Burmese underneath.",
    svg: () => { const Y = '#E3AE2B', YL = '#F8D568', YH = '#FFF2BE', YD = '#B07A12', YX = '#70460A', R = '#7A1F34', RL = '#A8384F', RD = '#4C0F1F', K = '#22201E', W = '#FFFAEC', FN = 'Eras ITC" font-weight="900';
      const lath = (q, id = 'yg22y') => p(turned(q), `url(#${id})`, 7, K);
      const bellQ = [[70, 176], [76, 190], [80, 214], [86, 244], [98, 276], [116, 300], [140, 316], [146, 326]];
      const BELL = turned(bellQ);
      const petals = (y, n, w, h, dir) => range(n, i => { const x = 250 + (i - (n - 1) / 2) * w; return p(`M${n1(x - w / 2)},${y} C${n1(x - w / 2)},${y + dir * h * .6} ${n1(x - 2)},${y + dir * h * .8} ${n1(x)},${y + dir * h} C${n1(x + 2)},${y + dir * h * .8} ${n1(x + w / 2)},${y + dir * h * .6} ${n1(x + w / 2)},${y} Z`, YL, 4, K); });
      const ring = (y, w, h) => `<rect x="${250 - w}" y="${y}" width="${2 * w}" height="${h}" rx="${h / 2}" fill="url(#yg22y)" stroke="${K}" stroke-width="6"/>` + ln(`M${250 - w * .62},${y + h * .4} H${250 - w * .15}`, YH, 3.5);
      const step = (y, w, h) => p(`M${250 - w + 8},${y} H${250 + w - 8} L${250 + w},${y + 10} V${y + h} H${250 - w} V${y + 10} Z`, 'url(#yg22t)', 7, K) + ln(`M${250 - w + 12},${y + 8} H${250 + w - 12}`, YH, 4) + range(Math.floor(w / 13), i => ln(`M${n1(250 - w + 16 + i * (2 * w - 32) / (Math.floor(w / 13) - 1))},${y + 17} v${h - 23}`, YX, 5));
      // the gable: an ogee with flames along its edge
      const EDGE = curve([[250, 6], [214, 66], [164, 116], [112, 176], [84, 250], [62, 330], [18, 400]], 10), N = EDGE.length - 1;
      const GAB = poly(EDGE.concat(EDGE.slice().reverse().map(([x, y]) => [500 - x, y])));
      const flame = range2(8, i => { const j = 7 + Math.round(i * (N - 11) / 7), [x, y] = EDGE[j]; return [x, y, .92 + i * .05]; });
      const FD = 'M22,20 C-4,22 -30,8 -30,-16 C-30,-32 -20,-44 -26,-60 C-6,-50 4,-34 0,-18 C10,-22 14,-32 12,-42 C28,-24 32,0 22,20 Z';
      const flames = f => both(flame.map(([x, y, s]) => g(`translate(${n1(x)} ${n1(y)}) scale(${s.toFixed(2)})`, f)).join(''));
      const WALL = 'M-22,410 H522 L536,430 V520 H-36 V430 Z', PLQ = 'M104,520 H396 L380,606 H120 Z';
      const hti = p('M250,-128 L258,-112 L250,-98 L242,-112 Z', W, 5, K) + ln('M250,-98 V-84', K, 9) + ln('M250,-97 V-84', YL, 4) + [[-84, 9], [-70, 15], [-54, 21], [-37, 27]].map(([y, w]) => p(`M${250 - w * .6},${y} H${250 + w * .6} L${250 + w},${y + 13} H${250 - w} Z`, 'url(#yg22y)', 5, K)).join('') + ln('M228,-20 v7 M242,-20 v8 M258,-20 v8 M272,-20 v7', Y, 4);
      const BUD = turned([[17, -22], [24, -6], [28, 14], [27, 34], [20, 52]]);
      const all = (c, w) => p(GAB, c, w, c) + flames(p(FD, c, w, c)) + p(WALL, c, w, c) + p(PLQ, c, w, c) + p(turned([[8, -122], [28, -24], [28, 14], [30, 60]]), c, w, c);
      const nm = (f, e = '', dy = 0) => text(250, 494 + dy, 82, f, FN, 'PAGODAS', fit(474) + e);
      return `<defs>${lin('yg22y', [[0, YD], [.22, Y], [.38, YH], [.55, Y], [1, YX]], 'x1="0" x2="1"')}${lin('yg22t', [[0, YD], [.25, YL], [.6, Y], [1, YD]], 'x1="0" x2="1"')}${lin('yg22r', [[0, RL], [.4, R], [1, RD]])}${lin('yg22n', [[0, YH], [.45, YL], [1, Y]])}</defs>` + box(-60, -150, 620, 780) + sil(all, K)
        + flames(p(FD, 'url(#yg22n)', 7, K) + ln('M-18,-10 C-14,4 0,10 12,8', YD, 5)) + p(GAB, 'url(#yg22r)', 9, K)
        + clip('yg22g', GAB, range(22, i => p(`M250,190 L${P(at(250, 190, 420, i * 360 / 22))} L${P(at(250, 190, 420, i * 360 / 22 + 8))} Z`, RL, 0, 'none', ' opacity=".55"')) + ln('M' + EDGE.map(P).join(' L'), YL, 22) + M(ln('M' + EDGE.map(P).join(' L'), YL, 22))) + p(GAB, 'none', 9, K)
        + hti + p(BUD, 'url(#yg22y)', 7, K) + petals(66, 5, 13, 18, -1) + ring(64, 38, 11) + petals(75, 5, 15, 16, 1)
        + ring(92, 38, 13) + ring(105, 44, 14) + ring(119, 50, 14) + ring(133, 57, 15) + lath([[58, 148], [70, 156], [74, 168], [72, 178]])
        + p(BELL, 'url(#yg22y)', 8, K) + clip('yg22b', BELL, ln('M150,188 H350', K, 20) + ln('M150,188 H350', YL, 11) + ln('M150,188 H350', R, 7, ' stroke-dasharray="0.1 15"') + ln('M150,244 H350', K, 26) + ln('M150,244 H350', R, 17) + ln('M150,244 H350', YL, 9, ' stroke-dasharray="0.1 17"') + ln('M90,314 H410', K, 14) + ln('M90,314 H410', YL, 6)) + p(BELL, 'none', 8, K)
        + step(326, 164, 28) + step(354, 194, 28) + step(382, 226, 30)
        + p(WALL, 'url(#yg22r)', 9, K) + p('M-14,424 H514 L522,436 V508 H-22 V436 Z', 'none', 5, Y)
        + p(PLQ, 'url(#yg22n)', 9, K) + `<text x="250" y="579" font-family="Myanmar Text" font-weight="700" font-size="46" fill="${RD}" text-anchor="middle">ရန်ကုန်</text>`
        + nm(K, halo(K, 15), 5) + nm(K, halo(K, 11)) + nm('url(#yg22n)'); } };

  // ---------- St. Louis: the lily and the cardinal, a century on ----------
  out['st_louis_cardinals_2022.png'] = { colors: ['#BE0A14', '#001541'],
    about: "The Cardinals wore their last badge for 96 years, so this one was changed with care. It is still the lily of the French kings, for Louis IX, whom the city is named after, with a cardinal's head in the middle petal and the name on a red band across the stem. The bird has come out of its little round window, though, and now fills the whole petal, with its crest up against the point and its beak over the edge. The baseball at the foot is gone.",
    svg: () => { const R = '#BE0A14', RL = '#E9414A', RH = '#FF9A95', RD = '#7C0611', N = '#001541', NL = '#23428A', NH = '#7E9BD8', ND = '#000A24', Y = '#E8B33C', YL = '#FFDF8A', YD = '#B07C14', C = '#FFF6E6', CD = '#E9D7B8', W = '#FFFFFF', FN = 'Bookman Old Style" font-weight="700';
      const PET = 'M250,-34 C330,34 386,112 374,200 C368,240 346,268 322,292 H178 C154,268 132,240 126,200 C114,112 170,34 250,-34 Z';
      const INN = 'M250,2 C316,62 358,126 349,196 C344,230 326,256 306,278 H194 C174,256 156,230 151,196 C142,126 184,62 250,2 Z';
      const SIDE = 'M326,304 C344,262 350,196 394,160 C446,120 520,150 526,218 C530,270 484,306 436,286 C456,272 454,244 430,240 C402,238 388,266 386,304 Z';
      const FOOT = 'M176,360 C174,410 152,440 108,452 C146,478 196,470 220,446 L250,512 L280,446 C304,470 354,478 392,452 C348,440 326,410 324,360 Z';
      const BAND = 'M8,286 H492 L510,304 V368 L492,386 H8 L-10,368 V304 Z';
      const HEAD = 'M330,292 C348,252 346,206 326,168 C334,122 322,68 286,22 C280,50 256,64 236,82 C214,100 198,122 190,150 C184,176 188,204 200,226 C208,248 200,272 188,292 Z';
      const MASK = 'M192,146 C214,136 236,146 242,166 C246,190 238,216 222,236 C212,242 204,234 200,224 C188,204 184,172 192,146 Z';
      const BK = 'M206,150 C176,150 136,166 112,196 C140,198 160,202 176,212 C186,220 198,224 208,222 C224,200 222,168 206,150 Z';
      const all = (c, w) => p(PET, c, w, c) + both(p(SIDE, c, w, c)) + p(FOOT, c, w, c) + p(BAND, c, w, c) + p(BK, c, w, c);
      const side = p(SIDE, 'url(#sl22n)', 9, N) + ln('M350,284 C360,238 370,194 404,174 C446,150 500,172 506,218', NL, 13) + ln('M372,214 C384,184 408,170 434,168 C462,168 484,182 494,202', NH, 5) + dot(450, 208, 13, Y, 6, ND) + dot(446, 204, 4.5, YL);
      const nm = (f, e = '', dy = 0) => text(250, 360 + dy, 70, f, FN, 'CARDINALS', fit(446) + e);
      return `<defs>${lin('sl22n', [[0, NL], [.3, N], [1, ND]])}${lin('sl22r', [[0, RL], [.4, R], [1, RD]])}${lin('sl22b', [[0, YL], [.45, Y], [1, YD]])}${lin('sl22h', [[0, RL], [.4, R], [1, '#A30812']], 'x1="0" x2="1" y1="0" y2="1"')}</defs>` + box(-36, -62, 572, 602) + sil(all, N)
        + both(side) + p(FOOT, 'url(#sl22n)', 9, N) + both(ln('M190,392 C184,424 166,446 140,454', NL, 10))
        + p(PET, 'url(#sl22n)', 9, N) + ln('M250,-14 C176,48 132,116 140,196', NH, 5) + ln('M250,-14 C324,48 368,116 360,196', NL, 8)
        + p(INN, C, 0) + clip('sl22i', INN, p('M250,-10 C330,60 372,130 356,196 C350,240 326,264 306,290 H360 V-10 Z', CD) )
        + clip('sl22p', INN + ' M80,100 H200 V260 H80 Z', p(HEAD, 'url(#sl22h)', 10, ND)
          + p('M326,168 C334,122 322,68 286,22 C292,70 288,112 262,140 C290,138 312,150 326,168 Z', RD) + ln('M282,44 C272,72 246,84 226,110', RH, 7) + ln('M296,82 C292,108 282,126 268,138 M310,108 C308,124 302,138 294,146', R, 7)
          + p('M334,292 C346,254 344,214 330,178 C322,214 300,240 262,250 C282,254 290,256 300,254 C288,268 264,276 236,276 L230,292 Z', RD) + ln('M322,206 C314,228 300,240 284,246 M330,232 C324,250 312,262 298,268', R, 7)
          + p(HEAD, 'none', 10, ND) + p(MASK, ND))
        + p(BK, 'url(#sl22b)', 8, ND) + ln('M120,195 C152,186 184,186 212,190', ND, 6) + ln('M144,180 C160,168 180,162 200,163', YL, 7)
        + dot(238, 146, 15, W, 6, ND) + dot(235, 147, 7.5, ND) + dot(232, 144, 2.6, W) + ln('M214,130 C228,122 246,124 258,136', ND, 8)
        + p(BAND, 'url(#sl22r)', 9, N) + p('M16,298 H484 L498,310 V362 L484,374 H16 L2,362 V310 Z', 'none', 4, C)
        + nm(N, halo(N, 13), 4) + nm(N, halo(N, 10)) + nm(W)
        + text(250, 424, 33, C, FN, 'ST. LOUIS', fit(148)); } };

  // ---------- Dallas: the spur ----------
  out['dallas_rangers_2022.png'] = { colors: ['#005933', '#D8C18D'],
    about: "The lawman's star is back, on the heel this time. The early Texas Rangers had no badge from the state. Those who wanted one bought it from a jeweler or a silversmith, often a star cut out of a silver Mexican coin. The club wore a star like that until 1996, when a bandana took over. Now it is the rowel, the wheel at the end of a spur, turned to face you. J. R. McChesney, the best-known maker of Texas spurs, had his shop from 1890 in Gainesville, up the road from Dallas, and star rowels have turned up on spurs of his. The name runs around the heel band.",
    svg: () => { const G = '#005933', GL = '#1F8A58', GH = '#86CBA4', GD = '#003820', K = '#06170F', S = '#D8C18D', SL = '#EEDDB2', SH = '#FFF7DE', SD = '#A98B50', SX = '#6B5426', A = '#C9D0D2', AL = '#FFFFFF', AD = '#8B969A', AX = '#5E696D', FN = 'Copperplate Gothic" font-weight="900';
      // the heel band, seen from a little above: near side, far side, and the strap that closes it
      const NEAR = 'M92,150 C120,240 470,252 530,144 C552,148 564,166 564,196 V252 C560,290 540,310 508,324 C404,374 196,370 112,300 C92,282 84,256 84,226 Z';
      const FAR = 'M92,168 C96,84 200,44 310,44 C420,44 520,84 536,168 L528,206 C500,136 410,100 310,100 C214,100 128,132 110,200 Z', ST2 = tube([[222, 92], [222, 0], [286, -72], [384, -84], [470, -34], [516, 60], [530, 176]], [58, 60, 66, 70, 68, 62, 58]);
      const SHK = 'M84,184 C40,196 6,232 -4,292 L-20,350 L40,372 C52,318 78,290 128,284 Z';
      const C0 = [2, 376], RR = 164, TI = -10, ST = star5(...C0, RR, .47, TI), PIN = 'M-8,270 C-24,300 -30,340 -24,372 C-20,398 24,398 28,372 C32,344 42,316 58,298 Z';
      const pts = range2(10, i => at(...C0, i % 2 ? RR * .47 : RR, -90 + TI + i * 36));
      const facets = pts.map((q, i) => p('M' + P(C0) + ' L' + P(q) + ' L' + P(pts[(i + 1) % 10]) + ' Z', ['#F4F7F8', AD, '#E3E8EA', AX, A, AX, AL, AD, AL, A][i], 2, AX)).join('');
      const leaf = (x, y, an, k = 1) => g('translate(' + x + ' ' + y + ') rotate(' + an + ') scale(' + k + ')', ln('M-26,8 C-14,-20 12,-20 14,-2 C14,10 -2,12 -2,2', SX, 5) + p('M14,-4 C22,-16 34,-14 38,-6 C32,4 22,6 14,-4 Z', SX));
      const all = (c, w) => p(NEAR, c, w, c) + p(FAR, c, w, c) + p(ST2.d, c, w, c) + dot(530, 180, 30, c, w, c) + p(SHK, c, w, c) + p(ST, c, w, c) + ci(c, halo(c, w));
      const nm = (f, e = '', dy = 0) => '<g transform="translate(0 ' + dy + ')">' + onPath('da22a', 100, f, FN, 'RANGERS', 396, e) + '</g>';
      const ci = (f, e = '') => onPath('da22b', 66, f, FN, 'DALLAS', 300, e);
      return `<defs>${lin('da22g', [[0, GL], [.45, G], [1, GD]])}${lin('da22s', [[0, SH], [.35, SL], [.65, S], [1, SD]])}${lin('da22w', [[0, AL], [.5, SH], [1, S]])}<path id="da22a" d="M104,282 Q318,370 532,274"/><path id="da22b" d="M182,420 Q346,444 520,380"/></defs>` + box(-186, -148, 784, 724) + sil(all, K)
        + p(FAR, 'url(#da22s)', 9, K) + clip('da22f', FAR, ln('M112,150 C140,92 220,60 310,60 C400,60 480,90 516,150', SH, 7)) + p(FAR, 'none', 9, K)
        + p(ST2.d, 'url(#da22g)', 9, K) + ln(ST2.side(.68), S, 4, ' stroke-dasharray="11 8"') + ln(ST2.side(-.68), S, 4, ' stroke-dasharray="11 8"')
        + g('translate(334 -82) rotate(-4)', p('M-34,-46 H34 V46 H-34 Z M-14,-26 V26 H16 V-26 Z', 'url(#da22s)', 8, K, ' fill-rule="evenodd"') + ln('M0,0 H40', K, 17) + ln('M0,0 H40', SL, 8))
        + dot(222, 88, 25, 'url(#da22s)', 8, K) + p(star5(222, 89, 15), G, 3, K)
        + p(SHK, 'url(#da22s)', 9, K) + ln('M80,200 C44,212 22,240 12,286', SH, 7)
        + p('M206,340 L500,320 L500,386 L206,420 Z', K) + p(NEAR, 'url(#da22s)', 9, K) + clip('da22n', NEAR, ln('M92,162 C120,252 470,264 534,156', SH, 8) + ln('M84,276 C120,360 410,392 556,292', SD, 12)) + p(NEAR, 'none', 9, K)
        + p('M104,196 C160,254 420,260 498,206 C520,214 540,226 540,250 C530,284 474,314 402,328 C300,346 180,334 122,290 C102,272 98,226 104,196 Z', 'url(#da22g)', 6, K)
        + dot(530, 180, 27, 'url(#da22s)', 8, K) + p(star5(530, 181, 16), G, 3, K)
        + p(ST, A, 12, K) + facets + p(ST, 'none', 9, K)
        + p('M-14,300 C-30,330 -34,352 -26,376 C-18,402 22,402 30,376 C38,350 40,322 48,306 Z', 'url(#da22s)', 8, K) + ln('M-8,318 C-16,340 -18,354 -14,370', SH, 6) + dot(2, 374, 13, G, 6, K) + ln('M-5,374 H9', SL, 4)
        + nm(K, halo(K, 14), 4) + nm(K, halo(K, 11)) + nm('url(#da22w)')
        + ci(K, halo(K, 12)) + ci(S); } };

  // ---------- Calgary: the bronc, from the front ----------
  out['calgary_broncs_2022.png'] = { colors: ['#A6192E', '#C69C6D'],
    about: "The bronc from the front, which is the wrong side. In saddle bronc riding there are 100 points to be had, and half of them go to the horse. The Calgary Stampede has raised its own since 1961, on a ranch near Hanna, Alberta, that covers more than 20,000 acres and is home to about 500 horses. The program is called Born to Buck. The Broncs' horse of 1977 bucked in profile and the one of 1988 reared in the snow. This one has finished with the rider and is coming for the photographer.",
    svg: () => { const R = '#A6192E', RL = '#D9455A', RH = '#FF9FA6', RD = '#690B1A', T = '#C69C6D', TL = '#E6C598', TH = '#FFEFD2', TD = '#8F683C', B = '#6E3F22', BL = '#98603A', BH = '#C48B5E', BD = '#45240F', BX = '#2C1508', K = '#1A0A07', W = '#FFFFFF', C = '#FFF6E6', A = '#C7CED2', AD = '#88949B', FN = 'Rockwell" font-weight="900';
      const HEAD = 'M250,24 C288,22 316,40 326,74 C334,104 328,136 314,168 C304,196 302,220 312,244 C330,284 312,352 250,356 C188,352 170,284 188,244 C200,222 196,196 186,168 C172,136 166,104 174,74 C184,40 212,22 250,24 Z';
      const EAR = 'M184,64 C160,40 150,4 160,-34 C190,-20 214,8 218,40 Z';
      const NECK = 'M188,60 C140,120 116,220 104,330 L130,420 H370 L396,330 C384,220 360,120 312,60 Z';
      const MANE = 'M214,20 C190,-10 150,-24 104,-20 C124,-10 134,0 140,12 C106,8 78,22 58,48 C82,42 102,46 116,56 C94,72 84,96 86,124 C100,106 118,100 134,104 C118,130 116,160 126,190 C140,160 164,140 190,130 Z';
      const LEG = tube([[150, 278], [122, 250], [84, 206], [34, 150]], [92, 92, 82, 74]);
      const HOOF = 'M34,58 C84,56 106,96 100,140 C96,170 78,192 34,192 C-10,192 -28,170 -32,140 C-38,96 -16,56 34,58 Z';
      const SHOE = 'M-14,176 C-40,130 -24,72 34,70 C92,72 108,130 82,176 L54,168 C72,138 64,102 34,100 C4,102 -4,138 14,168 Z';
      const hoof = p(HOOF, BX, 9, K) + p('M34,106 C58,108 64,140 50,172 C44,182 24,182 18,172 C4,140 10,108 34,106 Z', TD, 0) + p('M34,124 L48,180 H20 Z', T, 5, BX) + p(SHOE, 'url(#ca22a)', 7, K) + [[-9, 120], [-9, 146], [6, 94], [77, 120], [77, 146], [62, 94]].map(([x, y]) => dot(x, y, 4.4, K)).join('') + ln('M-19,112 C-14,92 4,82 28,81', W, 4);
      const leg = p(LEG.d, 'url(#ca22l)', 9, K) + clip('ca22g', LEG.d, ln(LEG.side(.55, .1), BL, 12) + ln(LEG.side(-.7), BD, 14) + p('M-40,150 L34,234 L108,166 L60,60 Z', C) + ln('M30,238 L50,214 L62,220 L68,200 L82,204 L88,186 L102,190 L112,162', B, 9)) + p(LEG.d, 'none', 9, K) + hoof;
      const L = f => g('translate(-26 84) scale(1.22)', f), Rr = f => M(g('translate(-34 40) scale(1.22)', f));
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ca22n', 128, f, FN, 'BRONCS', 520, e)}</g>`;
      const cy = (f, e = '') => onPath('ca22c', 48, f, FN, 'CALGARY', 270, e);
      const all = (c, w) => p(HEAD, c, w, c) + both(p(EAR, c, w, c) + p(MANE, c, w, c)) + p(NECK, c, w, c) + L(p(LEG.d, c, w, c) + p(HOOF, c, w, c)) + Rr(p(LEG.d, c, w, c) + p(HOOF, c, w, c)) + nm(c, halo(c, w * 1.1)) + cy(c, halo(c, w));
      const eye = p('M174,100 C190,92 216,104 224,126 C206,134 182,126 174,100 Z', W, 6, K) + dot(204, 116, 10.5, '#D98A2B', 4, K) + dot(204, 117, 5, K) + dot(201, 112, 2.6, W) + p('M160,78 C186,76 218,92 236,120 L228,130 C208,110 190,102 164,104 Z', BX, 5, K);
      const nos = p('M192,266 C196,240 230,240 236,262 C238,282 222,290 208,286 C198,284 191,276 192,266 Z', BX, 6, K) + ln('M190,250 C200,232 228,230 240,248', BH, 7) + ln('M204,272 C206,262 216,258 224,262', RD, 6);
      return `<defs>${lin('ca22h', [[0, BL], [.5, B], [1, BD]])}${lin('ca22l', [[0, B], [1, BD]])}${lin('ca22m', [[0, TH], [.4, TL], [1, T]])}${lin('ca22a', [[0, W], [.5, A], [1, AD]])}${lin('ca22r', [[0, RL], [.4, R], [1, RD]])}<path id="ca22n" d="M-16,476 Q250,424 516,476"/><path id="ca22c" d="M106,528 Q250,500 394,528"/></defs>` + box(-92, -72, 684, 640) + sil(all, K)
        + p(NECK, 'url(#ca22l)', 9, K) + both(ln('M150,190 C136,240 128,290 124,330', BL, 9))
        + both(p(MANE, 'url(#ca22m)', 9, K) + ln('M196,24 C178,4 156,-6 134,-10 M178,34 C150,24 116,24 88,38 M170,60 C140,58 116,76 104,96 M172,90 C150,100 138,120 132,150', TD, 6))
        + both(p(EAR, 'url(#ca22h)', 9, K) + p('M186,42 C172,26 166,6 168,-14 C184,-2 196,16 200,34 Z', BX))
        + p(HEAD, 'url(#ca22h)', 10, K) + clip('ca22k', HEAD, both(p('M160,60 C172,130 190,180 196,232 L176,250 H150 Z', BD) + ln('M212,140 C216,170 216,196 212,222', BL, 9)) + p('M250,60 C270,84 268,130 264,170 C262,206 272,232 284,252 C292,290 270,300 250,300 C230,300 208,290 216,252 C228,232 238,206 236,170 C232,130 230,84 250,60 Z', C) + p('M180,304 C210,316 290,316 320,304 V370 H180 Z', BD))
        + clip('ca22e', HEAD, both(eye)) + both(nos)
        + p('M196,298 C224,288 276,288 304,298 C306,326 286,346 250,346 C214,346 194,326 196,298 Z', RD, 7, K) + p('M202,298 C230,290 270,290 298,298 L294,316 C266,309 234,309 206,316 Z', W, 5, K) + ln('M224,295 V311 M250,293 V310 M276,295 V311', K, 4) + p('M216,336 C236,327 264,327 284,336 C274,344 262,346 250,346 C238,346 226,344 216,336 Z', C, 4, K) + ln('M239,330 V345 M261,330 V345', K, 3.5)
        + p(HEAD, 'none', 10, K)
        + p('M186,196 Q250,214 314,196 L304,226 Q250,242 196,226 Z', 'url(#ca22r)', 8, K) + ln('M196,206 Q250,221 304,206', RH, 4) + both(ln('M178,130 L190,196', K, 20) + ln('M178,130 L190,196', R, 10) + dot(192, 210, 14, 'url(#ca22a)', 6, K))
        + p('M212,30 C222,4 276,2 290,26 C298,50 290,92 262,128 C264,108 262,96 256,84 C250,104 238,116 222,122 C230,104 230,92 226,80 C220,88 212,92 202,94 C210,76 208,52 212,30 Z', 'url(#ca22m)', 8, K) + ln('M232,28 C236,50 238,66 238,88 M260,24 C268,48 268,68 266,94', TD, 5)
        + L(leg) + Rr(leg.replace(/ca22g/g, 'ca22j'))
        + p('M90,440 H410 L390,520 H110 Z', K) + nm(K, halo(K, 26), 7) + nm(K, halo(K, 22)) + nm(C, halo(C, 9)) + nm('url(#ca22r)')
        + cy(K, halo(K, 14)) + cy(TL); } };

  return out;
};
