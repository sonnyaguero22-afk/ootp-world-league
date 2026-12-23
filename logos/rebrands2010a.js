// 2010 rebrands and a new club: Guadalajara, Portland, Veracruz, Amarillo, Denver and Paramaribo. `data-edge` marks what the renderer trims to.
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
  // a limb: a smooth line through [x, y, width] points, with a round end
  const line = pts => { const r = [], N = 12; for (let i = 0; i < pts.length - 1; i++) { const [a, b, c, d] = [pts[i - 1] || pts[i], pts[i], pts[i + 1], pts[i + 2] || pts[i + 1]]; for (let k = 0; k < N; k++) { const t = k / N; r.push([0, 1, 2].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } r.push(pts[pts.length - 1]);
    return r.map((q, i) => { const a = r[Math.max(0, i - 1)], b = r[Math.min(r.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x: q[0], y: q[1], w: q[2] / 2, nx: -(b[1] - a[1]) / l, ny: (b[0] - a[0]) / l }; }); };
  const side = (q, k) => P([q.x + q.nx * q.w * k, q.y + q.ny * q.w * k]);
  const tube = pts => { const L = line(pts), e = L[L.length - 1]; return 'M' + L.map(q => side(q, 1)).join(' L') + ` A${n1(e.w)},${n1(e.w)} 0 0 0 ${side(e, -1)} L` + L.slice().reverse().map(q => side(q, -1)).join(' L') + ' Z'; };
  const strip = (pts, a, b) => { const L = line(pts); return 'M' + L.map(q => side(q, a)).join(' L') + ' L' + L.slice().reverse().map(q => side(q, b)).join(' L') + ' Z'; };
  const sub = (L, a, b, k) => 'M' + L.slice(Math.floor(a * (L.length - 1)), Math.ceil(b * (L.length - 1)) + 1).map(q => side(q, k)).join(' L');
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  // the three rings behind every mark: dark, light, dark
  const rings = (ds, k, w, a = 52, b = 36, c = 14) => [[k, a], [w, b], [k, c]].map(([q, z]) => ds.map(d => typeof d === 'function' ? d(q, z) : p(d, q, z, q)).join('')).join('');

  // ---------- Guadalajara: the guitarrón in his suit ----------
  out['guadalajara_mariachis_2010.png'] = { colors: ['#1E1E9E', '#FFC001', '#FFFFFF'],
    about: "The guitarrón has dressed for work. It is the bass of a mariachi, a six-string guitar with a deep, bulging back, and it took over the low notes from the harp. The 2010 mark puts the instrument in its player's clothes: a short charro jacket with gold embroidery, left open over the wood, a wide bow tie at the neck, and a stitched belt with the club's name on it. Belts like that, embroidered in plant fiber, are the pride of Colotlán in the north of Jalisco, which calls itself the world capital of the craft. The club wore the bow tie alone on its caps in 1951.",
    svg: () => { const B = '#1E1E9E', BL = '#4A4FD6', BD = '#12125F', Y = '#FFC001', YL = '#FFDD6B', YH = '#FFF3C2', YD = '#C98A00', YX = '#6E4700', K = '#0A0A33', W = '#FFFFFF', FN = 'Elephant, Rockwell Extra Bold, serif';
      const half = 'C312,204 388,204 402,262 C412,306 380,330 386,372 C394,420 492,452 492,556 C492,650 396,694 250,694';
      const BODY = 'M250,204 ' + half + ' C104,694 8,650 8,556 C8,452 106,420 114,372 C120,330 88,306 98,262 C112,204 188,204 250,204 Z';
      const HEAD = 'M214,72 L198,-64 Q196,-84 214,-88 Q250,-108 286,-88 Q304,-84 302,-64 L286,72 Z', NECK = 'M214,60 H286 V230 H214 Z';
      const BELT = 'M-22,374 Q250,420 522,374 L532,486 Q250,534 -32,486 Z';
      const TIE = 'M250,206 C214,168 160,150 118,158 C108,190 108,240 122,268 C166,270 216,252 250,222 C284,252 334,270 378,268 C392,240 392,190 382,158 C340,150 286,168 250,206 Z';
      const PEG = [-58, -14, 30].flatMap(y => [[196, y, -1], [304, y, 1]]), peg = (c, w) => PEG.map(([x, y, s]) => p(`M${x - s * 6},${y - 7} h${s * 18} v-8 q${s * 26},-2 ${s * 26},15 q0,17 ${-s * 26},15 v-8 h${-s * 18} Z`, c, w, w > 10 ? c : K)).join('');
      const JK = 'M250,150 H-20 V720 H188 C150,620 156,520 176,440 C196,350 176,290 214,204 Z';
      const curl = 'M0,0 C26,-6 40,-34 22,-48 C8,-58 -10,-44 0,-32 C6,-26 14,-30 14,-36 M0,0 C-26,-6 -40,-34 -22,-48 C-8,-58 10,-44 0,-32';
      const emb = (x, y, a, s) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, ln(curl, K, 15) + ln(curl, Y, 8) + p('M0,-56 C10,-66 8,-80 0,-90 C-8,-80 -10,-66 0,-56 Z', YL, 5, K) + dot(0, 4, 6, YL, 4, K));
      const EDGE = 'M214,204 C176,290 196,350 176,440 C156,520 150,620 188,720';
      return `<defs>${lin('gub', [[0, BL], [.45, B], [1, BD]])}${lin('guy', [[0, YH], [.35, YL], [.7, Y], [1, YD]])}${lin('guw', [[0, YL], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}<path id="gut" d="M-6,464 Q250,510 506,464"/><path id="guh" d="M62,604 C120,668 380,668 438,604"/></defs>` + box(-62, -130, 624, 852)
        + rings([BODY, HEAD, NECK, BELT, TIE, peg], K, W)
        + peg(Y, 7) + p(HEAD, B, 10, K) + clip('guhd', HEAD, p('M190,-110 H236 L226,80 H190 Z', BL) + p('M276,-110 H320 V80 H270 Z', BD)) + ln('M214,-62 Q250,-82 286,-62 L276,56 H224 Z', Y, 6) + p(NECK, 'url(#guw)', 9, K) + ln('M214,96 H286 M214,130 H286', K, 6)
        + p(BODY, 'url(#guw)', 11, K)
        + clip('gubd', BODY, range(9, i => ln(`M${166 + i * 21},200 C${160 + i * 22},420 ${156 + i * 23},560 ${160 + i * 22},720`, YD, 4, ' opacity=".55"'))
          + dot(250, 318, 50, K) + dot(250, 318, 57, 'none', 8, B) + dot(250, 318, 64, 'none', 5, K)
          + mir(p(JK, 'url(#gub)', 0) + p('M8,560 C8,452 106,420 114,372 C120,330 88,306 98,262 L130,250 C124,300 150,330 142,380 C130,440 44,470 44,560 C44,610 70,640 100,664 L40,700 L0,640 Z', BL, 0, 'none', ' opacity=".75"')
            + ln(EDGE, K, 34) + ln(EDGE, Y, 24) + ln(EDGE, YX, 5, ' stroke-dasharray="3 11"')))
        + mir(emb(92, 576, -8, .95) + emb(150, 346, 4, .74))
        + [228, 237, 246, 254, 263, 272].map(x => ln(`M${x},-60 V600`, K, 5) + ln(`M${x - 1},-60 V600`, YH, 2.4)).join('')
        + clip('gub2', BODY, p('M0,588 C90,650 410,650 500,588 V720 H0 Z', B, 9, K) + ln('M0,600 C90,662 410,662 500,600', Y, 7)) + p(BODY, 'none', 11, K)
        + p(TIE, 'url(#gub)', 10, K) + mir(p('M128,170 C160,166 200,182 226,206 C196,194 160,186 124,196 Z', BL) + ln('M134,178 C128,206 130,232 136,250 C168,248 204,234 230,216 M134,178 C168,176 204,192 230,212', Y, 6) + ln('M160,214 q14,-16 26,0 q-10,14 -20,4', Y, 5)) + p('M226,190 Q250,178 274,190 L278,240 Q250,252 222,240 Z', Y, 9, K) + p('M232,194 Q244,188 252,188 L250,238 Q238,240 230,234 Z', YH)
        + p(BELT, 'url(#guy)', 11, K) + ln('M-12,388 Q250,434 512,388 M-20,474 Q250,520 520,474', YX, 5, ' stroke-dasharray="12 9"')
        + onPath('gut', 84, B, FN, 'MARIACHIS', 480, halo(W, 9))
        + onPath('guh', 45, YL, 'Rockwell" font-weight="800', 'GUADALAJARA', 330, ' dy="34"'); } };

  // ---------- Portland: the tail wears the letter ----------
  out['portland_beavers_2010.png'] = { colors: ['#1F4D3A', '#C9495B', '#FFFFFF'],
    about: "Three crests kept the beaver's best feature small, hidden or underneath. In 2010 the tail finally gets the initial. It is flat, broad and scaly, and it works for a living: a rudder in the water, a prop to lean back on while the teeth are in a tree, a store of fat for the winter, and an alarm, slapped on the water when something is coming. The log under the rest of the animal has been cut to a point at both ends by the teeth in front, which never stop growing and sharpen themselves with every bite. The green and the rose pink are the club's from the start.",
    svg: () => { const G = '#1F4D3A', GL = '#3B7F62', GH = '#8CCBAA', GD = '#12301F', R = '#C9495B', B = '#7B4A28', BL = '#A96F3F', BH = '#DBA468', BD = '#52301A', BX = '#331C0E', C = '#FFF1D6', CD = '#D9BC8A', K = '#0C1812', W = '#FFFFFF', FN = 'Bernard MT Condensed, Impact';
      const LOG = 'M66,452 H574 L592,478 L644,526 L592,574 L574,600 H66 L48,574 L-4,526 L48,478 Z';
      const BODY = 'M150,458 C112,424 104,344 150,284 C196,226 268,206 326,178 C344,138 376,104 424,96 C470,88 512,104 534,136 C560,148 592,162 602,190 C608,214 596,236 572,246 C556,262 540,268 520,272 C512,300 500,330 490,352 C500,392 498,428 486,458 Z';
      const EAR = 'M366,146 C346,126 350,92 378,88 C404,86 418,104 416,128 Z';
      const TAIL = 'M176,412 C120,404 88,372 62,322 C22,246 -6,150 26,84 C48,40 104,24 146,56 C196,96 214,196 212,280 C212,330 204,372 196,400 Z';
      const TR = [[210, 268, 24], [186, 316, 14], [170, 360, 6], [262, 236, 40], [240, 290, 28], [218, 344, 14], [204, 396, 6], [314, 214, 52], [300, 270, 38], [276, 322, 24], [364, 244, 52], [350, 306, 34], [330, 362, 18], [402, 300, 34], [388, 352, 18]];
      return `<defs>${lin('pob', [[0, BL], [.5, B], [1, BD]])}${lin('pog', [[0, GL], [.4, G], [1, GD]])}${lin('pot', [[0, '#8A5530'], [1, '#4A2B16']], 'x1="0" y1="0" x2="1" y2="1"')}</defs>` + box(-36, -4, 712, 636)
        + rings([LOG, BODY, EAR, TAIL], K, W)
        // the tail
        + p(TAIL, 'url(#pot)', 11, K) + clip('potl', TAIL, range(22, i => ln(`M-160,${-20 + i * 26} L260,${40 + i * 26}`, BX, 4)) + range(26, i => ln(`M${-160 + i * 24},520 L${-40 + i * 24},0`, BX, 4)) + ln('M66,320 C28,246 2,154 32,92 C52,52 96,40 130,60', BH, 14)) + p(TAIL, 'none', 11, K)
        + g('rotate(-14 110 210)', text(112, 278, 220, K, FN, 'P', halo(K, 34)) + text(112, 278, 220, R, FN, 'P', halo(R, 18)) + text(112, 278, 220, W, FN, 'P'))
        // the animal
        + p(EAR, B, 10, K) + p('M378,132 C366,118 370,104 382,102 C396,102 404,112 402,124 Z', BX)
        + p(BODY, 'url(#pob)', 11, K) + clip('pobd', BODY, p('M150,300 C200,236 280,220 336,190 C356,146 400,112 460,116 C420,140 384,176 370,220 C300,240 220,270 170,340 Z', BH, 0, 'none', ' opacity=".55"') + p('M470,268 C440,330 420,400 424,470 H520 V260 Z', BH, 0, 'none', ' opacity=".8"') + p('M480,300 C458,350 446,400 448,470 H520 V280 Z', C, 0, 'none', ' opacity=".6"')
          + p('M130,470 C130,400 170,340 236,346 C300,352 328,410 320,470 Z', BD, 0, 'none', ' opacity=".55"')
          + p('M560,170 C530,168 506,186 494,214 C486,238 500,262 524,274 L610,250 V170 Z', BH))
        + TR.map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-7,-16 C4,-10 7,6 0,24 C-9,10 -13,-2 -7,-16 Z', BX))).join('')
        + ln('M162,452 C142,396 184,344 238,352 C290,360 312,404 306,446', BX, 8)
        + p(BODY, 'none', 11, K)
        // the face
        + p('M500,238 C498,262 502,284 512,298 L530,300 L536,270 L540,302 L560,296 C566,280 568,262 566,246 Z', C, 8, K) + ln('M536,250 V296', K, 6) + p('M504,246 H562 L562,256 H504 Z', CD)
        + ln('M470,226 C488,246 518,252 540,246 C566,246 590,236 598,212', K, 9) + p('M560,140 C584,146 606,162 604,184 C590,196 566,190 556,170 C552,158 552,148 560,140 Z', K, 6, K) + p('M572,152 C584,154 594,162 594,170 C584,170 574,164 572,152 Z', '#8D9A93')
        + dot(520, 212, 4, BX) + dot(536, 222, 4, BX) + dot(516, 230, 4, BX)
        + p('M462,164 C476,150 500,150 514,166 C502,182 476,184 462,164 Z', W, 7, K) + dot(494, 165, 9, K) + dot(497, 162, 3, W) + ln('M450,148 C474,132 504,136 522,154', K, 11)
        // the log
        + p('M66,452 L48,478 L-4,526 L48,574 L66,600 Z', C, 10, K) + p('M574,452 L592,478 L644,526 L592,574 L574,600 Z', C, 10, K) + ln('M48,496 L16,524 M52,518 L22,528 M48,556 L18,532 M592,496 L624,524 M588,518 L618,528 M592,556 L622,532', CD, 6)
        + p('M66,452 H574 V600 H66 Z', 'url(#pog)', 11, K) + ln('M76,466 H200 M230,466 H420 M452,466 H560 M80,588 H170 M210,588 H340 M390,588 H556', GH, 4, ' opacity=".7"')
        + text(320, 580, 118, K, FN, 'BEAVERS', fit(452) + halo(K, 20)) + text(320, 577, 118, R, FN, 'BEAVERS', fit(452) + halo(R, 9)) + text(320, 575, 118, W, FN, 'BEAVERS', fit(452))
        // the paws on it
        + [[404, 446], [474, 446]].map(([x, y]) => p(`M${x - 34},${y - 28} C${x - 10},${y - 40} ${x + 26},${y - 34} ${x + 36},${y - 8} C${x + 40},${y + 6} ${x + 32},${y + 16} ${x + 22},${y + 14} C${x + 16},${y + 20} ${x + 6},${y + 20} ${x},${y + 14} C${x - 8},${y + 20} ${x - 20},${y + 18} ${x - 24},${y + 10} Z`, BD, 9, K) + ln(`M${x},${y + 12} L${x - 4},${y - 6} M${x + 21},${y + 12} L${x + 14},${y - 6}`, K, 6)).join('')
        + p('M206,446 C240,424 300,424 326,440 C340,452 330,468 310,468 H214 C196,468 192,456 206,446 Z', BD, 9, K) + ln('M264,466 L258,450 M294,466 L286,448', K, 6); } };

  // ---------- Veracruz: the iguana of the song ----------
  out['veracruz_jarochos_2010.png'] = { colors: ['#C8202F', '#12564D', '#FFFFFF'],
    about: "An iguana has settled along the top of the name, and the iguana is a song. La Iguana is one of the old sones jarochos, sung in call and response and danced by couples on the wooden platform of a fandango, where dancers who know it are expected to go about it like iguanas. This one has a foot on the letters at each end of its body and its tail hung down beside the J. It wears the red bandana of the club's first crest of 1934, and it is the club's own green.",
    svg: () => { const R = '#C8202F', RL = '#EE5560', RD = '#86101C', G = '#12564D', GL = '#2E8E7E', GH = '#8ADBC4', GM = '#1C7265', GD = '#0A3730', Y = '#F2C14E', K = '#06211D', W = '#FFFFFF', FN = 'Showcard Gothic, Rockwell Extra Bold';
      const HT = 'translate(256 26)', SP = [[526, 80, 80], [512, 130, 100], [450, 162, 124], [360, 168, 136], [260, 164, 130], [172, 164, 106], [100, 186, 82], [48, 240, 66], [22, 316, 54], [28, 396, 42], [72, 442, 30], [104, 408, 18], [84, 382, 6]];
      const L = line(SP), BD = tube(SP);
      const HD = 'M214,86 C204,36 244,-8 304,-14 C352,-18 404,4 446,30 C470,44 474,66 456,78 C430,92 396,98 372,100 C372,140 356,174 326,196 C318,170 300,150 284,140 C252,140 222,124 214,86 Z';
      // the crest of spines, down the back and along the tail
      const spk = (c, w) => range(15, i => { const j = Math.round(3 + i * 5.2), q = L[j], q2 = L[j + 6], m = L[Math.max(0, j - 1)]; if (!q || !q2) return ''; const h = i < 14 ? 50 - i : Math.max(10, 36 - (i - 14) * 3), o = (e, k) => [e.x + e.nx * (e.w + k), e.y + e.ny * (e.w + k)]; return p(`M${P(o(q, -8))} L${P(o(m, h))} L${P(o(q2, -8))} Z`, c, w, w > 10 ? c : K); });
      const LEG = [[[448, 178, 74], [478, 222, 54], [508, 238, 38], [520, 266, 28]], [[232, 178, 84], [216, 232, 60], [262, 236, 40], [290, 266, 28]]];
      const toes = (x, y, a, c, w) => [-34, -4, 26, 54].map(t => g(`translate(${x} ${y}) rotate(${a + t})`, p('M-7,0 C-8,16 -6,30 0,46 C6,30 8,16 7,0 Z', c, w, w > 10 ? c : K))).join('');
      const nm = (f, e = '', dy = 0) => text(442, 478 + dy, 246, f, FN, 'JAROCHOS', fit(624) + e);
      const TOE = [[518, 262, -10], [290, 262, -10]];
      const VB = 'M214,506 H670 L652,535 L670,564 H214 L232,535 Z';
      const sil = (c, w) => p(BD, c, w, c) + g(HT, p(HD, c, w, c)) + spk(c, w) + LEG.map(q => p(tube(q), c, w, c)).join('') + TOE.map(t => toes(...t, c, w)).join('') + nm(c, halo(c, w)) + p(VB, c, w, c);
      return `<defs>${lin('veg', [[0, GL], [.5, GM], [1, G]])}${lin('ver', [[0, RL], [.45, R], [1, RD]])}</defs>` + box(-36, -20, 822, 616)
        + rings([sil], K, W)
        + nm(K, halo(K, 14), 8) + nm('url(#ver)') + p(VB, G, 8, K) + text(442, 552, 50, W, 'Rockwell" font-weight="800', 'VERACRUZ', fit(350))
        + spk(R, 7)
        + p(BD, 'url(#veg)', 11, K) + clip('veb', BD, p(strip(SP, -1.1, -.5), GH, 0, 'none', ' opacity=".8"') + p(strip(SP, .5, 1.1), GD, 0, 'none', ' opacity=".75"')
          + range(60, i => { const q = L[Math.round(4 + i * 2.2)]; if (!q || q.w < 10) return ''; return [-.7, -.35, 0, .35, .7].map(u => { const v = u + (i % 2 ? .17 : 0); return dot(q.x + q.nx * q.w * v, q.y + q.ny * q.w * v, Math.max(3, q.w * .13), 'none', 4, u < -.2 ? GM : GD); }).join(''); })
          + [66, 76, 86, 96, 106, 116, 126].map(k => { const a = L[k], b = L[k + 4]; return a && b ? p(`M${side(a, 1.1)} L${side(a, -1.1)} L${side(b, -1.1)} L${side(b, 1.1)} Z`, GD, 0, 'none', ' opacity=".9"') : ''; }).join('')) + p(BD, 'none', 11, K)
        + LEG.map(q => dot(q[0][0], q[0][1], q[0][2] / 2, GM, 10, K) + p(tube(q), GM, 10, K) + dot(q[0][0], q[0][1], q[0][2] / 2 - 4, GM) + ln(sub(line(q), .22, .95, -.45), GH, 11)).join('') + TOE.map(t => toes(...t, GM, 7)).join('')
        // bandana, then the head over it
        + g(HT, p('M196,120 C236,168 300,176 348,150 C346,176 326,204 296,214 C250,222 206,196 186,160 Z', R, 9, K) + ln('M204,146 C240,186 296,190 330,170', W, 6, ' stroke-dasharray="1 15"') + p('M200,136 C172,128 146,140 130,164 C152,166 166,164 178,160 C166,176 162,196 166,216 C190,204 208,182 212,158 Z', R, 9, K) + ln('M156,156 L188,146 M176,194 L196,160', RD, 6)
        + p(HD, 'url(#veg)', 11, K) + clip('veh', HD, p('M214,40 C250,-10 330,-20 460,40 L440,52 C380,24 300,20 240,70 Z', GH) + p('M284,140 C320,130 350,110 372,96 V210 H280 Z', R) + p('M300,144 C330,136 352,122 366,108 C364,130 356,150 344,166 Z', RL) + ln('M318,140 L334,184 M340,128 L350,164', RD, 6))
        + p(HD, 'none', 11, K) + ln('M462,60 C424,82 372,80 326,72 C314,70 306,64 302,56', K, 9) + dot(276, 100, 21, GH, 8, K) + dot(271, 95, 8, W) + dot(436, 38, 6, K)
        + p('M318,14 C338,0 366,8 376,28 C362,44 332,44 318,14 Z', Y, 8, K) + p('M346,12 C354,20 354,30 346,38 C340,30 340,20 346,12 Z', K) + ln('M306,8 C330,-10 366,-4 386,22', K, 10)); } };

  // ---------- Amarillo: seen from the saddle ----------
  out['amarillo_armadillos_2010.png'] = { colors: ['#F2C230', '#6B3A1E', '#FFFFFF'],
    about: "An armadillo from straight above, the way you would see one from the saddle. Everything is where it should be: the shield over the shoulders with the city on it, the shield over the hips with the name, and nine bands in between that let the animal bend, in the club's yellow and brown. The star marks an appointment. In 1995 the Texas legislature made the nine-banded armadillo the official small mammal of the state, and gave the large one to the longhorn. The club's animal had been drawn from the side since 1948.",
    svg: () => { const Y = '#F2C230', YL = '#FFDF78', YH = '#FFF5CC', YD = '#C48A14', YX = '#7A4F0A', B = '#6B3A1E', BL = '#9A5F36', BH = '#D39A66', BD = '#452411', K = '#1E0F06', W = '#FFFFFF', S = '#E8B08C', SD = '#B87A58', FN = 'Wide Latin, Rockwell Extra Bold';
      const FS = 'M250,96 C330,96 410,124 450,186 C470,220 476,250 476,282 Q250,236 24,282 C24,250 30,220 50,186 C90,124 170,96 250,96 Z';
      const RS = 'M22,462 Q250,416 478,462 C480,540 440,610 370,650 C330,672 290,680 250,680 C210,680 170,672 130,650 C60,610 20,540 22,462 Z';
      const MID = 'M24,282 Q250,236 476,282 C492,340 492,404 478,462 Q250,416 22,462 C8,404 8,340 24,282 Z';
      const HEAD = 'M250,-86 C268,-86 280,-74 284,-56 C300,0 330,40 334,84 C336,120 296,136 250,136 C204,136 164,120 166,84 C170,40 200,0 216,-56 C220,-74 232,-86 250,-86 Z';
      const HT = 'translate(-65 -26) scale(1.26)', EAR = 'M196,50 C160,44 128,6 124,-50 C160,-52 200,-20 216,24 Z', EARR = 'M304,50 C340,44 372,6 376,-50 C340,-52 300,-20 284,24 Z';
      const TL = [[250, 650, 92], [252, 712, 70], [282, 762, 54], [344, 780, 40], [402, 756, 28], [436, 714, 16], [446, 690, 6]];
      const foot = (x, y, a, s, c, w) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, [-27, -9, 9, 27].map(t => p(`M${t - 9},-34 C${t - 10},-60 ${t - 4},-76 ${n1(t * 1.25)},-90 C${t + 6},-74 ${t + 10},-58 ${t + 9},-34 Z`, w > 10 ? c : YH, w > 10 ? w / s : 8, w > 10 ? c : K)).join('') + p('M-38,50 C-44,10 -44,-26 -30,-42 C-12,-52 12,-52 30,-42 C44,-26 44,10 38,50 Z', w > 10 ? c : S, w > 10 ? w / s : 9, w > 10 ? c : K) + (w > 10 ? '' : ln('M-14,-14 V-34 M4,-14 V-36 M20,-14 V-34', SD, 6)));
      const FT = [[52, 146, -44, 1], [448, 146, 44, 1], [46, 622, -132, 1.05], [454, 622, 132, 1.05]], feet = (c, w) => FT.map(f => foot(...f, c, w)).join('');
      const hex = (y0, y1, s, id, d) => clip(id, d, range(Math.ceil((y1 - y0) / (s * .87)), j => range(Math.ceil(520 / s), i => dot(-10 + i * s + (j % 2) * s / 2, y0 + j * s * .87, s * .4, 'none', 3.5, BD))));
      const T = line(TL);
      const bandE = i => [282 + i * 20, 226 + 13 * Math.sin(Math.PI * (i / 9))];
      const band = i => { const [y, w] = bandE(i), [z, v] = bandE(i + 1); return `M${n1(250 - w)},${y} Q250,${y - 46} ${n1(250 + w)},${y} L${n1(250 + v)},${z + 3} Q250,${z - 43} ${n1(250 - v)},${z + 3} Z`; };
      const star = (x, y, r) => 'M' + [...Array(10).keys()].map(i => P([x + (i % 2 ? r * .42 : r) * Math.sin(i * Math.PI / 5), y - (i % 2 ? r * .42 : r) * Math.cos(i * Math.PI / 5)])).join(' L') + ' Z';
      return `<defs>${lin('amy', [[0, YH], [.3, YL], [.7, Y], [1, YD]])}${lin('amb', [[0, BL], [.6, B], [1, BD]])}<path id="ama" d="M54,256 Q250,198 446,256"/><path id="amr" d="M44,548 Q250,504 456,548"/></defs>` + box(-60, -164, 620, 992)
        + rings([FS, RS, MID, (c, w) => g(HT, [HEAD, EAR, EARR].map(d => p(d, c, w / 1.26, c)).join('')), tube(TL), feet], K, W)
        + feet(S, 9)
        + p(tube(TL), Y, 10, K) + clip('amt', tube(TL), range(12, i => { const a = T[6 + i * 6], b = T[9 + i * 6]; return a && b ? p(`M${side(a, 1.2)} L${side(a, -1.2)} L${side(b, -1.2)} L${side(b, 1.2)} Z`, B) : ''; }) + p(strip(TL, .4, 1.1), BD, 0, 'none', ' opacity=".35"')) + p(tube(TL), 'none', 10, K)
        + g(HT, p(EAR, S, 9, K) + p(EARR, S, 10, K) + mir(p('M192,36 C164,24 146,0 140,-32 C166,-26 190,-4 202,22 Z', SD))
        + p(HEAD, S, 11, K) + clip('amh', HEAD, p('M250,-60 C262,-30 300,20 306,60 V150 H194 V60 C200,20 238,-30 250,-60 Z', 'url(#amb)', 8, K) + range(6, j => range(7, i => dot(196 + i * 18 + (j % 2) * 9, 20 + j * 16, 6, 'none', 3.5, BD)))) + p(HEAD, 'none', 11, K) + p('M236,-78 H264 L268,-60 Q250,-52 232,-60 Z', SD, 6, K) + mir(dot(196, 52, 11, K) + dot(192, 48, 4, W)))
        + p(MID, BD, 11, K) + range(9, i => p(band(i), i % 2 ? 'url(#amb)' : 'url(#amy)', 6, K) + clip('amq' + i, band(i), range(24, j => ln(`M${20 + j * 20},${bandE(i)[0] - 50} l6,70`, i % 2 ? BD : YD, 4))))
        + p(FS, 'url(#amb)', 11, K) + hex(90, 290, 26, 'amf', FS) + clip('amf2', FS, p('M250,96 C330,96 410,124 450,186 L400,190 C360,140 300,124 250,124 C200,124 140,140 100,190 L50,186 C90,124 170,96 250,96 Z', BH, 0, 'none', ' opacity=".5"') + ln('M24,270 Q250,224 476,270', Y, 10)) + p(FS, 'none', 11, K)
        + p(RS, 'url(#amb)', 11, K) + hex(420, 690, 26, 'amg', RS) + clip('amg2', RS, ln('M22,476 Q250,430 478,476', Y, 10) + p('M400,440 C410,540 360,620 250,690 H500 V440 Z', BD, 0, 'none', ' opacity=".5"')) + p(RS, 'none', 11, K)
        + onPath('ama', 88, K, FN, 'AMARILLO', 380, halo(K, 16)) + onPath('ama', 88, W, FN, 'AMARILLO', 380)
        + onPath('amr', 92, K, FN, 'ARMADILLOS', 408, halo(K, 17)) + onPath('amr', 92, Y, FN, 'ARMADILLOS', 408)
        + p(star(250, 606, 48), W, 10, K) + p('M250,602 L250,552 L262,585 Z M250,602 L297,586 L270,608 Z M250,602 L279,642 L250,623 Z M250,602 L221,642 L230,608 Z M250,602 L203,586 L238,585 Z', '#D9CDBE'); } };

  // ---------- Denver: the roar ----------
  out['denver_grizzlies_2010.png'] = { colors: ['#23395B', '#C8963E', '#FFFFFF'],
    about: "Two things tell a grizzly from other bears at a distance, and the 2010 mark has both. One is the hump behind the head, a mass of muscle that drives the front legs when it digs. The other is the coat: the long hairs are pale at the tips, as if frosted, and that grizzled look is where the name is usually said to come from. The club's earlier bears held a ball, stood for a map and sniffed the wind. This one has simply had enough, and DENVER is cut into the dark fur of its chest.",
    svg: () => { const N = '#23395B', NL = '#4A6A9C', NH = '#A9C1E4', ND = '#142238', Y = '#C8963E', YL = '#E5BC6E', YH = '#FBE8BC', YD = '#8E6322', YX = '#54380F', K = '#0A1322', W = '#FFFFFF', S = '#C9D3E2', RR = '#7E1622', RT = '#D85C66', FN = 'Franklin Gothic Heavy, Arial Black" font-style="italic';
      const FACE = 'M250,46 C300,24 366,22 402,46 C430,64 436,88 446,106 C486,112 536,104 582,96 C612,98 626,122 618,150 C610,176 592,192 572,200 C540,216 500,224 462,228 C430,234 410,252 404,276 C430,300 470,312 516,312 C552,314 566,340 552,368 C532,398 482,408 436,402 C420,420 390,440 360,450 L120,450 L60,250 L150,110 Z';
      const MANE = 'M262,40 L226,34 L196,52 L170,34 C140,8 100,-8 60,-4 L70,14 L20,16 L34,38 L-14,58 L4,80 L-42,118 L-18,140 L-62,190 L-36,208 L-80,268 L-52,286 L-88,352 L-62,366 L-90,440 L-62,470 L-70,540 L-20,556 L10,586 L60,574 L110,604 L170,586 L250,612 L330,586 L390,604 L440,574 L500,586 L540,552 L600,540 L594,440 L560,412 L470,404 L420,300 L300,60 Z';
      const EAR = 'M196,96 C166,60 176,10 218,2 C262,-6 290,24 282,68 Z';
      const T = (a, fill, w = 7) => p(a, fill, w, K);
      const tuft = (x, y, a, s, c) => g(`translate(${x} ${y}) rotate(${a}) scale(${s})`, p('M-60,0 C-30,-16 10,-18 44,-12 C24,-6 14,0 10,4 C22,4 32,8 40,14 C10,18 -30,14 -60,0 Z', c));
      const TF = [[196, 96, 40, 1, YL], [130, 100, 34, 1.05, YD], [110, 160, 24, 1.1, Y], [176, 160, 30, 1.1, YH], [70, 206, 16, 1.1, YD], [150, 222, 16, 1.2, YL], [230, 206, 18, 1.05, Y], [44, 262, 6, 1.1, Y], [120, 280, 4, 1.25, YH], [214, 270, 6, 1.2, YD], [290, 260, 8, 1, YL], [30, 322, -4, 1.1, YD], [104, 338, -6, 1.2, YL], [200, 334, -6, 1.2, Y], [290, 326, -8, 1.15, YD], [350, 360, -10, 1, YL]];
      const nm = (f, e = '', dy = 0) => text(258, 506 + dy, 196, f, FN, 'DENVER', fit(560) + e);
      return `<defs>${lin('dey', [[0, YL], [.5, Y], [1, YD]])}${lin('den', [[0, N], [1, ND]])}${lin('dew', [[0, W], [.55, W], [.56, S], [1, NH]])}</defs>` + box(-120, -34, 770, 676)
        + rings([MANE, FACE, EAR], K, W)
        + p(MANE, 'url(#den)', 11, K) + clip('dem', MANE, p('M-120,-40 H420 V400 H-120 Z', YD) + p('M262,60 L200,84 L170,62 L150,80 L110,40 L104,70 L60,50 L70,90 L24,96 L48,130 L-2,152 L30,176 L-22,214 L20,232 L-40,284 L10,290 L-40,350 L20,344 L-20,390 L440,410 V34 Z', Y) + p('M170,44 C130,14 90,4 62,6 L74,24 L30,28 L44,50 L6,68 L22,88 L64,64 L70,84 L104,52 L112,74 L140,52 Z', YH)
          + TF.map(q => tuft(...q)).join('') + p('M-100,420 L-30,376 L-10,404 L50,372 L70,400 L140,368 L160,398 L230,372 L250,400 L320,374 L340,402 L410,380 L440,410 L620,410 V640 H-100 Z', 'url(#den)', 9, K)
          + p('M-80,520 L-20,530 L10,562 L60,548 L110,580 L170,562 L250,588 L330,562 L390,580 L440,550 L500,562 L540,528 L610,516 V640 H-80 Z', NL, 0, 'none', ' opacity=".6"')) + p(MANE, 'none', 11, K)
        + p(EAR, Y, 10, K) + p('M212,82 C194,56 200,28 224,24 C250,20 268,40 262,66 Z', YX) + p('M216,82 C220,62 232,50 254,46 C264,54 264,64 260,72 Z', YD)
        // the open mouth
        + p('M404,276 C410,252 430,234 462,228 L572,196 L540,320 L430,320 Z', RR, 9, K) + p('M424,292 C446,262 490,256 524,276 C534,286 532,300 520,314 C480,316 446,306 424,292 Z', RT, 6, K) + ln('M448,288 C470,276 494,276 512,284', '#F3A3A6', 5)
        // jaw
        + p('M396,266 C420,300 470,312 516,312 C552,314 566,340 552,368 C532,398 482,408 436,402 C400,396 350,390 330,350 C340,310 370,276 396,266 Z', 'url(#dey)') + ln('M400,272 C424,302 470,312 516,312 C552,314 566,340 552,368 C532,398 482,408 436,402 L416,398', K, 10) + p('M400,372 C440,388 500,384 536,354 C524,386 482,398 436,394 C416,392 402,384 392,374 Z', YD)
        + T('M500,318 C498,292 504,270 520,252 C530,274 534,296 530,320 Z', W) + [[474, 314, 18], [452, 308, 16], [434, 300, 14]].map(([x, y, h]) => T(`M${x - 11},${y} L${x},${y - h} L${x + 11},${y + 3} Z`, W, 6)).join('')
        // skull and muzzle
        + p('M196,110 C226,54 300,22 356,30 C414,40 434,82 446,106 C486,112 536,104 582,96 C612,98 626,122 618,150 C610,176 592,192 572,200 C540,216 500,224 462,228 C430,234 412,250 400,272 L372,320 L356,284 L322,316 L316,268 L272,292 L276,240 L226,250 L244,196 L196,194 L222,150 Z', 'url(#dey)') + ln('M196,110 C226,54 300,22 356,30 C414,40 434,82 446,106 C486,112 536,104 582,96 C612,98 626,122 618,150 C610,176 592,192 572,200 C540,216 500,224 462,228 C430,234 412,250 402,274', K, 10)
        + p('M250,86 C290,50 350,42 392,66 C370,64 330,72 300,96 L270,104 Z', YH) + p('M448,120 C490,124 530,118 560,112 C546,128 500,130 468,150 Z', YH)
        + p('M462,226 C430,232 412,248 400,268 L376,290 C382,240 420,206 470,204 C510,202 552,196 590,176 C586,190 576,198 566,202 C534,214 500,222 462,226 Z', YD)
        + T('M534,206 C536,234 542,256 554,270 C568,250 574,224 574,196 Z', W) + [[512, 212, 20], [488, 218, 18], [464, 224, 16]].map(([x, y, h]) => T(`M${x - 12},${y + 2} L${x},${y + h} L${x + 12},${y - 3} Z`, W, 6)).join('')
        + p('M552,92 C586,82 622,100 622,130 C620,150 604,158 588,152 C568,144 550,120 552,92 Z', K, 6, K) + p('M570,100 C586,96 602,104 608,116 C594,120 576,114 570,100 Z', NL)
        + ln('M474,146 C486,162 508,166 526,160 M484,184 C500,190 520,188 534,182', YX, 7)
        // the eye
        + p('M372,122 C396,116 420,126 432,146 C410,152 386,146 372,122 Z', W, 7, K) + dot(406, 135, 8, K) + ln('M344,100 C376,98 416,108 444,140', K, 14) + ln('M396,166 C412,168 426,164 436,158', YX, 6)
        + [[290, 130, 30], [318, 166, 38], [348, 200, 46], [300, 200, 40]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-26,0 C-10,-9 10,-9 28,-2 C12,6 -8,8 -26,0 Z', YX))).join('')
        + nm(K, halo(K, 22), 5) + nm(Y, halo(Y, 11)) + nm('url(#dew)')
        + text(262, 562, 46, YL, FN, 'GRIZZLIES', fit(286) + halo(K, 12)); } };

  // ---------- Paramaribo: the carver's toucan ----------
  out['paramaribo_toucans.png'] = { colors: ['#1D2B24', '#F28C1E', '#FFFFFF'],
    about: "The first club from the Guianas has a bird that is mostly bill, and gives it something carved to wear. Toucans are kuyake in Sranan, the language most of Suriname shares, and this one has the white throat and orange bill of the toco. The wing is a tribute to tembe, the art of the Maroons, whose ancestors escaped slavery on the plantations, built their own nations in the rainforest and won treaties from the Dutch colony in the 1700s. Their men have long carved paddles, stools, combs and houses, and for much of the twentieth century the favorite pattern was bands of wood that wind over and under each other, often set off with brass tacks. The plait here is the club's own drawing, not a copy of any carver's work.",
    svg: () => { const D = '#1D2B24', DL = '#3C574A', DH = '#7E9E8E', DX = '#111B16', O = '#F28C1E', OL = '#FFB45C', OH = '#FFDDA8', OD = '#B85A08', OX = '#6E3203', K = '#080E0B', W = '#FFFFFF', S = '#DCE4DD', FN = 'Berlin Sans FB Demi, Arial Black';
      const BILL = 'M300,76 C380,26 520,14 624,62 C696,96 732,160 722,232 C716,250 704,248 698,236 C684,212 654,204 620,204 C520,214 400,226 306,206 Z';
      const TIP = 'M612,57 C696,92 732,160 722,232 C716,250 704,248 698,236 C686,214 660,206 634,204 C650,160 640,100 612,57 Z';
      const BODY = 'M318,70 C286,24 220,14 170,44 C116,78 100,140 92,200 C74,280 44,350 40,440 C38,500 60,540 104,560 L196,556 C270,530 330,450 344,360 C352,300 344,250 324,206 Z';
      const TAIL = 'M62,520 C40,590 30,660 34,742 L70,726 L92,756 L122,722 L152,738 C160,670 174,610 196,548 Z';
      const WING = 'M150,214 C214,226 262,290 258,372 C254,452 206,520 118,566 C70,520 50,440 66,356 C78,290 106,236 150,214 Z';
      const PER = 'M-14,546 H716 L700,594 L716,642 H-14 L2,594 Z';
      // a three-strand plait cut in low relief: each short piece drawn in the order it passes over or under
      const plait = (at, turns, w, cs) => { const runs = [], TT = 2 * Math.PI, Q = Math.PI / 2; for (let k = 0; k < 3; k++) { const s = k * TT / 3; for (let m = 0; m * Q < turns * TT + s; m++) { const a = Math.max(0, (m * Q - s) / (turns * TT)), b = Math.min(1, ((m + 1) * Q - s) / (turns * TT)); if (b <= a) continue;
          const path = e => 'M' + Array.from({ length: 21 }, (_, i) => { const u = Math.max(0, Math.min(1, a - e + (b - a + 2 * e) * i / 20)); return P(at(u, Math.sin(u * turns * TT + s))); }).join(' L'); runs.push([m % 2 ? 0 : 1, k, path]); } }
        const st = (d, c, q) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${q}" stroke-linejoin="round"/>`;
        return runs.sort((a, b) => a[0] - b[0]).map(([, k, d]) => st(d(0), K, w + 11) + st(d(.012), cs[k][0], w) + st(d(.012), cs[k][1], n1(w * .3))).join(''); };
      const AL = line([[156, 228, 20], [186, 300, 124], [178, 380, 148], [150, 460, 112], [118, 550, 20]]);
      const at = (u, v) => { const f = u * (AL.length - 1), i = Math.min(AL.length - 2, Math.floor(f)), t = f - i, q = AL[i], r = AL[i + 1], m = k => q[k] + (r[k] - q[k]) * t; return [m('x') + m('nx') * m('w') * v * .8, m('y') + m('ny') * m('w') * v * .8]; };
      const toe = x => p(`M${x},520 C${x + 22},516 ${x + 30},534 ${x + 28},560 C${x + 26},580 ${x + 10},588 ${x + 2},584 C${x - 4},566 ${x - 8},540 ${x},520 Z`, DH, 8, K);
      return `<defs><path id="pab2" d="M334,182 C420,194 520,188 632,166"/>${lin('pao', [[0, OH], [.3, OL], [.6, O], [1, OD]])}${lin('pad', [[0, DL], [.5, D], [1, DX]])}</defs>` + box(-46, -4, 802, 794)
        + rings([BILL, BODY, TAIL, PER], K, O)
        + p(TAIL, 'url(#pad)', 10, K) + ln('M72,570 C58,630 60,680 70,726 M116,570 C102,630 108,680 122,722', DH, 6)
        + p(BODY, 'url(#pad)', 11, K) + clip('pabd', BODY, p('M330,120 C290,130 250,170 236,222 C250,270 300,290 356,270 V120 Z', W, 9, K) + p('M236,222 C250,270 300,290 356,270 V240 C310,256 268,248 246,206 Z', S) + p('M240,236 C254,284 300,304 360,284 V316 C296,330 246,300 226,254 Z', O, 8, K) + p('M170,44 C116,78 100,140 92,200 L118,196 C126,150 140,100 190,66 C220,50 250,50 270,56 L250,20 Z', DH, 0, 'none', ' opacity=".7"') + ln('M330,350 C318,420 276,490 220,530', DH, 7, ' opacity=".7"')) + p(BODY, 'none', 11, K)
        // the wing, carved
        + p(WING, OX, 11, K) + clip('paw', WING, plait(at, 1.75, 25, [[O, OL], [W, S], [OL, OH]])) + ln(WING, K, 26) + ln(WING, O, 14) + ln(WING, OH, 6, ' stroke-dasharray="1 17"')
        // the bill
        + p(BILL, 'url(#pao)', 11, K) + clip('pabl', BILL, p('M300,206 C400,226 520,214 640,204 V260 H300 Z', OD) + p('M320,82 C400,44 500,34 584,60 C500,52 400,62 330,100 Z', OH) + p(TIP, D, 9, K) + p('M640,82 C676,104 700,140 706,176 C690,140 664,112 640,98 Z', DH)) + p('M300,76 C318,70 330,80 334,100 C342,140 340,180 330,210 L304,206 C296,160 294,110 300,76 Z', D, 8, K) + p(BILL, 'none', 11, K)
        + onPath('pab2', 116, K, FN, 'TOUCANS', 276, halo(K, 15)) + onPath('pab2', 116, W, FN, 'TOUCANS', 276)
        + dot(236, 118, 38, O, 9, K) + dot(236, 118, 22, W) + dot(238, 118, 17, K) + dot(244, 111, 6, W)
        // the perch
        + p(PER, 'url(#pao)', 11, K) + p('M18,560 H692 L682,594 L692,628 H18 L28,594 Z', D, 7, K)
        + text(400, 620, 74, W, FN, 'PARAMARIBO', fit(500))
        + toe(70) + toe(104); } };
  return out;
};
