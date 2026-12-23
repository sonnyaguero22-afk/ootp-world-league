// 2016: the first marks of the Tijuana Toros and the Reykjavík Puffins, and the All-Star Game in Oakland.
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


  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  // ---------- Tijuana: a bull painted like a zonkey ----------
  out['tijuana_toros.png'] = { colors: ['#B3202C', '#1D1A1B', '#F3C04B'],
    about: "Tijuana's best-known animal is a donkey with a paint job. For generations photographers on Avenida Revolución have posed visitors with donkeys painted in black zebra stripes; the usual story is that a pale donkey washed out in the old black-and-white pictures and the stripes made it show. People call them zonkeys. The new club of 2016 is the Toros, so the paint goes on a bull instead, with a striped blanket on its back and gold on its horns. It has not agreed to a photograph.",
    svg: () => { const R = '#B3202C', RD = '#7E131E', RL = '#DD5A5E', K = '#1D1A1B', KL = '#4A4344', Y = '#F3C04B', YL = '#FFE3A0', YD = '#C48A22', W = '#FFF7E8', WD = '#E2D2B8', FN = 'Showcard Gothic';
      const BODY = 'M66,222 C70,164 122,136 188,140 C240,143 268,116 306,86 C350,54 418,62 452,104 C484,140 486,196 468,246 C450,300 414,326 372,322 C318,316 256,296 206,300 C172,304 152,322 128,326 C84,306 62,268 66,222 Z';
      const HEAD = 'M428,150 C446,118 500,122 522,164 C536,200 556,232 584,262 C604,284 600,318 574,328 C552,336 530,328 514,310 C500,296 472,300 450,276 C424,244 416,186 428,150 Z';
      const hn = tube([[134, 236], [112, 316], [52, 352], [30, 424]], [134, 98, 44, 36]), hf = tube([[190, 250], [196, 320], [150, 372], [140, 430]], [110, 80, 40, 32]);
      const fn = tube([[400, 250], [448, 336], [520, 360], [556, 410]], [130, 78, 44, 34]), ff = tube([[350, 270], [372, 340], [430, 396], [440, 440]], [110, 70, 40, 32]);
      const hoof = (x, y, a) => g(`translate(${x} ${y}) rotate(${a})`, p('M-20,-10 H20 L30,28 H-30 Z', K, 8, K) + ln('M-14,0 L-19,18', KL, 6));
      const H1 = tube([[484, 152], [530, 150], [578, 118], [592, 52]], [46, 42, 28, 5]), H2 = tube([[456, 128], [482, 92], [500, 52], [490, 2]], [40, 36, 24, 5]);
      const T = tube([[84, 176], [26, 170], [-14, 116], [14, 58]], [26, 20, 16, 14]), TUFT = 'M4,78 C-22,50 -14,14 26,-14 C22,6 34,14 46,12 C54,40 42,72 24,82 Z';
      const EAR = 'M446,168 C414,150 384,156 366,178 C388,202 424,206 450,190 Z';
      const word = (f, e = '', dy = 0) => text(292, 470 + dy, 176, f, FN, 'TOROS', fit(420) + e);
      const PL = 'M90,340 H490 V484 H90 Z', BAND = 'M112,484 H472 L494,554 H90 Z';
      const all = (c, w) => [BODY, HEAD, hn.d, fn.d, hf.d, ff.d, H1.d, H2.d, T.d, TUFT, BAND, PL].map(d => p(d, c, w, c)).join('') + [[30, 432, 6], [558, 418, -30]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-20,-10 H20 L30,28 H-30 Z', c, w, c))).join('') + word(c, halo(c, w + 6));
      // brush stripes: thick at the spine, thin at the belly
      const stripe = (x, y, x2, y2, w, b = 24) => p(`M${x - w / 2},${y} C${x - w / 2 + b},${y + (y2 - y) * .4} ${x2 - w * .2 + b * .4},${y + (y2 - y) * .75} ${x2},${y2} C${x2 + w * .3 + b * .5},${y + (y2 - y) * .7} ${x + w / 2 + b},${y + (y2 - y) * .35} ${x + w / 2},${y} Z`, K);
      const leg = (t, id, far) => p(t.d, far ? WD : W, 9, K) + clip(id, t.d, p(t.side(0) + ' L' + P(t.at(1, -1)) + ' ' + t.side(-1).replace('M', 'M'), 'none') + [.34, .5, .66, .82].map(q => ln(t.rib(q, 1.1, -.5, .06), K, 15)).join('') + ln(t.side(.8), far ? '#C9B797' : WD, 8, ' opacity=".7"')) + p(t.d, 'none', 9, K);
      const BL = 'M196,136 C240,142 266,116 296,90 L334,246 C300,268 248,270 212,258 Z';
      return `<defs>${lin('tjh', [[0, YL], [.5, Y], [1, YD]])}${lin('tjr', [[0, RL], [.45, R], [1, RD]])}<clipPath id="tjbk"><path d="${BL}"/></clipPath></defs>` + box(-46, -40, 680, 622) + sil(all, K)
        + p(T.d, W, 8, K) + [.25, .5, .75].map(q => ln(T.rib(q, 1, -1), K, 9)).join('') + p(TUFT, K, 8, K) + ln('M10,60 C-2,40 4,22 18,8', KL, 6)
        + leg(hf, 'tjl1', 1) + leg(ff, 'tjl2', 1) + p(H2.d, YD, 8, K)
        + leg(hn, 'tjl3') + hoof(30, 432, 6) + leg(fn, 'tjl4') + hoof(558, 418, -30)
        + p(BODY, W, 10, K) + p(PL, K, 12, K) + clip('tjb', BODY, p('M60,250 C120,300 160,270 210,276 C270,280 320,300 380,300 C430,290 460,250 480,200 V340 H60 Z', WD)
          + stripe(104, 140, 92, 300, 26, -14) + stripe(142, 128, 142, 312, 28, -6) + stripe(180, 130, 186, 290, 26, 4)
          + stripe(338, 60, 356, 316, 30, 18) + stripe(378, 52, 396, 300, 32, 22) + stripe(418, 64, 432, 290, 30, 22))
        + p(BODY, 'none', 10, K)
        // the near haunch and shoulder run into the body without a seam
        + clip('tjj', hn.d, p('M40,262 L90,226 H176 V312 L60,346 Z', W) + p('M96,228 C92,262 90,286 96,322 C112,290 116,262 112,228 Z M136,226 C138,256 134,280 124,304 C146,286 156,256 154,226 Z', K)) + ln(hn.side(.98, .22, .55), K, 9)
        // the blanket
        + p(BL, R, 9, K) + `<g clip-path="url(#tjbk)">` + [[0, 26, Y], [34, 10, W], [52, 16, K], [76, 10, Y]].map(([d, w, c]) => ln(`M${190 + d * .1},${252 - d} C250,${266 - d} 300,${262 - d} 344,${236 - d}`, c, w)).join('') + ln('M204,140 C246,142 270,120 300,96', RL, 8) + '</g>' + p(BL, 'none', 9, K)
        + range(9, i => { const q = i / 8, x = 214 + q * 118, y = 262 + 10 * Math.sin(q * Math.PI) - q * 14; return ln(`M${n1(x)},${n1(y)} l-2,20`, K, 13) + ln(`M${n1(x)},${n1(y)} l-2,18`, Y, 6); })
        // the head
        + p(EAR, W, 8, K) + p('M434,176 C412,166 394,168 380,180 C398,192 420,194 438,186 Z', R)
        + p(HEAD, W, 10, K) + clip('tjf', HEAD, p('M520,330 C530,290 552,270 566,240 L620,260 V350 H520 Z', KL) + p('M430,240 C450,290 500,280 520,320 L500,340 H400 Z', WD)
          + stripe(446, 116, 452, 200, 16, 10) + stripe(474, 108, 470, 180, 16, 8) + p('M420,236 C446,232 466,240 486,262 C462,254 440,254 424,258 Z M424,268 C450,266 470,274 484,292 C462,284 446,284 430,288 Z', K) + p('M534,176 C526,196 526,216 534,238 C538,222 544,212 552,208 Z', K))
        + p(HEAD, 'none', 10, K) + p('M478,196 L518,212 C516,228 498,232 486,222 C480,214 478,206 478,196 Z', Y, 5, K) + dot(503, 215, 7, K) + ln('M468,186 L522,208', K, 11)
        + p('M572,276 C584,280 588,292 580,300 C570,298 566,286 572,276 Z', K) + ln('M530,316 C544,308 556,308 566,312', K, 6)
        + dot(584, 326, 19, 'none', 15, K) + dot(584, 326, 19, 'none', 7, Y) + p(H1.d, 'url(#tjh)', 9, K) + ln(H1.side(-.4, .1, .75), YL, 6) + ln('M480,132 C472,146 474,164 486,174', K, 10)
        + word(K, halo(K, 34), 8) + word(K, halo(K, 30)) + word(Y, halo(Y, 14), 3) + word(K, halo(K, 5)) + word('url(#tjr)')
        + p(BAND, K, 8, K) + p('M122,492 H462 L478,546 H106 Z', 'none', 4, Y) + text(292, 541, 56, W, FN, 'TIJUANA', fit(290)); } };

  // ---------- Reykjavík: a puffin against the basalt ----------
  out['reykjavik_puffins.png'] = { colors: ['#1E2A44', '#F26A21', '#FFFFFF'],
    about: "A football-style badge for the new club of 2016, in a shape that comes from the rock. Lava that cools slowly can crack into tall columns with flat sides, and Iceland is full of them; the stepped front of Hallgrímskirkja, the great church on the hill in Reykjavík, was designed with them in mind. The puffin in front is a neighbor. Puffins nest by the thousand on Akurey and Lundey, small islands just off the city, and wear the big orange beak for the breeding season. They shed its bright outer plates before winter, which is to say that it is worn for baseball.",
    svg: () => { const N = '#1E2A44', K = '#101829', NL = '#3B4E78', S = '#7389B2', SL = '#A9BAD8', SD = '#536893', O = '#F26A21', OD = '#BE4A0E', OL = '#FF9A5C', Y = '#FFD08A', W = '#FFFFFF', G = '#DCE4F1', FN = 'Franklin Gothic Heavy, Arial Black';
      const cw = 52, X = i => 250 + (i - 4.5) * cw, top = [-36, 6, 54, 106, 160], bot = [566, 540, 504, 462, 414];
      const cols = Array.from({ length: 9 }, (_, i) => { const k = Math.abs(i - 4), x = X(i), t = top[k], b = bot[k]; return { x, t, b, d: `M${x},${t + 14} L${x + 16},${t} H${x + cw - 16} L${x + cw},${t + 14} V${b - 14} L${x + cw - 16},${b} H${x + 16} L${x},${b - 14} Z` }; });
      const HEADP = 'M196,404 C150,360 104,318 104,226 C104,130 172,76 250,80 C306,84 338,116 346,160 L340,300 C330,340 336,372 352,404 Z';
      const FACE = 'M336,150 C300,112 232,108 192,148 C150,192 152,262 196,296 C240,326 306,320 344,288 Z';
      const BK = 'M326,136 C352,112 388,116 422,144 C462,176 488,222 492,272 C462,262 440,268 416,284 C386,304 354,312 330,300 C312,250 310,186 326,136 Z';
      const all = (c, w) => cols.map(o => p(o.d, c, w, c)).join('') + p(BK, c, w, c) + p(HEADP, c, w, c) + p('M-18,338 H518 V456 H-18 Z', c, w, c);
      const name = (f, e = '', dy = 0) => text(250, 432 + dy, 86, f, FN, 'REYKJAVÍK', fit(492) + e);
      return `<defs>${lin('rko', [[0, OL], [.45, O], [1, OD]])}${lin('rkc', [[0, SL], [.5, S], [1, SD]])}</defs>` + box(-42, -66, 584, 662) + sil(all, K)
        // the columns, each with a lit face, a front and a shaded one
        + cols.map((o, i) => p(o.d, 'url(#rkc)', 7, K) + p(`M${o.x + 4},${o.t + 16} L${o.x + 16},${o.t + 5} V${o.b - 5} L${o.x + 4},${o.b - 16} Z`, SL) + p(`M${o.x + cw - 4},${o.t + 16} L${o.x + cw - 16},${o.t + 5} V${o.b - 5} L${o.x + cw - 4},${o.b - 16} Z`, NL)
          + [90, 210, 330, 490].map(y => y + (i * 37) % 50).filter(y => y > o.t + 22 && y < o.b - 14).map(y => ln(`M${o.x + 17},${y} l9,5 l9,-5`, NL, 3)).join('')).join('')
        // the bird
        + p(HEADP, N, 22, W) + p(HEADP, N, 9, K) + clip('rkh', HEADP, ln('M126,250 C116,160 170,98 250,98', NL, 14) + range(5, i => ln(`M${126 + i * 12},${300 + i * 20} q10,14 26,18`, NL, 7)))
        + p(FACE, W, 7, K) + clip('rkf', FACE, p('M150,230 C190,300 270,320 350,262 V340 H150 Z', G) + ln('M160,214 C190,214 214,220 236,236', '#A9B8D2', 7))
        + p(BK, 'url(#rko)', 26, W) + p(BK, 'url(#rko)', 10, K) + clip('rkb', BK, p('M300,100 H352 C338,170 340,250 358,330 H300 Z', NL) + ln('M356,96 C340,170 342,250 362,330', K, 26) + ln('M356,96 C340,170 342,250 362,330', Y, 14)
          + ln('M398,110 C384,170 388,240 404,310', OD, 9) + ln('M434,130 C424,180 426,230 438,290', OD, 9) + ln('M376,136 C410,140 452,176 474,232', Y, 7, ' opacity=".8"') + p('M300,232 C370,224 440,236 500,276 L490,330 H300 Z', K, 0, 'none', ' opacity=".16"') + ln('M318,236 C376,226 436,236 494,272', K, 7))
        + p(BK, 'none', 10, K) + p('M322,238 C306,236 300,252 308,262 C322,262 330,254 330,244 Z', Y, 6, K)
        + p('M262,158 L294,206 L238,212 Z', N) + dot(266, 196, 19, O, 6, K) + dot(266, 196, 9, K) + dot(270, 191, 4, W)
        // the name
        + p('M-18,338 H518 V456 H-18 Z', N, 10, K) + ln('M-10,347 H510 M-10,447 H510', O, 7) + name(K, halo(K, 12), 4) + name(W)
        + text(250, 524, 68, W, FN, '2016', fit(166) + halo(K, 16)); } };

  // ---------- the All-Star Game in Oakland: the key to Fairyland ----------
  out['allstar_2016.png'] = { colors: ['#F2B632', '#5B2A86', '#19A7A0', '#FFFFFF'],
    about: "Oakland hosts the 2016 All-Star Game and hands out the key. Children's Fairyland opened beside Lake Merritt in September 1950, one of the first theme parks in the United States, built around nursery rhymes and storybooks. A visitor there can buy a plastic Magic Key, put it in the box beside a set and hear the story told. The recorded boxes were the idea of Bruce Sedley, an Oakland television host who had been telling the tales in person until his voice gave out. This key is a grander one, in gold, with a star at the top.",
    svg: () => { const Y = '#F2B632', YL = '#FFE694', YD = '#B97A12', V = '#5B2A86', VL = '#8D59BC', VD = '#38165A', T = '#19A7A0', TL = '#6FDCD4', TD = '#0E6F6B', K = '#231036', W = '#FFFFFF', FN = 'Snap ITC, Cooper Black';
      const L = [[250, 56, 92], [96, 204, 118], [404, 204, 118], [250, 238, 128]];
      const SH = 'M218,340 H282 V640 C282,668 218,668 218,640 Z', B2 = 'M278,470 H352 V486 H380 V470 H462 V532 H440 V560 H462 V622 H380 V600 H352 V622 H278 Z', COL = 'M190,386 C190,374 310,374 310,386 V400 C310,412 190,412 190,400 Z', CO2 = 'M202,420 C202,410 298,410 298,420 V430 C298,440 202,440 202,430 Z';
      const RB = 'M88,300 C190,322 310,322 412,300 V352 C310,376 190,376 88,352 Z', TA = 'M100,316 L38,300 L58,332 L40,366 L100,368 Z', TB = 'M400,316 L462,300 L442,332 L460,366 L400,368 Z';
      const bow = (c, w, d = 0) => L.map(([x, y, r]) => dot(x, y, r - d, c, w, c)).join('');
      const all = (c, w) => bow(c, w) + [SH, B2, COL, CO2, RB, TA, TB].map(d => p(d, c, w, c)).join('') + ttl(c, halo(c, w + 6));
      const ttl = (f, e = '', dy = 0) => text(250, 206 + dy, 104, f, FN, 'ALL-STAR', fit(446) + e) + text(250, 290 + dy, 84, f, FN, 'GAME', fit(224) + e);
      const st = 'M' + range(10, i => (i ? ' L' : '') + P(at(250, 48, i % 2 ? 26 : 56, -90 + i * 36))) + ' Z';
      return `<defs>${lin('askg', [[0, YL], [.45, Y], [1, YD]])}${lin('askh', [[0, YD], [.3, YL], [.6, Y], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('askv', [[0, VL], [.5, V], [1, VD]])}<path id="askp" d="M88,346 C190,370 310,370 412,346"/></defs>` + box(-46, -60, 592, 742) + sil(all, K)
        + p(B2, 'url(#askg)', 9, K) + ln('M288,479 H344 M389,479 H453', YL, 6) + p(SH, 'url(#askh)', 9, K) + ln('M224,632 H276 M224,618 H276', YD, 5) + p(CO2, 'url(#askh)', 8, K) + p(COL, 'url(#askh)', 8, K)
        + bow(K, 12) + bow('url(#askg)', 0) + bow(K, 0, 20) + bow('url(#askv)', 0, 26) + p('M220,100 H280 V170 H220 Z', K) + p('M227,96 H273 V176 H227 Z', V)
        + L.slice(0, 3).map(([x, y, r]) => ln(`M${P(at(x, y, r - 10, 200))} A${r - 10},${r - 10} 0 0 1 ${P(at(x, y, r - 10, 290))}`, '#FFF6D0', 7)).join('')
        + [[42, 128], [104, 118], [458, 128], [396, 118], [34, 262], [466, 262], [92, 270], [408, 270]].map(([x, y]) => p(`M${x},${y - 11} L${x + 4},${y - 4} L${x + 11},${y} L${x + 4},${y + 4} L${x},${y + 11} L${x - 4},${y + 4} L${x - 11},${y} L${x - 4},${y - 4} Z`, YL)).join('')
        + p(st, W, 18, K) + p(st, 'url(#askg)', 8, W) + range(5, i => { const a = -90 + i * 72; return p(`M250,48 L${P(at(250, 48, 56, a))} L${P(at(250, 48, 26, a + 36))} Z`, YD, 0, 'none', ' opacity=".45"'); })
        + p(TA, TD, 8, K) + p(TB, TD, 8, K) + p(RB, T, 9, K) + ln('M98,313 C192,333 308,333 402,313', TL, 5)
        + onPath('askp', 46, W, 'Cooper Black', 'OAKLAND', 262, halo(K, 10))
        + text(366, 570, 72, W, 'Cooper Black', '2016', fit(152) + halo(K, 14))
        + ttl(K, halo(K, 30), 8) + ttl(K, halo(K, 26)) + ttl(W); } };

  return out;
};
