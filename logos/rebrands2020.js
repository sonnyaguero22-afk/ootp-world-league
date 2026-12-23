// 2020: new marks for Accra, Shanghai, Munich, Dubai and Vienna, and the All-Star Game in Omaha.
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

  // ---------- Accra: a chief's umbrella with the black star on it ----------
  out['accra_black_stars_2020.png'] = { colors: ['#111111', '#FCD116'],
    about: "A chief in Ghana goes out in state under an umbrella, a great domed one with a fringe, and people can tell from far off that somebody important is coming. The 2020 crest gives one to the Black Stars. The star of the flag is set on the front of the canopy, a band of kente runs round the rim, and the name is on the cloth that hangs below it. The club has worn its star on a stool, a pennant, a gold weight and a spider. This time the star gets the shade.",
    svg: () => { const Y = '#FCD116', YL = '#FFE98A', YD = '#D69A0C', K = '#111111', KL = '#3B3936', KH = '#6A665F', R = '#CE1126', G = '#0B7A46', C = '#FFF6D8', FN = 'Rockwell" font-weight="900';
      const A = [250, 48], th = i => -90 + i * 180 / 7, RX = 238, rim = (a, dy = 0, k = 1) => [250 + RX * k * Math.sin(rad(a)), 262 + dy + 44 * k * Math.cos(rad(a))];
      // a rib of the canopy, from the crown to the rim
      const rib = a => { const s = Math.sin(rad(a)) * RX, q = rim(a), b = [250 + s * .6, 46 + 22 * Math.cos(rad(a))], c = [250 + s * 1.03, 132 + 30 * Math.cos(rad(a))]; return t => [0, 1].map(m => A[m] * (1 - t) ** 3 + 3 * b[m] * t * (1 - t) ** 2 + 3 * c[m] * t * t * (1 - t) + q[m] * t ** 3); };
      const strip = (a0, a1, t0, t1) => 'M' + range2(17, i => P(rib(a0)(t0 + (t1 - t0) * i / 16))).concat(range2(9, i => P(rib(a0 + (a1 - a0) * i / 8)(t1))), range2(17, i => P(rib(a1)(t1 + (t0 - t1) * i / 16))), range2(9, i => P(rib(a1 + (a0 - a1) * i / 8)(t0)))).join(' L') + ' Z';
      const DOME = strip(-90, 90, 0, 1);
      const gores = range(7, i => p(strip(th(i), th(i + 1), 0, 1), i % 2 ? 'url(#ac20g)' : 'url(#ac20h)', 5, K) + p(strip(th(i) + 3, th(i) + 8, .2, .8), YL, 0, 'none', ' opacity=".8"'));
      const kente = range(28, i => { const a = -90 + i * 180 / 28, b = a + 180 / 28, m = i % 4; return p(strip(a, b, .87, 1), [K, R, Y, G][m], 3, K) + (m === 0 ? p(strip(a + 1.6, b - 1.6, .915, .955), Y) : m === 2 ? p(strip(a + 1.6, b - 1.6, .915, .955), K) : ''); });
      const VH = 88, arcY = (dy, a0 = -90, a1 = 90, n = 40) => range2(n + 1, i => P(rim(a0 + (a1 - a0) * i / n, dy)));
      const flap = i => `M${arcY(0, th(i), th(i + 1), 8).join(' L')} L${P(rim(th(i + 1), VH - 12))} Q${P(rim((th(i) + th(i + 1)) / 2, VH + 14))} ${P(rim(th(i), VH - 12))} Z`;
      const VAL = range(7, flap);
      const fringe = range(57, i => { const a = -88 + i * 176 / 56, u = ((a + 90) % (180 / 7)) / (180 / 7), dip = VH - 12 + 13 * 4 * u * (1 - u), q = rim(a, dip - 4), z = rim(a, dip + 26); return ln(`M${P(q)} L${P(z)}`, i % 2 ? YD : Y, 6.4); });
      const FR = 'M' + arcY(VH - 20).join(' L') + ' L' + arcY(VH + 30).reverse().join(' L') + ' Z';
      const ST = star5(250, 178, 118, .46), arm = range(10, i => { const q = i % 2 ? .46 * 118 : 118; return p(`M250,178 L${P(at(250, 178, q, -90 + i * 36))} L${P(at(250, 178, i % 2 ? 118 : .46 * 118, -54 + i * 36))} Z`, i % 2 ? KL : K); });
      const FIN = 'M250,-34 C262,-14 262,-4 257,6 C274,10 274,28 260,32 L268,56 H232 L240,32 C226,28 226,10 243,6 C238,-4 238,-14 250,-34 Z';
      const POLE = 'M240,300 H260 V528 L250,548 L240,528 Z';
      const nm = (y, s, f, e = '') => text(250, y, s, f, FN, 'ACCRA', fit(236) + e);
      const all = (c, w) => p(DOME, c, w, c) + p(FR, c, w, c) + p(FIN, c, w, c) + p(POLE, c, w, c) + text(250, 504, 74, c, FN, 'ACCRA', fit(236) + halo(c, w + 14));
      return `<defs>${lin('ac20g', [[0, YL], [.35, Y], [1, YD]])}${lin('ac20h', [[0, Y], [.5, '#EDB411'], [1, YD]])}${lin('ac20k', [[0, KL], [.5, K], [1, K]])}${lin('ac20t', [[0, YL], [.5, Y], [1, YD]])}<path id="ac20a" d="M${arcY(64, -72, 72).join(' L')}"/></defs>` + box(-14, -62, 528, 640) + sil(all, K)
        + p(POLE, 'url(#ac20t)', 7, K) + p('M' + arcY(20).join(' L') + ' L' + arcY(VH + 4).reverse().join(' L') + ' Z', '#2A1C04') + fringe
        + p(VAL, 'url(#ac20k)', 6, K) + range(7, i => ln(`M${P(rim(th(i) + 2.4, VH - 19))} Q${P(rim((th(i) + th(i + 1)) / 2, VH + 5))} ${P(rim(th(i + 1) - 2.4, VH - 19))}`, YD, 4))
        + gores + kente + p(DOME, 'none', 9, K)
        + p(ST, K, 22, K) + p(ST, YL, 10, YL) + p(ST, K, 5, K) + arm + ln(range(5, i => `M250,178 L${P(at(250, 178, 112, -90 + i * 72))} `), KH, 3)
        + p(FIN, 'url(#ac20t)', 8, K) + ln('M247,-14 C244,-6 246,0 248,4 M240,16 H252 M243,46 L247,34', C, 4)
        + onPath('ac20a', 58, K, FN, 'BLACK STARS', 398, halo(K, 14)) + onPath('ac20a', 58, 'url(#ac20t)', FN, 'BLACK STARS', 398)
        + nm(504, 74, K, halo(K, 20)) + nm(500, 74, 'url(#ac20t)'); } };

  // ---------- Shanghai: the dragon on the pillar under the elevated road ----------
  out['shanghai_dragons_2020.png'] = { colors: ['#008CC1', '#BE1E2D'],
    about: "Where the Yan'an and the North-South elevated roads cross, near People's Square, one pillar is thicker than the others and has dragons all over it. The story goes that in 1995 the builders could not drive its piles down, until a monk told them they were on top of a sleeping dragon and would have to decorate the pillar in its honor. In some tellings he died a few days later for giving away its address. Officials have called it all fiction, and its sculptor, Zhao Zhirong, is reported to have had another idea: the whole road system is one giant dragon running through the city. The real pillar has nine big dragons. This one has a single dragon, and he holds up the club's name.",
    svg: () => { const B = '#008CC1', BL = '#4CC3EC', BH = '#B5EAFB', BD = '#005E8C', BX = '#01344F', R = '#BE1E2D', RL = '#EA4B50', RD = '#7E0E1B', K = '#0A1420', W = '#FFFFFF', SD = '#A9B6C1', SX = '#6E7E8C', Y = '#F4B93A', YL = '#FFE39A', YD = '#B87A12', FN = 'Franklin Gothic Heavy';
      // the coil: x swings round the pillar, y runs down it; the front half of each turn has cos(f) > 0
      const f0 = -20, f1 = 806, X = f => 250 + 138 * Math.sin(rad(f)), YY = f => 218 + (f - f0) * .345, wd = f => f < 520 ? 64 : 64 - 46 * (f - 520) / 286;
      const nor = f => { const a = [X(f - 2), YY(f - 2)], b = [X(f + 2), YY(f + 2)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
      const pt = (f, o) => { const n = nor(f), r = wd(f) / 2; return [X(f) + n[0] * o * r, YY(f) + n[1] * o * r]; };
      const seg = (a, b, u = 1, v = -1) => { const n = Math.ceil((b - a) / 6), F = range2(n + 1, i => a + (b - a) * i / n); return 'M' + F.map(f => P(pt(f, u))).concat(F.slice().reverse().map(f => P(pt(f, v)))).join(' L') + ' Z'; };
      const spikes = (a, b) => range(Math.floor((b - a) / 15), i => { const f = a + 7 + i * 15, q = pt(f - 6, .9), z = pt(f + 6, .9), t = pt(f + 5, 1.62); return p(`M${P(q)} L${P(t)} L${P(z)} Z`, R, 5, K); });
      const edge = (a, b, o) => 'M' + range2(Math.round((b - a) / 5) + 1, i => P(pt(a + i * 5, o))).join(' L');
      const skin = (a, b, back) => spikes(a, b) + p(seg(a, b), back ? BD : 'url(#sh20b)') + ln(edge(a, b, 1), K, 8) + ln(edge(a, b, -1), K, 8) + (back ? p(seg(a, b, -.42, -.9), '#C9963C') + ln(edge(a, b, -.42), K, 4) : p(seg(a, b, -.42, -.9), YL) + range(Math.floor((b - a) / 9) - 2, i => ln(`M${P(pt(a + i * 9, -.42))} L${P(pt(a + i * 9 + 3, -.9))}`, YD, 3)) + ln('M' + range2(Math.floor((b - a) / 4) + 1, i => P(pt(a + i * 4, -.42))).join(' L'), K, 4)
        + range(Math.floor((b - a) / 11) - 1, i => [.62, .12].map((o, j) => { const f = a + 4 + i * 11 + j * 5.5; return ln(`M${P(pt(f, o + .24))} Q${P(pt(f + 9, o))} ${P(pt(f, o - .24))}`, j ? BX : BD, 3.4); }).join('')) + ln('M' + range2(Math.floor((b - a) / 4) + 1, i => P(pt(a + i * 4, .82))).join(' L'), BL, 4));
      const PIL = 'M130,118 C160,150 176,176 178,214 V486 H322 V214 C324,176 340,150 370,118 Z', FOOT = 'M136,486 H364 L384,560 H116 Z';
      const TUFT = 'M374,506 C362,482 372,452 404,424 C402,440 406,448 414,454 C424,450 434,448 446,450 C432,462 432,472 434,484 C426,506 404,520 384,516 Z';
      const DECK = 'M-22,12 L4,-4 H496 L522,12 V96 L486,126 H14 L-22,96 Z';
      const HD = 'translate(26 152) scale(1.08)';
      const UP = 'M206,34 C190,14 160,2 126,12 C108,18 98,30 84,36 C66,38 56,24 34,22 C10,22 -8,40 -4,62 C-2,76 8,84 22,84 C52,80 84,84 112,100 L150,120 L206,126 C214,96 216,66 206,34 Z', LO = 'M106,96 C84,104 58,106 32,102 C22,108 24,122 36,130 C62,146 110,150 146,140 L190,128 L150,96 Z';
      const MANE = 'M150,16 C176,-14 208,-24 246,-22 C232,-10 226,2 226,12 C244,8 260,12 276,24 C256,28 244,38 240,48 C256,50 268,60 276,76 C258,74 244,78 236,88 C248,96 254,108 254,124 C236,114 220,114 206,122 C206,138 198,152 182,164 C178,150 168,142 154,138 L130,70 Z';
      const HORN = 'M128,14 C130,-14 142,-40 170,-60 C170,-46 168,-36 164,-26 C178,-38 196,-44 214,-42 C200,-30 178,-14 160,14 Z';
      const WH = tube([[14, 40], [-14, 20], [-34, 40], [-30, 78], [-46, 104]], [9, 9, 7, 5, 2]), BRD = 'M44,132 C40,150 28,162 10,166 C20,170 32,170 40,166 C40,176 36,184 30,190 C56,186 76,168 84,142 Z';
      const TF = 'M176,14 C200,16 224,26 240,44 C230,44 222,48 218,54 C232,62 242,74 246,90 C234,84 224,84 216,88 C224,100 226,116 220,132 C212,124 204,122 194,126 C200,106 198,92 186,84 C196,76 198,64 190,52 C194,40 190,26 176,14 Z';
      const headSil = (c, w) => g(HD, [UP, LO, MANE, HORN, WH.d, BRD].map(d => p(d, c, w, c)).join(''));
      const all = (c, w) => p(DECK, c, w, c) + p(PIL, c, w, c) + p(FOOT, c, w, c) + p(TUFT, c, w, c) + p(seg(f0, f1), c, w + 6, c) + headSil(c, w);
      const cj = (f, e = '') => text(250, 550, 66, f, 'Microsoft YaHei', '上海', ' font-weight="700"' + e);
      const nm = (y, f, e = '') => text(250, y, 100, f, FN, 'DRAGONS', fit(452) + e);
      return `<defs>${lin('sh20b', [[0, BL], [.4, B], [1, BD]], 'gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="390" y2="0"')}${lin('sh20p', [[0, SX], [.18, SD], [.42, W], [.7, SD], [1, SX]], 'x1="0" x2="1"')}${lin('sh20d', [[0, RL], [.3, R], [1, RD]])}${lin('sh20h', [[0, BL], [.45, B], [1, BD]])}${lin('sh20y', [[0, YL], [.5, Y], [1, YD]])}</defs>` + box(-48, -30, 596, 616) + sil(all, K)
        + skin(90, 270, 1) + skin(450, 630, 1)
        + p(PIL, 'url(#sh20p)', 9, K) + ln('M178,214 H322 M178,470 H322', SX, 5) + p(DECK, 'url(#sh20d)', 9, K) + ln('M6,8 H494', RL, 6) + ln('M22,114 H478', K, 5)
        + p(FOOT, 'url(#sh20d)', 9, K)
        + skin(-20, 90) + skin(270, 450) + skin(630, 806) + p(TUFT, 'url(#sh20d)', 8, K) + ln('M384,494 C396,480 402,466 402,450 M392,500 C408,494 418,486 424,476', RL, 4)
        + nm(92, K, halo(K, 14)) + nm(88, W) + cj(K, halo(K, 12)) + cj(YL)
        + headSil(K, 12) + g(HD, p(MANE, 'url(#sh20d)', 8, K) + ln('M176,10 C196,-6 214,-12 230,-14 M190,34 C216,26 236,24 256,26 M190,66 C216,60 238,62 256,68 M186,96 C206,92 224,96 240,106', RL, 5)
          + p(LO, 'url(#sh20h)', 8, K) + p('M150,122 L112,100 C84,84 52,80 26,84 C30,98 38,104 52,106 C84,110 118,112 150,122 Z', RD, 5, K) + p('M50,104 C70,92 92,94 112,104 C96,112 70,112 50,104 Z', RL)
          + p(BRD, 'url(#sh20y)', 7, K) + p(HORN, 'url(#sh20y)', 8, K) + ln('M140,6 C144,-14 150,-28 160,-40', YL, 5)
          + p(UP, 'url(#sh20h)', 8, K) + p('M200,40 C176,20 150,14 128,24 C112,32 100,44 84,48 C66,50 52,40 34,36 C60,34 70,40 84,36 C100,30 108,16 128,12 C160,4 190,20 206,34 Z', BH)
          + ['M18,82 L26,104 L38,82 Z', 'M66,84 L72,100 L82,86 Z', 'M96,92 L100,106 L110,98 Z'].map(d => p(d, W, 4, K)).join('') + p('M36,106 L44,88 L52,108 Z', W, 4, K)
          + dot(14, 52, 7, BX) + ln('M4,66 C20,72 60,66 96,78', BD, 5) + p('M108,52 C118,34 146,34 156,54 C142,64 120,64 108,52 Z', K, 7, K) + p('M114,51 C122,40 142,40 149,53 C138,59 122,59 114,51 Z', Y) + p('M130,42 L136,50 L131,59 L126,50 Z', K) + p('M100,42 C114,20 144,20 164,42 L158,48 C140,34 120,34 106,50 Z', R, 5, K)
          + range(6, i => { const q = [[176, 60], [196, 76], [170, 84], [192, 104], [166, 108], [140, 86]][i]; return ln(`M${q[0] - 9},${q[1] - 6} q14,4 10,16`, BD, 5); }) + p(TF, 'url(#sh20d)', 7, K) + ln('M196,34 C208,38 216,44 222,52 M200,72 C210,74 218,80 224,88', RL, 4) + p(WH.d, 'url(#sh20y)', 5, K)); } };

  // ---------- Munich: an illuminated initial M, and the monk is its middle stroke ----------
  out['munich_monks_2020.png'] = { colors: ['#111111', '#FFEA01'],
    about: "The name Munich comes from the monks, and monks copied books, so the 2020 crest is the first letter of one: a big painted M, with hops growing up through it and a monk for its middle stroke. Scribes liked to build their capitals out of people, animals and plants. Munich is a good place to see the real ones. When Bavaria closed its monasteries in 1803 their libraries came to the city, about 2,000 manuscripts from Tegernsee alone, and they are still in the Bavarian State Library. One that arrived that year, from Benediktbeuern, was the Carmina Burana, a book of songs largely about drinking, gambling and love.",
    svg: () => { const Y = '#FFEA01', YL = '#FFF9B0', YD = '#E5AE00', YX = '#A87500', K = '#111111', KL = '#35322C', KH = '#6B665A', C = '#FFF8DC', CD = '#E3CF96', V = '#4E8A3A', VL = '#9CCB5B', VD = '#2B5722', SK = '#F0BE95', SKD = '#C98A5E', RD = '#C5281F';
      const mir = s => s + g('translate(500 0) scale(-1 1)', s);
      const FRM = 'M44,56 H456 V516 Q456,544 428,544 H72 Q44,544 44,516 Z';
      const BOW = 'M250,96 C214,48 138,34 84,72 C24,116 0,196 6,274 C12,350 50,408 112,424 C140,430 162,418 172,398 C146,404 122,392 116,362 C108,306 108,222 128,168 C144,126 200,112 250,150 Z';
      const MONK = 'M250,-14 C216,-2 194,38 192,92 C191,118 198,136 196,160 C190,240 190,330 176,424 H324 C310,330 310,240 304,160 C302,136 309,118 308,92 C306,38 284,-2 250,-14 Z';
      const HOP = (x, y, s, a) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M0,-6 C24,-4 30,22 24,42 C18,62 8,72 0,80 C-8,72 -18,62 -24,42 C-30,22 -24,-4 0,-6 Z', VL, 7, K) + [8, 26, 44].map((q, i) => { const w = 25 - i * 5; return ln(`M${-w},${q} Q${-w / 2},${q + 18} 0,${q + 6} Q${w / 2},${q + 18} ${w},${q}`, VD, 4.5); }).join('') + ln('M0,58 V72', VD, 4.5));
      const LEAF = (x, y, s, a) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M0,0 C-10,-14 -30,-14 -40,-30 C-28,-32 -24,-36 -24,-44 C-14,-40 -10,-44 0,-68 C10,-44 14,-40 24,-44 C24,-36 28,-32 40,-30 C30,-14 10,-14 0,0 Z', V, 7, K) + ln('M0,-4 V-50 M0,-14 L-24,-30 M0,-14 L24,-30', VL, 4));
      const VINE = 'M150,428 C132,392 172,356 164,318 C158,292 134,290 138,262 C140,232 154,226 152,196';
      const nm = (f, e = '', dy = 0) => text(250, 520 + dy, 88, f, 'Old English Text MT', 'München', fit(330) + e);
      const all = (c, w) => p(FRM, c, w, c) + mir(p(BOW, c, w, c)) + p(MONK, c, w, c);
      const diaper = range(9, i => range(9, j => { const x = 66 + j * 46 + (i % 2) * 23, y = 80 + i * 40; return p(`M${x},${y - 9} L${x + 9},${y} L${x},${y + 9} L${x - 9},${y} Z`, YL); }));
      return `<defs>${lin('mu20f', [[0, Y], [.6, '#FFDD00'], [1, YD]])}${lin('mu20k', [[0, KL], [.5, K], [1, '#050505']])}${lin('mu20c', [[0, '#4A453B'], [.4, '#211F1B'], [1, K]])}</defs>` + box(-22, -36, 544, 610) + sil(all, K)
        + p(FRM, 'url(#mu20f)', 9, K) + clip('mu20a', FRM, diaper + p('M44,440 H456 V544 H44 Z', K)) + ln('M58,440 V70 H442 V440', YX, 5)
        + mir(ln(VINE, VD, 12) + ln(VINE, V, 6))
        + mir(p(BOW, 'url(#mu20k)', 9, K) + ln('M204,82 C170,62 126,68 98,92 C46,136 22,200 26,272 C32,338 58,386 104,404', YL, 7) + p('M182,104 C144,96 110,124 90,164 C66,212 62,290 78,344 C84,364 92,378 104,386 C82,330 78,236 104,172 C120,134 146,112 182,104 Z', Y) 
          + [[74, 136], [48, 206], [46, 290], [66, 356]].map(([x, y], i) => ln(`M${x},${y + 24} q-14,-22 2,-44 M${x},${y + 4} q12,-4 12,-18`, C, 5) + dot(x + 1, y + 26, 5, C)).join('') + dot(154, 90, 8, RD, 4, K))
        + mir(HOP(152, 210, .86, -4) + LEAF(150, 368, .74, 14))
        + p(MONK, 'url(#mu20c)', 10, K) + ln('M250,6 C224,14 206,46 204,92', KH, 5)
        + p('M250,28 C222,34 212,66 214,96 C216,126 232,142 250,144 C268,142 284,126 286,96 C288,66 278,34 250,28 Z', '#050505', 5, K)
        + p('M250,44 C230,46 222,68 224,94 C226,118 238,132 250,134 C262,132 274,118 276,94 C278,68 270,46 250,44 Z', SK) + p('M250,44 C230,46 222,62 223,80 C234,66 266,66 277,80 C278,62 270,46 250,44 Z', SKD)
        + ln('M231,86 Q238,92 244,86 M256,86 Q262,92 269,86', K, 4.5) + ln('M250,88 L246,104 H253', SKD, 4) + p('M224,98 C230,106 238,108 250,106 C262,108 270,106 276,98 C278,124 266,142 250,146 C234,142 222,124 224,98 Z', '#8A5A2C', 4, K) + ln('M241,117 Q250,122 259,117', '#F0BE95', 4) + ln('M250,128 V140 M238,124 L242,134 M262,124 L258,134', '#5E3A18', 3.5)
        + p('M194,146 C212,166 288,166 306,146 L312,190 C286,208 214,208 188,190 Z', KL, 6, K)
        + p('M190,198 C192,232 214,252 250,252 V286 C214,294 186,284 182,250 Z', KL, 7, K) + p('M310,198 C308,232 286,252 250,252 V286 C286,294 314,284 318,250 Z', KL, 7, K) + ln('M198,226 C206,246 222,260 240,264 M302,226 C294,246 278,260 260,264', KH, 4)
        + ln('M184,312 Q250,326 316,312', K, 16) + ln('M184,312 Q250,326 316,312', CD, 9) + ln('M184,312 Q250,326 316,312', YX, 9, ' stroke-dasharray="3 9"') + ln('M276,322 V398 M290,320 V380', K, 13) + ln('M276,322 V398 M290,320 V380', CD, 7) + [340, 358, 376].map(y => dot(276, y, 6, CD, 3, K)).join('')
        + ln('M212,336 L204,420 M238,340 V420 M304,336 L308,420', '#4A453B', 5)
        + p('M44,424 H456 V442 H44 Z', Y, 7, K) + nm(Y); } };

  // ---------- Dubai: the palm island is a falcon ----------
  out['dubai_falcons_2020.png'] = { colors: ['#233F94', '#D8C18D', '#FFFFFF'],
    about: "From the air it is an island. Palm Jumeirah was built out of dredged sand from 2001 on, in the shape of a date palm: a trunk that joins it to the shore, 17 fronds, and round them a crescent about 11 kilometers long that keeps the waves off. On the 2020 badge the palm is a falcon. Its tail is the trunk, eight feathers on each side are fronds, its head is the seventeenth, and the crescent carries the name in Arabic, صقور دبي, the Falcons of Dubai. The last badge made feathers out of towers, so the club has now used up both the skyline and the coast.",
    svg: () => { const N = '#233F94', NL = '#4668CC', ND = '#152A6B', K = '#0A1536', S = '#D8C18D', SL = '#F3E6C4', SH = '#FFFBEF', SD = '#A98B50', SX = '#6E5628', W = '#FFFFFF', FN = 'Eras ITC" font-weight="700';
      const mir = s => s + g('translate(500 0) scale(-1 1)', s);
      const arcPts = (r, a, b, n = 60) => range2(n + 1, i => P(at(250, 250, r, a + (b - a) * i / n)));
      const DISC = 'M' + arcPts(250, 0, 360, 90).join(' L') + ' Z';
      const CRE = 'M' + arcPts(248, 152, 388).join(' L') + ` Q${P(at(250, 250, 240, 398))} ${P(at(250, 250, 214, 394))} L` + arcPts(182, 388, 152).join(' L') + ` Q${P(at(250, 250, 196, 146))} ${P(at(250, 250, 236, 146))} Z`;
      // eight fronds a side: each a long feather from the shoulder out toward the crescent
      const T0 = [[304, 118], [322, 126], [332, 144], [334, 164], [330, 184], [320, 204], [308, 222], [294, 238]];
      const FR = range2(8, i => { const b = T0[i], e = at(250, 258, [170, 172, 172, 172, 172, 170, 164, 152][i], -66 + i * 16.4), u = [e[0] - b[0], e[1] - b[1]], c = [b[0] + u[0] * .52 + u[1] * .1, b[1] + u[1] * .52 - u[0] * .1]; return tube([[250 + (b[0] - 250) * .7, 200 + (b[1] - 200) * .7], b, c, e], [26, 32, 33, 17]); });
      const BODY = 'M250,112 C284,128 300,160 298,206 C296,254 282,292 270,316 L300,424 H200 L230,316 C218,292 204,254 202,206 C200,160 216,128 250,112 Z';
      const HEAD = 'M290,160 C300,122 294,86 264,70 C234,56 204,66 190,88 C178,92 168,104 166,126 C178,118 188,118 198,122 C204,142 212,154 224,162 Z';
      const SHO = 'M276,140 C296,110 326,106 342,126 C350,154 338,200 306,244 C296,252 286,250 282,238 C296,212 300,176 276,140 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('du20a', 98, f, FN, 'FALCONS', 420, e)}</g>`;
      const all = (c, w) => p(DISC, c, w, c) + nm(c, halo(c, w + 16));
      const ar = f => `<text font-family="Dubai" font-size="49" font-weight="700" stroke="${f}" stroke-width="1.6" word-spacing="20" fill="${f}" text-anchor="middle" direction="rtl"><textPath href="#du20b" startOffset="50%">صقور دبي</textPath></text>`;
      return `<defs><radialGradient id="du20s" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${NL}"/><stop offset=".6" stop-color="${N}"/><stop offset="1" stop-color="${ND}"/></radialGradient>${lin('du20c', [[0, SH], [.4, SL], [1, S]])}${lin('du20f', [[0, SL], [.5, S], [1, SD]])}${lin('du20w', [[0, W], [.5, SH], [1, S]])}<path id="du20b" d="M${arcPts(210, 190, 350).join(' L')}"/><path id="du20a" d="M36,470 Q250,430 464,470"/></defs>` + box(-26, -26, 552, 556) + sil(all, K)
        + p(DISC, 'url(#du20s)', 8, K)
        + clip('du20d', DISC, range(4, i => ln('M' + arcPts(176 - i * 9, 20 + i * 2, 160 - i * 2).join(' L'), NL, 3)))
        + p(CRE, 'url(#du20c)', 9, K) + ln('M' + arcPts(238, 156, 384).join(' L'), W, 5) + ''
        + g('translate(12 22) scale(.95)', mir(FR.slice().reverse().map(t => p(t.d, 'url(#du20f)', 8, K) + p(t.side(1, .74, 1) + ' L' + t.side(-1, .8, 1).slice(1).split(' L').reverse().join(' L') + ' Z', SX) + ln(t.side(0, .3, .97), SX, 4) + ln(t.side(-.55, .3, .72), SH, 5) + p(t.d, 'none', 8, K)).join(''))
        + p('M232,300 L176,424 H324 L268,300 Z', 'url(#du20f)', 8, K) + ln('M240,316 L212,424 M250,316 V424 M260,316 L288,424', K, 5)
        + p(BODY, 'url(#du20w)', 9, K) + range(5, i => range(5 - (i > 2 ? 2 : 0), j => { const n = 5 - (i > 2 ? 2 : 0), x = 250 + (j - (n - 1) / 2) * 17 + (i % 2 ? 0 : 0), y = 182 + i * 24 + Math.abs(j - (n - 1) / 2) * -5; return p(`M${x - 6},${y} q6,14 12,0 q-6,4 -12,0 Z`, SX, 2.5, SX); }))
        + mir(p(SHO, 'url(#du20f)', 8, K) + [[312, 126], [328, 142], [310, 154], [326, 170], [308, 182], [314, 204], [300, 220]].map(([x, y]) => ln(`M${x - 9},${y} q9,10 18,-2`, SX, 5)).join(''))
        + p(HEAD, 'url(#du20w)', 9, K)
        + clip('du20h', HEAD, p('M200,76 C226,80 248,94 252,122 C254,140 246,152 238,164 L304,170 V44 H186 Z', N) + p('M212,106 C226,110 232,122 228,150 L210,134 Z', N) + p('M238,68 C266,72 282,96 282,136 L298,136 V56 Z', NL)) + p('M190,88 C178,92 168,104 166,126 C178,118 188,118 198,122 L203,100 Z', S, 6, K) + p('M178,99 C170,106 166,114 166,126 C175,120 182,118 189,119 Z', K)
        + dot(217, 99, 13, K) + dot(216, 99, 9, '#F2B632') + dot(215, 99, 5.4, K) + dot(212, 95, 2.4, W) + p(HEAD, 'none', 7, K))
        + ar(N) + nm(K, halo(K, 26), 5) + nm(K, halo(K, 18)) + nm('url(#du20w)'); } };

  // ---------- Vienna: a snow globe with a waltz in it ----------
  out['vienna_emperors_2020.png'] = { colors: ['#203468', '#FFE300'],
    about: "The snow globe is from Vienna. Around 1900 Erwin Perzy, who made surgical instruments, was trying to get more light out of a lamp for operating rooms with a glass globe full of water. He put semolina in it, it sank slowly, and he had a snowfall instead. His family still makes them in the city and will not say what the snow is now. This one holds a couple in ball dress, turning while the flakes turn round them, a hundred and one years after the first pair danced on the club's crest. Shake it and they start again.",
    svg: () => { const N = '#203468', NL = '#4A68B4', NH = '#A9BEEC', ND = '#121F45', K = '#0A1128', Y = '#FFE300', YL = '#FFF7A8', YD = '#D9A400', YX = '#8E6500', W = '#FFFFFF', I = '#DCE8FA', SK = '#F4C9A6', H = '#6B3A1E', FN = 'Bodoni MT Black';
      const C = [250, 214], R = 204, GL = `M${C[0] - R},${C[1]} a${R},${R} 0 1 1 ${2 * R},0 a${R},${R} 0 1 1 ${-2 * R},0 Z`;
      const BASE = 'M112,376 H388 L396,420 H430 L452,520 Q250,566 48,520 L70,420 H104 Z';
      const GOWN = 'M214,176 C222,190 246,190 256,178 C262,204 276,226 300,252 C336,292 356,332 352,360 C330,384 288,392 244,390 C190,390 132,382 96,350 C84,330 112,300 150,268 C184,240 206,214 214,176 Z';
      const BOD = 'M212,124 C224,132 246,132 258,122 C264,142 262,164 257,182 C244,192 224,192 213,180 C206,160 206,142 212,124 Z';
      const COAT = 'M268,96 C292,92 316,102 322,126 C330,160 326,190 318,214 C334,250 344,280 346,312 L320,300 L306,330 C296,300 286,262 280,226 L262,190 Z';
      const LEG = 'M280,214 L318,212 C326,260 330,320 338,372 L298,380 Z';
      const ARMM = tube([[312, 124], [296, 158], [244, 168]], [30, 28, 20]), ARML = tube([[272, 108], [214, 102], [146, 82]], [26, 22, 17]), ARMW = tube([[220, 132], [184, 120], [146, 86]], [18, 16, 12]);
      const fl = [[96, 150, 7], [120, 226, 6], [74, 236, 8], [176, 48, 6], [232, 32, 7], [300, 40, 6], [350, 84, 8], [392, 140, 6], [372, 190, 7], [412, 222, 8], [380, 262, 6], [398, 306, 7], [108, 104, 5], [150, 140, 5], [150, 206, 6], [70, 190, 5], [90, 288, 6], [340, 136, 5], [362, 232, 4], [200, 66, 4], [420, 178, 4], [128, 64, 5], [264, 60, 4], [320, 66, 4]];
      const sw = (d, w = 9) => ln(d, NL, w + 4, ' opacity=".55"') + ln(d, I, w - 4, ' stroke-dasharray="1 13"');
      const all = (c, w) => p(GL, c, w, c) + p(BASE, c, w, c);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('vi20a', 78, f, FN, 'WALTZ', 300, e)}</g>`;
      return `<defs><radialGradient id="vi20g" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="${NL}"/><stop offset=".55" stop-color="${N}"/><stop offset="1" stop-color="${ND}"/></radialGradient>${lin('vi20y', [[0, YL], [.35, Y], [1, YD]])}${lin('vi20n', [[0, NL], [.4, N], [1, ND]])}${lin('vi20s', [[0, W], [1, NH]])}<path id="vi20a" d="M100,498 Q250,524 400,498"/></defs>` + box(18, -16, 464, 592) + sil(all, K)
        + p(GL, 'url(#vi20g)', 9, K)
        + clip('vi20c', GL, sw('M60,300 C70,180 160,90 300,70') + sw('M436,120 C452,210 420,300 340,344') + sw('M80,110 C160,30 300,20 390,90')
          + p('M20,356 C90,330 150,350 220,352 C300,352 370,326 480,350 V440 H20 Z', 'url(#vi20s)', 7, K) + ln('M80,366 q30,-8 60,0 M352,364 q30,-10 56,-2', NH, 5)
          + fl.map(([x, y, r]) => dot(x, y, r, W)).join(''))
        + g('translate(27 36) scale(.9)', p(LEG, ND, 7, K) + ln('M312,226 C318,270 324,320 330,364', NL, 4) + p(COAT, 'url(#vi20n)', 7, K) + p('M268,98 L284,96 L276,130 L264,150 Z', W, 4, K) + ln('M300,112 C312,140 310,170 304,196 M318,226 C328,256 334,280 336,296', NL, 5)
        + p(ARML.d, 'url(#vi20n)', 7, K)
        + p(GOWN, 'url(#vi20y)', 8, K) + clip('vi20d', GOWN, p('M224,180 C214,240 170,300 120,366 L96,350 C84,330 112,300 150,268 C184,240 206,214 214,176 Z', YL) + p('M246,184 C250,240 262,320 256,396 L300,396 C300,330 276,250 254,180 Z', YD) + p('M262,200 C290,250 330,310 330,390 L360,380 V330 C340,290 300,250 262,200 Z', YD) + ln('M232,190 C226,260 200,330 176,392 M240,190 C240,260 226,340 216,396 M268,226 C296,274 312,330 312,390', YX, 5)
          + ln('M88,346 C130,378 190,386 244,386 C290,388 332,380 356,356', W, 12)) + p(GOWN, 'none', 8, K)
        + p(ARMW.d, SK, 6, K) + p(BOD, 'url(#vi20y)', 7, K) + ln('M222,140 C220,156 222,170 226,182', W, 4)
        + p('M224,102 L246,100 L250,126 C240,134 226,134 218,126 Z', SK, 6, K)
        + p('M212,76 C212,58 226,46 242,48 C258,50 266,64 262,82 C260,98 250,110 236,110 C222,108 212,94 212,76 Z', SK, 7, K)
        + p('M262,74 C254,72 246,66 242,60 C238,76 230,88 218,96 C206,88 202,68 212,54 C222,40 246,36 258,50 C264,58 264,66 262,74 Z', H, 6, K) + dot(204, 62, 15, H, 6, K) + ln('M214,60 C222,50 236,48 246,52', '#A8683C', 4) + p('M216,44 L222,32 L228,40 L236,28 L242,38 L252,32 L252,46 Z', Y, 4, K)
        + ln('M250,82 q5,4 9,0', K, 3.5)
        + p('M286,52 C302,48 316,58 316,76 C316,92 306,104 292,104 C278,104 272,92 272,82 L266,76 L272,68 C272,60 278,54 286,52 Z', SK, 7, K) + p('M276,58 C278,40 302,34 316,46 C328,56 326,80 314,90 C308,84 306,76 304,68 C296,68 284,66 276,58 Z', '#2B1A10', 6, K) + ln('M280,76 q5,4 9,0', K, 3.5) + p('M280,100 L300,100 L304,112 L276,114 Z', W, 4, K)
        + p(ARMM.d, 'url(#vi20n)', 7, K) + ln(ARMM.side(-.4, .1, .85), NL, 4) + dot(238, 168, 10, W, 5, K) + dot(142, 82, 12, W, 6, K))
        + ln(`M${P(at(...C, 180, 188))} A180,180 0 0 1 ${P(at(...C, 180, 226))}`, W, 13, ' opacity=".92"') + ln(`M${P(at(...C, 180, 234))} A180,180 0 0 1 ${P(at(...C, 180, 241))}`, W, 13, ' opacity=".92"') + ln(`M${P(at(...C, 188, 8))} A188,188 0 0 1 ${P(at(...C, 188, 48))}`, NH, 7, ' opacity=".7"')
        + p(GL, 'none', 9, K)
        + p(BASE, 'url(#vi20n)', 9, K) + p('M112,376 H388 L396,420 H104 Z', 'url(#vi20y)', 8, K) + p('M70,420 H430 L433,434 Q250,452 67,434 Z', 'url(#vi20y)', 7, K) + ln('M62,510 Q250,552 438,510', Y, 7)
        + nm(K, halo(K, 14), 3) + nm('url(#vi20y)') + text(256, 411, 38, K, FN, 'WIEN', ' letter-spacing="12"'); } };

  // ---------- Omaha, All-Star Game 2020: a frozen dinner in its foil tray ----------
  out['allstar_2020.png'] = { colors: ['#C9D2D9', '#7A3F1D', '#F6B92B', '#4E9A3B'],
    about: "Omaha hosts the 2020 All-Star Game and dinner is in the oven. The TV dinner came from Swanson, an Omaha company, which put turkey, gravy, cornbread stuffing, peas and sweet potatoes in an aluminum tray with three compartments and sold about ten million of them in 1954. Who thought of it is still argued over: Gerry Thomas, a salesman, said he did, and others at the company said it was the Swanson brothers. This tray has a fourth compartment, in the shape of a star, and since this is Nebraska it is full of corn.",
    svg: () => { const F = '#D3DBE1', FL = '#FFFFFF', FD = '#95A3AF', FX = '#5B6975', K = '#1C1A22', C = '#FFF6E0', CD = '#E6CFA0', TD = '#6E3714', TX = '#451F0A', G = '#4E9A3B', GL = '#95CF6B', GD = '#28601F', Y = '#F6B92B', YL = '#FFE48A', YD = '#C27C0C', O = '#E9762B', OL = '#FFA860', OD = '#A8430F', FN = 'Cooper Black';
      const TR = 'M52,30 H448 Q486,30 492,68 L514,412 Q516,460 470,460 H30 Q-16,460 -14,412 L8,68 Q14,30 52,30 Z';
      const PEA = 'M60,64 H146 Q160,64 164,78 L176,140 Q178,154 166,164 L148,190 Q140,200 126,200 H52 Q32,200 34,180 L40,84 Q42,64 60,64 Z';
      const YAM = 'M440,64 H354 Q340,64 336,78 L324,140 Q322,154 334,164 L352,190 Q360,200 374,200 H448 Q468,200 466,180 L460,84 Q458,64 440,64 Z';
      const MAIN = 'M46,222 H150 Q170,222 184,212 H316 Q330,222 350,222 H454 Q472,222 474,240 L482,370 Q484,392 462,392 H38 Q16,392 18,370 L26,240 Q28,222 46,222 Z';
      const ST = star5(250, 136, 104, .5);
      const well = (d, id, inner) => p(d, FX, 20, K) + p(d, FD, 13, FD) + p(d, FL, 5, FL) + clip(id, d, inner) + p(d, 'none', 7, K);
      const peas = range(9, i => range(8, j => { const x = 34 + j * 20 + (i % 2) * 10, y = 70 + i * 16.5; return dot(x, y, 12.5, (i * 3 + j) % 4 ? G : '#66AE48', 4, GD) + dot(x - 3.5, y - 4, 3.6, GL); }));
      const corn = range(12, i => range(12, j => { const x = 142 + j * 20 + (i % 2) * 10, y = 34 + i * 18; return p(`M${x - 9},${y + 4} C${x - 10},${y - 8} ${x + 10},${y - 8} ${x + 9},${y + 4} C${x + 8},${y + 12} ${x - 8},${y + 12} ${x - 9},${y + 4} Z`, (i + j * 2) % 5 ? Y : '#FFCB48', 4, YD) + ln(`M${x - 4},${y - 1} q4,-4 8,-1`, YL, 3.4); }));
      const yam = p('M320,50 H480 V210 H320 Z', OD) + [[352, 86, 0], [420, 84, 20], [384, 128, -12], [446, 136, 8], [362, 172, 14], [426, 180, -8]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-34,-16 C-20,-26 20,-26 34,-14 C40,0 34,18 20,22 C0,28 -26,24 -34,14 C-40,4 -40,-8 -34,-16 Z', O, 5, OD) + ln('M-24,-10 C-10,-17 10,-17 22,-10', OL, 6))).join('') + g('translate(404 122) rotate(-10)', p('M-28,24 C-10,34 14,30 30,20 C36,34 18,44 2,42 C-14,44 -34,38 -28,24 Z', YL, 0, 'none', ' opacity=".85"') + p('M-24,-16 L16,-20 L24,10 L-16,16 Z', YL, 5, K) + p('M-16,16 L24,10 L24,20 L-14,27 Z', Y, 5, K));
      const slice = (x, y, r) => g(`translate(${x} ${y}) rotate(${r})`, p('M-66,-34 C-40,-66 44,-66 70,-30 C88,2 74,44 38,58 C0,72 -46,64 -68,36 C-84,14 -82,-12 -66,-34 Z', TD, 7, TX) + p('M-60,-26 C-36,-54 40,-54 62,-24 C76,2 64,34 32,46 C0,56 -40,50 -60,26 C-72,8 -72,-10 -60,-26 Z', 'url(#om20t)') + ln('M-44,-14 C-20,-34 22,-36 44,-18 M-48,6 C-20,-12 24,-14 52,4 M-38,28 C-14,12 20,12 42,26', '#C48A52', 5));
      const turkey = p('M0,200 H500 V400 H0 Z', '#7A3C14') + slice(440, 350, 14) + slice(334, 354, -8) + slice(168, 354, 10) + slice(62, 350, -12) + slice(430, 262, -10) + slice(312, 256, 8) + slice(190, 256, -8) + slice(72, 262, 10);
      const nm = (f, e = '', dy = 0) => text(250, 316 + dy, 104, f, FN, 'ALL-STAR', fit(424) + e) + text(250, 372 + dy, 56, f, FN, 'GAME', fit(166) + e);
      const all = (c, w) => p(TR, c, w, c);
      const em = (dx, dy, f) => text(250 + dx, 440 + dy, 34, f, 'Gill Sans MT" font-weight="900', 'OMAHA ★ 2020', fit(330));
      return `<defs>${lin('om20f', [[0, FL], [.12, F], [.3, FD], [.45, F], [.6, FL], [.8, F], [1, FD]], 'x1="0" y1="0" x2="1" y2=".7"')}${lin('om20t', [[0, '#F2D3A6'], [.5, '#DDAE76'], [1, '#B87B45']])}${lin('om20c', [[0, FL], [.55, C], [1, CD]])}</defs>` + box(-38, 6, 576, 478) + sil(all, K)
        + p(TR, 'url(#om20f)', 9, K) + ln('M54,42 H446 Q474,42 480,70 L500,396', FL, 5) + ln('M20,70 L0,412', FD, 4)
        + well(PEA, 'om20p', p('M20,50 H190 V210 H20 Z', GD) + peas) + well(YAM, 'om20y', yam)
        + well(MAIN, 'om20m', turkey) + well(ST, 'om20s', p('M130,20 H380 V260 H130 Z', YD) + corn)
        + nm(TX, halo(TX, 26), 5) + nm(TX, halo(TX, 18)) + nm('url(#om20c)')
        + em(-1.5, -1.5, FL) + em(1.5, 1.5, FL) + em(0, 0, '#3A4650'); } };

  return out;
};
