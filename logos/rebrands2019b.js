// 2019: new marks for Delhi and Stockholm, the first one of Port Moresby, and the All-Star Game in Budapest.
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

  // ---------- Delhi: the king of the chessboard, on a board turned to a diamond ----------
  out['delhi_rajas_2019.png'] = { colors: ['#5B2A86', '#E8A33D', '#FFFFFF'],
    about: "India gave the world chess, and gave its king this club's name. The game began in north India about 1,500 years ago as chaturanga, and the piece that had to be protected at all costs was the raja. Persia learned the game from India and called him the shah. When he had nowhere left to go they said shah mat, which has come down to us as checkmate. The 2019 raja is carved in gold and stands on the board turned to its corner, which makes it a baseball diamond. दिल्ली is Delhi, in Hindi.",
    svg: () => { const V = '#5B2A86', VL = '#8A55B8', VH = '#C9A6E6', VD = '#381457', K = '#1B0A2B', O = '#E8A33D', OL = '#FBD48A', OH = '#FFF1CC', OD = '#B06A17', OX = '#6B3A08', W = '#FFFFFF', FN = 'Segoe UI Black';
      const mir = s => s + g('translate(500 0) scale(-1 1)', s), half = pts => 'M' + pts.concat(pts.slice().reverse().map(([x, y]) => [500 - x, y])).map(P).join(' L') + ' Z';
      // the board: a square on its corner, five squares a side
      const CY = 236, R = 262, DM = `M250,${CY - R} L${250 + R},${CY} L250,${CY + R} L${250 - R},${CY} Z`, q = (R - 26) / 5, cell = (i, j) => { const x = 250 + (i - j) * q, y = CY - R + 26 + (i + j) * q; return `M${P([x, y])} L${P([x + q, y + q])} L${P([x, y + 2 * q])} L${P([x - q, y + q])} Z`; };
      // the piece, from the bud down to the foot
      const BUD = 'M250,-112 C274,-86 280,-66 264,-48 H236 C220,-66 226,-86 250,-112 Z', DOME = 'M176,34 C182,-14 214,-44 250,-44 C286,-44 318,-14 324,34 Z';
      const CUP = half([[250, 60], [230, 26], [206, 58], [178, 18], [160, 54], [116, 24], [132, 82], [150, 128], [172, 158], [250, 166]]);
      const BODY = 'M190,178 C196,236 186,290 148,350 C140,372 138,400 138,420 H362 C362,400 360,372 352,350 C314,290 304,236 310,178 Z';
      const ring = (y, w, h) => `M${250 - w},${y} H${250 + w} Q${250 + w + h / 2},${y + h / 2} ${250 + w},${y + h} H${250 - w} Q${250 - w - h / 2},${y + h / 2} ${250 - w},${y} Z`;
      const R1 = ring(156, 76, 22), R2 = ring(182, 94, 24);
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy}) skewX(-9)">` + text(314, 412, 168, f, FN, 'RAJAS', fit(500) + e) + '</g>';
      const hi = (f, e = '', dy = 0) => text(250, 533 + dy, 92, f, 'Nirmala UI', 'दिल्ली', ' font-weight="700"' + e);
      const king = (c, w) => [BUD, DOME, CUP, BODY, R1, R2].map(d => p(d, c, w, c)).join('');
      const all = (c, w) => p(DM, c, w, c) + king(c, w) + nm(c, halo(c, w + 14)) + hi(c, halo(c, w + 8));
      const gold = d => p(d, 'url(#del19g)', 10, K);
      return `<defs>${lin('del19g', [[0, OD], [.16, O], [.36, OH], [.52, OL], [.72, O], [1, OX]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('del19v', [[0, VL], [.5, V], [1, VD]])}${lin('del19t', [[0, OH], [.45, OL], [.55, O], [1, OD]])}<radialGradient id="del19j" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${VH}"/><stop offset=".5" stop-color="${V}"/><stop offset="1" stop-color="${VD}"/></radialGradient></defs>` + box(-32, -128, 564, 690) + sil(all, K)
        + p(DM, O, 10, K) + p(`M250,${CY - R + 24} L${250 + R - 24},${CY} L250,${CY + R - 24} L${250 - R + 24},${CY} Z`, 'url(#del19v)', 6, K)
        + range(5, i => range(5, j => (i + j) % 2 ? '' : p(cell(i, j), VH, 0, 'none', ' opacity=".5"')))
        + gold(DOME) + ln('M204,28 C206,-4 220,-26 236,-34 M296,28 C294,-4 280,-26 264,-34', OX, 6) + gold(BUD) + ln('M250,-92 V-56', OX, 5) + p(ring(-54, 24, 14), 'url(#del19g)', 7, K)
        + gold(BODY) + ln('M226,212 C226,270 212,320 190,400 M274,212 C274,270 288,320 310,400', OX, 6) + ln('M250,212 V400', OD, 6)
        + gold(CUP) + clip('del19c', CUP, p('M100,122 H400 V180 H100 Z', 'url(#del19v)') + ln('M100,122 H400', K, 8))
        + mir(p('M158,92 L176,54 L194,100 Z', OD) + p('M212,102 L230,60 L250,92 V104 Z', OD)) + p(CUP, 'none', 10, K)
        + [[250, 140, 13], [208, 139, 9], [292, 139, 9], [174, 137, 7], [326, 137, 7]].map(([x, y, r]) => dot(x, y, r, 'url(#del19t)', 4, K)).join('')
        + mir(dot(116, 22, 11, 'url(#del19j)', 6, K) + dot(178, 14, 11, 'url(#del19j)', 6, K)) + p('M250,18 L268,42 L250,66 L232,42 Z', 'url(#del19j)', 6, K)
        + gold(R1) + gold(R2) + range(9, i => dot(174 + i * 19, 194, 5.4, V, 2.4, K))
        + hi(K, halo(K, 24), 4) + hi(K, halo(K, 20)) + hi('url(#del19t)')
        + nm(K, halo(K, 40), 9) + nm(K, halo(K, 34)) + nm(O, halo(V, 20)) + nm(K, halo(K, 7)) + nm(W); } };

  // ---------- Stockholm: the crown deer, whose antlers are the crown ----------
  out['stockholm_crowns_2019.png'] = { colors: ['#006AA7', '#FECC00', '#FFFFFF'],
    about: "The Swedish word for the red deer is kronhjort, crown deer. In a big stag the points at the top of each antler spread out into what is called the crown. So for 2019 the club has an animal that grows its own. A new one, in fact, every year, since a stag drops his antlers and starts again. Wild red deer were gone from most of Sweden by the 1880s and held out only on a few estates in Skåne, in the far south. They now live in nearly every county.",
    svg: () => { const B = '#006AA7', BL = '#3C9BD3', BH = '#B9DEF3', BM = '#7FBCE0', BD = '#004570', K = '#04182B', Y = '#FECC00', YL = '#FFE98A', YD = '#D08E00', YX = '#8A5600', W = '#FFFFFF', FN = 'Franklin Gothic Heavy', CX = 250, CY = 330, R = 214;
      const mir = s => s + g('translate(500 0) scale(-1 1)', s), half = pts => 'M' + pts.concat(pts.slice().reverse().map(([x, y]) => [500 - x, y])).map(P).join(' L') + ' Z';
      // one antler: the beam, the brow and middle tines, and the crown of points at the top
      const A = (q, w) => tube(q.map(([x, y]) => [234 - (234 - x) * 1.32, 134 - (134 - y) * .84]), w.map(v => v * 1.12)), HX = s => g('translate(-45 -34) scale(1.18 1.12)', s);
      const T = [A([[176, 6], [128, -20], [92, -52], [84, -106]], [30, 26, 18, 7]), A([[120, -68], [84, -112], [60, -150], [62, -204]], [30, 26, 18, 7]), A([[112, -92], [122, -150], [116, -196], [132, -246]], [32, 28, 20, 7]), A([[114, -84], [160, -120], [186, -150], [194, -198]], [30, 26, 18, 7]),
        A([[216, 118], [172, 112], [134, 92], [122, 48]], [32, 27, 19, 7]), A([[222, 134], [202, 74], [176, 22], [136, -34], [112, -96]], [44, 40, 37, 35, 34])];
      const HD = 'M250,120 C220,116 192,130 182,164 C174,196 170,220 182,254 C194,290 198,326 200,352 C202,384 224,402 250,402 C276,402 298,384 300,352 C302,326 306,290 318,254 C330,220 326,196 318,164 C308,130 280,116 250,120 Z';
      const EAR = 'M190,156 C160,122 110,112 66,130 C84,176 134,200 184,192 Z', NECK = half([[250, 200], [186, 220], [160, 280], [136, 300], [146, 326], [118, 350], [134, 372], [108, 402], [130, 420], [112, 470], [250, 540]]);
      const all = (c, w) => dot(CX, CY, R, c, w, c) + mir(T.map(t => p(t.d, c, w, c)).join('') + p(EAR, c, w, c)) + HX(p(HD, c, w / 1.15, c));
      const arc = (id, r) => `<path id="${id}" d="M${CX - r},${CY} A${r},${r} 0 0 0 ${CX + r},${CY}"/>`;
      return `<defs>${lin('sth19y', [[0, YL], [.5, Y], [1, YD]])}${lin('sth19b', [[0, BL], [.5, B], [1, BD]])}${lin('sth19w', [[0, W], [.6, '#E6F3FB'], [1, BH]])}${arc('sth19a', 193.5)}</defs>` + box(16, -206, 468, 770) + sil(all, K)
        + dot(CX, CY, R, 'url(#sth19b)', 10, K) + dot(CX, CY, R - 11, 'none', 6, Y) + dot(CX, CY, 146, Y, 9, K) + dot(CX, CY, 134, BD, 6, K)
        + `<clipPath id="sth19c"><circle cx="${CX}" cy="${CY}" r="131"/></clipPath><g clip-path="url(#sth19c)">` + range(12, i => p(`M250,250 L${P(at(250, 250, 300, i * 30))} L${P(at(250, 250, 300, i * 30 + 15))} Z`, B, 0, 'none', ' opacity=".55"'))
        + p(NECK, 'url(#sth19w)', 9, K) + mir(p('M186,300 L170,340 L184,336 L164,384 L182,378 L170,440 L250,480 V400 L210,390 Z', BM) + ln('M150,330 L138,350 M152,380 L136,404 M154,424 L142,452', BM, 6)) + '</g>'
        + onPath('sth19a', 54, K, FN, 'STOCKHOLM', 410, halo(K, 12)) + onPath('sth19a', 54, Y, FN, 'STOCKHOLM', 410)
        + mir(p(EAR, 'url(#sth19w)', 10, K) + p('M174,170 C146,146 118,136 88,140 C106,168 142,184 176,182 Z', B) + p('M174,176 C150,158 128,152 106,152 C124,170 148,182 176,182 Z', BD))
        + mir(T.map((t, i) => p(t.d, 'url(#sth19y)', 10, K)).join('') + T.map((t, i) => p(t.d, 'url(#sth19y)')).join('') + T.map((t, i) => ln(t.side(.5, i > 4 ? .02 : .2, i > 4 ? .95 : .85), YD, i > 4 ? 9 : 6) + ln(t.side(-.45, i > 4 ? .04 : .22, i > 4 ? .8 : .8), YL, i > 4 ? 7 : 4)).join('') + range(5, i => ln(T[5].rib(.06 + i * .17, -.05, .5), YX, 4)))
        + mir(p('M206,72 C216,62 238,66 248,80 L240,106 C224,108 206,98 200,88 Z', 'url(#sth19y)', 8, K) + dot(214, 84, 3.4, YX) + dot(228, 80, 3.4, YX) + dot(228, 92, 3.4, YX)) + `<g transform="translate(-45 -34) scale(1.18 1.12)">` + p(HD, 'url(#sth19w)', 9, K)
        + clip('sth19h', HD, mir(p('M182,120 L250,116 V150 L214,176 L182,220 L160,180 Z', BM) + p('M236,120 H250 V330 L238,300 L230,210 Z', BH) + p('M172,250 L196,262 L214,330 L206,400 L180,360 Z', BM) + p('M176,190 C192,184 214,192 226,214 L222,250 C200,250 182,240 172,226 Z', B)))
        + mir(p('M186,212 C198,198 218,204 226,226 C212,236 194,232 186,212 Z', Y, 6, K) + dot(208, 217, 8.5, K) + dot(205, 214, 2.8, W) + ln('M180,198 C196,186 218,192 232,218', K, 8))
        + p('M250,336 C276,332 288,342 284,358 C278,374 262,382 250,384 C238,382 222,374 216,358 C212,342 224,332 250,336 Z', K, 5, K) + p('M228,346 C238,341 262,341 272,346 C262,352 238,352 228,346 Z', BM) + ln('M250,384 V394', K, 6)
        + p('M238,136 L250,118 L262,136 L256,168 H244 Z', BM)
        + p(HD, 'none', 9, K) + '</g>'; } };

  // ---------- Port Moresby: a Raggiana in full display, its plumes falling over the name ----------
  out['port_moresby_raggianas.png'] = { colors: ['#C2452D', '#F4C430', '#1E1A17'],
    about: "The bird is dancing, and he wants to be looked at. A male Raggiana bird-of-paradise picks a perch high in a tree where other males have picked theirs, claps his wings, shakes his head and throws up a cloud of red plumes, with two long black wires trailing from his tail. The females come and choose. He is the national bird of Papua New Guinea and has been on its flag since 1971. The loops around the city's name stand for the bilum, the bag carried all over the country, which is made by looping a single long string through itself without a knot. The club joins in 2019.",
    svg: () => { const R = '#C2452D', RL = '#E8734F', RH = '#FFB07A', RD = '#8C2617', RX = '#571308', Y = '#F4C430', YL = '#FFE88F', YD = '#C08A12', K = '#1E1A17', BR = '#6A3520', BRL = '#96552F', BRD = '#40200F', GN = '#1F6B45', GL = '#4FA873', W = '#FFF9EA', FN = 'Showcard Gothic';
      // the plumes: fine strands thrown up like a fountain, over and down
      const jet = (a, v, h, z) => { const O = [178, 196]; return range2(7, i => { const t = i / 6 * z; return [O[0] + v * Math.cos(rad(a)) * t, O[1] - v * Math.sin(rad(a)) * t + h * t * t]; }); };
      const lay = (n, a0, a1, v, z, w) => range2(n, i => { const a = a0 + (a1 - a0) * i / (n - 1), k = Math.sin(rad(a)); return tube(jet(a, (v - 150 * (1 - k)) * (1 + .05 * Math.sin(i * 2.4)), 285, z), [w * .5, w, w * 1.15, w * .9, 3]); });
      const L1 = lay(18, 99, 40, 520, 1.04, 34), L2 = lay(16, 95, 33, 460, .97, 30), L3 = lay(13, 92, 24, 385, .88, 26), PL = [...L1, ...L2, ...L3];
      const strand = (f, d, l) => t => p(t.d, f, 3.2, d) + ln(t.side(-.25, .14, .9), l, 3);
      const WIRE = [[[200, 200], [250, 80], [340, 10], [420, 36], [464, 100], [476, 160], [462, 190], [438, 182], [440, 158]], [[200, 210], [262, 134], [330, 104], [396, 142], [436, 214], [446, 262], [426, 284], [404, 268], [412, 246]]].map(q => tube(q, [9, 8, 7, 7, 9]));
      const BODY = 'M190,150 C164,124 124,128 98,154 C74,178 50,190 36,214 C28,240 44,264 70,264 C98,266 116,262 140,268 C176,274 214,250 220,212 C222,186 210,166 190,150 Z';
      const HEAD = 'M112,152 C84,146 54,160 38,188 C28,206 26,228 38,244 C54,262 84,262 104,246 C126,228 134,176 112,152 Z';
      const WING = 'M196,226 C150,214 118,176 116,130 C116,84 146,40 206,14 C202,30 204,40 210,48 C226,38 244,32 264,32 C254,46 252,58 254,68 C270,64 286,66 300,74 C286,82 280,94 278,106 C290,106 300,112 308,122 C270,136 246,170 236,200 C228,220 214,230 196,226 Z';
      const nm = (f, e = '', dy = 0) => text(262, 394 + dy, 124, f, FN, 'RAGGIANAS', fit(556) + e);
      const BAND = 'M22,418 H502 L484,452 L502,486 H22 L40,452 Z';
      const ci = (f, e = '') => text(262, 468, 44, f, 'Segoe UI Black', 'PORT MORESBY', fit(330) + e);
      const all = (c, w) => PL.map(t => p(t.d, c, w, c)).join('') + p(HEAD, c, w * .9, c) + p(BODY, c, w, c) + p('M50,200 L2,232 L44,238 Z', c, w, c) + nm(c, halo(c, w + 16)) + p(BAND, c, w, c) + p('M130,240 H470 V430 H130 Z', c, w, c) + p(WING, c, w, c) + WIRE.map(t => p(t.d, c, w * .8, c)).join('');
      const loops = range(3, j => range(22, i => ln(`M${10 + i * 24 + (j % 2) * 12},${426 + j * 22} q12,30 24,0`, j % 2 ? Y : RL, 5)));
      return `<defs>${lin('ptm19r', [[0, RL], [1, R]])}${lin('ptm19d', [[0, R], [1, RD]])}${lin('ptm19o', [[0, YL], [.35, '#F59A4E'], [1, RL]])}${lin('ptm19y', [[0, YL], [.5, Y], [1, YD]])}${lin('ptm19b', [[0, BRL], [.5, BR], [1, BRD]])}${lin('ptm19w', [[0, W], [.5, YL], [1, Y]])}</defs>` + box(-34, -72, 620, 574) + sil(all, K)
        + p('M170,200 L130,262 V440 H480 L470,330 L300,120 Z', K)
        + p('M178,196 C160,90 160,20 180,10 L330,60 L420,150 L470,300 L470,430 H180 Z', RD) + L1.map(t => p(t.d, 'none', 13, K)).join('') + L1.map(strand('url(#ptm19d)', RX, RL)).join('') + L2.map(strand('url(#ptm19r)', RD, RH)).join('') + L3.map(strand('url(#ptm19o)', R, YL)).join('') + WIRE.map(t => p(t.d, K, 3, K)).join('')
        + p(WING, 'url(#ptm19b)', 9, K) + ln('M206,52 C174,84 164,130 176,180 M250,72 C214,96 196,134 196,186 M274,110 C240,124 220,152 214,190', BRD, 7) + ln('M176,46 C140,76 130,120 146,168', BRL, 6)
        + p(BODY, 'url(#ptm19b)', 9, K) + clip('ptm19k', BODY, p('M84,120 C126,160 128,220 88,280 L150,280 C176,230 168,170 130,120 Z', BRD) + ln('M150,176 q10,8 18,2 M166,204 q10,8 18,2 M146,228 q10,8 18,2 M178,180 q10,8 18,2 M182,226 q10,8 18,2', BRL, 5))
        + `<g transform="translate(13 28) scale(.88)">` + p(HEAD, 'url(#ptm19y)', 10, K) + clip('ptm19h', HEAD, p('M20,212 C44,204 66,210 80,228 C90,242 88,262 80,280 H10 Z', GN) + ln('M30,226 C46,220 60,226 70,240 M40,240 C50,238 58,244 62,254', GL, 6) + ln('M96,164 C110,186 108,214 94,238', YD, 7))
        + p('M42,190 C14,196 -6,214 -18,236 C2,232 20,234 36,226 C46,216 50,200 42,190 Z', '#9FB6C0', 8, K) + ln('M-8,226 C10,216 26,212 42,210', K, 5) + ln('M4,212 C14,204 24,200 34,199', '#DCE8EC', 5)
        + dot(68, 194, 12, W, 6, K) + dot(66, 195, 6, K) + '</g>'
        + p('M60,372 H470 V424 H60 Z', K) + p(BAND, K, 9, K) + clip('ptm19n', BAND, loops) + p('M86,406 H438 V487 H86 Z', K) + ci('url(#ptm19y)')
        + nm(K, halo(K, 40), 8) + nm(K, halo(K, 34)) + nm(R, halo(R, 18)) + nm(K, halo(K, 6)) + nm('url(#ptm19w)'); } };

  // ---------- the 2019 All-Star Game in Budapest: the ballpoint pen, with its ball ----------
  out['allstar_2019.png'] = { colors: ['#1B4FA8', '#D9A441', '#C8252F', '#FFFFFF'],
    about: "Budapest hosts the 2019 All-Star Game, the All-Star gála, and has signed for it. László Bíró, born in the city in 1899, was a journalist who noticed how fast a newspaper's ink dried. It was too thick for a fountain pen, so he put a small ball in the tip to roll it onto the paper, and he showed his pen at the Budapest International Fair in 1931. In much of the world a ballpoint is still called a biro. This one has the right ball for the occasion.",
    svg: () => { const B = '#1B4FA8', BL = '#4B86DE', BH = '#A9CBF7', BD = '#0E2E6B', K = '#0A1530', Y = '#D9A441', YL = '#FBE3A0', YD = '#9A6A1A', YX = '#5E3D0A', R = '#C8252F', RL = '#EE5A5E', RD = '#86101A', W = '#FFFFFF', C = '#FFF8E8', FN = 'Franklin Gothic Heavy';
      // the pen, drawn along its own axis from the middle of the ball
      const T = s => g('translate(28 300) rotate(-29)', s), Q = 40;
      const BAR = 'M262,-60 H590 V60 H262 Z', COL = 'M236,-62 H268 V62 H236 Z', CONE = 'M240,-58 C180,-54 110,-34 60,-26 L22,-26 V26 L60,26 C110,34 180,54 240,58 Z', END = 'M586,-54 H618 Q632,-54 632,-40 V40 Q632,54 618,54 H586 Z', BTN = 'M630,-19 H672 Q684,-19 684,-8 V8 Q684,19 672,19 H630 Z', CLIP = 'M622,-50 V-74 Q622,-88 608,-88 H420 C398,-94 386,-88 386,-76 C386,-62 400,-58 416,-66 L588,-70 V-50 Z';
      const SX = 474, SY = 236, SR = 78;
      const tx = (s, f, t, w, x, y, e = '') => text(x, y, s, f, FN, t, fit(w) + e), wd = (s, t, w, x, y, f) => tx(s, K, t, w, x - 2, y + 4, halo(K, 11)) + tx(s, K, t, w, x, y, halo(K, 9)) + tx(s, f, t, w, x, y);
      // the city, signed: the line runs out of the ball and into the B
      const LEAD = 'M28,300 C-10,330 -28,390 -4,420 C14,440 40,424 52,398';
      const ci = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">` + text(296, 462, 178, f, 'Segoe Script', 'Budapest', fit(560) + ' font-weight="700"' + e) + '</g>', PAPER = 'M28,300 L430,90 C520,130 580,220 596,330 C604,420 590,500 520,540 C440,578 150,580 70,548 C0,520 -14,400 28,300 Z';
      const all = (c, w) => T([BAR, COL, CONE, END, BTN, CLIP].map(d => p(d, c, w, c)).join('') + dot(0, 0, Q, c, w, c)) + p(LEAD, 'none', w + 24, c) + ci(c, halo(c, w + 22)) + p(star5(SX, SY, SR, .5), c, w, c) + p(PAPER, c, w, c);
      return `<defs>${lin('as19g', [[0, YD], [.2, YL], [.32, '#FFFBE6'], [.5, Y], [.85, YD], [1, YX]])}${lin('as19b', [[0, '#2A63C4'], [.2, BL], [.42, B], [1, BD]])}${lin('as19i', [[0, BL], [.4, B], [1, BD]])}${lin('as19w', [[0, W], [.6, C], [1, YL]])}<radialGradient id="as19s" cx=".36" cy=".3" r=".8"><stop offset=".5" stop-color="${W}"/><stop offset="1" stop-color="#B9C6DA"/></radialGradient></defs>` + box(-44, -100, 704, 690) + sil(all, K)
        + p(LEAD, 'none', 44, C) + ci(C, halo(C, 46)) + p(PAPER, C, 14, C) + ci(BH, halo(BH, 16)) + p(LEAD, 'none', 26, BH) + p(LEAD, 'none', 13, B)
        + p(star5(SX, SY, SR, .5), 'url(#as19g)', 10, K) + range(5, i => p(`M${P([SX, SY])} L${P(at(SX, SY, SR, -90 + i * 72))} L${P(at(SX, SY, SR * .5, -54 + i * 72))} Z`, i < 3 ? YD : '#C08A2C')) + p(star5(SX, SY, SR, .5), 'none', 10, K)
        + T(dot(0, 0, Q, 'url(#as19s)', 9, K) + ln('M-12,-37 C8,-22 8,22 -12,37', R, 6) + range(5, i => ln(`M${[-8, -1, 1, -1, -8][i] - 7},${-26 + i * 13} h15`, R, 4))
          + p(BTN, 'url(#as19g)', 9, K) + p(END, 'url(#as19g)', 9, K)
          + p(BAR, 'url(#as19b)', 10, K) + ln('M276,-42 H578', BH, 7, ' opacity=".7"') + ln('M276,46 H578', K, 8, ' opacity=".3"')
          + p(CLIP, 'url(#as19g)', 9, K) + p(CONE, 'url(#as19g)', 10, K) + ln('M60,-22 V22 M150,-38 V38 M168,-41 V41 M186,-45 V45', YX, 6) + p(COL, 'url(#as19g)', 9, K)
          + wd(66, 'ALL-STAR', 172, 362, 24, 'url(#as19w)') + wd(66, 'GÁLA', 112, 520, 24, 'url(#as19w)'))
        + ci(B, halo(B, 5)) + text(222, 552, 72, R, FN, '2019', fit(176)); } };

  return out;
};
