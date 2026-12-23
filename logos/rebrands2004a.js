// 2004: Cape Town (a penguin braying, its name in its own chest band), Montevideo (a C of boleadoras on a River Plate football
// crest) and the first mark of the Guangzhou Rams (horns glazed like Manchurian windows). `data-edge` marks what the renderer trims to.
module.exports = () => {
  const out = {};
  const n1 = v => (+v).toFixed(1);
  const range = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
  const p = (d, fill, w = 0, stroke = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const ln = (d, c, w, extra = '') => p(d, 'none', w, c, extra);
  const dot = (x, y, r, fill, w = 0, stroke = 'none') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const box = (x, y, w, h) => `<rect data-edge="" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  const clip = (id, d, inner) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`;
  const halo = (c, w) => ` stroke="${c}" stroke-width="${w}" paint-order="stroke" stroke-linejoin="round"`;
  const fit = w => ` textLength="${w}" lengthAdjust="spacingAndGlyphs"`;
  const text = (x, y, size, fill, fam, t, extra = '') => `<text x="${x}" y="${y}" font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}>${t}</text>`;
  const onPath = (id, size, fill, fam, t, w, extra = '') => `<text font-family="${fam}" font-size="${size}" fill="${fill}" text-anchor="middle"${extra}><textPath href="#${id}" startOffset="50%" textLength="${w}" lengthAdjust="spacingAndGlyphs">${t}</textPath></text>`;
  const g = (tr, s) => `<g transform="${tr}">${s}</g>`;
  const mirror = s => g('translate(500 0) scale(-1 1)', s);
  const both = s => s + mirror(s);
  const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  // a body of changing width along a curve through [x, y, width] points; `at(t, s)` is the point t along it, s half-widths off its line
  const tube = P => {
    const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
    const N = P.length - 1, q = i => P[Math.max(0, Math.min(N, i))];
    const raw = t => { const u = Math.min(N - 1e-6, Math.max(0, t * N)), i = Math.floor(u), f = u - i; return [0, 1, 2].map(k => cr(q(i - 1)[k], q(i)[k], q(i + 1)[k], q(i + 2)[k], f)); };
    const at = (t, s) => { const [x, y, w] = raw(t), a = raw(t - .004), b = raw(t + .004), dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [x - dy / l * w / 2 * s, y + dx / l * w / 2 * s]; };
    const line = (s, a = 0, b = 1, n = 90) => 'M' + Array.from({ length: n + 1 }, (_, i) => at(a + (b - a) * i / n, s).map(n1).join(',')).join(' L');
    const band = (s1, s2, a = 0, b = 1) => line(s1, a, b) + ' L' + line(s2, b, a).slice(1) + ' Z';
    return { at, line, band, d: band(-1, 1) };
  };

  const rad = a => a * Math.PI / 180;

  // ---------- Cape Town: the bird sings ----------
  out['cape_town_penguins_2004.png'] = { colors: ['#EE9C21', '#111111'],
    about: "An African penguin in full voice, flippers out and head thrown back. The call is a bray, so like a donkey's that the bird was long known as the jackass penguin. The black band on its chest, an upside-down horseshoe, carries the club's name. In June 2000 the ore carrier Treasure sank between Robben Island and Dassen Island, just up the coast from the city, and about 19,000 penguins were oiled. Volunteers washed them, more than 90 percent were released again, and about 19,500 clean birds were driven to the far side of Cape Recife, some 800 kilometers east, to keep them away while the oil was cleared. They swam home. The flippers are patterned in pin dots like shweshwe, the printed cotton worn across South Africa. Every penguin's chest spots are its own, like a fingerprint. This one has ten, one for each year since the election of April 1994, the first in which every South African could vote.",
    svg: () => { const O = '#EE9C21', OL = '#FFC765', OD = '#B76A0C', K = '#111111', K2 = '#25282D', K3 = '#434951', K4 = '#747C86', W = '#FFFFFF', S = '#D9DEE6', SD = '#AEB7C4', PK = '#F29AA2', FN = 'Cooper Black';
      const BODY = 'M170,206 C110,250 84,330 86,424 C88,508 128,566 190,584 H310 C372,566 412,508 414,424 C416,330 390,250 330,206 Z';
      const BELLY = 'M178,214 C138,262 112,340 114,428 C116,500 152,552 204,566 H296 C348,552 384,500 386,428 C388,340 362,262 322,214 C290,236 210,236 178,214 Z';
      const FL = 'M148,216 C88,220 10,246 -52,292 C-92,322 -112,356 -112,378 C-108,396 -84,394 -62,388 C6,380 70,366 128,330 Z';
      const FI = 'M126,238 C76,244 12,268 -40,306 C-70,328 -88,352 -90,370 C-30,366 50,352 108,318 Z';
      const NECK = tube([[250, 250, 116], [252, 196, 146], [262, 130, 126], [272, 84, 120]]);
      const FOOT = 'M176,568 C140,578 118,596 112,618 C122,626 134,624 142,618 C146,628 160,630 170,620 C178,630 194,628 200,618 C214,620 224,610 224,596 L226,568 Z';
      // the head in profile, turned up by `hd`
      const hd = s => g('translate(276 78) rotate(-46)', s);
      const HEAD = 'M-66,6 C-66,-44 -34,-68 6,-68 C40,-68 62,-50 74,-28 C112,-28 152,-22 184,-2 C194,8 190,22 180,24 C146,14 110,14 82,18 C110,26 134,42 156,62 C158,76 146,80 134,76 C104,62 76,56 54,58 C20,74 -66,66 -66,6 Z';
      const MOUTH = 'M58,10 C96,10 146,14 180,24 C146,14 112,14 82,18 C110,26 134,42 156,62 C120,46 84,34 58,30 Z';
      const sil = (c, w) => p(BODY, c, w, c) + both(p(FL, c, w, c) + p(FOOT, c, w, c)) + p(NECK.d, c, w, c) + hd(p(HEAD, c, w, c));
      // shweshwe: diamonds drawn in pin dots
      const shw = range(9, i => { const t = i / 8, x = 106 - t * 178, y = 280 + t * t * 72 - t * 6, h = 36 - t * 20, w = 13; return range(5, k => [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => dot(x + a * w * k / 4 * .9, y + b * h * (1 - k / 4), 2.7, OL)).join('')) + p(`M${n1(x)},${n1(y - h * .42)} l5.5,${n1(h * .42)} l-5.5,${n1(h * .42)} l-5.5,${n1(-h * .42)} Z`, W); });
      const BANDM = 'M150,560 C118,470 128,300 250,300 C372,300 382,470 350,560';
      const spots = [[186, 512, 7], [198, 540, 6], [218, 522, 8], [240, 546, 6], [258, 524, 7], [280, 543, 7], [308, 514, 8], [304, 540, 5], [196, 392, 0], [230, 500, 5], [288, 502, 5]].filter(q => q[2]);
      return `<defs><path id="ctp" d="M160,520 C138,420 160,322 250,322 C340,322 362,420 340,520"/>${lin('ctw', [[0, W], [.6, W], [1, S]])}</defs>` + box(-128, -78, 756, 716)
        + sil(K, 46) + sil(W, 32) + sil(K, 13)
        + both(p(FOOT, K3, 8, K) + ln('M148,614 L156,592 M176,616 L180,592', K, 6) + ln('M134,600 C146,588 164,580 186,578', K4, 6))
        + both(p(FL, K2, 9, K) + clip('ctf', FL, p('M150,206 C80,216 0,246 -60,290 L-50,302 C10,262 80,240 140,234 Z', K4)) + p(FI, OD, 6, K) + clip('ctg', FI, p('M130,230 C70,240 0,270 -50,308 L-40,326 C10,290 80,266 130,260 Z', O) + shw) + p(FI, 'none', 6, K))
        + p(BODY, K2, 9, K) + clip('ctb', BODY, p('M170,206 C104,250 86,340 90,430 L92,446 C104,340 124,262 184,214 Z', K4))
        + p(BELLY, 'url(#ctw)', 7, K) + clip('ctc', BELLY, p('M330,214 C400,300 400,500 300,570 H400 V214 Z', S))
        // the band
        + clip('ctd', BELLY, ln(BANDM, K, 82) + ln('M118,560 C84,450 104,268 250,264 C300,264 334,284 356,316', K3, 7))
        + p(BELLY, 'none', 7, K)
        // neck and head
        + p(NECK.d, K2, 0) + p('M178,206 C188,250 214,268 250,268 C286,268 314,250 324,206 L318,150 L190,120 Z', K2)
        + ln(NECK.line(-1, .16, 1), K, 9) + ln(NECK.line(1, .16, .9), K, 9)
        + hd(p(HEAD, K2, 9, K) + clip('cth', HEAD, p('M-66,-10 C-60,-60 -10,-72 30,-64 C10,-58 -34,-48 -50,-6 Z', K4)))
        + p('M322,28 C292,2 246,20 232,62 C222,96 226,132 214,168 C206,196 192,214 176,222 C186,240 202,250 222,252 C240,236 252,204 256,170 C260,136 250,112 262,84 C270,62 294,48 322,48 Z', W, 7, K) + p('M214,168 C206,196 192,214 176,222 C186,240 202,250 222,252 C228,246 236,232 240,220 C226,216 214,200 214,168 Z', S)
        + p('M302,206 C312,190 318,176 320,160 C336,184 334,214 322,232 C314,244 300,248 292,248 C300,236 304,222 302,206 Z', W, 6, K)
        + hd(p('M64,-24 C104,-26 150,-20 180,0 C186,6 186,14 180,16 C146,6 108,4 70,6 Z', K3) + p('M128,-20 C140,-18 150,-15 158,-11 L152,10 C142,7 132,6 122,6 Z', SD) + ln('M78,-14 C94,-15 108,-14 118,-13', K4, 6)
          + p(MOUTH, '#B3323E', 7, K) + p('M66,20 C92,22 116,32 134,46 C112,40 88,32 66,28 Z', PK) + p('M114,34 L132,48 L124,64 L104,50 Z', SD)
          + p('M66,-22 C44,-44 6,-40 -8,-12 C-18,12 -4,40 22,52 L66,40 Z', K2) + p('M8,-26 C22,-50 58,-48 72,-24 C58,-14 26,-12 8,-26 Z', PK, 6, K) + dot(34, -2, 16, O, 6, K) + dot(36, -3, 8, K) + dot(33, -8, 3.6, W))
        + p(HEAD, 'none', 0)
        + onPath('ctp', 60, W, FN, 'PENGUINS', 418)
        + text(250, 422, 60, K, FN, 'CAPE', fit(132) + halo(K, 9)) + text(250, 480, 60, K, FN, 'TOWN', fit(140) + halo(K, 9)) + text(250, 422, 60, O, FN, 'CAPE', fit(132)) + text(250, 480, 60, O, FN, 'TOWN', fit(140))
        + spots.map(([x, y, r]) => dot(x, y, r, K)).join(''); } };

  // ---------- Montevideo: a letter thrown, not written ----------
  out['montevideo_charruas_2004.png'] = { colors: ['#6CB4E4', '#0B2A5B'],
    about: "A football crest of the River Plate, sky blue and white stripes under half of the Sun of May, with one large letter on it. The C is made of boleadoras, the three stones on leather cords that the hunters of these plains, the Charrúa among them, threw to bring down running animals. The club's sun of 1912 and its wall of signs of 1975 both live on here, since the stones had a small tile of their own on that wall. In July 2002 the remains of Vaimaca Perú, one of the four Charrúa taken to Paris in 1833 and put on show there, came home from the Musée de l'Homme and were laid in the National Pantheon in Montevideo. For a club with his people's name it seemed the time to put something they made at the center of the badge, and no drawing of a face.",
    svg: () => { const C = '#6CB4E4', CL = '#A9D8F5', CD = '#3F8AC0', N = '#0B2A5B', NL = '#2A5394', ND = '#071A3A', W = '#FFFFFF', S = '#DCE8F2', Y = '#F4B93B', YL = '#FFDD83', YD = '#B97A14', L = '#C07A35', LL = '#EAB26A', LD = '#7C4716', G1 = '#8597AB', GL = '#C6D2DE', GD = '#55677D', FN = 'Bernard MT Condensed';
      const SH = 'M28,84 C70,98 104,92 130,70 H370 C396,92 430,98 472,84 C482,150 478,214 470,276 C456,400 372,502 250,560 C128,502 44,400 30,276 C22,214 18,150 28,84 Z';
      const IN = 'M50,112 C86,118 116,110 140,92 H360 C384,110 414,118 450,112 C456,166 454,220 448,272 C434,384 360,476 250,532 C140,476 66,384 52,272 C46,220 44,166 50,112 Z';
      const ray = (a, l, w) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)), q = (r, o) => `${n1(250 + c * r - s * o)},${n1(88 + s * r + c * o)}`; return `M${q(60, -w)} L${q(l, 0)} L${q(60, w)} Z`; };
      const wav = (a, l, w) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)), q = (r, o) => `${n1(250 + c * r - s * o)},${n1(88 + s * r + c * o)}`; return `M${q(60, -w)} C${q(90, -w - 12)} ${q(106, 4)} ${q(l, 0)} C${q(120, 22)} ${q(96, 8)} ${q(60, w)} Z`; };
      const rays = range(4, i => ' ' + ray(-162 + i * 48 - 0, 166, 14)) , wavs = [-138, -90, -42].map(a => wav(a, 160, 14)).join(' ');
      const DISC = 'M172,96 A78,78 0 0 1 328,96 Z';
      // a braided cord
      const arc = (cx, cy, r, a, b, w, r2 = r) => tube(Array.from({ length: 15 }, (_, i) => { const t = i / 14, q = rad(a + (b - a) * t), R = r + (r2 - r) * t; return [cx + Math.cos(q) * R, cy + Math.sin(q) * R, w]; }));
      const cord = (T, id, n) => p(T.d, L, 9, ND) + clip(id, T.d, p(T.band(.35, 1.1), LD, 0, 'none', ' opacity=".55"') + range(n, i => { const t = (i + .5) / n, h = .5 / n; const A = T.at(t - h, -1.05), B = T.at(t + h * .5, 0), D = T.at(t - h, 1.05); return ln(`M${A.map(n1)} L${B.map(n1)} L${D.map(n1)}`, LD, 5) + ln(`M${T.at(t - h * .2, -.72).map(n1)} L${T.at(t + h * .7, -.2).map(n1)}`, LL, 6); })) + p(T.d, 'none', 8, ND);
      const CC = arc(262, 330, 100, -42, -318, 42), OUT = tube([[170, 346, 22], [128, 372, 25], [112, 420, 25], [142, 474, 25], [206, 508, 25], [290, 514, 25], [386, 486, 25]]);
      const stone = (x, y, r, a, id) => g(`translate(${x} ${y}) rotate(${a})`, dot(0, 0, r, G1, 9, ND) + clip(id, `M${-r},0 A${r},${r} 0 1 1 ${r},0 A${r},${r} 0 1 1 ${-r},0 Z`, p(`M${-r},${-r * .2} C${-r * .4},${r * .8} ${r * .6},${r * .7} ${r},${-r * .3} V${r} H${-r} Z`, GD) + `<ellipse cx="${-r * .3}" cy="${-r * .5}" rx="${r * .42}" ry="${r * .24}" fill="${GL}"/>` + [[.4, -.55, 3], [.6, -.2, 4], [-.7, -.1, 3], [-.2, .7, 4], [.35, .55, 3], [.1, -.75, 3]].map(([u, v, q]) => dot(u * r, v * r, q, GL)).join('') + [[-.5, .5, 3], [.7, .3, 4], [.2, -.4, 3]].map(([u, v, q]) => dot(u * r, v * r, q, ND)).join('')
        + p(`M${-r * .26},${-r} C${-r * .06},${-r * .4} ${-r * .06},${r * .4} ${-r * .26},${r} H${r * .22} C${r * .42},${r * .4} ${r * .42},${-r * .4} ${r * .22},${-r} Z`, L, 6, ND) + ln(`M${r * .02},${-r} C${r * .2},${-r * .4} ${r * .2},${r * .4} ${r * .02},${r}`, LL, 5)) + dot(0, 0, r, 'none', 8, ND));
      const e1 = CC.at(0, 0), e2 = CC.at(1, 0), e3 = OUT.at(1, 0);
      const CH = 'M20,40 H480 V212 C330,196 170,196 20,212 Z';
      const sil = (c, w) => p(SH, c, w, c) + p(rays + ' ' + wavs, c, w, c) + p(DISC, c, w, c) + dot(e3[0], e3[1], 44, c, w, c);
      return `<defs>${lin('mvg', [[0, YL], [.55, Y], [1, YD]])}<path id="mvt" d="M60,198 C180,184 320,184 440,198"/></defs>` + box(-6, -96, 512, 680)
        + sil(ND, 44) + sil(W, 30) + sil(ND, 13)
        + p(rays, Y, 7, ND) + p(wavs, YL, 7, ND) + p(DISC, 'url(#mvg)', 8, ND)
        + p(SH, N, 9, ND) + p('M42,100 C80,108 112,100 136,81 H364 C388,100 420,108 458,100 L456,112 C420,118 384,110 360,92 H140 C116,110 80,118 44,112 Z', NL)
        + p(IN, W, 7, ND) + clip('mvi', IN, range(4, i => `<rect x="${50 + i * 114.3}" y="80" width="57.1" height="470" fill="${C}"/><rect x="${50 + i * 114.3}" y="80" width="12" height="470" fill="${CL}"/><rect x="${95 + i * 114.3}" y="80" width="12.1" height="470" fill="${CD}"/>`) + range(3, i => `<rect x="${152 + i * 114.3}" y="80" width="12.3" height="470" fill="${S}"/>`)
          + p('M20,40 H480 V222 C330,206 170,206 20,222 Z', Y, 6, ND) + p(CH, N, 6, ND)) + p(IN, 'none', 8, ND)
        + text(250, 119, 27, YL, FN, 'MONTEVIDEO', fit(208)) + onPath('mvt', 65, W, FN, 'CHARRÚAS', 344)
        // the boleadoras
        + p(OUT.d + ' ' + CC.d, W, 22, W) + dot(e3[0], e3[1], 44, W, 22, W) + dot(e1[0], e1[1], 44, W, 18, W) + dot(e2[0], e2[1], 44, W, 18, W)
        + cord(OUT, 'mvo', 19) + cord(CC, 'mvc', 19)
        + p('M146,300 L190,306 L190,352 L146,360 C138,340 138,320 146,300 Z', L, 8, ND) + ln('M150,314 L186,318 M148,330 L186,332 M150,346 L186,344', LL, 5)
        + stone(e1[0], e1[1], 44, 40, 'mv1') + stone(e2[0], e2[1], 44, -40, 'mv2') + stone(e3[0], e3[1], 44, 130, 'mv3'); } };

  // ---------- Guangzhou: horns with glass in them ----------
  out['guangzhou_rams.png'] = { colors: ['#D9432F', '#2D5D5B', '#FFFFFF'],
    about: "Guangzhou has been the City of Rams for as long as anyone has told the story. Five immortals came riding on five rams, with ears of rice, and left the rice with a wish that the city would never go hungry. When they had gone, the rams turned to stone. Five of them, in granite, have stood on Yuexiu Hill since about 1960. The club's ram still has its rice in its mouth. Its horns are glazed like Manchurian windows, the colored panes in dark wooden frames that shaded the old merchants' houses of Xiguan, in the west of the city, and which are found all over Lingnan, the south beyond the mountains. In the middle of each curl is a character of the city's name, 广州.",
    svg: () => { const R = '#D9432F', RL = '#F27A5E', RD = '#96241A', T = '#2D5D5B', TL = '#4F918C', TH = '#93C9C0', TD = '#173836', K = '#0C1F1E', W = '#FFFFFF', S = '#DCE8E4', SD = '#A9C2BC', Y = '#F2C14E', YL = '#FFE39A', YD = '#B27C18', FN = 'Rockwell Extra Bold, Rockwell', CN = "Microsoft YaHei, SimHei";
      const cx = 50, cy = 226;
      const HP = Array.from({ length: 25 }, (_, i) => { const t = i / 24, a = rad(-34 - t * 418), r = 142 - t * 40 - (t > .8 ? (t - .8) * 60 : 0), w = 92 - t * 62 - (t > .9 ? (t - .9) * 180 : 0); return [cx + Math.cos(a) * r * 1.02 + (t < .12 ? (0.12 - t) * 230 : 0), cy + Math.sin(a) * r, w]; });
      const HN = tube(HP), n = 21;
      const seg = (a, b, s1, s2) => { const q = (t, s) => HN.at(t, s).map(n1).join(','); return `M${q(a, s1)} L${q((a + b) / 2, s1)} L${q(b, s1)} L${q(b, s2)} L${q((a + b) / 2, s2)} L${q(a, s2)} Z`; };
      const cols = [[R, RL, RD], [W, W, SD], [T, TL, TD], [Y, YL, YD]];
      const horn = i => { const a = i / n, b = (i + 1) / n, c = cols[i % 4], c2 = cols[(i + 2) % 4], m = (a + b) / 2, M = HN.at(m, 0), w = 92 - m * 62; return p(seg(a, b, -.98, .98), c[0], 6, K) + p(seg(a + .006, b - .02, -.9, -.46), c[1]) + p(seg(a + .006, b - .006, .56, .92), c[2]) + (m < .72 ? p(`M${n1(M[0])},${n1(M[1] - w * .19)} L${n1(M[0] + w * .19)},${n1(M[1])} L${n1(M[0])},${n1(M[1] + w * .19)} L${n1(M[0] - w * .19)},${n1(M[1])} Z`, c2[0], 5, K) : ''); };
      const FACE = 'M250,76 C300,76 338,96 346,140 C352,184 336,214 326,252 C318,286 318,320 312,348 C304,386 280,404 250,404 C220,404 196,386 188,348 C182,320 182,286 174,252 C164,214 148,184 154,140 C162,96 200,76 250,76 Z';
      const EAR = 'M172,236 C142,242 116,272 106,318 C140,322 174,300 188,268 Z';
      const curls = [[250, 62, 34], [204, 74, 32], [296, 74, 32], [172, 104, 26], [328, 104, 26], [226, 106, 30], [274, 106, 30], [250, 136, 24]];
      const FLE = 'M126,330 C100,340 92,366 104,386 C84,398 82,424 98,440 H402 C418,424 416,398 396,386 C408,366 400,340 374,330 C340,300 160,300 126,330 Z';
      const PL = 'M22,414 H478 L462,560 H372 L350,612 H150 L128,560 H38 Z';
      const EYE = 'M168,202 C186,190 222,202 234,228 C212,238 182,234 168,202 Z';
      const grain = (x, y, a, k = 1) => g(`translate(${n1(x)} ${n1(y)}) rotate(${a}) scale(${k})`, p('M0,0 C10,-14 30,-14 40,0 C30,12 10,12 0,0 Z', Y, 6, K) + ln('M10,-3 C18,-7 26,-6 31,-2', YL, 4));
      const rice = () => ln('M250,372 C200,376 150,366 112,338 C90,322 76,330 66,350', K, 13) + ln('M250,372 C200,376 150,366 112,338 C90,322 76,330 66,350', '#7FA34A', 6)
        + [[150, 360, 216], [150, 362, 140], [126, 346, 218], [128, 350, 134], [104, 332, 212], [104, 338, 124], [84, 332, 190], [82, 334, 108], [66, 346, 116]].map(([x, y, a]) => grain(x, y, a, .95)).join('');
      const sil = (c, w) => both(p(HN.d, c, w, c) + dot(cx, cy, 80, c, w, c) + p(EAR, c, w, c)) + p(FACE, c, w, c) + curls.map(([x, y, r]) => dot(x, y, r, c, w, c)).join('') + p(FLE, c, w, c) + p(PL, c, w, c);
      const lat = (y, sz, w, t, f, h, ex = '') => text(250, y, sz, K, FN, t, ' font-weight="800"' + fit(w) + halo(K, h)) + text(250, y, sz, f, FN, t, ' font-weight="800"' + fit(w) + ex);
      const med = ch => `<circle cx="${cx}" cy="${cy}" r="86" fill="${T}" stroke="${K}" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="73" fill="none" stroke="${TH}" stroke-width="4"/>`;
      return `<defs>${lin('gzr', [[0, RL], [.5, R], [1, RD]])}</defs>` + box(-150, 10, 800, 626)
        + sil(K, 44) + sil(W, 30) + sil(K, 13)
        + p(FLE, S, 9, K) + both(ln('M126,350 q-18,14 0,28 M154,340 q-20,16 2,32 M112,398 q14,-16 28,0 M150,392 q14,-16 28,0', SD, 8))
        + both(p(HN.d, K, 9, K) + med() + Array.from({ length: n }, (_, i) => horn(i)).reverse().join('') + ln(HN.line(-1), K, 9) + ln(HN.line(1), K, 9))
        + text(cx - 2, cy + 40, 112, W, CN, '广', ' font-weight="700"') + text(502 - cx, cy + 40, 112, W, CN, '州', ' font-weight="700"')
        + both(p(EAR, W, 9, K) + p('M164,252 C144,260 128,282 122,304 C146,302 164,286 174,264 Z', RL, 5, K))
        + p(FACE, W, 9, K) + clip('gzf', FACE, both(p('M150,130 C160,190 190,240 196,300 C200,350 210,380 236,404 H180 V260 L140,190 Z', S) + p('M150,180 C170,220 180,270 186,340 L172,340 V240 Z', SD)) + p('M232,150 H268 L262,300 H238 Z', S, 0, 'none', ' opacity=".7"'))
        + p(FACE, 'none', 8, K)
        + both(p(EYE, Y, 7, K) + p('M192,208 h22 q5,6 0,12 h-20 q-6,-6 -2,-12 Z', K) + dot(198, 208, 3, W) + p('M160,166 C186,160 222,178 246,222 L236,236 C218,212 192,200 164,200 Z', T, 7, K) + ln('M172,178 C194,178 214,190 228,206', TL, 6) + ln('M196,248 C206,262 212,280 214,300', SD, 7))
        + curls.map(([x, y, r]) => dot(x, y, r, W, 8, K)).join('') + curls.map(([x, y, r]) => ln(`M${x - r * .5},${y + r * .2} A${r * .5},${r * .5} 0 1 1 ${x + r * .1},${y + r * .48} A${r * .26},${r * .26} 0 0 1 ${x},${y}`, SD, 7)).join('')
        // nose, mouth, rice
        + p('M206,316 C222,300 278,300 294,316 C290,340 268,352 250,356 C232,352 210,340 206,316 Z', T, 8, K) + p('M216,316 C230,308 270,308 284,316 C270,320 230,320 216,316 Z', TL) + both(p('M222,328 C230,324 240,328 242,338 C234,340 226,336 222,328 Z', K))
        + ln('M250,354 V368', K, 8) + both(rice())
        + p('M196,362 C214,378 236,374 250,366 C264,374 286,378 304,362 C296,386 276,392 250,390 C224,392 204,386 196,362 Z', W, 7, K)
        // the name
        + p(PL, T, 10, K) + p('M34,424 H466 L464,440 H36 Z', TL) + p('M44,548 H128 L156,600 H344 L372,548 H456 L455,554 H374 L350,606 H150 L126,554 H45 Z', TD)
        + lat(548, 142, 400, 'RAMS', 'url(#gzr)', 30) + text(250, 548, 142, 'none', FN, 'RAMS', ' font-weight="800"' + fit(400) + ` stroke="${W}" stroke-width="5"`) + text(250, 595, 37, W, FN, 'GUANGZHOU', ' font-weight="800"' + fit(190)); } };
  return out;
};
