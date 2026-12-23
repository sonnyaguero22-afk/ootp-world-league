// 2009: new marks for Bangkok, Abu Dhabi and Dakar, and that year's All-Star Game in Wellington. `data-edge` marks what
// the renderer trims to.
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
  const mir = s => s + `<g transform="matrix(-1 0 0 1 500 0)">${s}</g>`;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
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

  // ---------- Bangkok: two elephants, trunks twined, over a crest ----------
  out['bangkok_elephants_2009.png'] = { colors: ['#233F94', '#E6E6E6'],
    about: "Two elephants stand over the shield with their trunks twined, a thing elephants do when they are playing or being friendly. Bangkok could have used it. In November 2008 protesters in yellow shirts had shut both of the city's airports, and in April 2009 others in red shirts clashed with soldiers in its streets, over the days of Songkran, the Thai new year. The club kept to its blue and grey, and changed its badge to a football crest with an elephant on either side. The city's Thai name, Krung Thep (กรุงเทพ), is the largest thing on the shield.",
    svg: () => { const B = '#233F94', BL = '#4B6BCB', BH = '#9DB3EE', BD = '#162A68', E = '#E6E6E6', EH = '#FFFFFF', ES = '#B9BECB', ED = '#8A91A6', Y = '#E5A823', YL = '#FBD978', K = '#0B1230', W = '#FFFFFF', TH = 'Leelawadee UI, Tahoma, sans-serif', FN = 'Rockwell, Georgia, serif';
      const EAR = 'M118,96 C86,46 14,22 -34,58 C-74,90 -66,168 -38,212 C-22,238 -14,276 22,296 C62,308 92,270 114,232 Z';
      const HEAD = 'M84,262 C60,196 62,110 98,72 C124,44 164,48 184,78 C198,100 200,126 206,154 C212,184 208,222 184,250 C160,276 120,290 84,262 Z';
      const SH = 'M74,262 Q162,284 250,262 Q338,284 426,262 L426,404 C426,498 340,556 250,596 C160,556 74,498 74,404 Z', SI = 'M88,280 Q168,298 250,277 Q332,298 412,280 L412,404 C412,488 334,540 250,580 C166,540 88,488 88,404 Z';
      const T = tube([[148, 196], [180, 218], [216, 230], [248, 200], [272, 158], [250, 114], [228, 72], [250, 30], [284, 4], [316, 14], [314, 40]], [92, 74, 58, 50, 46, 43, 40, 36, 31, 25, 17]);
      const TUSK = tube([[156, 226], [170, 270], [206, 300], [246, 294], [276, 268]], [34, 31, 26, 18, 5]);
      const sil = (c, w) => mir([EAR, HEAD, T.d, TUSK.d].map(d => p(d, c, w, c)).join('')) + p(SH, c, w, c);
      const trunk = id => p(T.d, E, 9, K) + clip('bkt' + id, T.d, ln(T.side(-.9), ES, 17) + ln(T.side(.62, .16), EH, 7) + ln(range(23, i => T.rib(.24 + i * .033, -1, .25, .012)), ED, 4)) + p(T.d, 'none', 5, K) + p('M96,176 C110,150 150,148 176,170 L184,236 C160,262 120,262 104,236 Z', E) + ln('M112,226 C126,244 146,250 164,246', ES, 8);
      const flip = 'matrix(-1 0 0 1 500 0)';
      const face = p(EAR, E, 9, K) + clip('bke', EAR, p('M104,100 C74,66 20,52 -14,76 C-46,102 -38,164 -14,204 C4,234 10,262 34,272 C62,274 84,250 100,222 Z', BL) + p('M104,112 C78,84 32,72 4,92 C-20,112 -14,160 4,194 C18,222 24,244 42,250 C62,250 80,234 98,206 Z', B)
          // the kanok, the flame of Thai painting
          + p('M96,214 C46,214 14,176 22,112 C36,142 52,148 62,138 C58,120 66,104 80,98 C74,124 88,140 98,142 Z', Y) + p('M96,200 C66,196 40,174 34,144 C50,160 66,160 76,146 C78,158 88,166 98,166 Z', YL)
          + ln('M-52,120 C-54,170 -26,214 -14,244', EH, 8) + ln('M30,290 C60,294 84,268 104,238', ES, 12)) + p(EAR, 'none', 6, K)
        + p(HEAD, E, 9, K) + clip('bkh', HEAD, ln('M70,150 C70,220 100,276 170,272', ES, 30) + p('M60,40 H200 V96 C160,84 110,98 70,140 Z', B) + p('M96,90 C130,66 166,70 190,88 L186,70 C160,40 116,44 92,74 Z', BL) + ln('M66,146 C108,98 156,88 204,100', K, 23) + ln('M66,146 C108,98 156,88 204,100', Y, 14) + ln('M66,142 C108,94 156,84 204,96', YL, 5)) + p(HEAD, 'none', 6, K);
      const eye = g('translate(-12 4)', p('M136,150 C148,132 174,134 186,152 C172,170 150,168 136,150 Z', W, 6, K) + dot(165, 151, 9, K) + dot(161, 147, 3, W) + ln('M126,144 C142,120 174,118 194,142', K, 8) + ln('M134,174 C146,183 162,183 174,176', ED, 5));
      const nm = (f, e = '', dy = 0) => text(250, 402 + dy, 102, f, TH, 'กรุงเทพ', ' font-weight="700"' + e);
      const en = (f, e = '', dy = 0) => text(250, 470 + dy, 45, f, FN, 'ELEPHANTS', fit(254) + ' font-weight="800"' + e);
      return `<defs>${lin('bkl', [[0, W], [.55, W], [.56, '#DDE4F6'], [1, BH]])}${lin('bks', [[0, BL], [.4, B], [1, BD]])}<clipPath id="bkx"><path d="M180,88 H320 V144 H180 Z M180,-40 H400 V-10 H180 Z"/></clipPath></defs>` + box(-92, -26, 684, 646) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(SH, Y, 8, K) + p(SI, 'url(#bks)', 5, K) + clip('bkf', SI, range(6, i => p(`M${74 + i * 64},250 h32 V600 h-32 Z`, BD, 0, 'none', ' opacity=".55"')))
        + mir(face)
        // the trunks: over, under and over again
        + g(flip, trunk('r')) + trunk('l') + `<g clip-path="url(#bkx)">` + g(flip, trunk('q')) + '</g>' + mir(eye)
        + mir(p(TUSK.d, '#FFF3D2', 9, K) + ln(TUSK.side(.55, .1, .9), '#D8BE86', 6) + ln(TUSK.side(-.5, .1, .8), W, 5) + p(`M${P(TUSK.at(0, 1.25))} L${P(TUSK.at(0, -1.25))} L${P(TUSK.at(.2, -1.25))} L${P(TUSK.at(.2, 1.25))} Z`, Y, 7, K) + ln(`M${P(TUSK.at(.06, -.7))} L${P(TUSK.at(.14, -.7))}`, YL, 6))
        + nm(K, halo(K, 22), 5) + nm(K, halo(K, 18)) + nm('url(#bkl)') + en(K, halo(K, 12), 3) + en(YL)
        // a lotus bud in the point
        + p('M250,484 C272,504 274,528 250,552 C226,528 228,504 250,484 Z', YL, 6, K) + mir(p('M244,546 C212,544 200,524 200,504 C220,506 238,520 246,540 Z', Y, 6, K)); } };

  // ---------- Abu Dhabi: the horns make the shield ----------
  out['abu_dhabi_oryx_2009.png'] = { colors: ['#32939C', '#FFC001'],
    about: "The badge has no border of its own: the oryx's two horns are its sides, and the face is the point of the shield. Between them stands a wall with the city's name on it in Arabic, أبوظبي. It is there for Qasr al-Hosn, the oldest building in Abu Dhabi, which began in the 18th century as a watchtower guarding the island's fresh water and grew into the rulers' fort. The animal had news of its own. In 2007 the emirate set up a program to put Arabian oryx back into its southern desert, and 98 of them were let go at Umm al-Zumoul that year.",
    svg: () => { const T = '#32939C', TL = '#5FBCC2', TD = '#1D666F', Y = '#FFC001', YL = '#FFE07A', K = '#0A2126', H = '#24343A', HL = '#5E777E', HH = '#A9BFC3', W = '#FFFFFF', WS = '#D6E3E2', WD = '#9DB6B7', AR = 'Dubai, Arial, sans-serif', FN = 'Rockwell, Georgia, serif';
      const HORN = tube([[222, 412], [150, 334], [78, 214], [34, 86], [16, -66]], [58, 53, 46, 34, 7]);
      const LE = curve([[34, 40], [58, 130], [96, 226], [148, 316], [214, 396]]), WALL = 'M' + LE.map(P).join(' L') + ' L' + LE.slice().reverse().map(([x, y]) => P([500 - x, y])).join(' L') + ' Z';
      const MER = range(7, i => { const x = 49 + i * 67; return `M${x - 25},62 V22 C${x - 25},2 ${x - 10},-4 ${x},-20 C${x + 10},-4 ${x + 25},2 ${x + 25},22 V62 Z `; });
      const FACE = 'M250,376 C292,376 322,392 330,420 C336,446 322,476 312,506 C304,536 304,566 292,588 C280,606 266,612 250,612 C234,612 220,606 208,588 C196,566 196,536 188,506 C178,476 164,446 170,420 C178,392 208,376 250,376 Z';
      const EAR = 'M184,424 C160,396 116,386 74,398 C88,432 132,460 180,458 Z';
      const sil = (c, w) => mir(p(HORN.d, c, w, c) + p(EAR, c, w, c)) + [WALL, MER, FACE].map(d => p(d, c, w, c)).join('');
      const ar = (f, e = '', dy = 0) => text(250, 188 + dy, 124, f, AR, 'أبوظبي', ' font-weight="700"' + e);
      const nm = (f, e = '', dy = 0) => text(250, 296 + dy, 74, f, FN, 'ORYX', fit(196) + ' font-weight="800"' + e);
      return `<defs>${lin('adw', [[0, T], [1, TD]])}${lin('ady', [[0, YL], [.55, Y], [1, '#F2A900']])}<clipPath id="adhc"><path d="${HORN.d}"/></clipPath></defs>` + box(-30, -92, 560, 730) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        // the wall
        + p(MER, T, 9, K) + ln(range(7, i => { const x = 49 + i * 67; return `M${x - 14},44 V24 C${x - 14},12 ${x - 6},6 ${x - 1},-2 `; }), TL, 6) + p(WALL, 'url(#adw)', 9, K)
        + clip('adwc', WALL, ln('M0,58 H500', K, 15) + ln('M0,56 H500', Y, 8) + range(8, r => range(9, i => ln(`M${20 + i * 62 + (r % 2) * 30},${88 + r * 40} h${20 + (i * 7 + r * 5) % 14}`, (i + r) % 3 ? TD : TL, 5, ' opacity=".7"'))))
        + ar(K, halo(K, 24), 5) + ar(K, halo(K, 20)) + ar('url(#ady)') + nm(K, halo(K, 20), 5) + nm(K, halo(K, 16)) + nm(W)
        // the horns, ringed most of the way up
        + mir(p(HORN.d, H, 10, K) + `<g clip-path="url(#adhc)">` + ln(HORN.side(-.75), K, 13) + ln(HORN.side(.42, 0, .92), HL, 9) + ln(HORN.side(.6, 0, .9), HH, 3.5) + ln(range(15, i => HORN.rib(.06 + i * .042, -1, 1, .03)), K, 6) + '</g>')
        // the face
        + mir(p(EAR, W, 9, K) + p('M172,434 C150,414 120,406 96,408 C112,432 144,446 176,446 Z', H) + ln('M90,404 C120,400 150,408 172,426', WS, 5))
        + p(FACE, W, 10, K) + clip('adfc', FACE, mir(ln('M178,420 C176,450 194,480 200,510 C206,550 208,580 222,600', WS, 18))
          + p('M250,366 C274,384 292,398 288,428 C284,458 268,474 264,500 L250,520 L236,500 C232,474 216,458 212,428 C208,398 226,384 250,366 Z', H) + p('M250,380 C264,394 274,406 270,428 C266,450 256,462 250,480 Z', HL, 0, 'none', ' opacity=".5"')
          + p('M250,528 C270,528 288,544 294,566 C286,590 270,600 250,600 C230,600 214,590 206,566 C212,544 230,528 250,528 Z', H) + ln('M222,548 C236,538 264,538 278,548', HL, 6)
          + mir(p('M176,436 C196,436 214,448 220,466 C214,476 206,478 200,492 C202,516 204,530 200,546 L184,500 L168,450 Z', H))) + p(FACE, 'none', 6, K)
        + mir(p('M190,452 C200,446 212,452 216,464 C206,470 194,466 190,452 Z', Y, 4, K) + dot(203, 459, 4.6, K) + ln('M232,566 C234,574 240,576 244,572', WD, 6)) + ln('M250,578 V592', WD, 5); } };

  // ---------- Dakar: the tree that grows both ways ----------
  out['dakar_baobabs_2009.png'] = { colors: ['#12813F', '#F2B705'],
    about: "Stories told across Africa say the baobab was pulled up and put back upside down, sometimes by a god it had annoyed, because its bare branches look so much like roots. The 2009 crest takes them at their word: what is under the ground is the same as what is above it, and the club's name runs along the line between. The baobab stands on Senegal's coat of arms, across from a lion.",
    svg: () => { const G = '#12813F', GL = '#3DAE5C', GH = '#9BDC8B', GD = '#0A5429', GX = '#063319', Y = '#F2B705', YL = '#FFDF73', YH = '#FFF2BF', YD = '#B97F04', O = '#EE8A1C', BK = '#8B5A2F', BL = '#BB8349', BH = '#E3B87C', BD = '#573317', K = '#150F08', W = '#FFFFFF', C = '#FFF9E6', FN = 'Cooper Black, Rockwell Extra Bold, serif';
      const OV = r => `M${28 - r},270 A${222 + r},${306 + r} 0 0 1 ${472 + r},270 A${222 + r},${306 + r} 0 0 1 ${28 - r},270 Z`;
      const limb = [
        tube([[250, 250], [248, 150], [254, 60]], [70, 40, 12]), tube([[232, 230], [208, 150], [186, 82], [180, 30]], [66, 42, 26, 10]), tube([[204, 128], [162, 92], [140, 58]], [30, 20, 9]),
        tube([[214, 236], [168, 176], [112, 140], [72, 128]], [60, 40, 26, 10]), tube([[150, 164], [104, 178], [66, 186]], [28, 20, 9])];
      const TR = 'M186,300 C194,262 196,236 176,196 L250,150 L324,196 C304,236 306,262 314,300 Z';
      const wood = (c, w) => mir(limb.map(t => p(t.d, c, w, c)).join('')) + p(TR, c, w, c);
      const tree = (m, l, h, d) => wood(K, 12) + wood(m, 0) + mir(limb.map((t, i) => ln(t.side(i ? .5 : .3, .06, .9), l, 9 - i) + ln(t.side(-.62, .06, .86), d, 7)).join('') + ln('M206,292 C212,256 210,226 196,200', l, 10) + ln('M210,284 C216,250 214,226 202,204', h, 4) + ln('M232,292 C236,250 230,220 222,196', d, 6));
      const leaf = (x, y, s, r = 0) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, p('M-52,14 C-66,-6 -50,-28 -30,-26 C-22,-46 10,-48 20,-32 C42,-38 62,-18 52,4 C54,22 34,30 18,24 C2,34 -20,32 -28,24 C-38,28 -48,24 -52,14 Z', G, 9, K), p('M-42,2 C-46,-12 -36,-20 -24,-18 C-16,-36 8,-36 18,-24 C32,-28 44,-18 42,-6 C20,-14 -10,-12 -42,2 Z', GL), ln('M-28,-8 l8,-5 M-6,-20 l10,-2 M20,-14 l10,2', GH, 5), ln('M-30,16 l12,-6 M0,18 l12,-8 M28,12 l10,-6', GD, 5));
      const LP = [[62, 124, .95, -10], [66, 190, .74, 0], [130, 52, 1, -8], [186, 14, 1.06, -4]];
      const LV = mir(LP.map(a => leaf(...a)).join('')) + leaf(250, 40, 1.12);
      const LS = (c, w) => mir([...LP, [250, 40, 1.12]].map(([x, y, s]) => `<ellipse cx="${x}" cy="${y - 4}" rx="${n1(56 * s)}" ry="${n1(34 * s)}" fill="${c}" stroke="${c}" stroke-width="${w}"/>`).join(''));
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, onPath('dkn', 122, f, FN, 'BAOBABS', 512, e));
      const sil = (c, w) => p(OV(0), c, w, c) + LS(c, w) + nm(c, halo(c, w + 10));
      const PL = 'M158,508 Q250,532 342,508 L330,562 Q250,586 170,562 Z';
      return `<defs><path id="dkn" d="M-60,322 Q250,298 560,322"/><path id="dkd" d="M150,556 Q250,582 350,556"/>${lin('dks', [[0, O], [.32, Y], [1, YL]])}${lin('dkg', [[0, G], [.6, GD], [1, GX]])}${lin('dkl', [[0, W], [.5, C], [1, YL]])}</defs>` + box(-44, -62, 588, 672) + sil(K, 52) + sil(W, 34) + sil(K, 14)
        + p(OV(0), G, 9, K) + p(OV(-13), Y) + p(OV(-19), K)
        + clip('dkc', OV(-24), p('M0,-60 H500 V290 H0 Z', 'url(#dks)') + range(7, i => { const a = -180 + i * 30; return p(`M250,290 L${P([250 + 420 * Math.cos(rad(a)), 290 + 420 * Math.sin(rad(a))])} L${P([250 + 420 * Math.cos(rad(a + 11)), 290 + 420 * Math.sin(rad(a + 11))])} Z`, YH, 0, 'none', ' opacity=".45"'); }) + p('M0,288 H500 V600 H0 Z', 'url(#dkg)') + ln('M0,372 H500 M0,436 H500 M0,500 H500', GD, 12, ' stroke-dasharray="26 22" opacity=".6"')
          // the same tree again, under the ground
          + g('matrix(1 0 0 -1 0 580)', tree(Y, YL, YH, YD)))
        + tree(BK, BL, BH, BD) + LV
        + nm(K, halo(K, 30), 7) + nm(K, halo(K, 26)) + nm(GD, halo(GD, 8), 4) + nm('url(#dkl)')
        + p(PL, K, 12, K) + p(PL, G) + ln('M166,518 Q250,540 334,518', GL, 4) + onPath('dkd', 44, YL, FN, 'DAKAR', 142, halo(K, 7)); } };

  // ---------- the 2009 All-Star Game, Wellington: the colossal squid ----------
  out['allstar_2009.png'] = { colors: ['#C8324A', '#0F2C4F', '#F4B73B', '#4FB3BF'],
    about: "Wellington hosts the 2009 All-Star Game, and one of the city's best-known residents lives in a tank. In February 2007 a fishing boat working the Ross Sea, off Antarctica, brought up a colossal squid along with its toothfish. It weighed 495 kilograms and measured 4.2 meters. Scientists thawed and examined it in April 2008 for Te Papa, the national museum on the Wellington waterfront, and it went on show there that December. This one has been let out for the game, and holds the four stars of the Southern Cross as New Zealand's flag shows them, red with a white edge.",
    svg: () => { const R = '#C8324A', RL = '#E8697A', RH = '#FFB4B4', RD = '#8E1B37', RX = '#5A0D28', N = '#0F2C4F', K = '#0B1630', Y = '#F4B73B', YL = '#FFE08A', B = '#4FB3BF', W = '#FFFFFF', C = '#FFF4E0', FN = 'Gill Sans Ultra Bold, Arial Black, sans-serif', F2 = 'Rockwell, Georgia, serif';
      const FIN = 'M250,-88 C204,-84 120,-28 84,38 C68,76 96,110 136,116 C176,120 206,140 214,166 L250,170 Z';
      const MAN = 'M250,-84 C284,-40 332,46 356,142 C370,206 374,262 368,316 Q250,352 132,316 C126,262 130,206 144,142 C168,46 216,-40 250,-84 Z';
      const HEAD = 'M160,322 C150,352 152,392 172,420 H328 C348,392 350,352 340,322 Z';
      const PL = 'M42,528 Q250,566 458,528 L446,622 Q250,658 54,622 Z';
      const arm = [
        tube([[178, 404], [120, 444], [48, 424], [10, 362], [16, 292], [60, 260], [100, 282], [98, 312]], [54, 52, 45, 38, 31, 25, 18, 11]),
        tube([[196, 414], [140, 486], [50, 506], [-34, 488], [-84, 432], [-80, 366], [-36, 340], [-4, 366], [-10, 394]], [54, 52, 46, 39, 32, 27, 22, 16, 10]),
        tube([[216, 420], [190, 500], [120, 560], [40, 572], [-22, 556], [-34, 526], [-10, 516]], [52, 50, 44, 35, 26, 18, 11]),
        tube([[236, 420], [232, 500], [206, 570], [160, 610]], [48, 46, 38, 20])];
      const star5 = (x, y, q) => 'M' + range(10, i => (i ? ' L' : '') + P([x + (i % 2 ? q * .45 : q) * Math.cos(rad(-90 + i * 36)), y + (i % 2 ? q * .45 : q) * Math.sin(rad(-90 + i * 36))])) + ' Z';
      const ST = [[62, 324, 37], [438, 324, 37], [-34, 416, 35], [534, 416, 35]];
      const sil = (c, w) => mir(p(FIN, c, w, c) + arm.map(a => p(a.d, c, w, c)).join('') + dot(148, 368, 52, c, w, c)) + [MAN, HEAD, PL].map(d => p(d, c, w, c)).join('') + ST.map(q => p(star5(...q), c, w + 6, c)).join('');
      const suck = (a, n, off, t0, t1) => range(n, i => { const [x, y] = a.at(t0 + (t1 - t0) * i / (n - 1), off); return dot(x, y, 8.5 - 5 * i / n, C, 3.5, K); });
      const armD = (a, i) => p(a.d, R, 9, K) + ln(a.side(-.45, .05, .95), RL, 9) + ln(a.side(-.6, .1, .8), RH, 3.5) + ln(a.side(.86, 0, .95), RD, 7) + suck(a, 11, .4, .2, .93);
      const tx = (y, z, w, t, f, e = '') => text(250, y, z, f, FN, t, fit(w) + e);
      const words = (f, e = '', dy = 0) => tx(132 + dy, 78, 128, 'ALL', f, e) + tx(212 + dy, 86, 196, 'STAR', f, e) + tx(292 + dy, 78, 206, 'GAME', f, e);
      let s = 2009; const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
      return `<defs>${lin('wqm', [[0, RL], [.35, R], [1, RD]])}${lin('wqt', [[0, W], [.55, C], [1, YL]])}<path id="wqp" d="M40,602 Q250,640 460,602"/></defs>` + box(-114, -104, 728, 770) + sil(K, 50) + sil(W, 32) + sil(K, 13)
        + mir(p(FIN, R, 9, K) + clip('wqf', FIN, ln('M96,96 C130,112 190,110 226,166', RD, 22) + ln('M112,14 C140,-28 190,-62 236,-74', RL, 10) + ln('M108,70 L204,40 M128,24 L214,2 M124,100 L200,84', RD, 5)))
        // the flag's stars, and the arms coiled round them
        + ST.map(([x, y, q]) => p(star5(x, y, q), W, 14, K) + p(star5(x, y, q), W, 5, W) + p(star5(x, y, q - 8), '#D3203B')).join('')
        + mir([0, 1, 2, 3].map(i => armD(arm[i], i)).join(''))
        // the head and its eyes
        + p(HEAD, R, 9, K) + p('M214,352 Q250,338 286,352 L276,380 Q250,390 224,380 Z', RD, 6, K) + ln('M232,358 Q250,352 268,358', RL, 5)
        + mir(dot(148, 368, 50, RL, 9, K) + dot(148, 368, 38, C, 7, K) + dot(152, 370, 28, Y, 5, K) + dot(144, 360, 9, YL) + dot(155, 371, 18, K) + dot(147, 361, 6, W) + p('M94,338 C116,308 176,306 200,336 C172,336 128,336 94,338 Z', RD, 7, K))
        // the mantle
        + p(MAN, 'url(#wqm)', 9, K) + clip('wqc', MAN, ln('M360,150 C374,216 376,270 372,330', RX, 26, ' opacity=".55"') + ln('M160,150 C146,214 142,262 146,310', RL, 13) + ln('M172,122 C186,72 214,8 238,-34', RH, 7) + range(54, () => { const y = -20 + r() * 340, x = 140 + r() * 220; return dot(x, y, 2.4 + r() * 4, r() > .5 ? RD : RL, 0, 'none', ' opacity=".75"'); }) + ln('M120,318 Q250,354 380,318', RX, 18)) + p(MAN, 'none', 6, K) + p(star5(250, 26, 25), Y, 7, K) + dot(246, 22, 5, YL)
        + words(K, halo(K, 24), 5) + words(K, halo(K, 20)) + words('url(#wqt)')
        + p(PL, N, 9, K) + p('M54,540 Q250,577 446,540 L436,612 Q250,646 64,612 Z', 'none', 5, B) + onPath('wqp', 53, C, F2, 'WELLINGTON 2009', 366, ' font-weight="800"'); } };
  return out;
};
