// 2014: new marks for Seattle, Barranquilla, Manila, Porto Alegre and Chengdu, and the All-Star Game in Edmonton.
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
  const onPathY = (id, size, fill, fam, t, w, extra, dy) => g(`translate(0 ${dy})`, onPath(id, size, fill, fam, t, w, extra));

  // the sticker outline: the same shapes three times, dark, light, dark
  const sil = (f, k, c = '#FFFFFF', q = [50, 34, 14]) => f(k, q[0]) + f(c, q[1]) + f(k, q[2]);

  // ---------- Seattle: a great blue heron round the club's name ----------
  out['seattle_mariners_2014.png'] = { colors: ['#0C2C56', '#005C5C'],
    about: "The great blue heron stands about four feet tall and can stand still for a very long time. It waits in the shallows until a fish forgets about it, and then the neck goes off like a spring. Seattle made it the official city bird on March 17, 2003, after a yearlong campaign by the local Audubon society. The biggest colony in the city nests in Commodore Park, beside the Ballard Locks, where the boats go by between Puget Sound and the lakes. The 2014 mark coils one round the club's name, bill first.",
    svg: () => { const N = '#0C2C56', NL = '#2A5A96', NH = '#6E9BCB', T = '#005C5C', TL = '#1F9490', TH = '#7FD3CB', K = '#061733', W = '#FFFFFF', S = '#DCE8EE', SD = '#A9C1CF', Y = '#F2B632', YD = '#C77F1C', FN = 'Franklin Gothic Heavy, Arial Black';
      const neck = tube([[214, 92], [150, 100], [92, 150], [66, 232], [84, 318], [148, 386], [244, 418], [350, 414]], [74, 62, 62, 72, 92, 118, 128, 96]);
      const tail = 'M300,352 C370,372 448,362 540,318 C528,350 508,372 486,386 L526,384 C500,412 470,430 436,440 L470,446 C420,476 340,490 270,480 Z';
      const HEAD = 'M168,70 C190,40 238,30 278,44 C300,52 314,64 322,78 L322,112 C296,126 262,136 226,134 C190,132 160,110 168,70 Z';
      const BT = 'M306,62 C370,66 470,86 566,122 C480,118 390,110 306,104 Z', BB = 'M306,98 C390,108 480,117 560,123 C470,134 380,134 306,122 Z';
      const P1 = 'M206,52 C150,10 80,2 6,34 C60,28 110,38 150,60 C104,52 60,62 22,92 C76,78 128,82 176,100 Z';
      const nm = (f, e = '', dy = 0) => text(326, 304 + dy, 150, f, FN, 'MARINERS', fit(470) + e);
      const ct = (f, e = '', dy = 0) => g('rotate(-4 330 424)', text(318, 448 + dy, 60, f, FN, 'SEATTLE', fit(250) + e));
      const all = (c, w) => [neck.d, tail, HEAD, BT, BB, P1].map(d => p(d, c, w, c)).join('') + nm(c, halo(c, w + 6));
      // wing feathers laid along the body, each lapping the next
      const feather = (x, y, l, a, c, h) => g(`translate(${x} ${y}) rotate(${a})`, p(`M0,-19 C${l * .5},-24 ${l * .9},-14 ${l},4 C${l * .8},20 ${l * .4},24 0,19 Z`, c, 5, K), ln(`M10,-6 C${l * .4},-10 ${l * .7},-6 ${l * .86},2`, h, 5));
      return `<defs>${lin('sea14', [[0, W], [.55, W], [1, S]])}${lin('sea14b', [[0, '#FFD976'], [1, Y]])}</defs>` + box(-28, -24, 628, 534) + sil(all, K)
        + p(P1, N, 8, K) + ln('M40,30 C96,24 140,36 180,64 M54,80 C96,72 140,78 172,92', NH, 6)
        + p(tail, N, 9, K) + p(neck.d, NL, 10, K)
        + clip('sea14n', neck.d, ln(neck.side(-.86, 0, .8), N, 26) + ln(neck.side(.62, 0, .72), S, 26) + ln(neck.side(.5, .02, .7), K, 7, ' stroke-dasharray="26 16"') + ln(neck.side(-.2, .02, .55), NH, 9))
        + feather(330, 392, 190, -11, T, TL) + feather(300, 424, 178, -2, N, NL) + feather(262, 452, 164, 3, T, TL) + feather(214, 376, 150, 8, TL, TH) + feather(196, 412, 150, 12, NL, NH) + feather(150, 352, 118, 28, TL, TH)
        + p(HEAD, W, 9, K) + clip('sea14h', HEAD, p('M150,80 C190,56 240,56 292,72 L330,40 L250,0 L140,30 Z', N) + ln('M200,46 C230,38 262,42 284,54', NH, 7) + p('M176,128 C220,142 280,130 326,104 L326,150 H170 Z', SD))
        + p(BT, 'url(#sea14b)', 8, K) + p(BB, YD, 8, K) + ln('M322,74 C380,78 440,90 500,106', '#FFF1C4', 6)
        + p('M226,86 C244,68 276,70 292,88 C276,102 244,104 226,86 Z', Y, 6, K) + dot(263, 86, 9, K) + dot(267, 82, 3, W) + ln('M222,72 C250,58 280,62 306,80', K, 9)
        + nm(K, halo(K, 30), 9) + nm(K, halo(K, 28)) + nm(TL, halo(TL, 12), 7) + nm(W, halo(W, 3)) + nm('url(#sea14)')
        + ct(K, halo(K, 20)) + ct(W); } };

  // ---------- Barranquilla: straight into the mouth ----------
  out['barranquilla_caimanes_2014.png'] = { colors: ['#008253', '#FFFFFF', '#F2B632'],
    about: "This is the last view anybody wants of a caimán. A zoologist would point out that the big one on the lower Magdalena is not a caiman at all but the American crocodile, Crocodylus acutus. In Colombia it is the caimán aguja, the needle. It was hunted for its skin until the hunt was banned in 1969, and the country's red book of reptiles still lists it as endangered. The one on the 2014 mark is doing fine. He has his mouth open and the club's name in it.",
    svg: () => { const G = '#008253', GL = '#2FB47C', GH = '#8FE0B4', GD = '#00573A', GX = '#003A28', K = '#04231A', W = '#FFFFFF', C = '#FFF6DC', CD = '#D9C68E', Y = '#F2B632', YL = '#FFE08A', R = '#7E1626', RD = '#3E0912', P2 = '#D9566A', FN = 'Showcard Gothic, Impact', FC = 'Rockwell" font-weight="800';
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      const TOP = 'M250,-40 C216,-40 196,-28 184,-6 C176,-46 96,-58 74,-2 C66,20 68,42 76,60 C24,92 -14,140 -30,196 C-36,222 -18,240 6,232 C80,206 160,196 250,196 C340,196 420,206 494,232 C518,240 536,222 530,196 C514,140 476,92 424,60 C432,42 434,20 426,-2 C404,-58 324,-46 316,-6 C304,-28 284,-40 250,-40 Z';
      const MOUTH = 'M-8,206 C80,180 420,180 508,206 C522,280 514,350 470,410 H30 C-14,350 -22,280 -8,206 Z';
      const LOW = 'M-26,330 C-14,368 24,388 74,394 C140,402 360,402 426,394 C476,388 514,368 526,330 C540,400 500,476 420,500 C330,522 170,522 80,500 C0,476 -40,400 -26,330 Z';
      const all = (c, w) => [TOP, MOUTH, LOW].map(d => p(d, c, w, c)).join('');
      const tooth = (x, y, w, h) => p(`M${x - w},${y} C${x - w * .8},${y + h * .5} ${x - w * .3},${y + h * .9} ${x},${y + h} C${x + w * .3},${y + h * .9} ${x + w * .8},${y + h * .5} ${x + w},${y} Z`, C, 6, K) + ln(`M${x + w * .45},${y + h * .16} Q${x + w * .3},${y + h * .5} ${x + w * .1},${y + h * .72}`, CD, 5);
      const top = [[16, 226, 18, 66], [62, 212, 15, 40], [106, 203, 17, 50], [154, 196, 14, 34], [202, 193, 15, 40]], low = [[36, 380, 16, -56], [84, 394, 14, -36], [132, 399, 16, -46], [180, 402, 13, -32], [226, 403, 14, -36]];
      const nm = (f, e = '', dy = 0) => g(`translate(0 ${dy})`, text(250, 354, 150, f, FN, 'CAIMANES', fit(410) + e));
      const ct = (f, e = '') => `<text font-family="${FC}" font-size="50" fill="${f}" text-anchor="middle"${e}><textPath href="#baq14p" startOffset="50%"${fit(372)}>BARRANQUILLA</textPath></text>`;
      const scale = (x, y, r, c = GL) => p(`M${x - r},${y} C${x - r},${y - r * .9} ${x + r},${y - r * .9} ${x + r},${y} C${x + r * .6},${y + r * .7} ${x - r * .6},${y + r * .7} ${x - r},${y} Z`, c, 4, GD);
      const eye = p('M84,34 C78,-6 96,-30 126,-32 C160,-32 180,-10 178,30 C150,48 112,52 84,34 Z', GL, 8, K) + p('M92,26 C98,0 112,-10 132,-10 C154,-10 168,4 170,24 C146,38 114,40 92,26 Z', Y, 7, K) + p('M100,20 C108,2 120,-4 132,-4 C146,-4 156,2 162,10 C140,4 118,6 100,20 Z', YL) + p('M134,-9 C142,6 142,20 134,33 C126,20 126,6 134,-9 Z', K) + p('M74,-10 C104,-34 156,-30 192,20 C158,-2 120,-10 74,-10 Z', GD, 7, K);
      return `<defs><path id="baq14p" d="M40,440 C130,470 370,470 460,440"/>${lin('baq14t', [[0, GL], [.5, G], [1, GD]])}${lin('baq14w', [[0, YL], [.5, W], [1, W]])}</defs>` + box(-66, -80, 632, 630) + sil(all, K)
        + p(MOUTH, RD, 9, K) + clip('baq14m', MOUTH, p('M60,410 C70,300 180,250 250,262 C320,250 430,300 440,410 Z', R) + p('M120,420 C130,330 210,300 250,322 C290,300 370,330 380,420 Z', P2))
        + p(TOP, 'url(#baq14t)', 10, K) + clip('baq14c', TOP, both(range(4, i => scale(20 + i * 34, 178 - i * 5, 15, G)) + range(3, i => scale(44 + i * 34, 146 - i * 7, 14)) + range(3, i => scale(74 + i * 32, 112 - i * 6, 13)) + p('M-40,240 C20,206 90,190 250,184 V214 H-40 Z', GX) + ln('M-14,190 C0,150 28,114 74,84', GH, 9)))
        // the ridge of the snout, the nostrils at its tip
        + p('M214,-20 C204,40 182,92 168,146 C196,168 304,168 332,146 C318,92 296,40 286,-20 Z', GL, 7, GD) + range(4, i => p(`M${218 - i * 4},${2 + i * 27} Q250,${-20 + i * 27} ${282 + i * 4},${2 + i * 27} L250,${24 + i * 27} Z`, i % 2 ? GH : '#5FCB97', 5, GD))
        + both(p('M176,160 C176,124 214,112 240,130 C246,152 226,174 200,174 C186,174 176,170 176,160 Z', G, 7, K) + p('M192,156 C194,138 214,132 228,142 C228,156 212,166 192,156 Z', K) + ln('M186,140 C194,126 214,120 230,126', GH, 6) + eye)
        + p(LOW, 'url(#baq14t)', 10, K) + clip('baq14l', LOW, p('M-30,330 C-14,378 24,396 74,404 C140,412 360,412 426,404 C476,396 514,378 530,330 V306 H-30 Z', P2) + ln('M-20,352 C0,392 40,404 80,411 C150,420 350,420 420,411 C460,404 500,392 520,352', GH, 8) + both(range(4, i => scale(20 + i * 10, 430 + i * 18, 12)) + range(5, i => scale(110 + i * 34, 496 + i * 2, 14, G))))
        + both(top.map(a => tooth(...a)).join('') + low.map(a => tooth(...a)).join(''))
        + nm(K, halo(K, 26), 8) + nm(K, halo(K, 24)) + nm(YL, halo(Y, 6), 5) + nm(W, halo(W, 2)) + nm('url(#baq14w)')
        + both(tooth(...top[0]) + tooth(...low[0]))
        + ct(K, halo(K, 22)) + ct(Y); } };

  // ---------- Manila: the goddess of the wind and rain ----------
  out['manila_typhoons_2014.png'] = { colors: ['#32939C', '#1E1E9E', '#F2B632'],
    about: "Before there were weather bulletins there was Anitun Tabu. In old Tagalog belief she is the goddess of the wind and rain, one of the lesser gods who live in the sky and help Bathala, the greatest of them. The Filipino anthropologist F. Landa Jocano, writing the gods down in 1968, called her fickle-minded, which is a fair way to put it if you live in Manila. On the 2014 mark she looks out from the calm eye of her own storm. Her hair is the typhoon, winding counterclockwise into the middle as they all do north of the equator. Maynila is the city's name in Tagalog.",
    svg: () => { const T = '#32939C', TL = '#6CC9CC', TH = '#C4F0EC', TD = '#1B626E', B = '#1E1E9E', BL = '#4A4FD6', BD = '#121264', K = '#0A0A3C', W = '#FFFFFF', Y = '#F2B632', YL = '#FFE08A', SK = '#C98552', SL = '#E8AE78', SD = '#8E5230', LP = '#A63A3E', FN = 'Bernard MT Condensed, Impact', X = 250, V = 208;
      const lock = (a, r0, r1, turn, w) => tube(range2(6, i => { const t = i / 5; return at(X, V, r0 + (r1 - r0) * Math.pow(t, .8), a + turn * t); }), w);
      // twelve locks, each going out clockwise: the storm turns the other way
      const L = range2(12, i => lock(i * 30 + 6, 70, i % 2 ? 232 : 262, 104, [96, 92, 84, 66, 38, 4]));
      const col = [B, T, BL, T];
      const FACE = 'M172,150 C170,100 206,72 250,72 C294,72 330,100 328,150 C332,196 326,238 304,268 C288,290 268,304 250,304 C232,304 212,290 196,268 C174,238 168,196 172,150 Z';
      const nm = (f, e = '', dy = 0) => text(250, 400 + dy, 128, f, FN, 'TYPHOONS', fit(440) + e);
      const PL = 'M128,408 H372 L354,470 H146 Z';
      const all = (c, w) => L.map(l => p(l.d, c, w, c)).join('') + dot(X, V, 180, c, w, c) + nm(c, halo(c, w + 6)) + p(PL, c, w, c);
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      const eye = p('M188,178 C200,160 226,160 238,182 C222,192 202,192 188,178 Z', W, 5, K) + dot(215, 177, 9.5, B) + dot(215, 177, 5, K) + dot(218, 173, 2.6, W) + ln('M184,176 C198,156 228,156 241,182', K, 7) + ln('M182,150 C200,136 224,140 240,156', K, 9);
      return `<defs>${lin('mnl14', [[0, W], [.5, W], [1, TH]])}${lin('mnl14s', [[0, SL], [.6, SK], [1, SD]], 'x1="0" y1="0" x2="1" y2="1"')}</defs>` + box(-44, -86, 588, 588) + sil(all, K) + dot(X, V, 176, BD)
        + L.map((l, i) => p(l.d, col[i % 4], 7, K) + ln(l.side(-.55, .1, .78), i % 2 ? TL : (i % 4 ? '#8A90F2' : BL), 9) + ln(l.side(-.1, .16, .84), i % 2 ? TH : TL, 4) + ln(l.side(.42, .1, .86), i % 2 ? TD : BD, 8)).join('')
        + p('M206,268 V350 H294 V268 Z', SD, 7, K)
        + p(FACE, 'url(#mnl14s)', 9, K) + clip('mnl14f', FACE, p('M328,120 C322,200 310,262 256,312 H340 V120 Z', SD, 0, 'none', ' opacity=".55"') + p('M160,160 C168,110 200,104 250,118 C300,104 332,110 340,160 L340,60 H160 Z', BD))
        // the gold diadem, a jewel in the middle
        + p('M166,136 C200,112 226,112 250,122 C274,112 300,112 334,136 L336,108 C318,92 296,86 282,84 L250,34 L218,84 C204,86 182,92 164,108 Z', Y, 8, K) + ln('M176,116 C196,102 214,98 226,98 L250,58', YL, 6) + both(dot(188, 113, 6, T, 3, K) + dot(210, 104, 6, T, 3, K)) + dot(250, 94, 15, T, 5, K) + dot(246, 90, 5, TH)
        + both(eye + p('M168,196 C156,206 156,226 166,240 C176,230 178,210 168,196 Z', Y, 5, K) + dot(166, 252, 8, Y, 5, K))
        + ln('M246,184 C242,204 234,218 236,226 C242,234 258,234 264,226', SD, 6) + ln('M252,186 V214', SL, 6)
        + p('M222,256 C234,246 244,246 250,250 C256,246 266,246 278,256 C266,274 234,274 222,256 Z', LP, 4, K) + ln('M224,256 C240,260 260,260 276,256', K, 4) + ln('M240,267 C246,270 256,270 262,267', '#E58A86', 4)
        + p(PL, Y, 9, K) + ln('M142,417 H358', YL, 6) + text(250, 460, 44, K, FN, 'MAYNILA', fit(166))
        + nm(K, halo(K, 28), 9) + nm(K, halo(K, 26)) + nm(T, halo(T, 9), 6) + nm(W, halo(W, 3)) + nm('url(#mnl14)'); } };

  // ---------- Porto Alegre: a crest patched out of rags, on three lances ----------
  out['porto_alegre_farrapos_2014.png'] = { colors: ['#1D5C3A', '#C8102E', '#F2C230'],
    about: "Farrapos are rags, and the rebels of 1835 to 1845 have gone by the name ever since. The 2014 crest is sewn out of three of them, in the green, red and yellow of their flag, and it stands on three lances, for the Lanceiros Negros. These were enslaved men who fought for the rebel republic because they were promised their freedom. In the early hours of November 14, 1844, less than four months before the peace, imperial troops fell on their camp at Porongos and killed a great many of them. A rebel general has long been accused of helping to arrange it, and the promise was not kept. Brazil has since entered the lancers in its book of national heroes.",
    svg: () => { const G = '#1D5C3A', GL = '#3C9462', GD = '#0F3A24', R = '#C8102E', RL = '#E8485F', RD = '#8A0A1E', Y = '#F2C230', YL = '#FFE78F', YD = '#C28E14', K = '#0B1F15', C = '#FFF8E6', S = '#C9D3D0', SL = '#F2F7F5', SD = '#7F8F8A', WD = '#7A4A25', FN = 'Rockwell" font-weight="800';
      const SH = 'M34,86 C100,104 176,102 250,78 C324,102 400,104 466,86 C478,180 476,274 440,350 C404,424 330,472 250,512 C170,472 96,424 60,350 C24,274 22,180 34,86 Z';
      const blade = 'M250,-92 C272,-52 276,-22 262,14 H238 C224,-22 228,-52 250,-92 Z';
      const lance = (c, w) => p('M242,10 H258 V120 H242 Z', c, w, c) + p(blade, c, w, c) + p('M226,14 H274 V32 H226 Z', c, w, c);
      const three = f => g('translate(-118 34) rotate(-13 250 90)', f()) + g('translate(118 34) rotate(13 250 90)', f()) + f();
      const all = (c, w) => p(SH, c, w, c) + three(() => lance(c, w));
      const pike = () => p('M242,20 H258 V120 H242 Z', WD, 7, K) + p(blade, S, 8, K) + p('M250,-84 C236,-50 234,-20 243,10 H250 Z', SL) + p('M252,-80 V10 H260 C270,-20 268,-46 252,-80 Z', SD) + p('M226,14 H274 V32 H226 Z', Y, 7, K);
      // torn edges between the three rags, from lower left to upper right
      const torn = (o, s, n = 22, up = 0) => 'M' + range2(n + 1, i => { const t = i / n, j = [0, 11, -7, 14, -3, 8, -12, 5][(i + s) % 8]; return `${n1(-20 + 540 * t + j * .4)},${n1(420 + o - 330 * t + j + up)}`; }).join(' L');
      const PG = torn(-96, 0) + ' L540,40 L-40,40 Z', PY = torn(118, 3) + ' L540,540 L-40,540 Z';
      const weave = c => range(44, i => ln(`M-20,${40 + i * 12} H520`, c, 1.6, ' opacity=".4"') + ln(`M${-10 + i * 12},40 V520`, c, 1.6, ' opacity=".3"'));
      const stitch = (o, c) => range(15, i => { const t = (i + .5) / 15; return g(`translate(${n1(-20 + 540 * t)} ${n1(420 + o - 330 * t)}) rotate(${-31.4 + (i % 2 ? 8 : -6)})`, ln('M0,-17 V17', K, 9), ln('M0,-16 V16', c, 4.5)); });
      const nm = (f, e = '', dy = 0) => g('rotate(-31.4 250 266)', text(254, 302 + dy, 100, f, FN, 'FARRAPOS', fit(376) + e));
      return box(-14, -120, 528, 658) + sil(all, K) + three(pike)
        + p(SH, R, 11, K) + clip('poa14', SH, weave(RD) + p(PG, G, 8, K) + p(PY, Y, 8, K)
          + clip('poa14g', PG, weave(GD) + ln(torn(-96, 0, 22, -9), GL, 5)) + clip('poa14y', PY, weave(YD) + ln(torn(118, 3, 22, 9), YL, 5))
          + p(SH, 'none', 34, K, ' opacity=".16"') + stitch(-96, C) + stitch(118, C))
        + nm(K, halo(K, 24), 6) + nm(C, halo(C, 2))
        + text(148, 166, 46, C, FN, 'PORTO', fit(150) + halo(K, 10)) + text(136, 212, 46, C, FN, 'ALEGRE', fit(158) + halo(K, 10))
        + text(286, 446, 44, K, FN, '1962', fit(112)) + p(SH, 'none', 11, K) + p('M48,100 C110,114 180,112 250,90', 'none', 6, GL); } };

  // ---------- Chengdu: up the bamboo ----------
  out['chengdu_pandas_2014.png'] = { colors: ['#7DB942', '#1F2421', '#FFFFFF'],
    about: "A giant panda has short legs and a heavy body, and it goes up trees anyway. It uses its head: scientists who tested cubs at the panda breeding base in Chengdu found that the good climbers use the head like an extra limb. Cubs can manage a tree at about six months, and for a small panda in trouble up is the only way out. The 2014 mark shows the whole bear for the first time, on a stalk of bamboo with the club's name written down it, 成都熊猫, Chengdu Pandas. Real bamboo would not hold him.",
    svg: () => { const G = '#7DB942', GL = '#B4E07A', GH = '#E2F7BE', GD = '#4C8426', K = '#1F2421', KL = '#4A524D', KH = '#7C8780', O = '#0F1210', W = '#FFFFFF', S = '#DDE5DD', SD = '#B3C0B4', FC = 'SimHei, Microsoft YaHei', FN = 'Berlin Sans FB Demi, Arial Black';
      const PO = 'M66,-46 L190,-58 V548 H66 Z';
      const BODY = 'M250,150 C330,110 424,150 448,246 C470,340 446,432 366,456 C290,474 226,440 208,372 C190,300 196,190 250,150 Z';
      const HD = 'M196,66 C206,12 268,-22 330,-8 C390,6 420,62 404,120 C388,176 330,200 274,184 C222,168 186,122 196,66 Z';
      const E1 = 'M216,14 C196,-10 200,-48 232,-54 C262,-58 280,-34 272,-10 Z', E2 = 'M352,-2 C362,-30 394,-40 416,-20 C436,0 430,34 404,46 Z';
      const ARM = 'M330,170 C300,150 250,160 206,170 C176,176 146,172 128,186 C112,202 120,232 146,238 C190,246 250,252 296,256 C334,258 356,196 330,170 Z';
      const LEG = 'M352,318 C300,300 250,330 206,344 C176,350 146,346 128,360 C112,378 118,410 146,416 C200,424 240,440 296,458 C350,470 404,436 402,384 C400,346 382,328 352,318 Z';
      const lf = l => `M0,0 C${l * .25},${-l * .2} ${l * .7},${-l * .18} ${l},0 C${l * .7},${l * .14} ${l * .25},${l * .16} 0,0 Z`;
      const LV = [[70, 56, 92, 200], [72, 62, 84, 158], [70, 430, 86, 200], [72, 436, 80, 156]];
      const leaves = f => LV.map(([x, y, l, a]) => g(`translate(${x} ${y}) rotate(${a})`, f(l))).join('');
      const nm = (f, e = '', dy = 0) => text(330, 524 + dy, 84, f, FN, 'PANDAS', fit(262) + e);
      const all = (c, w) => [PO, BODY, HD, E1, E2, ARM, LEG].map(d => p(d, c, w, c)).join('') + leaves(l => p(lf(l), c, w, c)) + nm(c, halo(c, w + 6));
      const ch = (t, y) => text(120, y, 88, W, FC, t, ` font-weight="bold"${halo(O, 12)}`) + text(120, y, 88, W, FC, t, ' font-weight="bold"');
      const node = y => p(`M56,${y} C90,${y + 9} 166,${y + 9} 200,${y} V${y + 13} C166,${y + 22} 90,${y + 22} 56,${y + 13} Z`, GL, 6, O);
      const toes = (x, y) => [0, 17, 34].map(d => ln(`M${x},${y + d} l-13,3`, W, 7)).join('');
      return `<defs>${lin('chd14', [[0, GD], [.22, G], [.5, GL], [.8, G], [1, GD]], 'x1="0" y1="0" x2="1" y2="0"')}</defs>` + box(-44, -88, 528, 658) + sil(all, O)
        + leaves(l => p(lf(l), G, 7, O) + ln(`M${l * .12},-2 H${l * .78}`, GH, 4)) + p(PO, 'url(#chd14)', 10, O)
        + node(50) + node(424) + ch('成', 36) + ch('都', 154) + ch('熊', 326) + ch('猫', 530)
        + p(BODY, W, 10, O) + clip('chd14b', BODY, p('M448,190 C450,300 420,400 330,440 L300,470 H480 V190 Z', S) + p('M470,240 C462,340 440,420 370,452 L470,470 Z', SD) + p('M196,196 C260,250 380,262 470,214 V120 H196 Z', K) + ln('M300,240 C360,246 416,236 452,214', KL, 8))
        + p(LEG, K, 10, O) + ln('M348,336 C304,322 256,346 214,360', KL, 12) + ln('M388,400 C380,432 346,446 306,440', KL, 8) + toes(136, 370)
        + p(ARM, K, 10, O) + ln('M312,180 C276,172 240,180 200,188', KL, 12) + toes(136, 194)
        + p(E1, K, 9, O) + p(E2, K, 9, O) + ln('M222,-14 C220,-30 230,-40 242,-40 M384,-14 C398,-14 408,-6 410,8', KL, 9)
        + p(HD, W, 10, O) + clip('chd14h', HD, p('M404,40 C420,120 360,186 262,184 L280,210 H430 V40 Z', S))
        // the face, turned to whoever is following him
        + g('rotate(-9 290 100)', p('M226,72 C240,54 268,56 274,80 C278,106 258,132 238,128 C216,122 212,92 226,72 Z', K) + p('M364,74 C350,56 322,58 316,82 C312,108 332,134 352,130 C374,124 378,94 364,74 Z', K)
          + p('M236,96 C244,84 260,84 268,98 C260,108 244,108 236,96 Z', GL) + dot(255, 97, 6.5, O) + p('M354,98 C346,86 330,86 322,100 C330,110 346,110 354,98 Z', GL) + dot(336, 99, 6.5, O) + ln('M230,84 L270,92 M360,86 L320,94', O, 6)
          + p('M278,122 C286,114 304,114 312,122 C310,136 302,142 295,142 C288,142 280,136 278,122 Z', K) + ln('M286,122 C290,119 298,119 302,121', KH, 4) + ln('M295,142 V152 C284,166 268,166 260,156 M295,152 C306,166 322,166 330,156', O, 6))
        + nm(O, halo(O, 26), 8) + nm(O, halo(O, 24)) + nm(GD, halo(GD, 8), 5) + nm(W, halo(W, 2)); } };

  // ---------- the 2014 All-Star Game in Edmonton: a bush plane, head on ----------
  out['allstar_2014.png'] = { colors: ['#1D4F9C', '#F4B52E', '#E9EEF4'],
    about: "Edmonton hosts the 2014 All-Star Game. In 1926 the city got the first licence in Canada for a public air harbour, a grazing field soon named after its mayor, Kenneth Blatchford, and it grew into one of the starting points for the bush pilots who opened up the north. In winter they flew on skis. The last plane left the old airfield on November 30, 2013, the winter before the game, so here is one more, coming straight in. The radial engine on the nose of a bush plane often had seven cylinders, or nine. This one has five, to make a star.",
    svg: () => { const B = '#1D4F9C', BL = '#4D86D6', BH = '#A9CBF5', BD = '#12326B', K = '#0A1730', Y = '#F4B52E', YL = '#FFE08A', YD = '#B9771A', W = '#FFFFFF', I = '#E9EEF4', ID = '#B4C6DC', M = '#77859A', R = '#D22B2B', WD = '#9A5A2A', WL = '#CF8A4C', FN = 'Rockwell" font-weight="800', FC = 'Franklin Gothic Heavy, Arial Black', X = 250, V = 288;
      const mir = d => g('translate(500 0) scale(-1 1)', d), both = d => d + mir(d);
      const WG = 'M-34,66 C-52,66 -62,80 -62,104 C-62,130 -50,144 -30,146 L250,160 L530,146 C550,144 562,130 562,104 C562,80 552,66 534,66 L250,54 Z';
      const FU = 'M250,84 C300,84 330,104 344,150 C362,204 362,316 330,362 C310,388 190,388 170,362 C138,316 138,204 156,150 C170,104 200,84 250,84 Z';
      const SK = 'M58,340 C58,316 142,316 142,340 L150,470 H50 Z';
      const strut = (c, w) => ln('M20,142 L168,330', c, w) + ln('M100,340 L176,330', c, w);
      const SN = 'M-20,452 C10,430 40,440 60,452 C100,428 130,436 160,448 C190,432 220,434 250,446 C280,434 310,432 340,448 C370,436 400,428 440,452 C460,440 490,430 520,452 C548,474 540,500 516,512 L500,556 H0 L-16,512 C-40,500 -48,474 -20,452 Z';
      const cyl = i => g(`translate(${X} ${V}) rotate(${i * 72}) scale(.9)`, p('M-44,-46 L0,-150 L44,-46 Z', Y, 8, K), p('M-4,-128 L-36,-52 H-8 Z', YL), p('M6,-118 L38,-48 H14 Z', YD), range(4, k => ln(`M${-12 - k * 7},${-104 + k * 15} H${12 + k * 7}`, K, 5)));
      const starSil = (c, w) => range(5, i => g(`translate(${X} ${V}) rotate(${i * 72}) scale(.9)`, p('M-44,-46 L0,-150 L44,-46 Z', c, w, c)));
      const BLD = 'M236,250 C190,232 110,226 60,244 C48,250 48,272 60,276 C110,290 190,288 236,274 Z';
      const all = (c, w) => p(WG, c, w, c) + p(FU, c, w, c) + both(strut(c, w + 14) + p(SK, c, w, c)) + p(SN, c, w, c) + starSil(c, w);
      const nm = (f, e = '', dy = 0) => text(250, 134 + dy, 70, f, FN, 'ALL-STAR GAME', fit(560) + e);
      const ct = (f, e = '', dy = 0) => text(250, 530 + dy, 80, f, FN, 'EDMONTON', fit(440) + e);
      return `<defs>${lin('yeg14', [[0, BL], [.35, B], [1, BD]])}${lin('yeg14s', [[0, W], [1, ID]])}</defs>` + box(-96, 20, 692, 570) + sil(all, K)
        + both(strut(K, 20) + strut(I, 8))
        + p(FU, 'url(#yeg14)', 10, K) + both(ln('M160,210 C158,260 162,310 184,346', BL, 9))
        + p('M170,178 C182,170 214,166 250,166 C286,166 318,170 330,178 L322,222 H178 Z', BH, 8, K) + p('M196,176 L186,214 H206 L222,172 Z', W) + ln('M250,166 V222', K, 7)
        + p(WG, 'url(#yeg14)', 10, K) + ln('M-30,78 L250,67 L530,78', BL, 7) + p(WG, 'none', 10, K)
        + range(5, cyl) + dot(X, V, 52, M, 9, K) + dot(X, V, 40, I) + both(g('translate(0 26)', p(BLD, WD, 8, K) + ln('M72,254 C120,242 180,246 226,256', WL, 7) + p('M60,244 C48,250 48,272 60,276 C70,279 80,281 92,283 L92,238 C80,240 70,241 60,244 Z', Y, 6, K))) + dot(X, V, 25, R, 8, K) + dot(243, 280, 8, '#FF9A8A')
        + both(p(SK, I, 9, K) + p('M124,338 C132,344 134,350 134,360 L140,470 H112 L108,336 Z', ID) + ln('M72,346 C80,336 100,334 116,336', W, 7))
        + text(100, 418, 60, R, FC, '20', fit(62) + halo(W, 5)) + text(400, 418, 60, R, FC, '14', fit(62) + halo(W, 5))
        + p(SN, 'url(#yeg14s)', 10, K) + ln('M-14,470 C10,452 36,456 58,468 C96,446 130,452 158,464 C190,448 220,450 250,462 C280,450 310,448 340,464 C370,452 402,446 442,468', W, 7)
        + nm(BD, halo(BD, 14), 3) + nm(W) + ct(BD, halo(BD, 14), 4) + ct(Y); } };

  return out;
};
