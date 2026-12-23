// 2013: new marks for Melbourne, Athens and Nagoya, the first ones for Victoria (the Orcas) and Bangalore (the
// Blasters), and the All-Star Game in Casablanca. `data-edge` marks what the renderer trims to.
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

  // ---------- Melbourne: a lyrebird with its tail up ----------
  out['melbourne_aces_2013.png'] = { colors: ['#111111', '#E6E6E6'],
    about: "The lyrebird does impressions. By one estimate 70 to 80 percent of what a male sings is somebody else's song, and he sings it from a mound of bare earth with his tail spread. Melbourne has them close by, in Sherbrooke Forest, about 40 kilometers from the center, where volunteers get up before dawn in winter to count the singing males. The tail has sixteen feathers. The two on the outside are broad and curved like the arms of a lyre, those in between are fine and silvery, and a male needs years of molts to grow the full set. The 2013 mark hangs the club's name in the middle of it, black and silver as always.",
    svg: () => { const K = '#111111', KL = '#3A3A3E', KM = '#26262A', S = '#E6E6E6', W = '#FFFFFF', G = '#B4B4BA', GD = '#7E7E86', FN = 'Rockwell Extra Bold, Rockwell';
      const mir = z => z + g('matrix(-1 0 0 1 500 0)', z);
      const LY = tube([[262, 420], [318, 374], [394, 300], [420, 210], [394, 120], [382, 50], [420, 4], [470, 14], [474, 58]], [16, 38, 50, 52, 50, 46, 40, 32, 24]);
      const FAN = 'M250,430 C170,380 96,300 96,190 C100,110 130,50 176,14 L190,40 L206,2 L220,32 L236,-8 L250,26 L264,-8 L280,32 L294,2 L310,40 L324,14 C370,50 400,110 404,190 C404,300 330,380 250,430 Z';
      const BODY = 'M150,420 C168,372 214,352 262,352 C300,352 318,336 330,312 C344,284 376,274 400,288 C412,294 418,304 420,314 L462,326 L418,338 C408,362 398,376 392,396 C380,440 330,468 270,468 C212,468 172,452 150,420 Z';
      const PL = 'M92,478 C150,462 350,462 408,478 L424,494 L408,540 C350,526 150,526 92,540 L76,524 Z', LEG = 'M250,456 L238,492 M300,456 L306,492';
      const wd = (f, e = '', dy = 0) => onPathY('ml1', 136, f, FN, 'ACES', 384, e, dy);
      const sil = (c, w) => p(FAN, c, w, c) + mir(p(LY.d, c, w, c)) + p(BODY, c, w, c) + p(PL, c, w, c) + wd(c, halo(c, w + 6));
      const bars = clip('mly', LY.d, ln(LY.side(-.62), W, 12) + range(15, i => ln(LY.rib(.1 + i * .058, 1.1, -.1, .035), i % 2 ? K : KL, 11)));
      const barb = (a, i) => ln(`M250,430 L${P(at(250, 430, 480, -90 + a))}`, i % 2 ? G : S, i % 2 ? 3 : 5) + range(13, j => { const [x, y] = at(250, 430, 190 + j * 20, -90 + a); return ln(`M${P(at(x, y, 13, -122 + a))} L${P([x, y])} L${P(at(x, y, 13, -58 + a))}`, i % 2 ? GD : G, 2); });
      return `<defs><path id="ml1" d="M20,300 Q250,232 480,300"/><path id="ml2" d="M84,526 Q250,506 416,526"/></defs>` + box(4, -44, 492, 610) + sil(K, 50) + sil(W, 34) + sil(K, 15)
        + p(FAN, KM, 8, K) + clip('mlf', FAN, range(25, i => barb(-46 + i * 92 / 24, i)))
        + mir(p(LY.d, S, 9, K) + bars + p(LY.d, 'none', 8, K))
        + ln(LEG, K, 16) + ln(LEG, G, 6)
        + p(BODY, KL, 9, K) + clip('mlb', BODY, p('M150,420 C200,452 330,440 392,372 L400,480 H140 Z', K) + [[196, 410], [230, 396], [266, 388], [214, 432], [250, 420], [288, 408], [322, 392]].map(([x, y]) => ln(`M${x},${y} q16,16 34,4`, GD, 5)).join('') + ln('M340,320 C350,298 372,288 392,294', G, 8) + ln('M182,398 C206,376 236,368 262,368 C292,368 316,358 332,338', G, 7))
        + p('M412,300 L462,326 L418,338 C420,324 418,312 412,300 Z', GD, 7, K) + dot(388, 312, 13, W, 5, K) + dot(390, 312, 6, K)
        + wd(K, halo(K, 28), 7) + wd(K, halo(K, 26)) + wd(G, halo(G, 3), 6) + wd(W)
        + p(PL, K, 8, K) + ln('M100,488 C160,474 340,474 400,488', KL, 5) + onPath('ml2', 50, W, FN, 'MELBOURNE', 300, ` stroke="${W}" stroke-width="1.5"`); } };

  // ---------- Athens: the father of the gods, in marble ----------
  out['athens_olympians_2013.png'] = { colors: ['#CC202A', '#203468', '#FFFFFF'],
    about: "The first Olympians were gods, and Zeus was the head of the family. His temple in Athens, the Olympieion, was begun by the sons of the tyrant Peisistratos around 520 BC and finished by the Roman emperor Hadrian more than 600 years later. Of its 104 columns 15 are standing, and a sixteenth lies where it came down in 1852. The 2013 crest is the god in white marble, with olive in his hair and the club's name in Greek, Ολύμπιοι, across his forehead. The city is there too: ΑΘΗΝΑ.",
    svg: () => { const R = '#CC202A', RL = '#E9535A', RD = '#8C101A', N = '#203468', NL = '#3E5CA6', ND = '#121F44', K = '#0B142E', W = '#FFFFFF', M = '#F4F6FB', B1 = '#C9D5EC', B2 = '#93A8D2', B3 = '#5E78B0', Y = '#D6A63C', YL = '#F7D882', YD = '#93691A', FG = 'Segoe UI Black, Arial Black';
      const mir = z => z + g('matrix(-1 0 0 1 500 0)', z);
      const SH = 'M34,34 C110,16 180,8 250,-6 C320,8 390,16 466,34 C472,130 474,220 462,316 C446,440 370,540 250,612 C130,540 54,440 38,316 C26,220 28,130 34,34 Z';
      const curl = (x, y, r, f = W, d = 1) => g(`translate(${x} ${y}) scale(${d} 1)`, dot(0, 0, r, f, 6, K) + g(`scale(${r / 100})`, ln('M-72,30 C-80,-70 75,-80 62,12 C50,70 -40,62 -30,2 C-20,-32 25,-26 20,6', B3, 17) + ln('M-20,84 C40,86 80,50 84,0', B2, 16)));
      const leaf = (x, y, a, s = 1) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M0,0 C14,-22 48,-24 74,0 C48,20 14,18 0,0 Z', Y, 6, K) + ln('M10,-4 C28,-13 44,-12 58,-4', YL, 6) + ln('M6,0 H60', YD, 3));
      const FACE = 'M140,250 H360 C366,320 356,392 316,430 H184 C144,392 134,320 140,250 Z';
      const beard = [[250, 560, 26, 1], [214, 526, 30, 1], [286, 526, 30, -1], [176, 484, 34, 1], [324, 484, 34, -1], [250, 494, 34, 1], [140, 434, 36, 1], [360, 434, 36, -1], [212, 446, 34, 1], [288, 446, 34, -1], [114, 376, 34, 1], [386, 376, 34, -1], [104, 318, 30, 1], [396, 318, 30, -1], [156, 392, 24, 1], [344, 392, 24, -1]];
      const band = 'M70,212 C130,196 190,190 250,190 C310,190 370,196 430,212 V280 C370,264 310,258 250,258 C190,258 130,264 70,280 Z';
      return `<defs><path id="ao1" d="M84,92 Q250,52 416,92"/><path id="ao2" d="M70,267 C130,251 190,245 250,245 C310,245 370,251 430,267"/><radialGradient id="ao3" gradientUnits="userSpaceOnUse" cx="250" cy="260" r="330"><stop offset="0" stop-color="${NL}"/><stop offset=".8" stop-color="${N}"/><stop offset="1" stop-color="${ND}"/></radialGradient></defs>`
        + p(SH, K, 40, K) + p(SH, YL, 27, YL) + p(SH, 'url(#ao3)', 9, K) + clip('ao4', SH, range(12, i => ln(`M250,300 L${P(at(250, 300, 480, i * 30 + 15))}`, NL, 14, ' opacity=".35"')))
        + box(14, -26, 472, 658) + onPath('ao1', 70, W, FG, 'ΑΘΗΝΑ', 250, halo(K, 13))
        + mir([[124, 214, 28], [164, 186, 30], [208, 168, 31]].map(([x, y, r]) => curl(x, y, r, B1)).join('')) + curl(250, 162, 32, B1)
        + p(FACE, M, 8, K) + clip('ao5', FACE, p('M300,250 H370 V440 H290 C330,390 330,300 300,250 Z', B1) + p('M130,250 H370 V276 C320,262 180,262 130,276 Z', B2))
        + mir(p('M160,322 C176,300 210,298 236,322 C214,338 180,340 160,322 Z', W, 6, K) + dot(203, 320, 12, N) + dot(203, 320, 5, K) + dot(199, 315, 3, W) + p('M146,304 C166,280 206,278 240,306 L236,318 C206,298 176,298 150,316 Z', K) + ln('M172,344 C186,350 206,350 220,344', B2, 5))
        + p('M236,300 C238,340 226,362 216,378 C222,394 238,392 250,396 C262,392 278,394 284,378 C274,362 262,340 264,300 Z', W) + p('M252,300 H264 C262,340 274,362 284,378 C278,394 262,392 250,396 C262,370 254,336 252,300 Z', B1) + ln('M236,316 C236,344 226,362 216,378 C222,394 238,390 250,396 C262,390 278,394 284,378 C274,362 264,344 264,316', K, 6)
        + p('M104,300 C84,400 120,500 250,574 C380,500 416,400 396,300 L356,330 C356,390 330,410 316,420 H184 C160,410 144,390 144,330 Z', B1, 6, K) + beard.map(([x, y, r, d]) => curl(x, y, r, W, d)).join('')
        + p('M226,404 H274 V446 H226 Z', K) + p('M250,452 C236,456 222,450 216,442 C236,436 264,436 284,442 C278,450 264,456 250,452 Z', RD, 6, K)
        + mir(p('M250,402 C226,396 200,404 178,420 C160,432 146,428 136,418 C140,446 170,458 200,448 C226,440 242,430 250,416 Z', W, 7, K) + ln('M240,412 C218,410 200,420 182,434 M160,440 C176,446 196,440 212,432', B3, 4.5))
        + mir([[74, 214, -96, .82], [92, 200, -58, .9], [106, 176, -84, .8], [138, 166, -36, .92], [178, 146, -30, .78]].map(q => leaf(...q)).join(''))
        + p(band, R, 9, K) + ln('M80,221 C136,206 192,201 250,201 C308,201 364,206 420,221', RL, 6) + ln('M80,268 C136,254 192,249 250,249 C308,249 364,254 420,268', RD, 6)
        + onPath('ao2', 48, W, FG, 'ΟΛΥΜΠΙΟΙ', 316, halo(RD, 9)) + p(SH, 'none', 9, K); } };

  // ---------- Nagoya: two shachi for the horns of a helmet ----------
  out['nagoya_shachi_2013.png'] = { colors: ['#1F6F5C', '#D9A520'],
    about: "The golden shachi come down from the castle roof and go to war. Samurai commanders had their helmets topped with crests of every kind, antlers, crescent moons, rabbit ears, and an 18th-century one in the Tokyo Fuji Art Museum has a shachi on it, made of papier-mâché. The 2013 mark gives the helmet both of Nagoya's, noses to the brim and tails in the air, where another man might have worn horns. The three warlords who fought to unify Japan, Nobunaga, Hideyoshi and Ieyasu, were all born in what is now Aichi, the prefecture around the city, and it was Ieyasu who had the castle built. The kanji are the city's name, 名古屋.",
    svg: () => { const G = '#1F6F5C', GL = '#3FA088', GD = '#124438', K = '#08231D', Y = '#D9A520', YL = '#F8D566', YH = '#FFF1B8', YD = '#94690C', W = '#FFFFFF', FN = 'Franklin Gothic Heavy, Arial Black', JP = 'Yu Gothic, Meiryo';
      const mir = z => z + g('matrix(-1 0 0 1 500 0)', z);
      const BOWL = 'M112,262 C104,150 164,76 250,76 C336,76 396,150 388,262 Z';
      const NECK = 'M112,220 C84,300 38,350 -14,392 C2,424 40,446 92,452 L160,300 Z';
      const VIS = 'M96,262 C150,222 350,222 404,262 C400,282 392,292 380,298 C320,272 180,272 120,298 C108,292 100,282 96,262 Z';
      const SB = tube([[172, 206], [122, 188], [78, 146], [58, 88], [72, 34], [104, -8]], [54, 72, 70, 58, 42, 26]);
      const TAIL = 'M96,-6 C64,-14 40,-36 34,-78 C58,-74 76,-64 88,-50 C90,-76 104,-98 132,-112 C138,-88 136,-70 130,-54 C148,-60 166,-58 184,-48 C172,-16 146,2 114,8 Z';
      const HEAD = 'M112,168 C126,150 152,148 172,160 C196,166 214,184 216,204 C206,212 196,212 186,208 C194,220 196,232 190,244 C176,252 156,246 142,236 C120,226 104,196 112,168 Z';
      const FIN = 'M80,150 C44,160 18,150 0,122 C20,116 30,108 34,96 C46,104 58,104 66,98 Z';
      const wd = (f, e = '', dy = 0) => text(250, 412 + dy, 142, f, FN, 'SHACHI', fit(500) + e), PL = 'M130,430 H370 L346,506 H154 Z';
      const sil = (c, w) => p(BOWL, c, w, c) + mir([NECK, SB.d, TAIL, HEAD, FIN].map(d => p(d, c, w, c)).join('')) + wd(c, halo(c, w + 4)) + p(PL, c, w, c);
      const lame = i => ln(`M${n1(108 - i * 5)},${n1(250 + i * 30)} C${n1(86 - i * 6)},${n1(300 + i * 28)} ${n1(40 + i * 4)},${n1(346 + i * 26)} ${n1(-10 + i * 24)},${n1(388 + i * 16)}`, YL, 5);
      const scales = range(9, i => { const t = .16 + i * .092; return ln(SB.rib(t, 1, .3, .05) + ' ' + SB.rib(t + .03, .4, -.35, .05) + ' ' + SB.rib(t, -.25, -1, .05), YD, 5); });
      const plate = o => `M${n1(250 + o * .16)},76 C${n1(250 + o * .9)},120 ${n1(250 + o * 1.35)},190 ${n1(250 + o * 1.4)},262`;
      return `<defs>${lin('ngy', [[.2, YH], [.55, YL], [.56, Y], [1, YL]])}</defs>` + box(-46, -146, 592, 686) + sil(K, 52) + sil(W, 35) + sil(K, 15)
        + mir(p(NECK, G, 9, K) + clip('ngn', NECK, p('M-20,392 C40,372 90,320 112,240 L170,300 L92,470 H-30 Z', GD, 0, 'none', ' opacity=".5"') + range(4, lame)) + p(NECK, 'none', 9, K))
        + p(BOWL, G, 9, K) + clip('ngb', BOWL, p('M300,60 C350,120 366,200 360,270 H400 V60 Z', GD) + [-92, -62, -31, 0, 31, 62, 92].map(o => ln(plate(o), K, 9) + ln(plate(o), o ? GL : YL, 4)).join('')) + p(BOWL, 'none', 9, K)
        + `<ellipse cx="250" cy="76" rx="34" ry="15" fill="${Y}" stroke="${K}" stroke-width="8"/>` + ln('M234,73 C242,68 256,67 266,71', YH, 5)
        + p('M112,270 H388 V440 H112 Z', K) + p(VIS, Y, 9, K) + ln('M112,262 C164,234 336,234 388,262', YH, 7) + ln('M126,286 C184,264 316,264 374,286', YD, 7)
        // a shachi on each side, head to the brow and tail in the air
        + mir(p(FIN, G, 8, K) + ln('M14,124 C36,136 54,136 74,128 M42,108 L70,116', GL, 5) + p(TAIL, Y, 9, K) + ln('M50,-60 C62,-40 78,-22 100,-10 M124,-92 C112,-66 108,-40 108,-14 M168,-42 C148,-34 130,-22 116,-8', YD, 6) + ln('M46,-66 C56,-62 68,-54 78,-44 M122,-96 C108,-84 100,-70 98,-54', YH, 5)
          + p(SB.d, Y, 9, K) + clip('ngs', SB.d, ln(SB.side(.72), YL, 15) + ln(SB.side(-.8), YD, 14) + scales) + p(SB.d, 'none', 8, K)
          + p(HEAD, Y, 9, K) + clip('ngh', HEAD, p('M100,210 C130,236 160,240 200,236 V260 H100 Z', YD) + ln('M126,166 C142,156 160,158 176,168', YH, 8)) + p('M150,206 C166,212 178,212 190,208 C196,220 196,232 190,244 C174,238 158,226 150,206 Z', GD, 6, K) + p('M176,209 L184,224 L190,208 Z M186,240 L178,226 L170,232 Z', W) + p('M136,188 L160,176 L166,192 Z', W, 5, K) + dot(155, 187, 5, K) + ln('M128,180 L160,168', K, 8) + ln('M194,166 C214,152 228,154 232,168', K, 11) + ln('M194,166 C214,152 228,154 232,168', YL, 5))
        + p(PL, GD, 8, K) + text(250, 487, 54, YL, JP, '名古屋', ' font-weight="800" letter-spacing="8" dx="4"')
        + p('M20,330 H480 V400 H20 Z', K) + wd(K, halo(K, 28), 8) + wd(K, halo(K, 26)) + wd(YD, halo(YD, 3), 6) + wd('url(#ngy)'); } };

  // ---------- Victoria: an orca from in front ----------
  out['victoria_orcas.png'] = { colors: ['#14202B', '#2F9E9A', '#FFFFFF'],
    about: "The Orcas join in 2013 from Victoria, the capital of British Columbia, at the southern end of Vancouver Island. Killer whales pass close enough that people have watched them from the shore at Clover Point and Ogden Point. This is one coming straight at you. The fin of a grown male can stand six feet high, the tallest of any sea mammal. The white patches are not the eyes, which are smaller, and lower down, and already looking at you.",
    svg: () => { const K = '#0A1219', B = '#14202B', BL = '#33495C', BH = '#6E8CA0', T = '#2F9E9A', TL = '#6ACBC4', TD = '#1B6B6B', TX = '#0F4648', W = '#FFFFFF', G = '#CFE3E6', FN = 'Franklin Gothic Heavy, Arial Black';
      const mir = z => z + g('matrix(-1 0 0 1 500 0)', z);
      const FIN = 'M176,176 C196,100 214,-10 262,-130 C286,-60 296,20 304,90 C308,126 316,152 330,176 Z';
      const HD = 'M250,92 C338,92 398,146 424,226 C446,296 440,372 408,432 C376,492 318,528 250,528 C182,528 124,492 92,432 C60,372 54,296 76,226 C102,146 162,92 250,92 Z';
      const PEC = 'M92,350 C40,356 -22,392 -62,452 C-78,482 -62,506 -30,506 C28,504 88,478 128,436 Z';
      const CHIN = 'M84,342 C130,382 190,398 250,398 C310,398 370,382 416,342 C426,410 390,476 340,504 C312,518 282,524 250,524 C218,524 188,518 160,504 C110,476 74,410 84,342 Z';
      const MO = 'M74,304 C116,330 180,344 250,344 C320,344 384,330 426,304 C428,322 424,338 416,350 C370,390 310,406 250,406 C190,406 130,390 84,350 C76,338 72,322 74,304 Z';
      const SEA = 'M-78,520 C-40,490 6,490 42,516 C78,540 116,540 146,520 C182,498 214,498 250,520 C286,542 318,542 354,520 C384,498 422,498 458,516 C494,490 540,490 578,520 C566,574 520,604 460,606 H40 C-20,604 -66,574 -78,520 Z';
      const wd = (f, e = '', dy = 0) => onPathY('vo1', 100, f, FN, 'ORCAS', 256, e, dy);
      const sil = (c, w) => p(FIN, c, w, c) + mir(p(PEC, c, w, c)) + p(HD, c, w, c) + p(SEA, c, w, c);
      const tooth = (x, y, h, r) => p(`M${n1(x - 13)},${n1(y)} Q${n1(x)},${n1(y + h)} ${n1(x + 13)},${n1(y)} Z`, W, 4, K, ` transform="rotate(${n1(r)} ${n1(x)} ${n1(y)})"`);
      return `<defs><path id="vo1" d="M80,478 Q250,506 420,478"/></defs>` + box(-112, -164, 724, 804) + sil(K, 54) + sil(W, 36) + sil(K, 16)
        + p('M20,440 H480 V530 H20 Z', K) + p(FIN, B, 9, K) + clip('vof', FIN, p('M262,-130 C250,0 262,100 290,180 H340 V-130 Z', K) + ln('M250,-76 C222,0 206,90 194,170', BL, 15) + ln('M246,-62 C226,-4 214,60 204,110', BH, 5))
        + mir(p(PEC, B, 9, K) + clip('vop', PEC, ln('M-58,470 C-24,414 34,378 92,366', BL, 14) + ln('M-46,452 C-18,414 18,392 56,380', BH, 5)))
        + p(HD, B, 9, K) + clip('voh', HD, p('M250,80 C360,90 420,170 440,300 L440,360 L392,352 C400,240 350,140 250,80 Z', K) + ln('M118,214 C140,154 190,118 250,116', BL, 16) + ln('M142,176 C166,146 200,130 236,126', BH, 6) + ln('M250,150 C244,190 244,230 250,262', BL, 7))
        // the white patch above and behind each eye
        + mir(p('M88,206 C104,160 142,140 172,158 C196,176 190,216 160,244 C132,266 100,262 90,244 C86,232 84,218 88,206 Z', W, 8, K) + p('M96,244 C126,250 162,226 174,186 C186,206 178,226 160,244 C134,264 104,260 96,244 Z', G) + dot(188, 268, 17, TL, 6, K) + dot(191, 268, 8, K) + dot(186, 262, 4, W) + ln('M160,254 C176,244 200,246 216,264', K, 10) + ln('M226,290 C230,296 236,298 242,296', BL, 6))
        + p(CHIN, W, 8, K) + clip('voc', CHIN, p('M84,470 C160,520 340,520 416,470 V540 H84 Z', G) + p('M416,342 C400,420 350,470 300,500 L340,520 L440,440 Z', G))
        + p(MO, TX, 9, K) + clip('vom', MO, p('M150,420 C170,372 330,372 350,420 Z', T) + ln('M190,392 C220,380 280,380 310,392', TL, 6))
        + range(13, i => { const u = (i - 6) / 6; return tooth(250 + u * 158, 344 - 34 * u * u, 42, -u * 14); }) + range(12, i => { const u = (i - 5.5) / 5.5; return tooth(250 + u * 138, 404 - 38 * u * u, -34, -u * 16); })
        + ln('M74,304 C116,330 180,344 250,344 C320,344 384,330 426,304', K, 9)
        + wd(B)
        + p(SEA, T, 9, K) + clip('vos', SEA, p('M-80,552 C-30,530 20,530 60,552 C100,572 140,572 180,552 C220,532 280,532 320,552 C360,572 400,572 440,552 C480,532 540,532 580,552 V620 H-80 Z', TD) + ln('M-66,524 C-36,502 6,502 40,526 C78,552 118,552 150,530 C182,510 216,510 250,530 C286,552 320,552 352,530 C384,508 422,508 460,526 C494,502 536,502 566,524', TL, 8))
        + text(250, 592, 60, W, FN, 'VICTORIA', fit(330) + halo(K, 15)); } };

  // ---------- Bangalore: an iron rocket of old Mysore and the trail it leaves ----------
  out['bangalore_blasters.png'] = { colors: ['#5A2A82', '#F58A1F', '#FFFFFF'],
    about: "The Blasters join in 2013 from the city where India's space agency has its headquarters. Rockets are older than that here. In the late 1700s Hyder Ali and his son Tipu Sultan, the rulers of Mysore, packed gunpowder into iron tubes, tied them to bamboo shafts, some with steel blades, and fired them at the armies of the East India Company from as far as two kilometers away. Rockets captured from Mysore were shipped to Woolwich, where William Congreve studied them and built his own for the British. The one on the logo is lashed to a blade and has the city's name on its side in Kannada, ಬೆಂಗಳೂರು.",
    svg: () => { const V = '#5A2A82', VL = '#8A55B8', VH = '#C6A2E6', VD = '#381556', K = '#1C0830', O = '#F58A1F', OL = '#FFB84D', OH = '#FFE9A8', OD = '#C2540A', R = '#E2401A', W = '#FFFFFF', G = '#D9D3E4', GD = '#A79BBB', FN = 'Franklin Gothic Heavy, Arial Black', KN = 'Nirmala UI';
      const RK = z => g('translate(292 96) rotate(-24)', z);
      const TUBE = 'M-176,-46 H112 C152,-44 186,-24 206,0 C186,24 152,44 112,46 H-176 Z', NOZ = 'M-176,-38 L-206,-52 V52 L-176,38 Z', BLADE = 'M-196,52 H236 C268,52 296,58 322,74 C290,86 262,88 236,88 H-196 Z';
      // the trail: out of the tube, round to the left and under the name
      const TR = tube([[120, 176], [40, 214], [-20, 276], [-26, 356], [40, 420], [160, 446], [300, 444], [430, 420], [540, 372]], [84, 104, 104, 100, 100, 96, 84, 58, 12]);
      const LK = ['M-60,250 C-104,232 -124,196 -118,152 C-88,176 -64,182 -30,176 L10,210 Z', 'M-74,340 C-122,336 -152,306 -160,262 C-128,276 -100,276 -70,262 Z', 'M-30,420 C-80,432 -124,414 -146,378 C-112,378 -88,368 -66,350 Z', 'M70,196 C40,176 30,146 38,110 C62,132 90,138 120,134 L130,170 Z'];
      const wd = (f, e = '', dy = 0) => g(`translate(0 ${dy}) skewX(-8)`, text(330, 372, 142, f, FN, 'BLASTERS', fit(560) + e));
      const sil = (c, w) => RK([TUBE, NOZ, BLADE].map(d => p(d, c, w, c)).join('')) + p(TR.d, c, w, c) + LK.map(d => p(d, c, w, c)).join('') + wd(c, halo(c, w + 4));
      const inner = (off, a, b, c, w) => ln(TR.side(off, a, b), c, w);
      return `<defs><path id="bb2" d="M30,446 C120,474 260,474 420,436"/>${lin('bby', [[.1, W], [.5, OH], [.52, OL], [1, O]])}</defs>` + box(-196, -96, 826, 634) + sil(K, 54) + sil(W, 36) + sil(K, 16)
        + LK.map(d => p(d, R, 9, K)).join('') + p(TR.d, R, 9, K) + LK.map(d => g('translate(8 8) scale(.94)', p(d, O))).join('')
        + clip('bbt', TR.d, inner(-.5, 0, 1, O, 44) + inner(-.62, 0, .5, OL, 24) + inner(-.6, 0, .36, OH, 11) + inner(.8, .1, .95, OD, 12)) + ln(TR.side(1, .06, .97), K, 9)
        + RK(p(BLADE, G, 8, K) + ln('M-190,76 H240 C262,76 282,76 298,74', GD, 8) + ln('M-190,60 H250', W, 5) + p(NOZ, VD, 8, K) + p(TUBE, V, 9, K)
          + clip('bbr', TUBE, p('M-180,18 H210 V50 H-180 Z', VD) + ln('M-172,-32 H112 C140,-32 160,-22 176,-10', VL, 11) + ln('M-160,-34 H60', VH, 4) + p('M118,-50 C134,-20 134,20 118,50 H220 V-50 Z', O, 7, K) + ln('M140,-30 C160,-24 176,-12 186,-2', OH, 8) + p('M126,50 C140,36 170,34 200,10 L210,50 Z', OD)) + p(TUBE, 'none', 9, K)
          + [-158, 92].map(x => p(`M${x - 13},-52 H${x + 13} V92 H${x - 13} Z`, OL, 7, K) + ln([-30, -8, 14, 36, 58, 80].map(y => `M${x - 10},${y} l20,-10`).join(' '), OD, 4)).join('')
          + text(-33, 12, 42, W, KN, 'ಬೆಂಗಳೂರು', ' font-weight="800"' + halo(K, 10)))
        + wd(K, halo(K, 28), 8) + wd(K, halo(K, 26)) + wd(V, halo(V, 5), 6) + wd('url(#bby)')
        + onPath('bb2', 50, W, FN, 'BANGALORE', 330, halo(K, 13)); } };

  // ---------- Casablanca 2013: the star rides on the roof ----------
  out['allstar_2013.png'] = { colors: ['#C9252C', '#F4B72F', '#1D7A74', '#FFFFFF'],
    about: "Casablanca hosts the 2013 All-Star Game, the Match des étoiles, and a petit taxi has gone to pick up the star. Every city in Morocco paints its small taxis in a color of its own choosing, blue in Rabat, ochre in Marrakech, and in Casablanca they are red. They take three passengers at most and stay inside the city. Whatever doesn't fit goes in the rack on the roof. The star has been tied down, which is more than can be said for most of what travels up there.",
    svg: () => { const R = '#C9252C', RL = '#EC5A55', RH = '#FFB3A6', RD = '#8B1119', K = '#24090C', Y = '#F4B72F', YL = '#FFE08A', YD = '#B97A10', T = '#1D7A74', TL = '#58B5AB', TD = '#0F4D4A', W = '#FFFFFF', G = '#D5DBDD', GD = '#8D9A9E', S = '#3B4448', FN = 'Franklin Gothic Heavy, Arial Black', FS = 'Rockwell Extra Bold, Rockwell';
      const CAR = 'M-48,372 C-58,340 -56,300 -44,272 C-28,214 -4,176 22,160 C70,146 270,144 316,160 C350,176 384,222 408,258 C464,262 516,272 540,292 C556,316 560,346 552,376 C548,392 538,396 524,396 H-26 C-40,396 -46,386 -48,372 Z';
      const ST = star5(150, 14, 150, .5, -8), RACK = 'M34,150 L42,118 H256 L264,150 Z M276,164 L282,112 H346 L352,170 Z', PL = 'M-70,440 H574 L556,512 H-52 Z', wh = [66, 436];
      const wd = (f, e = '', dy = 0) => text(252, 385 + dy, 84, f, FN, 'ÉTOILES', fit(258) + e);
      const sil = (c, w) => p(CAR, c, w, c) + p(ST, c, w, c) + p(RACK, c, w, c) + wh.map(x => dot(x, 394, 58, c, w, c)).join('') + p(PL, c, w, c);
      const WB = 'M-6,262 C6,222 22,192 42,180 C70,174 100,173 134,172 V262 Z', WF = 'M156,262 V172 C200,170 250,172 296,180 C322,198 344,228 362,262 Z';
      const ROPE = 'M54,118 C86,84 110,78 150,78 C194,78 220,88 244,118';
      return `<defs>${lin('acg', [[0, '#8FC7C6'], [1, TD]])}</defs>` + box(-104, -172, 716, 720) + sil(K, 54) + sil(W, 36) + sil(K, 16)
        // the star, roped to the rack
        + p(ST, Y, 9, K) + clip('acst', ST, range(5, i => { const a = -98 + i * 72, f = (b, c, o) => p(`M150,14 L${P(at(150, 14, 160, a))} L${P(at(150, 14, 76, a + b))} Z`, c, 0, 'none', ` opacity="${o}"`); return f(36, YD, .55) + f(-36, YL, .75); })) + p(ST, 'none', 9, K)
        + text(150, 48, 78, W, FS, '2013', fit(168) + halo(K, 17))
        + ln(ROPE, K, 15) + ln(ROPE, W, 6) + ln(ROPE, T, 6, ' stroke-dasharray="9 9"')
        + ln('M34,146 L42,116 H256 L264,146 M34,132 H262', K, 18) + ln('M34,146 L42,116 H256 L264,146 M36,132 H262', G, 7) + [86, 126, 170, 212].map(x => ln(`M${x},118 V146`, K, 13) + ln(`M${x},118 V146`, G, 5)).join('')
        + p('M276,170 L282,112 H346 L352,174 Z', W, 8, K) + p('M279,160 H350 V172 H277 Z', G) + text(314, 150, 29, K, FN, 'TAXI', fit(54))
        // the car
        + p(CAR, R, 10, K) + clip('acc', CAR, p('M-60,340 H570 V400 H-60 Z', RD) + ln('M-28,276 C100,270 300,270 408,272 C460,276 500,284 528,300', RL, 11) + ln('M30,166 C90,156 250,155 312,166', RH, 7))
        + p(WB, 'url(#acg)', 8, K) + p(WF, 'url(#acg)', 8, K) + clip('acw', WB, p('M20,262 L80,160 H112 L52,262 Z', W, 0, 'none', ' opacity=".45"')) + clip('acx', WF, p('M210,262 L262,160 H300 L250,262 Z M266,262 L316,170 H330 L282,262 Z', W, 0, 'none', ' opacity=".45"'))
        + ln('M145,172 V392 M368,268 C374,300 372,350 362,390', K, 6) + p('M356,252 C356,236 372,232 384,240 L388,262 H362 Z', R, 7, K)
        + p('M514,292 C532,298 542,306 546,322 L514,324 C506,314 506,300 514,292 Z', YL, 7, K) + p('M-46,286 H-26 V322 H-52 Z', Y, 6, K)
        + p('M476,372 H566 V398 H476 Z M-64,372 H12 V398 H-64 Z', G, 7, K) + ln('M484,380 H556 M-56,380 H0', W, 5)
        + wh.map(x => p(`M${x - 74},398 C${x - 74},300 ${x + 74},300 ${x + 74},398 Z`, K) + dot(x, 396, 55, S, 9, K) + dot(x, 396, 32, G, 7, K) + dot(x, 396, 11, GD, 5, K) + range(6, i => dot(...at(x, 396, 21, i * 60), 4.5, S)) + ln(`M${x - 42},380 A46,46 0 0 1 ${x - 14},352`, GD, 6)).join('')
        + text(252, 300, 31, W, FN, 'MATCH DES', fit(216)) + wd(K, halo(K, 18), 4) + wd(W)
        + p(PL, T, 9, K) + ln('M-56,451 H560', TL, 6) + text(252, 500, 58, W, FN, 'CASABLANCA', fit(500) + halo(TD, 8)); } };
  return out;
};
