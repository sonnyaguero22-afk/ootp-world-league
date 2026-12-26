// Ecuador's first World Baseball Classic crest (first worn in 2032), the 2036 Classic in Johannesburg and the 2040
// All-Star Game in Córdoba. The World Series of 2040 is in series.js. `data-edge` marks what the renderer trims to.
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
  const rg = (id, stops, at = 'cx=".38" cy=".28" r=".85"') => `<radialGradient id="${id}" ${at}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${n1(x)}" y="${n1(y)}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const sil = (f, k, q = [50, 34, 14]) => f(k, q[0]) + f('#FFFFFF', q[1]) + f(k, q[2]);
  const ell = (x, y, rx, ry, fill, w = 0, stroke = 'none', extra = '') => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${extra}/>`;
  const mir = s => g('translate(500 0) scale(-1 1)', s), both = s => s + mir(s);


  // ---------- Ecuador: the gold sun with bats for rays ----------
  out['wbc_ecu_2032.png'] = { colors: ['#FFD100', '#0A3A9B', '#E1141E', '#FFF6D8'],
    about: "Ecuador is named for the equator, and the sun has been on its arms since 1845. That sun carries the signs for March, April, May and June, the months of the revolution that began in Guayaquil on March 6 that year. The one on the crest is older. The Sol de Oro, the gold sun, is a mask some two thousand years old with more than forty snakes zigzagging out of it, and it is the emblem of the central bank in Quito. The bank says it comes from the island of La Tolita, on the north coast. People in Sígsig, in the southern Andes, say it was dug up there, and they would like that written down. Every second ray on this one is a baseball bat, in the blue and red that go with the gold on the flag. The panel is stepped at the ends, like the patterns on old Andean cloth.",
    svg: () => { const K = '#12102A', Y = '#F8C21C', YH = '#FFF3B0', YL = '#FFDD55', YD = '#B8720C', YX = '#7C4506', B = '#0A3A9B', BL = '#4C86E8', BD = '#061E5C', R = '#E1141E', RL = '#FF6A5C', RD = '#8E0716';
      const cx = 250, cy = 196;
      const BAT = 'M-10,-90 L-11,-130 C-13,-164 -26,-186 -27,-222 V-246 C-27,-268 27,-268 27,-246 V-222 C26,-186 13,-164 11,-130 L10,-90 Z';
      const ZIG = 'M0,-96 L-13,-116 L13,-138 L-13,-160 L13,-182 L0,-198', HEAD = 'M0,-190 C-16,-196 -21,-212 -15,-224 L0,-238 L15,-224 C21,-212 16,-196 0,-190 Z';
      const at = (a, s) => g(`translate(${cx} ${cy}) rotate(${a})`, s), slot = f => range(12, i => { const a = -165 + i * 30; return Math.abs(a) > 140 ? '' : f(a, i); });
      const slotB = f => range(12, i => { const a = -150 + i * 30; return Math.abs(a) > 140 ? '' : f(a, i); });
      const PAN = 'M-52,382 H-30 V360 H4 V344 H496 V360 H530 V382 H552 V470 H530 V492 H496 V508 H4 V492 H-30 V470 H-52 Z';
      const all = (c, w) => slotB(a => at(a, p(BAT, c, w, c))) + slot(a => at(a, p(HEAD, c, w, c))) + dot(cx, cy, 196, c, w, c) + p(PAN, c, w, c);
      const word = (c, k = '', dy = 0) => text(250, 482 + dy, 142, c, '&quot;Bauhaus 93&quot;', 'ECUADOR', fit(520) + k);
      const FACE = `M${cx},${cy - 118} C${cx + 74},${cy - 118} ${cx + 116},${cy - 70} ${cx + 116},${cy - 4} C${cx + 116},${cy + 74} ${cx + 66},${cy + 122} ${cx},${cy + 122} C${cx - 66},${cy + 122} ${cx - 116},${cy + 74} ${cx - 116},${cy - 4} C${cx - 116},${cy - 70} ${cx - 74},${cy - 118} ${cx},${cy - 118} Z`;
      const half = [
        // brow, eye of platinum, cheek, ear spool
        p('M242,176 C232,150 190,140 152,160 C150,146 160,132 178,126 C210,118 240,130 250,150 Z', 'url(#ec32l)', 6, K),
        p('M162,186 C176,162 216,162 230,190 C214,208 178,208 162,186 Z', '#F4F8FF', 7, K), dot(198, 186, 12, K), dot(194, 182, 4, '#FFFFFF'),
        ln('M158,204 C176,220 210,222 228,206', YD, 6),
        ln('M160,232 C162,262 176,282 194,294', YD, 7), ln('M150,226 C150,258 164,288 184,304', YH, 5)].join('');
      return `<defs>${lin('ec32y', [[0, YH], [.42, Y], [1, YD]])}${lin('ec32l', [[0, '#FFFBE0'], [.5, YL], [1, '#D9940F']])}${rg('ec32f', [[0, '#FFF6BE'], [.45, '#FBCB2C'], [1, '#C07C10']])}${lin('ec32b', [[0, BD], [.32, BL], [.6, B], [1, BD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('ec32r', [[0, RD], [.32, RL], [.6, R], [1, RD]], 'x1="0" y1="0" x2="1" y2="0"')}${rg('ec32d', [[0, '#C98A10'], [.6, '#8A4E08'], [1, '#5A2C06']], 'cx=".5" cy=".5" r=".5"')}${lin('ec32p', [[0, '#1E57C8'], [.5, B], [1, BD]])}<linearGradient id="ec32w" gradientUnits="userSpaceOnUse" x1="0" y1="380" x2="0" y2="486"><stop offset="0" stop-color="#FFF7C4"/><stop offset=".5" stop-color="#FFD52E"/><stop offset="1" stop-color="#EE9F10"/></linearGradient></defs>` + sil(all, K, [46, 32, 14])
        + dot(cx, cy, 196, 'url(#ec32d)', 9, K)
        + slot(a => at(a, ln(ZIG, K, 31) + ln(ZIG, Y, 17) + ln('M-3,-98 L-15,-117 L10,-138 L-15,-160 L10,-182', YH, 4) + p(HEAD, 'url(#ec32l)', 7, K) + dot(-7, -215, 3.6, K) + dot(7, -215, 3.6, K)))
        + slotB((a, i) => at(a, p(BAT, i % 2 ? 'url(#ec32r)' : 'url(#ec32b)', 8, K) + ln('M-22,-212 H22 M-19,-198 H19', YL, 5) + ln('M-15,-226 V-244', '#FFFFFF', 6, ' opacity=".75"')))
        + dot(cx, cy, 134, 'url(#ec32y)', 10, K) + range(28, i => { const t = i / 28 * 2 * Math.PI; return dot(cx + 126 * Math.sin(t), cy - 126 * Math.cos(t), 5, YH, 3, YX); })
        + p(FACE, 'url(#ec32f)', 9, K)
        + ln('M178,104 C218,86 282,86 322,104', YD, 6) + p('M250,86 L272,108 L250,130 L228,108 Z', 'url(#ec32r)', 6, K) + both(dot(198, 112, 7, YL, 4, YX) + dot(172, 122, 5.5, YL, 4, YX))
        + both(half)
        + p('M236,166 H264 L278,234 C278,250 222,250 222,234 Z', 'url(#ec32l)', 7, K) + dot(236, 236, 5, K) + dot(264, 236, 5, K) + ln('M244,176 L238,222', '#FFFFFF', 5)
        + p('M190,262 C216,254 284,254 310,262 C312,292 286,304 250,304 C214,304 188,292 190,262 Z', '#4A1206', 7, K) + p('M200,264 C224,259 276,259 300,264 L298,276 H202 Z', '#FFF9E6') + ln('M218,262 V276 M234,261 V276 M250,260 V276 M266,261 V276 M282,262 V276', K, 3.5) + p('M212,264 L220,290 L228,264 Z M272,264 L280,290 L288,264 Z', '#FFF9E6', 3.5, K)
        + p(PAN, 'url(#ec32p)', 10, K) + p('M-38,394 H-16 V372 H16 V356 H484 V372 H516 V394 H538 V458 H516 V480 H484 V496 H16 V480 H-16 V458 H-38 Z', 'none', 7, R)
        + word(K, halo(K, 20), 6) + word(K, halo(K, 20)) + word('url(#ec32w)')
        + box(-58, -72, 616, 588); } };

  // ---------- Johannesburg: the Orlando Towers ----------
  out['classic_2036.png'] = { colors: ['#F28C1E', '#0F8C8C', '#C9252D', '#FFD23F'],
    about: "Johannesburg holds the Classic in 2036, the third one in Africa after Cape Town in 1928 and Nairobi in 1980. It had lost the last vote to Charlotte, and won this one in 2030 in three rounds, 50 to 40 over Peking. These are the Orlando Towers in Soweto, and you can see them from a long way off. They were built in 1951 to cool the water of a coal power station. The station lit Johannesburg for more than fifty years, and for much of that time many of the houses in Soweto, right beside it, had no electricity. It was shut down in 1998. The towers were kept and painted from top to bottom, and now people pay to jump off a bridge slung between the tops of them on the end of an elastic cord. Here a baseball is having a go. The sun and the trumpet are the logo's own pictures, not the real murals. The little houses along the bottom are the four-roomed kind that most of Soweto was built with.",
    svg: () => { const K = '#160E24', O = '#F28C1E', OL = '#FFC04A', OD = '#B34A12', T = '#0F8C8C', TL = '#4FD0C4', TD = '#07484F', R = '#C9252D', RL = '#F4604F', RD = '#7C0F1E', Y = '#FFD23F', YH = '#FFF3B4', YD = '#D98A12', C = '#FFF9EA', FN = 'Gill Sans MT, Franklin Gothic Heavy" font-weight="900';
      const TW = x => `M${x - 92},-86 C${x - 70},60 ${x - 74},190 ${x - 136},480 H${x + 136} C${x + 74},190 ${x + 70},60 ${x + 92},-86 Q${x},-62 ${x - 92},-86 Z`;
      const LIP = x => `M${x - 98},-112 Q${x},-88 ${x + 98},-112 L${x + 92},-80 Q${x},-56 ${x - 92},-80 Z`, TOP = x => `M${x - 98},-112 Q${x},-138 ${x + 98},-112 Q${x},-86 ${x - 98},-112 Z`;
      const A = 82, B = 418, BR = 'M170,-104 Q250,-90 330,-104 V-78 Q250,-64 170,-78 Z', GAP = 'M150,-80 H350 V430 H150 Z';
      const BASE = 'M-82,464 H582 L602,484 V574 L582,594 H-82 L-102,574 V484 Z';
      const HX = Array.from({ length: 9 }, (_, i) => -46 + i * 74);
      const all = (c, w) => [A, B].map(x => p(TW(x), c, w, c) + p(LIP(x), c, w, c) + p(TOP(x), c, w, c)).join('') + [BR, BASE].map(d => p(d, c, w, c)).join('') + text(250, 368, 130, c, FN, 'CLASSIC', fit(640) + halo(c, w + 22)) + text(250, 252, 54, c, FN, 'WORLD BASEBALL', fit(540) + halo(c, w + 14)) + HX.map(x => p(`M${x - 40},470 V420 L${x - 24},404 H${x + 24} L${x + 40},420 V470 Z`, c, w, c)).join('') + ln('M250,-90 V120', c, 8 + w) + p('M160,-80 H340 V464 H160 Z', c);
      const house = (x, c, r) => g(`translate(${x} 466) scale(1.28)`, p('M-25,0 V-26 H25 V0 Z', c, 5, K) + p('M-31,-25 L-18,-44 H18 L31,-25 Z', r, 5, K) + p('M-5,0 V-16 H6 V0 Z', K) + p('M-19,-18 H-11 V-9 H-19 Z M12,-18 H20 V-9 H12 Z', Y, 2.5, K));
      const shade = x => p(`M${x + 34},-90 C${x + 30},60 ${x + 34},200 ${x + 62},430 H${x + 150} V-90 Z`, K, 0, 'none', ' opacity=".26"') + p(`M${x - 72},-74 C${x - 58},50 ${x - 62},150 ${x - 104},400 L${x - 90},400 C${x - 48},150 ${x - 44},50 ${x - 56},-74 Z`, '#FFFFFF', 0, 'none', ' opacity=".35"');
      // left: the sun coming up over the hill; right: a trumpet
      const rays = range(18, i => { const a = i * 20 * Math.PI / 180, b = a + 10 * Math.PI / 180, q = (t, r) => `${n1(A + r * Math.cos(t))},${n1(82 + r * Math.sin(t))}`; return p(`M${q(a, 50)} L${q(a, 420)} L${q(b, 420)} L${q(b, 50)} Z`, i % 2 ? R : Y); });
      const TR = g(`translate(${B - 4} 72) rotate(-52)`, 
        [[K, 23], [Y, 11]].map(([c, w]) => ln('M-104,0 H44 M-44,0 C-70,0 -70,40 -44,40 H22 C48,40 48,0 22,0', c, w)).join('') + ln('M-100,-3 H36', YH, 4) + p('M36,-7 C64,-9 80,-24 92,-46 C102,-30 102,30 92,46 C80,24 64,9 36,7 Z', 'url(#cl36y)', 6, K) + p('M92,-46 C102,-30 102,30 92,46 C84,30 84,-30 92,-46 Z', YD, 5, K)
        + [-26, -8, 10].map(x => p(`M${x - 6},-14 H${x + 6} V46 H${x - 6} Z`, 'url(#cl36y)', 5, K) + p(`M${x - 8},-24 H${x + 8} V-16 H${x - 8} Z`, C, 4, K)).join('') + p('M-112,-8 L-100,-5 V5 L-112,8 Z', 'url(#cl36y)', 5, K));
      const rings = range(9, i => dot(B + 58, -26, 300 - i * 32, [T, TL, '#F6F0D0', TD][i % 4]));
      const stitch = s => range(6, i => { const a = (-42 + i * 17) * Math.PI / 180, x = 250 + s * (74 - 50 * Math.cos(a)), y = 128 + 50 * Math.sin(a); return ln(`M${n1(x - s * 1)},${n1(y)} l${n1(-s * 8)},-5 M${n1(x)},${n1(y)} l${n1(s * 8)},-5`, R, 3.6); }) + ln(`M${250 + s * 40},86 Q${250 + s * 8},128 ${250 + s * 40},170`, R, 3.4);
      const wd = (y, z, w, t, f, o, d, e = 0) => { const q = (c, k = '', dy = 0) => text(250, y + dy, z, c, FN, t, fit(w) + k); return q(K, halo(K, o), 7) + q(K, halo(K, o)) + (e ? q(d, halo(d, e)) : '') + q(f); };
      return `<defs>${lin('cl36y', [[0, YH], [.45, Y], [1, YD]])}${lin('cl36c', [[0, '#FFF7C8'], [.45, '#FFD23F'], [1, '#F08A18']])}${lin('cl36w', [[0, '#FFFFFF'], [1, '#FFF0CC']])}${lin('cl36r', [[0, RL], [.4, R], [1, RD]])}${lin('cl36n', [[0, '#5B4A86'], [1, '#241A44']])}${rg('cl36b', [[0, '#FFFFFF'], [.6, '#FFF9EA'], [1, '#CBBFA4']])}${lin('cl36s', [[0, '#1C1650'], [.55, '#4B2A8C'], [1, '#C2447A']])}${lin('cl36g', [[0, '#C8CDD8'], [1, '#6B7488']])}</defs>` + sil(all, K)
        + p('M-44,290 H560 V350 H-44 Z', K) + p('M160,-80 H340 V464 H160 Z', 'url(#cl36s)') + [[214, 6], [292, 30], [208, 84], [300, 98], [286, -24], [226, 196], [300, 180]].map(([x, y], i) => dot(x, y, 2.6 + i % 2, YH)).join('')
        + clip('cl36a', TW(A), dot(A, 82, 420, O) + rays + dot(A, 82, 56, OL, 8, R) + dot(A, 82, 40, YH) + p('M-90,240 Q82,150 260,250 V430 H-90 Z', '#5E2A84') + p('M-90,300 Q60,240 260,320 V430 H-90 Z', '#2E8B4A') + shade(A)) + p(TW(A), 'none', 11, K)
        + clip('cl36d', TW(B), dot(B, 82, 420, T) + rings + p('M240,300 Q440,230 600,300 V430 H240 Z', R) + p('M240,340 Q420,290 600,350 V430 H240 Z', O) + TR + shade(B)) + p(TW(B), 'none', 11, K)
        + [A, B].map(x => p(TOP(x), '#2A2140', 8, K) + p(LIP(x), 'url(#cl36w)', 9, K)).join('')
        + p(BR, 'url(#cl36g)', 9, K) + ln('M184,-101 L200,-76 L216,-95 L232,-72 L250,-93 L268,-72 L284,-95 L300,-76 L316,-101', K, 4.5)
        + ln('M250,-78 C240,-50 262,-30 250,-4 C240,16 260,36 250,80', K, 17) + ln('M250,-78 C240,-50 262,-30 250,-4 C240,16 260,36 250,80', RL, 7)
        + dot(250, 128, 52, 'url(#cl36b)', 0) + clip('cl36k', 'M198,128 A52,52 0 0 1 302,128 A52,52 0 0 1 198,128 Z', stitch(1) + stitch(-1)) + dot(250, 128, 52, 'none', 9, K) + p('M238,70 H262 L266,86 H234 Z', 'url(#cl36n)', 6, K)
        + wd(252, 54, 540, 'WORLD BASEBALL', 'url(#cl36w)', 24, C) + wd(368, 130, 640, 'CLASSIC', 'url(#cl36c)', 34, '#A52312', 9)
        + HX.map((x, i) => house(x, ['#F7E3B5', '#8FD0E8', '#F6B9A0', '#BFE0A0'][i % 4], [R, OD, T][i % 3])).join('')
        + p(BASE, 'url(#cl36r)', 11, K) + ln('M-82,482 H582 M-82,576 H582', Y, 5) + wd(553, 62, 632, 'JOHANNESBURG 2036', 'url(#cl36w)', 15, C)
        + box(-108, -132, 716, 732); } };

  // ---------- Córdoba: the telescope of the national observatory ----------
  out['allstar_2040.png'] = { colors: ['#E3A73A', '#14275E', '#7A2F1C', '#FFF6DC'],
    about: "Córdoba hosts the 2040 All-Star Game for the first time, and it has been in the business of stars longer than anybody. On October 24, 1871, the league's first year, President Sarmiento opened the national observatory on a rise above the city. Its director was Benjamin Gould, a Boston astronomer who had come to map the southern sky, which was far less known than the northern one. He brought four assistants, and the work began with the naked eye. Their atlas and catalog, the Uranometría Argentina, came out in 1877 and 1879 with more than 7,000 stars in it, each one judged for brightness. The logo is a brass telescope of that time seen from the wrong end, the end the stars see. The Southern Cross is in the lens. Juego de Estrellas is All-Star Game, and for once the name is exact.",
    svg: () => { const K = '#1A0F1C', Y = '#E3A73A', YL = '#F8D47C', YH = '#FFF4CC', YD = '#9A5A14', YX = '#5E300A', N = '#14275E', NL = '#3F6FC4', ND = '#070E2C', M = '#7A2F1C', ML = '#BF6238', MD = '#431409', C = '#FFF6DC', FN = 'Elephant';
      // the tube runs back from the lens, down and to the right; t is the way along it
      const LX = 200, LY = 196, ux = .8, uy = .6, at = t => [LX + ux * t, LY + uy * t];
      const seg = (t0, r0, t1, r1) => { const [a, b] = at(t0), [c, d] = at(t1), q = (x, y, r, s) => `${n1(x + s * uy * r)},${n1(y - s * ux * r)}`; return `M${q(a, b, r0, 1)} L${q(c, d, r1, 1)} A${r1},${r1} 0 0 1 ${q(c, d, r1, -1)} L${q(a, b, r0, -1)} A${r0},${r0} 0 0 1 ${q(a, b, r0, 1)} Z`; };
      const arcAt = (t, r, c, w) => { const [a, b] = at(t), q = s => `${n1(a + s * uy * r)},${n1(b - s * ux * r)}`; return ln(`M${q(1)} A${r},${r} 0 0 1 ${q(-1)}`, c, w); };
      const PARTS = [[356, 34, 440, 34, 'b'], [330, 60, 372, 54, 'd'], [262, 88, 344, 78, 'b'], [200, 142, 246, 128, 'b'], [70, 176, 200, 132, 'm'], [0, 214, 84, 200, 'b']];
      const PIER = 'M258,330 H350 L388,500 H220 Z', BASE = 'M-26,484 H526 L548,504 V584 L526,604 H-26 L-48,584 V504 Z';
      const all = (c, w) => PARTS.map(([a, b, d, e]) => p(seg(a, b, d, e), c, w, c)).join('') + dot(LX, LY, 218, c, w, c) + p(PIER, c, w, c) + p(BASE, c, w, c);
      const gr = (id, r, st) => { const [a, b] = at(100); return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${n1(a + uy * r)}" y1="${n1(b - ux * r)}" x2="${n1(a - uy * r)}" y2="${n1(b + ux * r)}">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`; };
      const metal = [[0, YD], [.18, YH], [.4, YL], [.62, Y], [.85, YD], [1, YX]];
      const spark = (x, y, r, a = 0) => g(`translate(${x} ${y}) rotate(${a})`, dot(0, 0, r * .62, NL, 0, 'none', ' opacity=".55"') + p(`M0,${-r} Q${r * .13},${-r * .13} ${r},0 Q${r * .13},${r * .13} 0,${r} Q${-r * .13},${r * .13} ${-r},0 Q${-r * .13},${-r * .13} 0,${-r} Z`, '#FFFFFF'));
      const LENS = `M${LX - 176},${LY} A176,176 0 1 1 ${LX + 176},${LY} A176,176 0 1 1 ${LX - 176},${LY} Z`;
      const wd = (y, z, w, t, f, o) => { const q = (c, k = '', dy = 0) => text(LX, y + dy, z, c, FN, t, fit(w) + k); return q(ND, halo(ND, o), 5) + q(ND, halo(ND, o)) + q(f); };
      const city = (f, k = '', dy = 0) => text(250, 568 + dy, 66, f, FN, 'CÓRDOBA 2040', fit(520) + k);
      const screws = (t, r, n, z) => range(n, i => { const [a, b] = at(t), th = Math.atan2(uy, ux) + (-62 + i * 124 / (n - 1)) * Math.PI / 180; return dot(a + r * Math.cos(th), b + r * Math.sin(th), z, YH, 4, YX); });
      return `<defs>${gr('as40b', 200, metal)}${gr('as40n', 90, metal)}${gr('as40d', 60, [[0, '#2B2036'], [.25, '#8C7F9C'], [.5, '#4A3D58'], [1, '#17101F']])}${gr('as40m', 176, [[0, MD], [.18, ML], [.45, '#93391F'], [.75, M], [1, MD]])}${lin('as40r', [[0, YH], [.4, YL], [.6, Y], [1, YD]], 'x1=".15" y1=".05" x2=".85" y2=".95"')}${rg('as40l', [[0, '#3C6FD0'], [.5, '#1A347E'], [1, ND]], 'cx=".42" cy=".3" r=".75"')}${lin('as40w', [[0, '#FFFFFF'], [.5, C], [1, YL]])}${lin('as40p', [[0, MD], [.3, ML], [.55, M], [1, MD]], 'x1="0" y1="0" x2="1" y2="0"')}${lin('as40s', [[0, ML], [.4, M], [1, MD]])}</defs>` + sil(all, K)
        + p(PIER, 'url(#as40p)', 11, K) + ln('M262,440 H346', K, 5, ' opacity=".5"')
        + PARTS.slice(0, 5).map(([a, b, d, e, m]) => p(seg(a, b, d, e), m === 'm' ? 'url(#as40m)' : m === 'd' ? 'url(#as40d)' : b > 100 ? 'url(#as40b)' : 'url(#as40n)', 10, K)).join('')
        + arcAt(428, 34, YX, 5) + arcAt(334, 79, YX, 5) + arcAt(282, 86, YX, 5) + screws(312, 81, 5, 5)
        + p(seg(0, 214, 84, 200), 'url(#as40b)', 11, K) + arcAt(66, 202, YX, 6) + arcAt(74, 201, YH, 4) + screws(38, 207, 9, 7)
        + dot(LX, LY, 218, 'url(#as40r)', 11, K) + dot(LX, LY, 204, 'none', 5, YD) + dot(LX, LY, 188, 'url(#as40b)', 9, K)
        + p(LENS, 'url(#as40l)') + clip('as40c', LENS,
          range(26, i => dot(LX - 170 + (i * 113) % 340, LY - 170 + (i * 71) % 340, 1.6 + i % 3 * .7, '#CFE0FF', 0, 'none', ' opacity=".8"'))
          + p('M40,300 C90,372 300,400 364,250 C340,330 250,372 190,372 C120,372 70,340 40,300 Z', NL, 0, 'none', ' opacity=".5"'))
        + spark(202, 56, 27) + spark(144, 88, 26) + spark(256, 92, 25) + spark(230, 122, 12) + spark(196, 318, 36)
        + ln('M46,150 C56,108 78,78 106,58', '#FFFFFF', 11, ' opacity=".85"') + ln('M40,184 v3', '#FFFFFF', 11, ' opacity=".85"')
        + dot(LX, LY, 176, 'none', 9, K)
        + wd(178, 50, 236, 'JUEGO DE', 'url(#as40w)', 14) + wd(260, 80, 336, 'ESTRELLAS', 'url(#as40w)', 20)
        + p(BASE, 'url(#as40s)', 11, K) + p('M-18,498 H518 L534,512 V576 L518,590 H-18 L-34,576 V512 Z', 'none', 5, Y)
        + city(K, halo(K, 14), 4) + city(K, halo(K, 14)) + city('url(#as40w)')
        + box(-54, -28, 638, 638); } };

  return out;
};
