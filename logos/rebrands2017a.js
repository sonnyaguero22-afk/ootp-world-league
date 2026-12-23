// 2017: new marks for Lagos, Glasgow, Puebla and Daegu.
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


  // ---------- Lagos: the lion's mane is surf ----------
  out['lagos_lions_2017.png'] = { colors: ['#233F94', '#D8C18D'],
    about: "The mane is surf. Lagos has the lagoon behind it and the Atlantic in front, and even its name comes from Portuguese for lakes. The sea had been eating the city's shore for years, and by 2017 a long barrier of rock and concrete was going up off Victoria Island to stop it. People call it the Great Wall of Lagos. The club's first lion had a ring of cloth around him and the last one tied cloth into a mane. This one wears the breakers themselves, foam and all, and roars back at the sea.",
    svg: () => { const B = '#233F94', BL = '#4467C8', BH = '#8FB0F2', BD = '#152961', K = '#0A1230', T = '#D8C18D', TL = '#F0E0B8', TD = '#A98A4E', TK = '#7A5F31', F = '#FFFBEF', FD = '#C9D7F5', R = '#C8372D', RD = '#7A1B18', FN = 'Berlin Sans FB';
      // a lock of the mane is a breaker: it rolls away from the face and curls over, with foam along its back
      const LK = tube([[-60, 26], [40, 18], [118, 0], [172, -44], [178, -98], [140, -122], [108, -102], [118, -78]], [120, 118, 98, 74, 50, 32, 20, 12]);
      const foam = (e, c) => range(12, i => { const t = .3 + i * .054; return dot(...LK.at(t, 1), (i % 2 ? 23 : 17) * (1.15 - t * .7) + e, c); });
      const LS = [[190, 250, 154, 1.36], [196, 204, 178, 1.4], [216, 160, 204, 1.3], [250, 124, 232, 1.1], [284, 108, 262, .84]];
      const lk = ([x, y, a, k], i) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, p(LK.d, i % 2 ? 'url(#lag17a)' : 'url(#lag17b)', 9 / k, K) + clip('lag17k' + i, LK.d, foam(4.5, K) + foam(0, F)) + p(LK.d, 'none', 9 / k, K) + ln(LK.side(-.45, .12, .8), BH, 6 / k) + ln(LK.side(.05, .15, .5), i % 2 ? BL : B, 6 / k));
      const BODY = 'M280,100 L200,190 L210,320 L300,380 L352,330 Z';
      const FACE = 'M246,142 C262,104 304,80 346,94 C362,100 370,112 382,118 L424,124 C448,128 462,142 460,162 C459,180 456,196 452,212 C448,226 432,230 418,224 C398,215 378,214 362,222 C348,231 340,242 337,256 C350,270 370,276 390,272 C404,266 424,260 434,270 C444,284 438,308 424,322 C404,342 372,344 346,336 C308,326 268,300 250,262 Z';
      const BEARD = 'M426,312 C434,340 424,366 402,382 C402,368 396,358 388,354 C386,370 374,384 356,390 C360,370 350,352 336,342 L340,322 Z';
      const MOUTH = 'M430,210 C398,200 366,206 346,226 C330,240 326,256 334,264 C352,284 396,284 426,274 Z';
      const EAR = 'M262,140 C238,120 236,80 262,62 C290,58 312,82 308,112 Z';
      const LOCK = ['M322,340 C300,366 262,372 232,352 C254,350 262,340 262,322 C236,322 214,306 206,278 C226,288 240,284 248,272 C226,258 214,232 220,204 C232,222 246,226 258,218 C246,194 250,162 272,142 C300,190 290,290 350,332 Z'];
      const lg = (y, s, w, t, f, e = '', dy = 0) => text(TX, y + dy, s, f, FN, t, ' font-weight="700"' + fit(w) + e), TX = 150;
      const tx = (f, w, dy = 0) => lg(420, 150, 430, 'LAGOS', f, w ? halo(f, w) : '', dy) + lg(498, 84, 262, 'LIONS', f, w ? halo(f, w) : '', dy);
      const wvS = (c, w) => LS.map(([x, y, a, k]) => g(`translate(${x} ${y}) rotate(${a}) scale(${k})`, p(LK.d, c, w / k, c))).join('');
      const all = (c, w) => wvS(c, w) + p(BODY, c, w, c) + p(FACE, c, w, c) + p(MOUTH, c, w, c) + p(BEARD, c, w, c) + p(EAR, c, w, c) + tx(c, w + 22);
      return `<defs>${lin('lag17a', [[0, BL], [.6, B], [1, BD]])}${lin('lag17b', [[0, B], [1, BD]])}${lin('lag17c', [[0, BL], [.35, B], [1, BD]])}${lin('lag17f', [[0, TL], [.5, T], [1, TD]])}${lin('lag17t', [[0, '#FFFFFF'], [.5, F], [1, TL]])}</defs>` + box(-150, -96, 624, 612) + sil(all, K, '#FFFFFF')
        + LS.map(lk).join('') + p(BODY, B)
        + p(EAR, T, 9, K) + p('M272,126 C256,112 254,92 268,80 C284,82 294,96 292,110 Z', TK)
        + p(MOUTH, RD, 9, K) + p('M340,258 C358,240 392,238 420,256 L424,276 C396,286 356,282 340,258 Z', R, 0) + ln('M362,262 C380,254 398,256 412,264', '#EE7A6A', 5)
        + p('M404,212 L434,212 C432,232 426,246 418,256 C410,244 404,230 404,212 Z M372,212 L392,210 C391,222 388,230 382,236 C376,230 372,222 372,212 Z', F, 5, K) + p('M400,276 C402,258 408,246 414,240 C420,250 424,262 424,276 Z M366,278 L370,262 L384,276 Z', F, 5, K)
        + p(BEARD, 'url(#lag17a)', 9, K) + ln('M412,334 C414,346 412,356 408,364 M372,346 C376,356 374,364 370,370', BH, 5)
        + p(FACE, 'url(#lag17f)', 10, K)
        + clip('lag17h', FACE, p('M392,120 L470,130 V222 L418,217 C396,204 372,208 352,226 C350,196 372,176 400,172 C392,154 388,136 392,120 Z', TL) + p('M240,262 C300,320 370,330 440,296 L430,350 H240 Z', TD, 0, 'none', ' opacity=".75"') + p('M246,142 C262,108 304,86 344,100 C320,130 300,150 296,186 C292,220 300,240 316,262 L250,270 Z', TD, 0, 'none', ' opacity=".5"') + ln('M304,196 C322,190 336,196 346,206 M300,222 C314,216 326,220 334,230 M330,290 C350,304 376,306 398,298', TK, 5) + ln('M392,128 C396,146 404,158 418,166', TD, 6))
        + p(FACE, 'none', 10, K)
        + p('M410,120 L428,124 C450,128 463,142 460,164 C432,170 412,152 410,120 Z', K, 4, K) + ln('M430,133 C440,135 448,141 451,149', '#5A6690', 6) + ln('M452,166 C450,186 440,198 424,206', TK, 5)
        + [[418, 180], [402, 178], [412, 194], [394, 192]].map(([x, y]) => dot(x, y, 3.6, TK)).join('')
        + p('M326,160 C342,140 366,140 384,156 C366,170 344,172 326,160 Z', '#FFD23F', 6, K) + dot(360, 154, 8, K) + dot(363, 151, 2.6, '#fff') + p('M306,146 C330,118 366,122 396,148 C366,140 340,142 322,162 Z', K, 3, K)
        + p(LOCK[0], 'url(#lag17a)', 8, K) + ln('M268,164 C262,206 266,250 292,296 M246,232 C254,262 268,290 292,318', BH, 6)
        + tx(K, 30, 7) + tx(K, 26) + tx(TK, 5, 5) + tx('url(#lag17t)', 0); } };

  // ---------- Glasgow: the thistle from above ----------
  out['glasgow_thistles_2017.png'] = { colors: ['#4B2E83', '#2F7D4A'],
    about: "This is the thistle as it looks from straight above, to a bee or to anyone about to step on one. The spines come first. An old story says that a barefoot raider from the north trod on a thistle in the dark, yelled, and woke the Scots he had come to surprise. Nobody wrote it down at the time, but the flower has kept the job. The motto of the Order of the Thistle is Nemo me impune lacessit, no one harms me with impunity. The first two crests showed the thistle from the side, on its stem. In 2017 the crest and the flower became the same shape.",
    svg: () => { const V = '#4B2E83', VL = '#7A55BF', VH = '#B79BEA', VP = '#E2D5FA', VD = '#2C1857', K = '#130A28', G = '#2F7D4A', GL = '#55AE71', GH = '#A5DDB2', GD = '#1A4F2E', W = '#FFFFFF', FN = 'Gill Sans MT', C = 250;
      const rot = (a, s) => `<g transform="rotate(${n1(a)} ${C} ${C})">${s}</g>`;
      // a bract: a barbed green spine, light on one side
      const SP = (r0, r1, w) => { const y = r => C - r, m = (r0 + r1) / 2; return [`M${C - w},${y(r0)} C${C - w * 1.05},${y(m)} ${C - w * .42},${y(r1 - 26)} ${C},${y(r1)} C${C + w * .42},${y(r1 - 26)} ${C + w * 1.05},${y(m)} ${C + w},${y(r0)} Z`, `M${C},${y(r0)} L${C},${y(r1)} C${C + w * .42},${y(r1 - 26)} ${C + w * 1.05},${y(m)} ${C + w},${y(r0)} Z`]; };
      const S1 = SP(190, 304, 27), S2 = SP(190, 268, 27), N = 16;
      const back = (c, w) => range(N, i => rot(i * 360 / N, p(S1[0], c, w, c)));
      // florets: thin tubes that split at the tip
      const fl = (r0, r1, w, c, l) => p(`M${C - w * .4},${C - r0} L${C - w},${C - r1 + 16} L${C - w * 1.5},${C - r1} L${C - w * .3},${C - r1 + 11} L${C},${C - r1 - 7} L${C + w * .3},${C - r1 + 11} L${C + w * 1.5},${C - r1} L${C + w},${C - r1 + 16} L${C + w * .4},${C - r0} Z`, c, 3, VD) + ln(`M${C},${C - r0 - 12} V${C - r1 + 14}`, l, 3.4);
      const rows = [[24, 70, 138, 13, VL, VH, 0], [20, 54, 124, 13, V, VL, 5], [16, 36, 96, 12.5, VH, VP, 0], [12, 20, 68, 11.5, VL, VH, 8], [8, 6, 40, 9.5, VP, W, 4]];
      const arc = (id, size, t, w, f, e = '') => onPath(id, size, f, FN, t, w, ' font-weight="700"' + e);
      const all = (c, w) => dot(C, C, 222, c, w, c) + back(c, w);
      return `<defs><path id="gla17t" d="M88,250 A162,162 0 0 1 412,250"/><path id="gla17b" d="M47,250 A203,203 0 0 0 453,250"/><radialGradient id="gla17c"><stop offset=".62" stop-color="${VL}"/><stop offset=".8" stop-color="${V}"/><stop offset="1" stop-color="${VD}"/></radialGradient></defs>` + box(-80, -80, 660, 660) + sil(all, K, W, [44, 28, 10])
        + range(N, i => rot(i * 360 / N, p(S1[0], G, 8, K) + p(S1[1], GD) + ln(`M${C},${C - 214} V${C - 288}`, GH, 5)))
        + range(N, i => rot((i + .5) * 360 / N, p(S2[0], GL, 8, K) + p(S2[1], G) + ln(`M${C},${C - 214} V${C - 252}`, GH, 5)))
        + dot(C, C, 216, W, 8, K) + dot(C, C, 204, 'url(#gla17c)', 5, K)
        + dot(C, C, 150, GH, 8, K) + dot(C, C, 143, VD, 5, K)
        + arc('gla17t', 58, 'GLASGOW', 352, W) + arc('gla17b', 58, 'THISTLES', 372, W)
        + [[75, 0], [425, 0]].map(([x], i) => g(`translate(${x} 256)`, p('M0,-17 L10,0 L0,17 L-10,0 Z', GH, 4, K))).join('')
        + rows.map(([n, a, b, w, c, l, o]) => range(n, i => rot(o + i * 360 / n, fl(a, b, w, c, l)))).join('') + dot(C, C, 8, VH, 4, VD); } };

  // ---------- Puebla: the parrot and the poblano ----------
  out['puebla_pericos_2017.png'] = { colors: ['#0B7A3B', '#F4C20D'],
    about: "The first bird to leave the pottery. Until now this club's parrots had always come with a Talavera tile or a plate. In 2017 he opens his wings and lands on a chile poblano, the pepper named for Puebla. It is picked green for most dishes, chiles en nogada included, but this one was left on the plant until it turned red, the way they are for drying. It won't trouble him. The heat in a chile is made for mammals, and birds hardly feel it. They eat the fruit and carry the seeds off.",
    svg: () => { const G = '#0B7A3B', GL = '#2FA85C', GH = '#8BDB94', GD = '#064A24', K = '#04200F', Y = '#F4C20D', YL = '#FFE27A', YD = '#B98500', R = '#CF2030', RL = '#F0646A', RD = '#7F0E1C', B = '#1F55A5', BL = '#5B93E0', W = '#FFFFFF', C = '#FFF6DC', FN = 'Rockwell', X = 250;
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      const FE = (L, w) => `M${-w * .35},0 C${-w * .7},${-L * .4} ${-w * .62},${-L * .82} 0,${-L} C${w * .62},${-L * .82} ${w * .7},${-L * .4} ${w * .35},0 Z`;
      const feather = (x, y, a, L, w, c, l, tip) => g(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a)})`, p(FE(L, w), c, 7, K) + (tip ? p(`M${-w * .5},${-L * .72} C${-w * .4},${-L * .88} ${-w * .2},${-L * .95} 0,${-L + 5} C${w * .2},${-L * .95} ${w * .4},${-L * .88} ${w * .5},${-L * .72} Q0,${-L * .6} ${-w * .5},${-L * .72} Z`, tip) : '') + ln(`M0,${-L * .3} V${-L * .86}`, l, 4));
      // the left wing: long feathers off the wrist, shorter ones along the arm
      const PR = range2(7, i => [34 + i * 2, 62 + i * 13, -28 - i * 17, 178 - i * 5, 42]), SE = range2(6, i => [58 + i * 25, 140 + i * 11, -146 - i * 7, 118 - i * 3, 42]);
      const ARM = 'M34,40 C54,28 74,34 84,58 C104,102 150,134 206,142 L214,214 C140,220 66,190 38,134 C22,100 16,58 34,40 Z';
      const wing = PR.map((q, i) => feather(...q, G, GL, i % 2 ? B : B)).reverse().join('') + SE.map((q, i) => feather(...q, i % 2 ? R : Y, i % 2 ? RL : YL)).reverse().join('')
        + p(ARM, GL, 8, K) + clip('pue17w', ARM, range(4, r => range(8, i => { const t = i / 7, x = 30 + t * 190 - r * 4, y = 60 + Math.pow(t, .6) * 86 + r * 25; return p(`M${n1(x - 16)},${n1(y - 8)} Q${n1(x)},${n1(y + 26)} ${n1(x + 16)},${n1(y - 8)}`, r % 2 ? G : GL, 4, GD); })) + ln('M40,50 C62,50 66,60 74,78 C96,120 150,146 210,154', GH, 8));
      const wingS = (c, w) => PR.concat(SE).map(([x, y, a, L, v]) => g(`translate(${x} ${y}) rotate(${a})`, p(FE(L, v), c, w, c))).join('') + p(ARM, c, w, c);
      const BODY = 'M196,130 C176,190 176,270 200,336 C214,372 286,372 300,336 C324,270 324,190 304,130 Z';
      const HEAD = 'M176,150 C166,96 176,42 224,20 C264,2 308,14 324,44 C334,64 330,84 322,98 C318,128 322,146 330,166 L308,160 L298,182 L278,166 L262,190 L244,168 L224,186 L210,162 L188,172 Z';
      const BEAK = 'M300,34 C340,20 388,40 394,88 C396,112 390,130 380,144 C374,122 360,110 338,108 C324,108 312,104 306,92 C298,72 296,50 300,34 Z', BK2 = 'M308,98 C326,110 344,110 358,116 C358,134 342,146 326,142 C310,138 302,116 308,98 Z';
      const TAIL = [[-20, 176, R, RL], [20, 176, R, RL], [-10, 204, B, BL], [10, 204, B, BL], [0, 222, G, GL]];
      const CH = [[92, 412], [170, 436], [262, 440], [350, 416], [412, 370], [440, 318]], chile = tube(CH, [88, 118, 116, 88, 50, 12]);
      const foot = x => range(3, i => { const u = x - 22 + i * 22; return p(`M${u - 10},370 C${u - 15},390 ${u - 14},408 ${u - 8},416 L${u},432 L${u + 7},416 C${u + 13},406 ${u + 13},390 ${u + 10},370 Z`, K, 8, K) + p(`M${u - 10},370 C${u - 15},390 ${u - 14},408 ${u - 8},416 H${u + 7} C${u + 13},406 ${u + 13},390 ${u + 10},370 Z`, '#C9BE9A') + ln(`M${u - 7},386 H${u + 7} M${u - 8},400 H${u + 8}`, '#8C815E', 4); }) + p(`M${x - 40},334 C${x - 44},360 ${x - 36},382 ${x - 26},386 L${x - 14},376 L${x},388 L${x + 14},376 L${x + 26},386 C${x + 36},380 ${x + 42},358 ${x + 38},334 Z`, 'url(#pue17g)') + ln(`M${x - 40},334 C${x - 44},360 ${x - 36},382 ${x - 26},386 L${x - 14},376 L${x},388 L${x + 14},376 L${x + 26},386 C${x + 36},380 ${x + 42},358 ${x + 38},334`, K, 7) + ln(`M${x - 24},350 q8,16 16,0 M${x + 2},352 q8,16 16,0`, GH, 5);
      const CALYX = 'M104,356 C82,364 62,380 54,406 C52,432 62,452 86,462 C90,448 98,444 108,448 C102,434 104,424 116,416 C104,408 102,396 112,384 C104,378 100,368 104,356 Z', STEM = 'M62,400 C40,398 22,384 14,360 L32,350 C38,368 50,378 68,380 Z';
      const tail = (c, w) => TAIL.map(([a, L]) => g(`translate(250 330) rotate(${180 + a})`, p(FE(L, 46), c, w, c))).join('');
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('pue17', 112, f, FN, 'PERICOS', 560, ' font-weight="800"' + e));
      const all = (c, w) => both(wingS(c, w)) + p(HEAD, c, w, c) + p(BEAK, c, w, c) + tail(c, w) + p(chile.d, c, w, c) + p(CALYX, c, w, c) + p(STEM, c, w, c) + nm(c, halo(c, w + 8));
      return `<defs><path id="pue17" d="M-80,300 Q250,232 580,300"/><path id="pue17c" d="M104,470 Q250,512 392,436"/>${lin('pue17g', [[0, GL], [.6, G], [1, GD]])}${lin('pue17r', [[0, RL], [.35, R], [1, RD]])}${lin('pue17y', [[0, YL], [.55, Y], [1, '#E0A800']])}</defs>` + box(-140, -92, 780, 660) + sil(all, K, W)
        + TAIL.map(([a, L, c, l]) => feather(250, 330, 180 + a, L, 46, c, l)).join('')
        + both(wing) + p(BODY, 'url(#pue17g)', 9, K)
        + p(BK2, YD, 8, K) + p(HEAD, 'url(#pue17g)', 9, K)
        + clip('pue17h', HEAD, p('M206,40 C236,0 310,0 330,40 L306,62 C280,40 244,40 214,60 Z', Y, 6, K) + p('M200,20 C230,-10 300,-10 322,22 C290,14 240,16 206,44 Z', R) + range(9, i => { const x = 196 + (i % 3) * 32 + (Math.floor(i / 3) % 2) * 12, y = 98 + Math.floor(i / 3) * 24; return ln(`M${x - 12},${y - 4} Q${x},${y + 14} ${x + 12},${y - 4}`, GH, 5); }))
        + p(HEAD, 'none', 9, K) + p(BEAK, 'url(#pue17y)', 9, K) + ln('M318,46 C344,40 370,56 376,84', YL, 8) + dot(318, 62, 5, K)
        + p('M250,76 C254,50 296,46 304,72 C304,98 262,104 250,76 Z', C, 6, K) + dot(282, 74, 13, Y, 4, K) + dot(283, 74, 6, K) + dot(286, 70, 2.6, W) + ln('M246,58 C262,44 290,44 304,58', K, 8)
        + p(STEM, G, 8, K) + p(chile.d, 'url(#pue17r)', 9, K) + ln(chile.side(-.66, .62, .86), '#FF9C98', 8) + p(CALYX, 'url(#pue17g)', 8, K) + ln('M76,396 C72,412 74,424 80,436', GH, 5)
        + g('translate(0 4)', onPath('pue17c', 42, K, FN, 'PUEBLA', 190, ' font-weight="800"' + halo(K, 7))) + onPath('pue17c', 42, C, FN, 'PUEBLA', 190, ' font-weight="800"')
        + both(foot(196))
        + `<path d="M-34,250 Q250,190 534,250" fill="none" stroke="${K}" stroke-width="60"/>` + nm(K, halo(K, 36), 9) + nm(K, halo(K, 34)) + nm(W, halo(W, 18)) + nm(GD, halo(GD, 6), 5) + nm('url(#pue17y)', halo(YD, 2)); } };

  // ---------- Daegu: the thunderhead ----------
  out['daegu_thunder_2017.png'] = { colors: ['#2C2F6B', '#D9E021', '#FFFFFF'],
    about: "Korean art has always had time for clouds. They drift among the cranes on Goryeo celadon, made some eight hundred years ago. This one is no drifter. Its curls are wound tight, and out of the bottom the lightning comes down in the club's yellow with the city's name on it, 대구, Daegu. The city sits in a basin with mountains all around, Palgongsan and Biseulsan among them, and the summer heat has nowhere to go. On 1 August 1942 it reached 40 degrees there, still the national record when this was drawn. A storm is welcome. The club's first mark, the drum, was the sound of thunder. This is the sight of it.",
    svg: () => { const N = '#2C2F6B', NL = '#4E53A8', NM = '#3B3F8A', NH = '#A3A8EE', ND = '#1B1D48', K = '#0C0D26', Y = '#D9E021', YL = '#F3F78A', YD = '#98A00E', W = '#FFFFFF', S = '#D5D8F5', FN = 'Franklin Gothic Heavy', X = 250;
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      // a curl of cloud, wound in like the ones painted on eaves and vases
      const spiral = (r, turns = 1.55, k = 1) => 'M' + range2(40, i => { const t = i / 39, a = 150 + t * 360 * turns, q = r * (.72 - t * .58); return P([q * Math.cos(rad(a)), q * Math.sin(rad(a))]); }).join(' L');
      const curl = ([x, y, r, f = 0, tone = 'a']) => g(`translate(${x} ${y}) scale(${f ? -1 : 1} 1)`, dot(0, 0, r, `url(#dae17${tone})`, 9, K) + ln(`M${P([(r - 12) * Math.cos(rad(195)), (r - 12) * Math.sin(rad(195))])} A${r - 12},${r - 12} 0 0 1 ${P([(r - 12) * Math.cos(rad(310)), (r - 12) * Math.sin(rad(310))])}`, W, 7) + ln(spiral(r), K, r * .2 + 5) + ln(spiral(r), tone === 'a' ? NH : S, r * .2 - 4));
      const L = [[-34, 236, 62, 0, 'b'], [30, 150, 78, 0], [128, 78, 88, 0, 'b']], TOP = [250, 40, 100, 0];
      const BASE = 'M-60,214 H560 C600,250 592,322 530,336 H-30 C-92,322 -100,250 -60,214 Z';
      const WISP = 'M-20,300 C-70,312 -120,306 -150,280 C-146,316 -112,344 -62,346 H20 Z';
      const BOLT = 'M150,300 H384 L336,452 H402 L186,676 L230,526 H76 Z';
      const SB = 'M30,322 H92 L70,372 H100 L22,468 L42,398 H8 Z';
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${308 + dy}) scale(1 1.16)`, text(X, 0, 138, f, FN, 'THUNDER', fit(610) + e));
      const shapes = (c, w) => L.map(([x, y, r]) => both(dot(x, y, r, c, w, c))).join('') + dot(TOP[0], TOP[1], TOP[2], c, w, c) + p(BASE, c, w, c) + both(p(WISP, c, w, c) + p(SB, c, w, c)) + p(BOLT, c, w, c) + p('M30,150 H470 V300 H30 Z', c);
      const ko = (x, y, s, t) => `<text lang="ko" x="${x}" y="${y}" font-family="'Malgun Gothic'" font-weight="700" font-size="${s}" fill="${ND}" stroke="${ND}" stroke-width="5" paint-order="stroke" text-anchor="middle">${t}</text>`;
      return `<defs>${lin('dae17a', [[0, NL], [.6, N], [1, ND]])}${lin('dae17b', [[0, '#6E73CC'], [.6, NM], [1, N]])}${lin('dae17y', [[0, YL], [.4, Y], [1, '#B9C214']])}</defs>` + box(-176, -88, 852, 792) + sil(shapes, K, W)
        + both(p(SB, 'url(#dae17y)', 9, K) + ln('M44,332 H76', W, 5)) + p(BOLT, 'url(#dae17y)', 11, K) + p('M340,306 L294,404 H352 L214,574 L252,456 H280 L250,404 L296,306 Z', YD, 0, 'none', ' opacity="0"')
        + both(p(WISP, N, 9, K) + ln('M-128,308 C-104,326 -76,330 -40,328', NH, 6))
        + p('M30,120 H470 V300 H30 Z', N) + dot(190, 110, 40, N) + dot(310, 110, 40, N) + curl(TOP) + both(L.slice().reverse().map(curl).join(''))
        + p(BASE, 'url(#dae17a)', 9, K) + ln('M-50,232 H550', NH, 6)
        + ko(222, 474, 104, '대구')
        + nm(K, halo(K, 38), 9) + nm(K, halo(K, 36)) + nm(W, halo(W, 18)) + nm(ND, halo(ND, 6), 5) + nm('url(#dae17y)', halo(YD, 2)); } };

  return out;
};
