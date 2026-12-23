// 2023: new marks for Naples, Rome, Sapporo and Mazatlán, and the All-Star Game in Kinshasa.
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

  // steady pseudo-random numbers, so a drawing never changes between renders
  const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

  // ---------- Naples: the giant under the mountain ----------
  out['naples_vesuvians_2023.png'] = { colors: ['#1E1E9E', '#F37A03', '#FFFFFF'],
    about: "The ancients had an explanation for Vesuvius: there was a giant under it. When the gods beat the giants they buried them beneath the volcanoes of the south, and the one who got Vesuvius was called Alcyoneus. The Latin poet Claudian puts him there, and a Greek writer, Philostratus, says his bones were shown to visitors in the area as a marvel. Every eruption was the giant trying to get up. The 2023 crest takes the story at its word. He is the mountain, with lava for hair and a beard of basalt columns, and he is up to his chin in the bay.",
    svg: () => { const B = '#1E1E9E', BL = '#4247D0', BH = '#8C94F4', BP = '#C9CEFF', BD = '#131370', BX = '#0C0C4C', K = '#08082E', O = '#F37A03', OL = '#FFA63A', OH = '#FFE08A', OD = '#B84300', W = '#FFFFFF', FN = 'Gill Sans MT" font-weight="900';
      const MT = 'M168,104 L196,118 L222,106 L250,120 L280,104 L306,118 L334,102 C356,190 396,280 486,376 L478,420 H22 L14,376 C104,280 146,190 168,104 Z';
      const SEA = 'M6,390 C40,374 58,410 92,394 C126,378 142,412 176,396 C206,382 222,412 250,398 C278,412 294,382 324,396 C358,412 374,378 408,394 C442,410 460,374 494,390 C490,480 392,548 250,566 C108,548 10,480 6,390 Z';
      const PUFF = [[176, 84, 40], [142, 34, 44], [188, -14, 48], [250, 62, 56], [252, -34, 54], [318, 80, 38], [322, 2, 58], [374, 46, 40], [388, -10, 34], [250, 10, 60], [214, 40, 40], [288, 40, 40]].map(([x, y, r]) => [x, y + 18, r]);
      const puffs = (c, w) => PUFF.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('');
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('na23a', 96, f, FN, 'NAPOLI', 360, e)}</g>`;
      const all = (c, w) => puffs(c, w) + p(MT, c, w, c) + p(SEA, c, w, c);
      const F = (q, c) => p(poly(q), c, 4.5, K);
      const curl = (x, y, r, a, c, w) => ln(`M${P(at(x, y, r, a))} A${r},${r} 0 1 1 ${P(at(x, y, r, a + 235))} A${r * .55},${r * .55} 0 1 1 ${P(at(x, y, r * .3, a + 60))}`, c, w);
      const cols = [[250, 32, 446], [283, 30, 434], [313, 28, 424], [341, 26, 414]];
      const half = [
        F([[250, 128], [282, 112], [308, 126], [334, 112], [346, 168], [250, 196]], BL),
        F([[250, 128], [282, 112], [292, 160], [268, 190], [250, 196]], BH),
        F([[334, 112], [346, 168], [380, 206], [408, 262], [388, 300], [352, 226]], B),
        F([[352, 226], [388, 300], [408, 262], [476, 372], [470, 420], [300, 420], [340, 330]], BD),
        F([[388, 300], [408, 262], [476, 372], [440, 400]], B),
        // the face
        '<g transform="translate(0 -30)">',
        F([[272, 262], [340, 238], [362, 286], [334, 334], [292, 306]], BL),
        F([[272, 262], [340, 238], [318, 270], [290, 292]], BH),
        // socket and eye
        F([[264, 238], [352, 204], [344, 240], [292, 262], [268, 256]], BX),
        p('M274,242 L336,217 L328,238 L294,251 Z', O, 0) + p('M284,241 L328,224 L321,236 L296,246 Z', OH, 0) + dot(305, 238, 5, K),
        // brow
        F([[250, 214], [262, 206], [350, 164], [370, 190], [348, 214], [268, 246], [250, 238]], BL),
        F([[250, 214], [262, 206], [350, 164], [360, 178], [268, 222], [250, 222]], BP),
        // nose
        F([[250, 222], [266, 240], [288, 296], [268, 308], [250, 310]], BL),
        F([[250, 222], [262, 244], [264, 294], [250, 298]], BP),
        // moustache slab
        F([[250, 312], [268, 306], [298, 304], [344, 330], [336, 356], [300, 336], [250, 336]], B),
        F([[250, 312], [268, 306], [298, 304], [344, 330], [300, 322], [250, 324]], BH), '</g>'].join('');
      return `<defs>${lin('na23s', [[0, BL], [.35, B], [1, BD]])}${lin('na23w', [[0, W], [.6, '#F4F4FF'], [1, '#C6CBFA']])}${lin('na23c', [[0, W], [.55, '#E4E6FF'], [1, '#A9AEE8']])}${lin('na23m', [[0, OH], [.4, O], [1, OD]])}<radialGradient id="na23f"><stop offset="0" stop-color="${OH}"/><stop offset=".45" stop-color="${OL}" stop-opacity=".85"/><stop offset="1" stop-color="${O}" stop-opacity="0"/></radialGradient><path id="na23a" d="M50,466 Q250,530 450,466"/></defs>` + box(-10, -78, 520, 664) + sil(all, K)
        + puffs(K, 20) + puffs('url(#na23c)', 0) + clip('na23p', PUFF.map(([x, y, r]) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0`).join(' '), dot(250, 120, 150, 'url(#na23f)'))
        + g('translate(0 18)', curl(196, -16, 30, 150, '#5A60C8', 7) + curl(318, 2, 38, 200, '#5A60C8', 7) + curl(250, 34, 24, 170, '#5A60C8', 7) + ln('M112,40 A32,32 0 0 1 134,6 M402,14 A30,30 0 0 0 392,-30 M232,-74 A44,44 0 0 1 286,-60', W, 7))
        + p(MT, B, 11, K) + clip('na23h', MT, both(half)) + p(MT, 'none', 11, K)
        // the mouth: fire behind a beard of basalt columns
        + g('translate(0 -30)', p('M206,334 H294 L334,352 L322,404 H178 L166,352 Z', 'url(#na23m)', 7, K) + p('M214,338 H286 L276,362 L262,344 L250,366 L238,344 L224,362 Z', BP, 4, K)
        + both(cols.slice().reverse().map(([x, w, y]) => p(`M${x - w / 2},${y - 66} L${x - w / 2 + 7},${y - 74} H${x + w / 2 - 7} L${x + w / 2},${y - 66} V${y} H${x - w / 2} Z`, x === 283 || x === 341 ? B : BL, 5, K) + p(`M${x - w / 2 + 1},${y - 66} L${x - w / 2 + 7},${y - 72} H${x + w / 2 - 7} L${x + w / 2 - 1},${y - 66} L${x + w / 2 - 7},${y - 60} H${x - w / 2 + 7} Z`, BH, 0)).join('')))
        // lava from the crater, down both temples
        + both(p('M250,118 L280,104 L306,118 L334,100 C346,150 372,200 404,250 C430,292 456,330 484,372 L452,384 C440,340 424,316 400,290 C404,320 398,340 386,352 C384,310 370,270 352,232 C336,196 330,170 322,146 C314,156 310,170 304,176 C296,160 296,146 288,134 C276,140 268,154 262,152 C258,142 256,136 250,136 Z', 'url(#na23m)', 7, K) + ln('M282,118 L306,130 L324,120 C338,170 362,214 390,258 C414,296 440,330 460,362', OH, 6))
        + p('M246,123 H254 V132 H246 Z', '#FCC45E', 0) + p(SEA, 'url(#na23s)', 11, K) + clip('na23k', SEA, [0, 1].map(i => ln(`M-20,${418 + i * 19} ` + range(8, j => `q${17},${j % 2 ? 14 : -14} ${34},0 q17,${j % 2 ? -14 : 14} 34,0 `), i ? BL : BP, i ? 5 : 7)).join('') + p('M0,386 V600 H500 V386 C480,476 390,522 250,540 C110,522 20,476 0,386 Z', BX, 0, 'none', ' opacity=".55"'))
        
        + nm(K, halo(K, 28), 7) + nm(K, halo(K, 24)) + nm('url(#na23w)'); } };

  // ---------- Rome: the big shield ----------
  out['rome_gladiators_2023.png'] = { colors: ['#791730', '#A1A9AD', '#FFFFFF'],
    about: "A gladiator's whole team was what he carried, and most of that was shield. The murmillo, one of the heavy types, had a big curved one modeled on the scutum of the Roman army. The 2023 crest is that shield, bent around its owner like a section of barrel. The wings and thunderbolts are the pattern on many of the legionaries' shields on Trajan's Column in Rome, and belonged to Jupiter. A Roman shield of this kind has survived nearly whole, from Dura-Europos in Syria, and it is painted wood. ROMA is on a tablet with triangular handles, the shape Romans used for a name that was meant to last. The club wore a scutum before, in 1906, with a helmet in front of it.",
    svg: () => { const M1 = '#791730', ML = '#A32A48', MH = '#D26A82', MD = '#4E0B1D', K = '#1E0610', S = '#A1A9AD', SL = '#D3D9DC', SH = '#F6F8F9', SD = '#6A7378', SX = '#3F474C', W = '#FFFFFF', FN = 'Perpetua Titling MT" font-weight="700';
      const SC = (d = 0) => `M${84 + d},${26 + d * .8} Q250,${-18 + d} ${416 - d},${26 + d * .8} Q${426 - d},250 ${416 - d},${500 - d * .8} Q250,${544 - d} ${84 + d},${500 - d * .8} Q${74 + d},250 ${84 + d},${26 + d * .8} Z`;
      const TAB = 'M52,334 Q250,366 448,334 V436 Q250,470 52,436 Z', EAR = s => { const x = v => 250 + s * v; return `M${x(194)},386 L${x(262)},334 V436 Z`; };
      const c = [250, 186];
      // a feather lying out from the boss: root, tip and a bend
      // a feather leaves the boss sideways and turns up into the corner
      const fea = (a, x, y, w, i) => { const q = at(...c, 58, a), T = tube([q, [q[0] + (x - q[0]) * .62, q[1] + (y - q[1]) * .2], [x - 1, q[1] + (y - q[1]) * .55], [x, y]], [w * .7, w, w, w * .45]);
        return p(T.d, i % 2 ? 'url(#ro23f)' : 'url(#ro23t)', 6.5, K) + ln(T.side(.45, .1, .9), SD, 5, ' opacity=".55"') + ln(T.side(-.35, .14, .84), W, 4.5); };
      const wing = () => [[10, 384, 62, 30], [-8, 361, 54, 30], [-26, 338, 48, 30], [-46, 315, 46, 28], [-64, 294, 52, 24]].map(([a, x, y, w], i) => fea(a, x, y, w, i)).join('') + [[4, 368, 118, 30], [-16, 345, 104, 30], [-38, 321, 98, 28], [-60, 298, 98, 24]].map(([a, x, y, w], i) => fea(a, x, y, w, i + 1)).join('');
      const bolt = 'M250,34 L271,68 L258,70 L274,100 L261,103 L272,134 H228 L239,103 L226,100 L242,70 L229,68 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ro23a', 97, f, FN, 'ROMA', 318, e)}</g>`;
      const all = (q, w) => p(SC(), q, w, q) + p(TAB, q, w, q) + p(EAR(1), q, w, q) + p(EAR(-1), q, w, q);
      const wings = both(wing() + g('translate(0 372) scale(1 -1)', wing()));
      return `<defs>${lin('ro23m', [[0, '#3A0714'], [.16, M1], [.4, ML], [.62, M1], [1, '#320511']], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ro23r', [[0, SD], [.2, SL], [.42, W], [.7, S], [1, SX]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ro23f', [[0, SL], [1, S]])}${lin('ro23t', [[0, W], [.5, SL], [1, S]])}${lin('ro23n', [[0, ML], [.5, M1], [1, MD]])}<radialGradient id="ro23b" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".4" stop-color="${SL}"/><stop offset=".75" stop-color="${S}"/><stop offset="1" stop-color="${SX}"/></radialGradient><path id="ro23a" d="M80,421 Q250,451 420,421"/></defs>` + box(-14, -10, 528, 546) + sil(all, K)
        + p(SC(), 'url(#ro23r)', 11, K) + p(SC(20), 'url(#ro23m)', 8, K)
        + range(9, i => [102, 398].map(x => { const y = 52 + i * 52; return y > 320 && y < 450 ? '' : dot(x < 250 ? 92 : 408, y, 5, SX, 0) + dot((x < 250 ? 92 : 408) - 1.5, y - 1.5, 3, W); }).join(''))
        + ln(SC(31), MH, 3, ' opacity=".7"') + clip('ro23c', SC(24), wings + p(bolt, 'url(#ro23t)', 7, K) + g('translate(0 372) scale(1 -1)', p(bolt, 'url(#ro23f)', 7, K))
          )
        + dot(...c, 72, 'url(#ro23r)', 9, K) + range(12, i => { const q = at(...c, 62, i * 30 + 15); return dot(...q, 5.5, SX) + dot(q[0] - 1.5, q[1] - 1.5, 3, W); }) + dot(...c, 51, 'url(#ro23b)', 8, K)
        + g(`translate(${c.join(' ')})`, range(8, i => g(`rotate(${i * 45})`, p('M0,-40 L9,-14 L0,0 Z', M1, 0) + p('M0,-40 L-9,-14 L0,0 Z', ML, 0) + p('M0,-40 L9,-14 L0,0 L-9,-14 Z', 'none', 3.5, K))) + dot(0, 0, 11, 'url(#ro23b)', 5, K))
        + [1, -1].map(s => p(EAR(s), 'url(#ro23t)', 10, K) + dot(250 + s * 240, 386, 8, M1, 4, K)).join('') + p(TAB, 'url(#ro23t)', 11, K) + p('M66,350 Q250,380 434,350 V424 Q250,454 66,424 Z', 'none', 4, SD) + ln('M62,343 Q250,374 438,343', W, 5)
        + nm(W, '', 4) + nm(K, halo(K, 9)) + nm('url(#ro23n)')
        + onPath('ro23d', 38, K, FN, 'MDCCCLXXI', 196, halo(K, 12)) + onPath('ro23d', 38, SH, FN, 'MDCCCLXXI', 196) + `<path id="ro23d" d="M130,496 Q250,518 370,496" fill="none"/>`; } };

  // ---------- Sapporo: the ski jumper ----------
  out['spporo_fighters_2023.png'] = { colors: ['#0071BC', '#EE9C21'],
    about: "A ski jumper, coming straight at you with the skis spread in a V. In Sapporo you can watch this from the city: the Okurayama hill, opened in the early 1930s, sits above the western neighborhoods, and the jumpers come down it as if they were going to land downtown. At the 1972 Winter Olympics the smaller hill nearby, Miyanomori, gave Japan its best afternoon on snow. Yukio Kasaya, Akitsugu Konno and Seiji Aochi took gold, silver and bronze in the same event, the first medals Japan had won in ski jumping. The city's name, 札幌, is on the bottoms of the skis, one character on each, where only someone below can read them.",
    svg: () => { const B = '#0071BC', BL = '#3FA4E8', BH = '#A6DBFF', BD = '#004A85', BX = '#003058', K = '#05203A', O = '#EE9C21', OL = '#FFC766', OH = '#FFE9BC', OD = '#B26A08', W = '#FFFFFF', I = '#EAF4FC', FN = 'Arial Black', JP = "Yu Gothic', 'YuGothic', sans-serif\" font-weight=\"700";
      // one ski, drawn upright from its tail at 0,0 to its tip and leaned out from the boots
      const SK = 'M-24,0 L-31,-300 C-34,-360 -26,-404 0,-424 C26,-404 34,-360 31,-300 L24,0 Z';
      const ski = (s, f) => g(`translate(${250 + s * 34} 372) rotate(${s * 25}) scale(1.2 1)`, f(s));
      const skis = f => ski(-1, f) + ski(1, f);
      const HEL = 'M250,34 C292,34 318,64 318,104 C318,142 296,176 250,182 C204,176 182,142 182,104 C182,64 208,34 250,34 Z';
      const BODY = 'M196,176 C164,170 140,186 134,214 L112,276 C104,292 106,306 118,312 C132,318 144,310 150,296 L184,250 C192,268 204,284 210,300 L172,352 L166,400 H334 L328,352 L290,300 C296,284 308,268 316,250 L350,296 C356,310 368,318 382,312 C394,306 396,292 388,276 L366,214 C360,186 336,170 304,176 Z';
      const nm = (f, e = '', dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy}) translate(250 436) skewX(-12)">${text(0, 0, 104, f, FN, 'FIGHTERS', fit(536) + e)}</g>`;
      const all = (c, w) => skis(() => p(SK, c, w, c)) + p(BODY, c, w, c) + p(HEL, c, w, c, ' transform="translate(-55 -16) scale(1.22)"') + nm(c, halo(c, w + 24), 3, 5);
      const kan = (s, t) => g('translate(0 -318) scale(.86 1)', `<text x="0" y="21" font-family="${JP}" font-size="58" fill="${K}" text-anchor="middle">${t}</text>`);
      return `<defs>${lin('sa23s', [[0, W], [1, '#CFE6F7']])}${lin('sa23o', [[0, OL], [.55, O], [1, OD]])}${lin('sa23b', [[0, BL], [.5, B], [1, BD]])}${lin('sa23h', [[0, BL], [.45, B], [1, BX]])}${lin('sa23g', [[0, OH], [.4, O], [1, '#8A4204']], 'x1="0" y1="0" x2="1" y2="1"')}${lin('sa23w', [[0, W], [.5, I], [1, BH]])}</defs>` + box(-44, -46, 588, 512) + sil(all, K)
        + skis(s => p(SK, 'url(#sa23s)', 10, K) + clip('sa23k' + (s + 1), SK, p('M-40,-430 H40 V-374 L0,-392 L-40,-374 Z', O, 0) + p('M-40,-374 L0,-392 L40,-374 V-362 L0,-380 L-40,-362 Z', B, 0) + p('M-40,-262 L0,-280 L40,-262 V0 H-40 Z', 'url(#sa23b)', 0) + p('M-40,-262 L0,-280 L40,-262 V-248 L0,-266 L-40,-248 Z', O, 0) + p(s < 0 ? 'M16,-430 H44 V0 H16 Z' : 'M18,-430 H44 V0 H18 Z', K, 0, 'none', ' opacity=".1"') + ln('M-7,-250 V-20 M7,-250 V-20', BD, 4)) + kan(s, s < 0 ? '札' : '幌') + p(SK, 'none', 10, K))
        // legs, body, arms
        + p(BODY, 'url(#sa23b)', 10, K)
        + clip('sa23b1', BODY, p('M196,170 H304 L286,250 L250,284 L214,250 Z', 'url(#sa23o)', 0) + p('M250,170 H304 L286,250 L250,284 Z', OD, 0, 'none', ' opacity=".4"') + p('M214,250 L250,284 L286,250 L294,266 L250,308 L206,266 Z', K, 0) + p('M206,298 L250,322 L294,298 L340,352 V410 H262 L250,356 L238,410 H160 V352 Z', BX, 0) + ln('M250,330 V362', K, 7)
          + ln('M208,316 L186,356 L182,392', BL, 7) + ln('M292,316 L314,356 L318,392', B, 7) + ln('M150,212 C144,232 136,252 128,272', BH, 9) + ln('M352,214 C358,234 364,252 372,272', BL, 7)
          + p('M96,270 L160,292 L140,330 L92,316 Z M404,270 L340,292 L360,330 L408,316 Z', 'url(#sa23o)', 6, K))
        + ln('M184,250 C178,234 176,218 180,204 M316,250 C322,234 324,218 320,204', K, 7) + p(BODY, 'none', 10, K)
        + both(p('M102,284 C88,292 84,312 94,326 C104,340 128,342 140,328 C148,318 150,300 142,292 Z', 'url(#sa23o)', 9, K) + p('M100,276 L152,292 L147,308 L95,291 Z', W, 8, K) + ln('M106,320 C108,328 112,331 116,332 M119,318 C121,326 124,329 128,328', K, 6) + ln('M100,306 C98,310 98,314 100,318', OH, 5))
        + both(p('M150,196 C160,186 176,180 196,180 L200,196 C180,196 162,204 148,218 Z', W, 5, K))
        // head: helmet, goggles, jaw
        + g('translate(-55 -16) scale(1.22)', p(HEL, 'url(#sa23h)', 8.5, K)
        + clip('sa23h1', HEL, p('M200,126 H300 L286,186 H214 Z', '#F0C8A0', 0) + p('M250,132 H300 L290,184 H250 Z', '#C98F62', 0, 'none', ' opacity=".6"') + ln('M235,162 Q250,158 265,163', '#5A2A18', 5) + ln('M243,175 H257', '#A66A44', 4)
          + p('M236,30 H264 L260,84 H240 Z', O, 0) + p('M216,30 H228 L232,84 H222 Z M284,30 H272 L268,84 H278 Z', W, 0) + ln('M198,84 C202,62 212,50 224,44', BH, 8))
        + p('M182,132 L206,136 L216,172 C196,164 186,150 182,132 Z M318,132 L294,136 L284,172 C304,164 314,150 318,132 Z', BD, 6, K)
        + p('M184,88 C208,78 292,78 316,88 L314,122 C300,140 276,142 262,130 C254,124 246,124 238,130 C224,142 200,140 186,122 Z', K, 6, K) + p('M194,95 C214,87 286,87 306,95 L304,118 C294,130 276,132 264,122 C256,115 244,115 236,122 C224,132 206,130 196,118 Z', 'url(#sa23g)', 0) + p('M204,98 L228,94 L214,124 C206,122 202,118 201,114 Z M238,93 L248,93 L238,114 L230,118 Z', W, 0, 'none', ' opacity=".85"')
        + p(HEL, 'none', 8.5, K))
        + nm(K, halo(K, 30), 5, 8) + nm(K, halo(K, 26)) + nm(O, halo(O, 10)) + nm(K, halo(K, 3), 3, 3) + nm('url(#sa23w)'); } };

  // ---------- Mazatlán: the lens in the lighthouse ----------
  out['mazatlan_faroleros_2023.png'] = { colors: ['#0B3C5D', '#F2A900', '#FFFFFF'],
    about: "The keepers of the light finally put the light itself on the badge. This is a Fresnel lens, a beehive of glass rings and prisms that bends the glow of one lamp into beams a ship can see from far out. The lighthouse on Cerro del Crestón was first lit in 1879 with a lamp made in Paris. It did not turn, and from a distance sailors kept taking it for a star, so in 1905 it was made to revolve. The tower is only a few meters tall. The hill does the rest, and holds the light about 157 meters above the sea.",
    svg: () => { const N = '#0B3C5D', NL = '#2C76A6', NH = '#8CC7E8', ND = '#062438', K = '#04182A', G = '#F2A900', GL = '#FFCB4D', GH = '#FFEBAE', GD = '#A86400', GX = '#5E3400', W = '#FFFFFF', I = '#E3F5FB', C1 = '#BFE4F0', FN = 'Elephant';
      // the glass: a beehive, tall in the middle panel and turned away at the sides
      const HIVE = 'M250,-34 C322,-34 372,18 392,90 C410,160 408,250 384,346 H116 C92,250 90,160 108,90 C128,18 178,-34 250,-34 Z';
      const MID = 'M250,-34 C278,-22 306,30 318,90 C330,160 328,250 312,346 H188 C172,250 170,160 182,90 C194,30 222,-22 250,-34 Z';
      const c = [250, 178];
      const prism = (d, i) => p(d, i % 2 ? 'url(#mz23i)' : 'url(#mz23j)', 5, K);
      // rings of the bull's eye, cut by the panel
      const ringAt = (cx, rx, ry, i) => `<ellipse cx="${cx}" cy="${c[1]}" rx="${rx}" ry="${ry}" fill="url(#mz23${i % 2 ? 'a' : 'b'})" stroke="${K}" stroke-width="5"/>`;
      const RR = [104, 84, 64, 45];
      const shine = (cx, kx) => RR.map((r, i) => `<path d="M${n1(cx - (r - 7) * kx * .94)},${n1(c[1] - (r - 7) * .34)} A${n1((r - 7) * kx)},${r - 7} 0 0 1 ${n1(cx - (r - 7) * kx * .3)},${n1(c[1] - (r - 7) * .95)}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`).join('');
      const eye = (cx, kx) => RR.map((r, i) => ringAt(cx, r * kx, r, i)).join('') + `<ellipse cx="${cx}" cy="${c[1]}" rx="${26 * kx}" ry="26" fill="#FFFFFF" stroke="${GD}" stroke-width="4"/>` + shine(cx, kx);
      const bands = (x0, x1, bow) => [-8, 14, 36, 58].map((y, i) => prism(`M${x0},${y + 24} Q250,${y - bow} ${x1},${y + 24} V${y + 48} Q250,${y + 24 - bow} ${x0},${y + 48} Z`, i)).join('') + [276, 298, 320, 342].map((y, i) => prism(`M${x0},${y - 8} Q250,${y + bow} ${x1},${y - 8} V${y + 16} Q250,${y + 24 + bow} ${x0},${y + 16} Z`, i + 1)).join('');
      const ray = a => { const q = (r, d) => P(at(250, 178, r, a + d)); return `M${q(150, -6.5)} L${q(244, 0)} L${q(150, 6.5)} Z`; };
      const RAYS = [-168, -152, -136, -120, -60, -44, -28, -12];
      const DECK = 'M20,346 Q250,388 480,346 L496,358 L486,446 Q250,504 14,446 L4,358 Z';
      const nm = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('mz23n', 78, f, FN, 'FAROLEROS', 418, e)}</g>`;
      const FOOT = 'M130,470 Q250,494 370,470 L350,532 Q250,550 150,532 Z';
      const cy = (f, e = '') => onPath('mz23m', 34, f, FN, 'MAZATLÁN', 176, e);
      const TOP = 'M214,-26 C218,-58 236,-66 244,-72 V-92 H256 V-72 C264,-66 282,-58 286,-26 Z';
      const all = (q, w) => p(HIVE, q, w + 8, q) + RAYS.map(a => p(ray(a), q, w, q)).join('') + p(DECK, q, w, q) + p(FOOT, q, w, q) + p(TOP, q, w, q);
      const rib = 'M250,-34 C222,-22 194,30 182,90 C170,160 172,250 188,346';
      return `<defs>${lin('mz23a', [[0, W], [.5, GH], [1, GL]])}${lin('mz23b', [[0, GH], [.5, GL], [1, G]])}${lin('mz23i', [[0, W], [.5, I], [1, NH]])}${lin('mz23j', [[0, C1], [.5, NH], [1, NL]])}${lin('mz23g', [[0, GH], [.4, G], [1, GD]])}${lin('mz23h', [[0, GD], [.3, GH], [.55, G], [1, GX]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('mz23d', [[0, NL], [.4, N], [1, ND]])}${lin('mz23w', [[0, W], [.55, '#FFF8E2'], [1, GL]])}<path id="mz23n" d="M34,424 Q250,480 466,424"/><path id="mz23m" d="M146,511 Q250,530 354,511"/><radialGradient id="mz23s" gradientUnits="userSpaceOnUse" cx="250" cy="178" r="215"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".35"/><stop offset=".3" stop-color="${GH}" stop-opacity=".12"/><stop offset=".62" stop-color="${NL}" stop-opacity="0"/><stop offset="1" stop-color="${N}" stop-opacity=".5"/></radialGradient></defs>` + box(-10, -106, 520, 662) + sil(all, K)
        + RAYS.map(a => p(ray(a), 'url(#mz23g)', 8, K)).join('')
        + p(TOP, 'url(#mz23h)', 9, K)
        + p(HIVE, G, 16, K) + clip('mz23c', HIVE, bands(60, 440, 34) + eye(140, .42) + eye(360, .42) + p('M96,-40 C120,60 96,250 116,350 H60 V-40 Z M404,-40 C380,60 404,250 384,350 H440 V-40 Z', ND, 0, 'none', ' opacity=".4"'))
        + clip('mz23e', MID, bands(150, 350, 16) + eye(250, 1)) + p(HIVE, 'url(#mz23s)', 0)
        + both(ln(rib, K, 24) + ln(rib, G, 12) + ln('M246,-26 C222,-14 197,34 185,92 C174,160 176,250 191,340', GH, 3.5)) + p(HIVE, 'none', 24, K) + p(HIVE, 'none', 12, G) + ln('M116,300 C96,220 100,140 114,92 C132,30 172,-20 230,-32', GH, 4)
        + p(FOOT, 'url(#mz23h)', 10, K) + p('M146,484 Q250,504 354,484 L340,524 Q250,538 160,524 Z', ND, 5, GX) + cy(GH)
        + p(DECK, 'url(#mz23d)', 11, K) + p('M28,362 Q250,404 472,362 L464,434 Q250,486 36,434 Z', 'none', 4, G) + ln('M24,353 Q250,394 476,353', NH, 4)
        + nm(K, halo(K, 17), 5) + nm(K, halo(K, 13)) + nm('url(#mz23w)'); } };

  // ---------- the 2023 All-Star Game, Kinshasa: the traffic robot ----------
  out['allstar_2023.png'] = { colors: ['#C3CBD1', '#1E8FE0', '#F7D618', '#CE1021'],
    about: "Kinshasa has robots directing traffic. The engineer Thérèse Izay Kirongozi and her association built them there, and the first went to work at the city's crossings in 2013: aluminum, about two and a half meters tall, with a solar panel overhead, cameras for eyes, red lights on the chest and green ones on the arms, which turn to stop one street and wave on the next. The one on the 2023 All-Star logo is the league's own drawing of the idea. Between its red light and its green one it has a yellow star, for the star on the country's flag and for the game, the Match des étoiles. When it holds up a hand, the runner stops at third.",
    svg: () => { const A = '#C3CBD1', AL = '#E9EEF1', AD = '#8693A0', AX = '#4C5966', K = '#101826', B = '#1E8FE0', BL = '#7CC6FF', BD = '#0B4C8C', Y = '#F7D618', YH = '#FFF3A0', YD = '#C48A06', R = '#CE1021', RL = '#FF5A5A', RD = '#7A0612', G = '#22A652', GH = '#A8F2BE', GD = '#0C5A2A', W = '#FFFFFF', FN = "'Bauhaus 93'", FS = 'Berlin Sans FB" font-weight="700';
      const TORSO = 'M176,150 H324 L342,170 L322,318 H178 L158,170 Z', HEAD = 'M202,48 Q202,34 216,34 H284 Q298,34 298,48 V112 Q298,136 274,136 H226 Q202,136 202,112 Z';
      const PANEL = 'M158,-24 H342 L366,18 H134 Z';
      const SH1 = tube([[164, 184], [112, 190], [62, 190]], [54, 46, 40]), HA = 'M66,166 L20,168 C6,166 -8,158 -20,158 C-30,158 -30,170 -20,174 L-2,180 H-46 C-58,180 -58,196 -46,196 H-50 C-60,197 -60,212 -48,212 L-40,212 C-46,214 -44,226 -34,226 L20,224 L66,214 Z';
      const UP = tube([[336, 184], [384, 200], [410, 176]], [54, 48, 44]), FORE = tube([[410, 184], [414, 130], [416, 84]], [48, 44, 40]);
      const HB = 'M392,92 L388,40 L362,22 C352,14 362,0 374,6 L392,18 L390,-34 C390,-46 405,-46 406,-34 L408,-8 V-48 C408,-60 424,-60 424,-48 V-8 L428,-42 C430,-54 444,-52 443,-40 L440,-2 L446,-26 C450,-38 463,-34 460,-22 L446,46 L440,92 Z';
      const parts = [SH1.d, HA, UP.d, FORE.d, HB, TORSO, HEAD, PANEL];
      const DR = 'M44,366 V492 A206,46 0 0 0 456,492 V366 Z', TOPE = f => `<ellipse cx="250" cy="366" rx="206" ry="38" ${f}/>`;
      const HIPS = 'M190,310 H310 L330,372 Q250,392 170,372 Z';
      const all = (c, w) => parts.concat([HIPS, 'M44,366 V494 A206,48 0 0 0 456,494 V366 Z']).map(d => p(d, c, w, c)).join('') + TOPE(`fill="${c}" stroke="${c}" stroke-width="${w}"`) + ln('M250,-30 V-62', c, w + 8) + dot(250, -66, 9, c, w, c);
      const riv = q => q.map(([x, y]) => dot(x, y, 4.2, AX) + dot(x - 1, y - 1, 1.8, W)).join('');
      const et = (f, e = '', dy = 0) => `<g transform="translate(0 ${dy})">${onPath('ki23a', 74, f, FN, 'ÉTOILES', 344, e)}</g>`;
      const lamp = (y, c, h, d, inner = '') => dot(250, y, 27, K) + dot(250, y, 21, c) + dot(250, y, 21, `url(#ki23l)`) + inner + p(`M222,${y - 8} C226,${y - 32} 274,${y - 32} 278,${y - 8} C268,${y - 22} 232,${y - 22} 222,${y - 8} Z`, AX, 5, K);
      return `<defs>${lin('ki23m', [[0, '#7E8A96'], [.18, AL], [.42, W], [.68, A], [1, AX]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ki23v', [[0, W], [.35, AL], [.7, A], [1, AD]])}${lin('ki23p', [[0, BL], [.5, B], [1, BD]], 'x1="0" y1="0" x2="1" y2="1"')}${lin('ki23y', [[0, YD], [.2, Y], [.45, YH], [.7, Y], [1, YD]], 'x1="0" y1="0" x2="1" y2="0"')}<radialGradient id="ki23l" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset=".35" stop-color="#FFFFFF" stop-opacity=".1"/><stop offset="1" stop-color="#000000" stop-opacity=".35"/></radialGradient><path id="ki23a" d="M66,474 Q250,514 434,474"/><path id="ki23b" d="M70,414 Q250,440 430,414"/><path id="ki23c" d="M80,515 Q250,547 420,515"/></defs>` + box(-62, -94, 536, 654) + sil(all, K)
        // drum
        + p(DR, 'url(#ki23y)', 11, K) + TOPE(`fill="${YH}" stroke="${K}" stroke-width="10"`) + `<ellipse cx="250" cy="366" rx="184" ry="29" fill="${R}" stroke="${RD}" stroke-width="5"/>`
        // hips
        + p(HIPS, 'url(#ki23m)', 10, K) + ln('M250,322 V376', AX, 6) + ln('M196,330 H304', K, 6)
        // arms
        + p(HA, 'url(#ki23v)', 9, K) + ln('M-2,180 H20 M-46,196 H14 M-40,212 H12', K, 6) + p(SH1.d, 'url(#ki23v)', 10, K) + ln(SH1.rib(.5, -1, 1), K, 7) + p('M58,160 H78 V222 H58 Z', B, 7, K) + ln(SH1.side(.5, .1, .45), W, 6) + dot(96, 190, 9, G, 5, K) + dot(128, 188, 9, G, 5, K)
        + p(HB, 'url(#ki23m)', 9, K) + ln('M407,-6 V24 M424,-6 V24 M440,0 L437,26 M390,40 C398,44 402,52 402,62', K, 6) + dot(420, 56, 15, G, 6, K) + dot(420, 56, 15, 'url(#ki23l)')
        + p(FORE.d, 'url(#ki23m)', 10, K) + p('M386,84 H444 V104 H386 Z', B, 7, K) + p(UP.d, 'url(#ki23v)', 10, K) + dot(410, 184, 25, 'url(#ki23v)', 9, K) + dot(410, 184, 9, AX, 5, K) + ln(FORE.side(.5, .2, .55), W, 6)
        // body
        + p('M224,130 H276 V156 H224 Z', AX, 8, K) + p(TORSO, 'url(#ki23m)', 11, K) + p('M176,150 H324 L334,162 L250,178 L166,162 Z', B, 6, K) + ln('M196,196 L204,308 M304,196 L296,308', AX, 5) + riv([[182, 190], [186, 220], [190, 250], [194, 280], [318, 190], [314, 220], [310, 250], [306, 280]])
        + p('M212,176 H288 V300 Q288,308 280,308 H220 Q212,308 212,300 Z', '#26303D', 8, K)
        + lamp(204, R, RL, RD) + lamp(244, '#5A4A10', YH, YD, p(star5(250, 246, 24, .46), Y, 4, K) + p(star5(250, 246, 13, .46), YH)) + lamp(284, G, GH, GD)
        // head
        + p(HEAD, 'url(#ki23m)', 10, K) + ln('M250,18 V36', K, 20) + p('M208,58 H292 V92 Q250,104 208,92 Z', K, 6, K) + [-1, 1].map(s => dot(250 + s * 21, 77, 13, B, 4, BL) + dot(250 + s * 21 - 4, 73, 4, W)).join('') + range(5, i => ln(`M${230 + i * 10},112 V124`, AX, 5)) + p('M192,66 H204 V100 H192 Z M296,66 H308 V100 H296 Z', B, 7, K)
        + p(PANEL, 'url(#ki23p)', 10, K) + ln('M204,-24 L193,18 M250,-24 V18 M296,-24 L307,18 M147,-3 H353', W, 3.5) + ln('M250,-30 V-60', K, 8) + dot(250, -66, 9, R, 6, K)
        // lettering
        + onPath('ki23b', 29, K, FS, 'MATCH DES', 190) + et(K, halo(K, 14), 4) + et(W) + onPath('ki23c', 31, K, FS, 'KINSHASA 2023', 268); } };

  return out;
};
